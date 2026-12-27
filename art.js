(()=>{
const {sin,cos,PI,exp,pow,round}=Math;
function random(seed){return ()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)}
const rnd=random(827);
function panel(id,svg,col){
 $('#'+id).innerHTML='<svg aria-hidden="true" viewBox="0 0 390 150" preserveAspectRatio="xMidYMid slice" fill="none"><defs><radialGradient id="'+id+'g"><stop stop-color="'+col+'" stop-opacity=".16"/><stop offset="1" stop-color="'+col+'" stop-opacity="0"/></radialGradient></defs><ellipse cx="195" cy="83" rx="185" ry="90" fill="url(#'+id+'g)"/>'+svg+'</svg>'
}
function diagrams(){
 let w='<defs><linearGradient id="signal"><stop stop-color="#177bf5" stop-opacity="0"/><stop offset=".25" stop-color="#408aff"/><stop offset=".5" stop-color="#72eaff"/><stop offset=".75" stop-color="#4788ff"/><stop offset="1" stop-color="#225fac" stop-opacity="0"/></linearGradient></defs>';
 for(let j=-14;j<=14;j++){
   let d='';
   for(let x=0;x<=390;x+=3){
     const t=(x-194)/55,env=exp(-t*t*.3);
     const y=80+(11+31*env)*sin(t*2.1+j*.127)*env+j*.74*cos(t*.8);
     d+=(x?' L':'M')+x+' '+y.toFixed(2)
   }
   w+='<path d="'+d+'" stroke="url(#signal)" stroke-width="'+(j%7===0?1.45:.76)+'" opacity="'+(.4+.45*(1-Math.abs(j)/16))+'"/>'
 }
 for(let i=0;i<65;i++)w+='<circle cx="'+(35+rnd()*317)+'" cy="'+(20+rnd()*110)+'" r="'+(.3+rnd())+'" fill="#43caff" opacity="'+rnd()+'"/>';
 panel('r1',w,'#3c90ff');
 let layers='',planes='';
 for(let i=0;i<3;i++){
   let y=137-i*27;
   let d='M113 '+(y-32)+'l82 -32 82 32-82 32Z';
   planes+='<path d="'+d+'" fill="#5350e8" fill-opacity=".16" stroke="'+['#6369ee','#9c8ffd','#bcb4ff'][i]+'" stroke-width="1.35"/>';
   for(let j=-3;j<=3;j++)planes+='<path d="M'+(154+10.25*j)+' '+(y-48-4*j)+'l82 32m'+(-82-20.5*j)+' 0 82-32" stroke="#9693ff" stroke-opacity=".46" stroke-width=".6"/>';
   for(let j=0;j<6;j++){
     const v=[[-41,0],[-10,-12],[10,12],[41,0],[0,0],[20,-8]][j],x=195+v[0],top=y-32+v[1];
     if(i===2)layers+='<path d="M'+x+' '+top+'v54" stroke="#b6baff" stroke-dasharray="2 3" opacity=".63"/>';
     planes+='<circle fill="#dbdaff" cx="'+x+'" cy="'+top+'" r="2.4"/><circle fill="#7876ff" fill-opacity=".24" cx="'+x+'" cy="'+top+'" r="6"/>'
   }
 }
 for(const side of [-1,1])for(let j=1;j<=6;j++)layers+='<path stroke="#8a85ff" opacity=".53" stroke-dasharray="2 5" d="M'+(195+side*70)+' '+(j*9+47)+'l'+side*53+' '+(j-3.5)*13+'"/>';
 panel('r2',layers+planes,'#7569ff');
 let molecule='<defs><radialGradient id="bead" cx=".32" cy=".25" r=".8"><stop stop-color="#d7fffe"/><stop offset=".32" stop-color="#70fcea"/><stop offset="1" stop-color="#0b8e95"/></radialGradient></defs>';
 const pts=[[85,97,4],[119,62,8],[161,77,6],[191,41,9],[233,55,5],[247,101,9],[206,124,5],[169,113,4],[283,71,6],[304,108,4],[291,32,4],[145,27,4],[101,30,3],[323,66,3],[265,126,3]];
 const edges=[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,2],[5,8],[8,9],[8,10],[1,11],[1,12],[8,13],[5,14]];
 edges.forEach(([a,b])=>{molecule+='<path d="M'+pts[a].slice(0,2)+' L'+pts[b].slice(0,2)+'" stroke="#3cd6cf" opacity=".8" stroke-width="1.8"/>'});
 for(let i=0;i<45;i++)molecule+='<circle fill="#3eddcf" opacity="'+rnd()*.63+'" cx="'+(48+rnd()*294)+'" cy="'+(21+rnd()*115)+'" r="'+(rnd()*1.7)+'"/>';
 pts.forEach(([x,y,r])=>molecule+='<circle cx="'+x+'" cy="'+y+'" r="'+r*1.9+'" fill="#42e4d0" opacity=".07"/><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="url(#bead)"/>');
 panel('r3',molecule,'#28dcca')
}
diagrams();
const hero=$('#home'),box=$('#visual'),sky=$('#sky'),sc=sky.getContext('2d'),canvas=$('#statue'),ctx=canvas.getContext('2d');
const particles=Array.from({length:197},()=>[rnd(),rnd(),rnd()*.9+.24,rnd()*6.28]);
let starClock=0;
let W,H,time=0,last=0,frame,visible=true;let tx=0,ty=0,px=0,py=0;
function resize(){
 W=hero.clientWidth;H=hero.clientHeight;const d=Math.min(devicePixelRatio||1,2);
 sky.width=round(W*d);sky.height=round(H*d);sc.setTransform(d,0,0,d,0,0);
 canvas.width=1320;canvas.height=880;repaint()
}
function renderObject(mode){
 ctx.clearRect(0,0,1320,880);
 if(mode==='garden'){
   window.haworthia.draw(ctx,time,light,paused);
 }else if(mode==='stars'){
   window.drawThreeStars(ctx,starClock,0,0,light);
   showMasses(window.starState().masses)
 }
 ctx.globalAlpha=1
}
function draw(){
 sc.clearRect(0,0,W,H);
 const mode=box.dataset.mode;
 if(mode!=='cat')renderObject(mode);
 px+=.07*(tx-px);py+=.07*(ty-py);
 for(let i=0;i<particles.length;i++){
   const [u,v,size,phi]=particles[i];
   if(W<760&&i>93)break;
   const x=u*W+cos(phi+time*.23)*6+px*size*14,y=v*H+sin(phi+time*.29)*7+py*size*14;
   const k=(W<760?y/H:x/W);
   sc.globalAlpha=(.3+.65*k)*(.48+.37*cos(time*.74+phi))*(light?.58:1);
   sc.fillStyle=light?'#0871bd':'#70caff';
   if(i%19===0&&k>.47){sc.fillRect(x-4,y,9,1);sc.fillRect(x,y-4,1,9)}
   else{sc.beginPath();sc.arc(x,y,size,0,2*PI);sc.fill()}
 }
 const waveHeight=H*(W<760?.08:.13);
 for(let n=0;n<13;n++){
   sc.beginPath();
   for(let x=0;x<=W+5;x+=5){
     const u=x/W,f=sin(9*u+time*.17+n*.14);
     const y=H-waveHeight*(.2+.21*f+.17*sin(15*u+time*.26-n*.11)+.65*pow(u,4)+.34*cos(3.4*u+n*.15));
     sc.lineTo(x,y)
   }
   sc.strokeStyle=light?'#4485d7':'#328eff';sc.globalAlpha=.1-.005*n;sc.lineWidth=.83;sc.stroke()
 }
 sc.globalAlpha=1
}
function run(now){
 if(paused||!visible||document.hidden)return;
 if(now-last>32){const dt=Math.min(60,now-last)*.001;time+=dt;if(box.dataset.mode==='stars')starClock+=dt;last=now;draw()}
 frame=requestAnimationFrame(run)
}
function repaint(){cancelAnimationFrame(frame);last=performance.now();if(!visible||document.hidden)return;draw();if(!paused)frame=requestAnimationFrame(run)}
hero.addEventListener('pointermove',e=>{if(paused||e.pointerType==='touch')return;tx=(e.clientX/W-.5)*2;ty=((e.clientY-hero.getBoundingClientRect().top)/H-.5)*2});
hero.addEventListener('pointerleave',()=>{tx=0;ty=0});
document.addEventListener('visualsettings',repaint);
document.addEventListener('visibilitychange',repaint);
new IntersectionObserver(([e])=>{visible=e.isIntersecting;repaint()}).observe(hero);
new ResizeObserver(resize).observe(hero);resize()
})();
