// Equal masses by default. Position and velocity are integrated in the plane.
// The tilted projection and the camera only read from the simulated world.
(() => {
  'use strict';
  const { sin, cos, floor, sqrt, PI } = Math;
  const tau = 2 * PI;
  const mod = (x, n) => x - n * floor(x / n);
  const count = 224, stride = 4, interval = 10;
  const trailSteps = count * interval;
  const history = new Float64Array((trailSteps + 1) * 6);
  const tick = .0025, stepsPerSecond = 248, w = 1 / (2 - Math.cbrt(2));
  const masses = [1, 1, 1];
  const massLog = new Float32Array((trailSteps + 1) * 3);
  const visibility = new Float32Array(count + 1);
  let q, head, origin, elapsed, camera, adjusted;

  // Softened Newtonian pair potential -G*m1*m2/sqrt(r^2+epsilon^2).
  // A symmetric drift-kick-drift map uses equal and opposite impulses.
  function leapfrog(q, h) {
    for (let i = 0; i < 6; ++i) q[i] += q[i+6] * h / 2;
    for (let i = 0; i < 6; i += 2) {
      for (let j = i + 2; j < 6; j += 2) {
        const x = q[j] - q[i], y = q[j+1] - q[i+1];
        const d = x*x + y*y + .18*.18, f = h / (d * sqrt(d));
        const a = f * masses[j/2], b = f * masses[i/2];
        q[i+6] += x * a; q[i+7] += y * a;
        q[j+6] -= x * b; q[j+7] -= y * b;
      }
    }
    for (let i = 0; i < 6; ++i) q[i] += q[i+6] * h / 2;
  }

  function advance(state) {
    leapfrog(state, tick * w); leapfrog(state, tick - 2 * tick * w); leapfrog(state, tick * w);
  }
  function step() {
    advance(q);
    head = (head + 6) % history.length;
    for (let j = 0; j < 6; ++j) history[head+j] = q[j];
    massLog.set(masses, head / 2);
  }

  function reset() {
    // These are initial positions followed by velocities. No prescribed orbit.
    q = [-1, -.06544332602061331, .5526316200383008, .4034171533584595,
          .4473683799616992, -.3379738273378462,
          .002906724880449474, -.8345424047671258, .8267635025084019,
          .28380416888743637, -.8296702273888514, .5507382358796895];
    masses.fill(1); massLog.fill(1); adjusted = false;
    origin = null; elapsed = 0; camera = null; head = 0;
    history.set(q.slice(0, 6));
    for (let i = 0; i < trailSteps; ++i) step();
  }
  window.resetThreeStars = reset;
  window.setStarMasses = function(values) {
    for (let j = 0; j < 3; ++j) {
      const m = Number(values[j]);
      if (Number.isFinite(m)) masses[j] = Math.max(.4, Math.min(2, m));
    }
    adjusted = true;
  };
  window.starState = () => ({masses: masses.slice(), positions: q.slice(0, 6)});
  reset();

  const stars = [
    { size: 27, hot: '#e8fcff', mid: '#a6eaff', rim: '#208bff', glow: '#299bff', ink: '#0576cc' },
    { size: 20, hot: '#ffefd6', mid: '#ffa26e', rim: '#ff4822', glow: '#ff5625', ink: '#d93418' },
    { size: 23, hot: '#fffbd7', mid: '#ffe594', rim: '#ff9925', glow: '#ffad34', ink: '#c47205' }
  ];
  let seed = 13031;
  function random() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const dust = Array.from({length: 465}, () =>
    [random(), random() - random(), .55 + 1.85 * random() ** 2, tau * random()]);

  function glow(g, rad, color, alpha, falloff = .22) {
    const paint = g.createRadialGradient(0, 0, 0, 0, 0, rad);
    paint.addColorStop(0, color);
    paint.addColorStop(.28, color + '82');
    paint.addColorStop(.6, color + Math.round(falloff * 255).toString(16).padStart(2, '0'));
    paint.addColorStop(1, color + '00');
    g.fillStyle = paint; g.globalAlpha = alpha;
    g.fillRect(-rad, -rad, rad * 2, rad * 2);
  }

  // Cache the photospheres and their small, irregular limb prominences.
  // Surface noise stays attached to each star as it moves and rotates.
  function surface(star) {
    const c = document.createElement('canvas');
    c.width = c.height = 224;
    const g = c.getContext('2d');
    g.translate(112, 112);
    for (let j = 0; j < 225; ++j) {
      const a = tau * random(), len = 3 + 22 * random() ** 3;
      g.rotate(a); g.beginPath(); g.moveTo(60, -5);
      g.quadraticCurveTo(65 + len, 2, 62, 3 + len * .32);
      g.lineWidth = .6 + random() * 1.5;
      g.strokeStyle = j % 4 ? star.rim : star.mid;
      g.globalAlpha = .18 + .58 * random();
      g.stroke(); g.rotate(-a);
    }
    g.globalAlpha = 1;
    const grd = g.createRadialGradient(-11, -12, 0, 0, 0, 65);
    for (const [f, col] of [[0,'#fff'], [.28,star.hot], [.66,star.mid], [.935,star.rim], [1,star.hot]]) {
      grd.addColorStop(f, col);
    }
    g.fillStyle = grd;
    g.beginPath(); g.arc(0, 0, 65, 0, tau); g.fill();
    g.clip();
    for (let j = 0; j < 2350; ++j) {
      const a = tau * random(), r = 65 * sqrt(random()), width = .4 + 3.4 * random() ** 2;
      g.fillStyle = j % 3 ? star.hot : star.rim;
      g.globalAlpha = random() * (.06 + .46 * r / 65);
      g.beginPath(); g.arc(r * cos(a), r * sin(a), width, 0, tau); g.fill();
    }
    return c;
  }

  function sun(g, star, x, y, mass, time, light) {
    const size = star.size * mass ** .80;
    const pulse = (.94 + .045 * sin(time * 1.85 + star.size)) * Math.sqrt(mass);
    g.save();
    g.translate(x, y);
    glow(g, size * 6.5, star.glow, (light ? .29 : .45) * pulse, .085);
    glow(g, size * 2.35, star.rim, .78 * pulse, .28);
    g.rotate(-.12);
    // Thin optical bloom spreads beyond the disk without a pointed star icon.
    g.save();
    g.scale(1, .042);
    glow(g, size * 5.3, light ? star.ink : star.mid, (light ? .25 : .64) * pulse, .18);
    g.restore();
    g.rotate(.05 * time);
    const extent = size * 112 / 65;
    g.globalAlpha = 1;
    if (!star.surface) star.surface = surface(star);
    g.drawImage(star.surface, -extent, -extent, 2 * extent, 2 * extent);
    if (!light) {
      g.globalCompositeOperation = 'lighter';
      glow(g, size * 1.55, star.mid, .24 * pulse);
    } else {
      g.beginPath(); g.arc(0, 0, size, 0, tau);
      g.lineWidth = 1.8; g.globalAlpha = .73; g.strokeStyle = star.ink; g.stroke();
    }
    g.restore();
  }

  function streak(g, star, id, time, light, track) {
    // Each stroke follows the integrated history. A narrow hot core, two
    // broader penumbrae and wispy strands separate near and distant passages.
    const tint = light ? star.ink : star.glow;
    const passes = [
      [tint, 33, light ? .075 : .105], [tint, 14, .23], [tint, 6.4, .69],
      [light ? star.ink : star.hot, 2.65, 1]
    ];
    g.lineCap = 'round'; g.lineJoin = 'round';
    for (const [color, width, intensity] of passes) {
      g.strokeStyle = color;
      for (let n = 0; n < count; n += 14) {
        const life = 1 - (n + 7) / count;
        g.globalAlpha = intensity * life ** 1.04 * visibility[n+7];
        g.lineWidth = width * (.22 + .78 * life);
        g.beginPath();
        for (let i = n * stride; i <= (n + 14) * stride; i += stride) {
          g.lineTo(track[i], track[i + 1]);
        }
        g.stroke();
      }
    }
    for (let j = -2; j <= 2; j++) {
      if (j === 0) continue;
      g.strokeStyle = light ? star.ink : (j % 2 ? star.mid : star.glow);
      g.lineWidth = 1.05;
      for (let n = 0; n < count; n += 28) {
        g.globalAlpha = .36 * (1 - (n + 14) / count) ** 1.4 * visibility[n+14];
        g.beginPath();
        for (let k = n; k <= n + 28; k += 2) {
          const i = k * stride;
          const drift = (6.6 * j + 3 * sin(.068*k + j * 2.6 - time * .4)) * (1 + k / count);
          g.lineTo(track[i] + drift * track[i+2], track[i+1] + drift * track[i+3]);
        }
        g.stroke();
      }
    }
    for (let j = id; j < dust.length; j += 3) {
      const [age, spread, radius, phase] = dust[j], u = mod(age + time * .033, 1);
      const k = u * count, i = floor(k) * stride, f = k - floor(k);
      const x = track[i] + f * (track[i+stride] - track[i]);
      const y = track[i+1] + f * (track[i+stride+1] - track[i+1]);
      const drift = spread * (30 + 60*u) + 3 * sin(time * .61 + phase);
      g.fillStyle = light ? star.ink : (j % 4 ? star.mid : star.glow);
      g.globalAlpha = (.78 + .21 * cos(time * 1.29 + phase)) * (1 - u) ** .8 * visibility[floor(k)];
      const r = .8 * radius;
      g.fillRect(x + drift * track[i+2] - r, y + drift * track[i+3] - r, 2*r, 2*r);
    }
  }

  // Fit every visible path and head. Damping runs in simulation time.
  // A second, hard framing limit keeps a rapidly escaping star in view.
  const tracks = stars.map(() => new Float64Array((count + 1) * stride));
  const c = cos(-.43), s = sin(-.43);
  function frame(dt) {
    let l = Infinity, r = -Infinity, t = Infinity, b = -Infinity;
    for (let id = 0; id < 3; ++id) {
      const path = tracks[id];
      for (let k = 0; k <= count; ++k) {
        const i = (history.length + head - 6*k*interval) % history.length + 2*id;
        if (id === 0) {
          // The past is kept, but visually recedes when its masses cease to apply.
          const a=i/2, delta=Math.max(...masses.map((m,j)=>Math.abs(m-massLog[a+j])));
          visibility[k] = .16 + .84 * Math.exp(-6 * delta);
        }
        const u = history[i], v = history[i+1], x = u*c - v*s, y = .655 * (u*s + v*c);
        path[k*stride] = x; path[k*stride+1] = y;
        l = Math.min(l,x); r = Math.max(r,x); t = Math.min(t,y); b = Math.max(b,y);
      }
    }
    const x = (l+r)/2, y = (t+b)/2;
    const scale = Math.min(580, 948/(r-l), 576/(b-t));
    if (!camera) camera = { x, y, scale };
    const f = -Math.expm1(-dt/.65);
    camera.x += (x - camera.x)*f;
    camera.y += (y - camera.y)*f;
    camera.scale += (scale - camera.scale)*f;
    camera.scale = Math.min(camera.scale, 500/Math.max(camera.x-l, r-camera.x),
        300/Math.max(camera.y-t, b-camera.y));
  }

  // Predict from the live phase-space coordinates. Never write the projected
  // path into the real trajectory or advance the animation while paused.
  function predict() {
    const future = q.slice(), paths = [[],[],[]];
    for (let k=0; k<=stepsPerSecond*2; k++) {
      if(k%8===0) for(let j=0; j<3; j++) paths[j].push([future[j*2],future[j*2+1]]);
      if(k<stepsPerSecond*2) advance(future);
    }
    return paths;
  }
  window.starForecast = predict;
  function drawForecast(g,light) {
    const paths=predict();
    g.save();
    g.lineCap='round';
    for(let j=0;j<3;j++){
      const star=stars[j];
      g.strokeStyle=light?star.ink:star.mid;
      g.lineWidth=3.6;
      g.globalAlpha=.91;
      g.setLineDash([9,12]);
      g.beginPath();
      let x,y,inBounds=true;
      for(const [u,v] of paths[j]){
        x=670+camera.scale*(u*c-v*s-camera.x);
        y=430+camera.scale*(.655*(u*s+v*c)-camera.y);
        if(x<90||x>1230||y<48||y>810){inBounds=false;break}
        g.lineTo(x,y);
      }
      g.stroke();
      if(inBounds){
        g.setLineDash([]);g.lineWidth=3;g.beginPath();g.arc(x,y,8,0,tau);g.stroke();
      }
    }
    g.restore();
  }
  window.drawThreeStars = function (g, clock, px, py, light = false) {
    if (!Number.isFinite(clock)) return;
    if (origin === null) origin = clock;
    const ticks = Math.max(elapsed, floor((clock - origin) * stepsPerSecond + 1e-8));
    const dt = (ticks - elapsed) / stepsPerSecond;
    while (elapsed < ticks) { step(); ++elapsed; }
    const time = elapsed / stepsPerSecond;
    frame(dt);
    const heads = [];
    g.save();
    g.globalCompositeOperation = light ? 'source-over' : 'lighter';
    for (let id = 0; id < 3; ++id) {
      const path = tracks[id];
      for (let k = 0; k <= count; ++k) {
        const p = k * stride;
        path[p] = 670 + camera.scale * (path[p] - camera.x);
        path[p+1] = 430 + camera.scale * (path[p+1] - camera.y);
        if (k > 0) {
          const dx = path[p] - path[p-stride], dy = path[p+1] - path[p+1-stride];
          const length = Math.max(sqrt(dx*dx + dy*dy), .35);
          path[p+2] = -dy / length; path[p+3] = dx / length;
        }
      }
      path[2] = path[stride+2]; path[3] = path[stride+3];
      heads.push([stars[id], path[0], path[1], masses[id]]);
      streak(g, stars[id], id, time, light, path);
    }
    g.globalCompositeOperation = 'source-over';
    if(adjusted) drawForecast(g,light);
    heads.sort((a,b) => a[2] - b[2]);
    for (const head of heads) sun(g, ...head, time, light);
    g.restore();
  };
})();
