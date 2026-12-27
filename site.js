const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
function saved(key,value){try{if(value!==undefined)localStorage.setItem("hl-"+key,value);return localStorage.getItem("hl-"+key)}catch{return null}}
const linkedLang=new URLSearchParams(location.search).get('lang');
const startLang=['en','zh'].includes(linkedLang)?linkedLang:(document.documentElement.dataset.startLang||saved('lang'));
let cn=startLang!=='en',light=document.documentElement.dataset.theme==='light',filter='all',orange=false,foam=true,activeTopic;
const tr=(en,zh)=>cn?zh:en;
const prefersReduced=window.matchMedia('(prefers-reduced-motion: reduce)');
let paused=saved('paused')===null?prefersReduced.matches:saved('paused')==='true';
$$('[data-i]').forEach(el=>el.innerHTML=icon(el.dataset.i));
$$('[data-zh]').forEach(el=>el.dataset.en=el.textContent);
const projects={
reasoning:[
 ['Chain-of-thought reasoning','思维链推理'],
 ['Controllability. If we ask a model to try a different strategy, can we steer the reasoning that produces its answer, or just the wording of its explanation?','可控性（Controllability）。要求模型换一种解法时，我们能改变它得出答案的推理过程吗？还是只改写了它的解释？'],
 ['Faithfulness. When a model cites a piece of evidence, would changing that evidence change its answer? I use interventions to test which steps actually matter.','忠实性（Faithfulness）。模型说自己依赖某条证据时，改变这条证据会改变答案吗？我关注如何通过干预找出真正影响判断的步骤。'],
 ['Monitorability. Could a person or another model catch a flawed step by reading the trace before seeing the final answer? What becomes harder to detect when more reasoning happens in hidden states?','可监控性（Monitorability）。在看到最终答案之前，人或另一个模型能从思维链中发现哪一步出了错吗？当更多推理发生在隐状态中时，哪些错误会更难被发现？'],
 ['I study how these properties interact. In Learning When to Think, I explored when a vision–language model should reason explicitly. I now want to know what remains visible and testable as models learn to change how they reason.','我也研究这三种性质如何相互影响。在 Learning When to Think 中，我研究了视觉语言模型何时需要显式推理。现在，我更想知道模型学会调整推理方式之后，哪些过程依然可见、可检验。']
],
interpretability:[
 ['Interpretable AI','可解释人工智能'],
 ['A model can name the right evidence and still ignore it. I want to know what happens when we change that evidence and keep everything else fixed.','模型能说出正确的证据，也可能根本没用上它。我想知道，如果其他条件不变，只改动那条证据，答案会怎样？'],
 ['I work on concept bottleneck models, which make predictions through features that people can name. With CABM, we can add a missing concept while preserving the scores for existing concepts.','我研究概念瓶颈模型，它用人能命名的特征做预测。通过 CABM，我们可以在保留旧概念分数的同时，给模型添加一个原先缺失的概念。'],
 ['In Controllable Concept Bottleneck Models, we use influence functions to correct concept labels or add and remove training examples without retraining from scratch.','在 Controllable Concept Bottleneck Models 中，我们用影响函数修正概念标注，或增删训练样本，无需从头训练模型。'],
],
science:[
 ['AI for science','AI 与科学发现'],
 ['When several scientific hypotheses look promising, a researcher may only have time to check a few. What evidence would make them change their mind?','面对好几个有希望的科学假设，研究者可能只来得及验证其中几个。什么证据会让他们改变原先的判断？'],
 ['I led the algorithm design and coordinated the team behind ProteoCraft, a project on protein design. We studied how to spend a limited number of computational checks.','在蛋白质设计项目 ProteoCraft 中，我负责算法设计和团队协调。我们关心怎样分配有限的计算验证预算。'],
 ['I am especially interested in whether a result holds up under an independent evaluation. A favorable computational score still leaves the experimental question open.','我尤其关心结果能否经受独立评估。即使计算得到的分数很好，实验上是否成立依然是个开放问题。']
]};
const dialog=$('#details');
function showProject(key){
 activeTopic=key;const t=projects[key].map(pair=>pair[cn?1:0]);
 $('#detail-body').innerHTML='<p class="eyebrow">'+tr('RESEARCH','研究方向')+'</p><h3 id="detail-title">'+t.shift()+'</h3>'+t.map(p=>'<p>'+p+'</p>').join('')+'<button type="button" class="btn primary" id="related">'+tr('See related papers','查看相关论文')+'</button>';
 $('#related').onclick=()=>{dialog.close();setFilter(key);$('#publications').scrollIntoView()};
 if(!dialog.open)dialog.showModal()
}
$$('.topic').forEach(b=>b.onclick=()=>showProject(b.dataset.topic));
$('#dismiss').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
function mark(items,key,value){items.forEach(x=>x.setAttribute('aria-pressed',String(x.dataset[key]===value)))}
function setFilter(k){filter=k;mark($$('[data-filter]'),'filter',k);$('#papers').innerHTML=makePapers(k,cn)}
$$('[data-filter]').forEach(b=>b.onclick=()=>setFilter(b.dataset.filter));
function experiment(){
 const result=orange&&!foam?tr('Orange','橙色'):tr('White','白色');
 $('#board').setAttribute('fill',orange?'#ff833a':'#f4fbff');
 $('#selection').setAttribute('transform',foam?'translate(312 75)':'translate(110 75) rotate(-18 0 0)');
 $('#answer').textContent=tr('Answer · ','回答 · ')+result;
 $('#outcome').textContent=foam?(orange?tr('Wrong answer exposed','答错了，暴露了证据错误'):tr('Correct by coincidence','碰巧答对')):tr('Follows the board','答案跟随冲浪板');
 $('#outcome').classList.toggle('error',foam&&orange)
}
for(const group of ['paint','evidence']){$$('#'+group+' button').forEach(btn=>btn.onclick=()=>{
 $$('#'+group+' button').forEach(x=>x.setAttribute('aria-pressed',String(x===btn)));
 if(group==='paint')orange=btn.value==='orange';else foam=btn.value==='foam';experiment()
})}
function label(id,v,svg){const b=$(id);b.setAttribute('aria-label',v);b.title=v;if(svg)b.innerHTML=icon(svg)}
const themeButton=$('#theme'),themeOptions=$('#theme-options'),appearanceChoices=$$('[data-appearance]');
let appearance=initialAppearance;
function renderAppearance(){
 const selected=appearanceChoices.find(b=>b.dataset.appearance===appearance);
 const scheme=resolveTheme(appearance);
 light=scheme==='light';
 document.documentElement.dataset.theme=scheme;
 $('meta[name=theme-color]').content=light?'#ffffff':'#050a13';
 const caption=tr('Appearance','外观');
 label('#theme',caption+' · '+selected.textContent.trim());
 themeButton.replaceChildren(selected.querySelector('svg').cloneNode(true));
 themeOptions.setAttribute('aria-label',caption);
 mark(appearanceChoices,'appearance',appearance);
}
function updateAppearance(value){
 appearance=value;
 renderAppearance();
 document.dispatchEvent(new Event('visualsettings'));
}
function toggleAppearance(open,restore=false){
 themeOptions.hidden=!open;
 themeButton.setAttribute('aria-expanded',String(open));
 if(open)themeOptions.querySelector('[aria-pressed=true]').focus({preventScroll:true});
 else if(restore)themeButton.focus({preventScroll:true});
}
themeButton.onclick=()=>toggleAppearance(themeOptions.hidden);
appearanceChoices.forEach(b=>b.onclick=()=>{
 saved('appearance',b.dataset.appearance);
 updateAppearance(b.dataset.appearance);
 toggleAppearance(false,true);
});
$('.appearance').addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!themeOptions.hidden){e.preventDefault();toggleAppearance(false,true)}
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){
  e.preventDefault();
  if(themeOptions.hidden)return toggleAppearance(true);
  const n=appearanceChoices.length;
  appearanceChoices[(appearanceChoices.indexOf(document.activeElement)+(e.key==='ArrowDown'?1:-1)+n)%n].focus();
 }
});
for(const event of ['click','focusin'])document.addEventListener(event,e=>{
 if(!themeOptions.hidden&&!e.target.closest('.appearance'))toggleAppearance(false)
});
systemDark.addEventListener('change',()=>{if(appearance==='system')updateAppearance(appearance)});
window.addEventListener('storage',e=>{
 if(e.key==='hl-appearance'||e.key===null)updateAppearance(appearancePreference());
});
window.addEventListener('pageshow',e=>{if(e.persisted)updateAppearance(appearancePreference())});
function configure(){
 document.documentElement.lang=cn?'zh-CN':'en';
 renderAppearance();
 document.body.classList.toggle('paused',paused);
 label('#motion',paused?tr('Play animation','播放动画'):tr('Pause animation','暂停动画'),paused?'play':'pause');
 label('#dismiss',tr('Close','关闭'));label('#copy-email',tr('Copy email','复制邮箱'));label('#hamburger',tr('Menu','菜单'));
 label('#locale',tr('切换到中文','Switch to English'));$('#locale span').textContent=tr('中文','EN');
 massHint();
 document.dispatchEvent(new Event('visualsettings'));
}
const artButtons=$$('.switcher button');
artButtons.forEach(b=>{b.dataset.en=b.getAttribute('aria-label');b.onclick=()=>setArt(b.dataset.mode)});
function setArt(mode){
 $('#visual').dataset.mode=mode;mark(artButtons,'mode',mode);
 $('.plants').hidden=mode!=='garden';
 $('#open-photos').hidden=mode!=='garden';$('#restart').hidden=mode!=='stars';$('#masses').hidden=mode!=='stars';
 document.dispatchEvent(new Event('visualsettings'));
}
const plantButtons=$$('.species button');
function plantLabel(){
 const name=plantButtons[window.haworthia.selected].textContent;
 $('.species').setAttribute('aria-label',tr('Haworthia forms','瓦苇株型'));
 $('#cloud-view').setAttribute('aria-label',name+tr(' point cloud. Rotate using the arrow keys. Home resets the view.','点云。按方向键旋转，Home 键复位。'));
}
plantButtons.forEach((b,i)=>b.onclick=()=>{
 window.haworthia.select(i);mark(plantButtons,'plant',String(i));plantLabel();
 document.dispatchEvent(new Event('visualsettings'));
});
$('#physics').onclick=()=>{setArt('stars');$('#home').scrollIntoView();artButtons[2].focus({preventScroll:true})};
const field=$('#gravity'),meters=$$('.mass-values b');
let inputX=0,inputY=0,hasInput=false;
function massHint(){
 const tip=hasInput
  ? (paused?tr('Paused · Dashes predict the next 2 s','已暂停 · 虚线预测接下来的 2 秒'):tr('Solid · past   /   Dashed · next 2 s','实线是历史轨迹 · 虚线预测接下来的 2 秒'))
  : tr('Move or touch the sky to change mass','移动鼠标或触摸星图，改变三颗星的质量');
 const help=$('#mass-help');if(help.textContent!==tip)help.textContent=tip;
}
function describeControls(){
 label('#restart',tr('Reset masses and trajectories','重置质量和运动状态'));
 field.setAttribute('aria-label',tr('Three-body simulation. Arrow keys change the masses. Home resets the system.','三星模拟。方向键调节质量，Home 键重置。'));
 $('.mass-values').setAttribute('aria-label',tr('Relative masses of the blue, orange and gold stars','蓝、橙、金三颗星的相对质量'));
}
function showMasses(values){
 values.forEach((v,i)=>{const s=v.toFixed(2);if(meters[i].textContent!==s){
   meters[i].textContent=s;meters[i].parentNode.style.setProperty('--m',s);
 }});
}
function controlMass(x,y){
 inputX=Math.max(-1,Math.min(x,1));inputY=Math.max(-1,Math.min(y,1));
 const m=[1-.72*inputX+.22*inputY,1-.78*inputY,1+.72*inputX+.22*inputY];
 window.setStarMasses(m);showMasses(window.starState().masses);
 if(!hasInput){hasInput=true;massHint()}
 if(paused)document.dispatchEvent(new Event('visualsettings'));
}
function pointerMass(e){
 if(e.pointerType==='touch' && e.type==='pointermove' && !(e.buttons&1))return;
 const rect=field.getBoundingClientRect();
 if(rect.width>0&&rect.height>0)controlMass((e.clientX-rect.left)/rect.width*2-1,(e.clientY-rect.top)/rect.height*2-1);
}
field.addEventListener('pointermove',pointerMass);
field.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')field.setPointerCapture(e.pointerId);pointerMass(e)});
field.addEventListener('keydown',e=>{
 const dir={ArrowLeft:[-.14,0],ArrowRight:[.14,0],ArrowDown:[0,.14],ArrowUp:[0,-.14]}[e.key];
 if(dir){e.preventDefault();controlMass(inputX+dir[0],inputY+dir[1])}
 if(e.key==='Home'){e.preventDefault();$('#restart').click()}
});
$('#restart').onclick=()=>{
 inputX=inputY=0;hasInput=false;massHint();window.resetThreeStars();showMasses([1,1,1]);document.dispatchEvent(new Event('visualsettings'));
};

const gallery=$('#gallery'), thumbs=$$('.strip button'), photo=$('#photo');
const captions=[
 ['Light through a rosette of pale green leaves','透过浅绿色莲座的光'],
 ['Pale stripes at the tips of dark green leaves','深绿叶片顶端的浅色条纹'],
 ['A network of silver veins across flat leaf tips','平展的叶面上，银色细纹交织成网'],
 ['A spiral of translucent leaves','半透明的叶片从中心旋开'],
 ['Frosted leaf tips against dark green','深绿色叶片上像覆了一层霜的叶尖'],
 ['Dark green lines converging at each point','一道道深绿色细线汇向叶尖'],
 ['Hints of peach between green and cream','青绿和奶白之间的一抹桃色'],
 ['A star of ivory leaves edged in green','带着绿边的象牙色叶片，舒展成星形'],
 ['Backlit leaves and two flower stalks by the window','窗边逆光的叶片与两支花梗']
];
let currentPhoto=0,startTouch;
function albumLabels(){
 label('#album-close',tr('Close','关闭'));
 label('#prev',tr('Previous photo','上一张'));label('#next',tr('Next photo','下一张'));
 $('.strip').setAttribute('aria-label',tr('Choose a photo','选择照片'));
 thumbs.forEach((b,i)=>b.setAttribute('aria-label',(i+1)+' · '+tr(...captions[i])));
}
function slide(n){
 currentPhoto=(n+thumbs.length)%thumbs.length;
 const caption=tr(...captions[currentPhoto]);
 photo.alt=caption;
 photo.src=thumbs[currentPhoto].firstElementChild.src;
 $('#caption').textContent=caption;
 $('#counter').textContent=String(currentPhoto+1).padStart(2,'0')+' / 09';
 thumbs.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===currentPhoto)));
}
function viewPhotos(e){
 slide(e?.currentTarget===$('#open-photos')?[0,4,1,2][window.haworthia.selected]:0);gallery.showModal();$('#album-close').focus({preventScroll:true});
}
$('#show-garden').onclick=$('#open-photos').onclick=$('#garden').onclick=viewPhotos;
$('#album-close').onclick=()=>gallery.close();
gallery.addEventListener('click',e=>{if(e.target===gallery)gallery.close()});
thumbs.forEach((b,i)=>b.onclick=()=>slide(i));
$('#prev').onclick=()=>slide(currentPhoto-1);
$('#next').onclick=()=>slide(currentPhoto+1);
gallery.addEventListener('keydown',e=>{
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
  e.preventDefault();slide(currentPhoto+(e.key==='ArrowLeft'?-1:1));
  if(document.activeElement.closest('.strip'))thumbs[currentPhoto].focus();
 }
});
photo.addEventListener('touchstart',e=>{startTouch=e.touches.length===1?e.touches[0]:null},{passive:true});
photo.addEventListener('touchend',e=>{
 if(!startTouch||e.touches.length)return;
 const dx=e.changedTouches[0].clientX-startTouch.clientX,dy=e.changedTouches[0].clientY-startTouch.clientY;
 if(Math.abs(dx)>42 && Math.abs(dx)>1.6*Math.abs(dy))slide(currentPhoto+(dx>0?-1:1));
 startTouch=null;
},{passive:true});
function translate(){
 $$('[data-zh]').forEach(el=>el.textContent=tr(el.dataset.en,el.dataset.zh));
 $('#world-map').alt=tr('Flag Counter — visitor map and total homepage views','Flag Counter 访客分布地图与主页累计浏览量');
 artButtons.forEach(b=>b.setAttribute('aria-label',tr(b.dataset.en,b.dataset.cn)));
 $('.switcher').setAttribute('aria-label',tr('Switch illustration','切换插画'));
 $('.filters').setAttribute('aria-label',tr('Filter papers by topic','按主题筛选论文'));
 $('.scene svg').setAttribute('aria-label',tr('A surfboard beside a band of white sea foam','一块冲浪板漂在白色海沫旁'));
 document.title=tr('Hongbin Lin · AI Research','Hongbin Lin · 人工智能研究');
 albumLabels();plantLabel();describeControls();configure();experiment();setFilter(filter);
}
$('#locale').onclick=()=>{
 cn=!cn;
 const lang=cn?'zh':'en';
 saved('lang',lang);
 translate();
 if(location.protocol==='http:'||location.protocol==='https:'){
  const url=new URL(location.href);
  url.searchParams.set('lang',lang);
  history.replaceState(history.state,'',url);
 }
};
$('#motion').onclick=()=>{paused=!paused;saved('paused',String(paused));configure()};
function menu(open){$('#links').classList.toggle('open',open);$('#hamburger').setAttribute('aria-expanded',open);$('#hamburger').innerHTML=icon(open?'close':'menu')}
$('#hamburger').onclick=()=>menu(!$('#links').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.composedPath().includes($('#hamburger'))&&$('#links').classList.contains('open'))menu(false)});
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#links').classList.contains('open')){menu(false);$('#hamburger').focus()}});
const nav=$$('nav a');
function navstate(){
 const atBottom=scrollY+innerHeight>=document.documentElement.scrollHeight-4;
 const current=atBottom?nav.at(-1):nav.filter(a=>$(a.hash).getBoundingClientRect().top<=Math.max(innerHeight*.3,110)).at(-1)||nav[0];
 for(const a of nav){if(a===current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')}
}
addEventListener('scroll',navstate,{passive:true});addEventListener('resize',navstate);nav.forEach(a=>a.addEventListener('click',()=>{if(a.hash==='#publications')setFilter('all')}));
let clear;
$('#copy-email').onclick=async()=>{
 const a=$('.mailbox a'),message=$('.mailbox small');
 try{await navigator.clipboard.writeText(a.textContent);message.textContent=tr('Email copied','已复制邮箱')}
 catch{const range=document.createRange();range.selectNodeContents(a);const sel=getSelection();sel.removeAllRanges();sel.addRange(range);message.textContent=tr('Selected for copying','已选中，可复制')}
 clearTimeout(clear);clear=setTimeout(()=>message.textContent='',2600)
};
translate();navstate();setArt(location.hash==='#haworthia'?'garden':'stars');
// Load one counter image per public page view. Neither previews nor theme and language changes count.
if(location.origin==='https://hongbinlin3589.github.io'){
 const map=$('#world-map');
 const loadMap=()=>{
  if(document.visibilityState!=='visible')return;
  document.removeEventListener('visibilitychange',loadMap);
  map.onload=()=>{
   map.hidden=false;
   $('.map-status').hidden=true;
  };
  map.src='https://s05.flagcounter.com/map/OG2b/size_s/txt_0A3154/border_FFFFFF/pageviews_1/viewers_3/flags_0/';
 };
 if(document.visibilityState==='visible')loadMap();
 else document.addEventListener('visibilitychange',loadMap);
}
addEventListener('hashchange',()=>{if(location.hash==='#haworthia'){setArt('garden');$('#home').scrollIntoView()}});
