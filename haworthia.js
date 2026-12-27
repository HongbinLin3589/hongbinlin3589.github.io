// Haworthia studies. Coordinates are in leaf space, with Y up and Z toward the viewer.
// Each surface is closed around the stem. A coarse copy only handles visibility.
// The image itself is made from individual persistent samples and vein tracings.
(()=>{
'use strict';
const {PI,abs,min,max,pow,sin,cos,sqrt,floor,hypot}=Math, TAU=2*PI;
const clamp=(v,a=0,b=1)=>max(a,min(b,v)), sp=(x,n)=>Math.sign(x)*pow(abs(x),n);
const mix=(a,b,t)=>a+t*(b-a);
const ease=x=>(x=clamp(x),x*x*(3-2*x));
let seed;
function rand(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
const jitter=a=>(rand()*2-1)*a;
const recipes=[
 // Elevation, azimuth, neutral center and relative magnification.
 [.758,.17,.46,1], [.78,.09,.34,1.02], [.80,-.13,.34,1], [.665,-.31,.42,1.03]
];
function build(kind){
 seed=4531+kind*271;
 const v=[],faces=[],points=[];
 const point=(p,strength,size=1)=>points.push(p[0],p[1],p[2],strength,size,0,0,0);
 // Deterministic point spacing gives fine, continuous lines at any viewing angle.
 function trace(fn,n,gain,size=1,skip=0){
   for(let k=0;k<=n;k++){
     const t=clamp((k+jitter(.24))/n);
     if(skip>rand())continue;
     point(fn(t),gain*(.48+rand()*.65),size*(.79+rand()*.35));
   }
 }
 const density=kind===0?7350:kind===1?7800:kind===2?8200:10500;
 function sample(fn,cols=56,rows=36){
   const offset=v.length/4;
   for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++)v.push(...fn(j/rows,i/cols*TAU));
   function face(i,j,k){
     faces.push(i,j,k);
     i*=4;j*=4;k*=4;
     const ux=v[j]-v[i],uy=v[j+1]-v[i+1],uz=v[j+2]-v[i+2],
           vx=v[k]-v[i],vy=v[k+1]-v[i+1],vz=v[k+2]-v[i+2];
     const a=uy*vz-uz*vy,b=uz*vx-ux*vz,c=ux*vy-uy*vx;
     const area=hypot(a,b,c);
     const count=floor(.5*area*density+rand());
     for(let l=0;l<count;l++){
       let u=rand(),w=rand();if(u+w>1){u=1-u;w=1-w}
       const tone=(1-u-w)*v[i+3]+u*v[j+3]+w*v[k+3];
       const sparkle=rand();
       points.push(v[i]+u*ux+w*vx,v[i+1]+u*uy+w*vy,v[i+2]+u*uz+w*vz,
         tone*(.31+.80*pow(rand(),1.4))*(sparkle>.993?1.68:1),.69+.51*rand()+(sparkle>.993?.41:0),a/area,b/area,c/area);
     }
   }
   for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
     const k=offset+j*(cols+1)+i,m=k+cols+1;
     face(k,k+1,m);face(m,m+1,k+1);
   }
 }
 // Rounded, inward-cupped leaf windows. The fleshy base and dome meet
 // tangentially at t = 1/2. The cap has a horizontal tangent at its crown.
 function drop(a,r,h,wide,deep,rise,lean,roll){
   const X=cos(a),Z=sin(a),ph=rand()*TAU,skew=jitter(.036);
   const ribs=15,curve=.31*wide;
   function leaf(t,p){
     const base=min(1,2*t),phi=PI*max(0,t-.5),lift=sin(phi);
     const w=t<.5?sin(PI*t)**.81:cos(phi)**.90;
     const u=w*sp(cos(p),.84),z=w*sp(sin(p),.85);
     const radius=.026*z+r*(1-.67*(1-base)**2)-lean*lift+deep*u-curve*z*z;
     const lateral=wide*z+skew*lift;
     const y=(h-rise)*base+rise*lift-.064*u+roll*z;
     const vein=p*ribs+ph+.44*sin(3*p+ph)+.26*sin(6*p+3*t);
     const border=.47+.029*cos(vein)+.027*sin(5*p+ph);
     const window=ease((t-border+.03)/.13);
     const intensity=(.17+.34*base+window*(.54+.21*lift)-.21*cos(vein)*(1-ease((t-.50)/.29)))
           *(.66+.34*ease((.998-abs(z))/.23))*(.5+.5*ease((u+.97)/.27));
     return [X*radius-Z*lateral,y,Z*radius+X*lateral,intensity];
   }
   sample(leaf,64,40);
   // Taper the veins at different heights, keeping the crowns clear.
   for(let i=0;i<ribs;i++){
     const start=.29+rand()*.103,end=.671+rand()*.173;
     const p=(TAU*i-ph)/ribs+jitter(.065),sweep=jitter(.17);
     const vein=t=>leaf(mix(start,end,t),p+sweep*t+.032*sin(PI*t*1.7+ph));
     trace(vein,59,1.62,.95,.082);
     if(i%2===0)trace(t=>leaf(.443+.141*t,p+sweep*.56+.073*(1-t)),26,.78,.74,.13);
     if(i%3===0)trace(t=>leaf(.48+.145*t,p+sweep*.5+.16*t),23,.96,.76,.18)
   }
   trace(t=>leaf(.51+.023*cos(t*TAU*ribs+ph)+.02*sin(5*t*TAU+ph),t*TAU),240,.64,.81,.21);
 }
 // The two truncate forms share a rim, but have distinct footprints and growth.
 function column(a,r,h,deep,wide,fan,lean){
   const X=cos(a),Z=sin(a),ph=TAU*rand(),tilt=jitter(.098),pwr=fan?.79:.92;
   function plane(u,w,dx=0){
     const edge=1+.033*cos(3*Math.atan2(w,u)+ph)+.021*sin(5*Math.atan2(w,u));
     const x=r+u*edge*deep,z=w*wide*edge+lean;
     return [X*x-Z*z,h+tilt*z-.09*deep*u+.019*sin(4*w+ph)+dx,Z*x+X*z];
   }
   function leaf(t,p){
     const u=sp(cos(p),pwr),w=sp(sin(p),pwr);
     const b=t/.625,f=(t-.625)/.375;
     const w0=t<.625?pow(sin(b*PI*.58),.46)*(1-.045*(1-b)):cos(f*PI/2)*.969;
     const q=plane(u*w0,w*w0);
     if(t<.625){
       const k=(.38+.62*b);
       const shift=r*(k-1);
       q[0]+=shift*X;q[2]+=shift*Z;
       q[1]=q[1]*b;
     }else{
       q[1]+=.030*sin(f*PI/2)+.008*sin(f*PI)*sin(p*4+ph);
     }
     const stripes=.15*cos(p*13+ph)+.08*cos(p*23);
     q[3]=t<.625?.33+(.59+stripes)*pow(b,1.7):.81+.15*cos(f*PI)+stripes;
     return q
   }
   sample(leaf,64,40);
   trace(t=>leaf(.625,TAU*t),fan?350:300,1.53,1.07);
   trace(t=>leaf(.694,TAU*t),200,.83,.91,.15);
   // Irregular bifurcating threads are attached to the upper window.
   const n=fan?13:10;
   for(let j=0;j<n;j++){
     const p=TAU*j/n+jitter(.19),len=.18+rand()*.19,swing=jitter(.55);
     const vein=x=>p+x*swing+.07*sin(x*9+ph)+.035*sin(x*17+ph);
     trace(t=>leaf(.627+len*t,vein(t)),55,1.65,.97,.07);
     trace(t=>leaf(.61-.465*t,p+.06*sin(t*5+ph)),82,1.04,.99,.15);
     for(const dir of [-1,1]){
       const base=.18+.35*rand();
       trace(t=>leaf(.63+len*(base+.39*t),vein(base)+dir*(.42*t+.045*sin(TAU*t))),29,1.36,.87,.16);
     }
   }
 }
 // Retuse leaves. A raised inner shoulder breaks into a sloping triangular pane.
 function wedge(a,r,h,width,length){
   const X=cos(a),Z=sin(a),ph=rand()*TAU,shift=jitter(.016);
   const cap=(v,w)=>h-length*v*.27+.054*(1-v*v)-.051*(w/width)**2+.009*cos(ph+v*4);
   // Triangular perimeter rounded at the two basal corners.
   function edge(p){
     const z=sin(p),u=cos(p),x=sp(u,.84);
     return [x,width*sp(z,.79)*(.94-.462*x)];
   }
   function leaf(t,p){
     const [x,z]=edge(p);
     const body=t<.60,b=min(1,t/.6),s=body?pow(sin(b*PI*.5),.64):cos((t-.6)*PI/.8);
     const v=x*s,w=z*s,l=v*length;
     const rad=r*(.39+.61*b)+l+.048*(1-b);
     const y=b*cap(v,w);
     const lat=w+shift*b;
     return [X*rad-Z*lat,y,Z*rad+X*lat,body?.25+.51*b*b:.92-.21*s+.11*cos(15*p)];
   }
   sample(leaf,64,40);
   trace(t=>leaf(.6,t*TAU),floor(952*length),1.38,1.08);

   for(let j=-3;j<=3;j++){
     const p=PI+j*.408+jitter(.039),[v0,w0]=edge(p),end=j%2===0?.965:.62+rand()*.19;
     trace(u=>{
       const t=end*u,v=mix(v0,1,t),w=w0*(1-t)+width*.06*sin(3*t+ph)*sin(t*PI),rad=r+length*v;
       return [X*rad-Z*(w+shift),cap(v,w),Z*rad+X*(w+shift)];
     },floor(257*length),1.37,1.01,.06);
     trace(t=>leaf(.598-.33*t,p+.03*sin(7*t)),52,.7,.91,.14)
   }
 }
 function ring(n,off,fn){
   for(let j=0;j<n;j++)fn(off+TAU*j/n+jitter(.04),j)
 }
 if(kind===0){
   // Broad, interleaved leaves continue into the center of the rosette.
   ring(8,.21,a=>drop(a,.827+jitter(.019),.660+jitter(.043),.352,.263,.238,.058,.031+jitter(.036)));
   ring(5,.63,a=>drop(a,.476+jitter(.02),.86+jitter(.041),.318,.247,.256,.046,.03+jitter(.023)));
   ring(2,.32,(a,i)=>drop(a,.176,.956-i*.033,.304,.192,.211,.014,.019));
 }else if(kind===1){
   ring(7,.31,a=>column(a,.694+jitter(.024),.625+jitter(.072),.333,.303,false,jitter(.033)));
   ring(3,.18,a=>column(a,.223,.729+jitter(.056),.188,.181,false,0));
 }else if(kind===2){
   ring(7,.1,a=>wedge(a,.742+jitter(.046),.485+jitter(.048),.306,.35));
   ring(5,.34,a=>wedge(a,.425+jitter(.026),.688+jitter(.033),.207,.23));
   ring(3,.06,a=>wedge(a,.154,.828+jitter(.021),.119,.135));
 }else{
   const row=[[-.99,.484,.133,.33],[-.733,.687,.158,.412],[-.461,.739,.14,.418],[-.206,.765,.122,.368],[.004,.681,.089,.206],[.196,.808,.117,.34],[.441,.774,.147,.437],[.718,.642,.15,.403],[.978,.527,.139,.314]];
   for(const [x,h,d,w] of row)column(jitter(.055),x,h,d,w,true,jitter(.043));
 }
 return {vertices:Float32Array.from(v),faces:Uint32Array.from(faces),samples:Float32Array.from(points),screen:new Float32Array(v.length)};
}
// Only depth, never opaque faces, is drawn into this buffer.
const W=1320,H=880,step=4,DW=W/step,DH=H/step;
const depth=new Float32Array(DW*DH),ink=new Float32Array(W*H);
function triangle(q,i,j,k){
 const x=q[i],y=q[i+1],a=q[j]-x,b=q[k]-x,c=q[j+1]-y,d=q[k+1]-y;
 const l=max(0,Math.ceil(x+min(0,a,b))),r=min(DW-1,floor(x+max(0,a,b)));
 const t=max(0,Math.ceil(y+min(0,c,d))),bottom=min(DH-1,floor(y+max(0,c,d)));
 const det=a*d-b*c;
 if(l>r||t>bottom||abs(det)<.00001)return;
 const ux=d/det,uy=-b/det,vx=-c/det,vy=a/det;
 const height=q[i+2],du=q[j+2]-height,dv=q[k+2]-height;
 for(let row=t;row<=bottom;row++){
   let u=ux*(l-x)+uy*(row-y),v=vx*(l-x)+vy*(row-y);
   for(let col=l;col<=r;col++,u+=ux,v+=vx){
     if(u>=-.0001&&v>=-.0001&&u+v<=1.0001){
       const ix=col+row*DW;
       depth[ix]=max(depth[ix],height+du*u+dv*v)
     }
   }
 }
}
const colors=[
 [[6,71,156],[14,174,209],[81,242,209],[197,255,246],[250,255,255]],
 [[34,75,183],[44,154,237],[136,207,253],[222,247,255],[255,255,255]],
 [[0,100,121],[0,173,170],[123,236,177],[225,255,208],[255,255,252]],
 [[36,69,198],[53,161,245],[104,230,248],[212,249,255],[252,255,255]]
];
const pale=[[52,140,200],[5,102,153],[0,86,99],[0,52,83],[1,25,54]];
function lut(kind,light){
 const arr=new Uint32Array(1024),pal=light?pale:colors[kind];
 const rgba=new Uint8ClampedArray(arr.buffer);
 for(let i=0;i<arr.length;i++){
   const t=min(3.999,i/182),s=floor(t);
   for(let j=0;j<3;j++)rgba[4*i+j]=mix(pal[s][j],pal[s+1][j],t-s);
   rgba[4*i+3]=min(255,2.05*i)
 }
 return arr;
}
let frame,rgba,luminance,glow,dim,cloud;
function paint(ctx,kind,az,el,light){
 if(!frame){
   frame=ctx.createImageData(W,H);rgba=new Uint32Array(frame.data.buffer);
   const tmp=document.createElement('canvas');tmp.width=W/8;tmp.height=H/8;
   glow=tmp.getContext('2d');
 }
 if(!cloud)cloud=build(kind);
 if(!luminance||dim!==light){luminance=lut(kind,light);dim=light}
 const {vertices:v,faces:f,samples:p,screen:q}=cloud;
 const ca=cos(az),sa=sin(az),ce=cos(el),se=sin(el),yc=recipes[kind][2];
 let ax=1e4,bx=-1e4,ay=1e4,by=-1e4;
 for(let i=0;i<v.length;i+=4){
   const x=v[i]*ca+v[i+2]*sa,z=v[i+2]*ca-v[i]*sa,y=(v[i+1]-yc);
   q[i]=x;q[i+1]=z*se-y*ce;q[i+2]=z*ce+y*se;
   ax=min(ax,x);bx=max(bx,x);ay=min(ay,q[i+1]);by=max(by,q[i+1]);
 }
 const scale=min(1040/(bx-ax),738/(by-ay),482*recipes[kind][3]);
 const x0=W*.5-(ax+bx)*scale*.5,y0=H*.50-(ay+by)*scale*.5;
 for(let i=0;i<q.length;i+=4){
   q[i]=(x0+scale*q[i])/step;q[i+1]=(y0+scale*q[i+1])/step;
 }
 depth.fill(-100);
 for(let i=0;i<f.length;i+=3)triangle(q,4*f[i],4*f[i+1],4*f[i+2]);
 ink.fill(0);
 for(let i=0;i<p.length;i+=8){
   const x=p[i]*ca+p[i+2]*sa,z=p[i+2]*ca-p[i]*sa,y=(p[i+1]-yc);
   const u=x0+x*scale,w=y0+(z*se-y*ce)*scale,d=z*ce+y*se;
   const at=floor(u/step+.5)+DW*floor(w/step+.5);
   const behind=depth[at]-d;
   if(behind>.019||u<5||u>=W-5||w<5||w>=H-5)continue;
   let power=p[i+3],size=p[i+4];
   // Edge light on the rounded windows, shadow in the seams between leaves.
   if(p[i+5]||p[i+6]||p[i+7]){
     const nx=p[i+5]*ca+p[i+7]*sa,nz=p[i+7]*ca-p[i+5]*sa,ny=p[i+6];
     const facing=ny*se+nz*ce, rim=1-abs(facing);
     const lit=max(0,(-.37*nx+.85*ny+.33*nz)*(facing>0?1:-1));
     const shine=abs(-.355*nx+(.54*ce+.763*se)*ny+(-.54*se+.763*ce)*nz);
     const spec=shine*shine*shine*shine, gloss=spec*spec*spec*spec, glint=gloss*gloss;
     power*=.196+.92*lit*lit+.92*rim*rim*rim*rim+(kind===0?1.38:.75)*glint*spec;
     if(kind===0){
       // Highlight the arched windows and keep their overlapping edges readable.
       const sheen=abs(-.31*nx+(.44*ce+.842*se)*ny+(-.44*se+.842*ce)*nz);
       const band=1-(1-sheen)*29;
       power*=.91+.72*rim**5+.32*glint+2.35*max(0,band)**3;
       if(depth[at-6*DW]>.11+d||depth[at-6]>.135+d||depth[at+6*DW]>.12+d||depth[at+6]>.13+d)power*=.48;
     }
     size*=.925+.12*lit+.19*gloss*spec*spec*spec;
     if(behind>.008)power*=.5;
     if(depth[at-DW]>.068+d||depth[at-2]>.096+d||depth[at+DW]>.083+d||depth[at+1]>.11+d)power*=.15;
     else if(depth[at-4*DW]>.118+d||depth[at-5]>.18+d||depth[at+3*DW]>.15+d||depth[at+4]>.15+d)power*=.51;
   }
   const k=power*400,rad=1.76*size,rr=rad*rad;
   for(let j=Math.ceil(w-rad);j<=w+rad;j++){
     const dy=j-w,r=rr-dy*dy;
     for(let a=Math.ceil(u-rad);a<=u+rad;a++){
       const l=r-(a-u)*(a-u);
       if(l>0)ink[j*W+a]+=k*l/rr;
     }
   }
 }
 for(let j=0;j<ink.length;j++)rgba[j]=luminance[min(1023,ink[j]|0)];
 ctx.putImageData(frame,0,0);
 // A low resolution bloom keeps separate particles visible at phone sizes.
 glow.clearRect(0,0,W/8,H/8);glow.drawImage(ctx.canvas,0,0,W/8,H/8);
 ctx.save();
 ctx.globalCompositeOperation=light?'source-over':'lighter';
 ctx.globalAlpha=light?.22:.48;ctx.drawImage(glow.canvas,0,0,W,H);
 ctx.restore()
}

let selected=0,turn=0,tilt=0,auto=0,clock=null,held=null;
const field=document.getElementById('cloud-view');
function reset(){
 turn=tilt=auto=0;clock=null;
}
let due=0;
function redraw(){
 if(!due)due=requestAnimationFrame(()=>{due=0;document.dispatchEvent(new Event('visualsettings'))})
}
function drag(dx,dy){
 const wide=field.clientWidth;
 turn+=dx*5.4/wide;
 tilt=clamp(tilt+dy*3.2/wide,.14-recipes[selected][0],1.48-recipes[selected][0]);
 redraw();
}
field.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||e.button!==0)return;
 held=e;field.setPointerCapture(e.pointerId);
});
field.addEventListener('pointermove',e=>{
 if(held&&e.pointerId===held.pointerId){
   drag(e.clientX-held.clientX,e.clientY-held.clientY);held=e
 }
});
field.addEventListener('lostpointercapture',()=>{held=null});
field.addEventListener('dblclick',()=>{reset();redraw()});
field.addEventListener('keydown',e=>{
 const dir={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];
 if(dir){e.preventDefault();drag(dir[0]*field.clientWidth*.036,dir[1]*field.clientWidth*.04)}
 if(e.key==='Home'){e.preventDefault();reset();redraw()}
});
window.haworthia={
 get selected(){return selected},
 select(i){
   if(i!==selected){cloud=null;luminance=null;selected=i}
   reset()
 },
 draw(ctx,time,light,paused){
   const dt=clock===null?0:clamp(time-clock,0,.064);
   clock=time;
   if(!held&&!paused)auto+=dt;
   const [elevation,azimuth]=recipes[selected];
   const drift=selected===3?.38*sin(auto*.21):auto*.103;
   paint(ctx,selected,azimuth+turn+drift,clamp(elevation+tilt,.14,1.48),light)
 }
};
})();
