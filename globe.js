// Orthographic sphere. Land scanlines and region label points derived from
// Natural Earth (public domain), https://www.naturalearthdata.com/.
(()=>{
'use strict';
const canvas=$('#earth'),surface=$('.globe-surface'),tag=$('.earth-tag'),locations=$('#visit-places');
const ctx=canvas.getContext('2d');
const api='https://lin-homepage-views.unhurriedyak10.chatgpt.site/v1/views';
const rows=[[4,0,4],[9,0,8],[16,0,16],[22,0,21],[28,0,2,3,28],[35,0,1,2,34],[41,3,40],[47,3,15,16,44],[53,3,16,21,50],[59,5,17,20,22,24,55],[66,3,4,5,19,24,25,26,63],[72,4,21,26,27,28,68],[78,7,22,33,74],[84,7,25,36,80],[90,10,18,20,29,41,86],[96,15,16,20,31,43,92],[102,22,23,32,34,47,99],[108,23,24,31,35,50,74,75,105],[114,34,37,58,79,80,110],[120,37,39,70,82,84,113],[126,39,40,77,87,90,116],[132,82,88,89,90,95,119],[138,43,44,88,91,108,110,111,114,116,121],[143,45,46],[149,48,49],[155],[160],[166],[171],[177],[182],[187],[193],[198,60,61],[203,61,64],[208,61,64],[213,62,66],[218,63,67],[223,65,69],[228,66,71,157,158],[232,67,73],[237,69,74],[242,71,76,233,236],[246,72,78,237,239],[250,74,80,242,245],[255,74,81,230,232,248,250],[259,76,83,234,236,253,255],[263,77,85,259,260],[267,79,87,263,265],[271,80,90,266,269],[275,81,94,245,252,271,272,273,274],[279,82,95,247,255,274,275],[283,84,96,251,260,278,279],[286,85,96,97,99,158,159,235,237,250,251,252,262],[290,87,102,160,166,238,245,254,255,256,267],[293,88,103,161,169,240,248,255,270],[297,89,106,163,173,244,256,257,275],[300,90,107,164,175,245,277],[303,91,110,166,178,248,281],[306,92,111,166,180,250,283],[309,94,113,168,182,252,286],[312,94,113,169,184,254,288],[315,96,115,170,186,197,198,257,291],[317,96,117,171,189,197,200,258,292],[320,97,121,173,192,199,202,261,294],[322,98,123,173,192,199,203,262,294,309,310],[324,99,125,174,194,201,205,266,296,310,311],[327,99,126,175,195,203,207,271,298],[329,100,128,176,197,205,209,275,299],[331,100,129,176,199,205,210,277,299,328,329],[333,100,130,177,202,207,212,280,295,297,301],[334,98,130,177,204,209,213,282,294,298,301],[336,97,132,179,206,212,215,285,294,300,304],[338,97,132,180,207,214,216,287,288,290,296,301,303],[339,97,133,182,208,292,298,303,305],[341,97,134,183,208,296,297,304,306],[342,97,136,184,209],[343,96,137,184,209,285,286,289,290,312,314],[344,97,138,184,210,284,285,287,289,291,293,306,309,312,314],[345,96,139,184,210,277,282,304,310,311,314,324,325],[346,96,139,185,211,274,277,279,280,306,314,322,324],[346,95,139,184,210,273,274,305,313,315,318,321,322],[347,95,137,185,211,273,276,289,290,305,314],[347,95,136,183,211,271,275,283,285,288,289,290,291,301,312],[348,97,133,183,213,272,276,281,287,289,292,302,304,306,310],[348,95,130,182,214,271,275,280,286,289,292,301,303],[348,96,127,183,215,271,274,279,288,302,303],[348,96,125,183,215,269,273,279,287,290,294,297,298],[348,98,126,183,217,269,273,274,275,280,288,297,298],[348,98,124,183,218,268,270,272,274,281,287],[347,99,124,183,219,267,269,271,273,283,287],[347,98,123,165,167,178,219,265,267,270,273,283,287],[346,99,121,163,173,178,220,269,272,284,287,293,294],[346,98,117,162,220,249,251,268,270,292,293],[345,94,96,97,116,160,220,249,251,268,269,290,294],[344,92,95,96,97,98,113,159,220,245,246,248,249,265,267,291,292],[343,90,93,99,103,104,113,158,220,244,247,265,266,272,273,284,285,288,289],[342,89,91,99,102,103,106,112,113,156,212,215,219,243,246,264,265,269,273,286,288],[341,88,91,102,103,155,211,218,219,242,246,264,265,268,274],[339,86,90,153,209,210,211,239,245,262,263,264,272,285,286],[338,83,91,153,208,210,214,239,244,261,272,282,285],[336,81,90,152,205,207,215,237,242,259,269,280,281],[334,76,78,80,85,152,203,207,215,235,242,254,256,258,267,278,280],[333,73,84,151,202,205,217,234,242,253,265,277,279],[331,71,84,94,95,97,98,99,100,104,105,151,201,204,217,233,242,252,263,276,278],[329,21,22,68,76,81,84,97,101,149,198,202,217,231,241,250,261,263,265],[327,68,76,81,84,93,96,149,197,200,216,230,242,248,260],[324,67,74,81,83,91,93,146,195,197,215,225,240,244,258,260,261],[322,66,74,85,86,88,91,146,194,196,214,223,242,243,262],[320,65,73,145,191,194,212,221,263,266,267],[317,60,61,64,72,145,190,191,204,206,209,218,263,265,266],[315,59,60,62,72,86,87,144,187,189,202,205,206,209,214,215,261],[312,58,59,61,72,85,87,144,185,188,200,206,260],[309,56,58,59,70,83,85,143,183,185,196,199,258],[306,56,57,58,71,83,85,143,182,183,194,196,256],[303,54,55,56,71,74,76,81,83,143,192,193,254],[300,53,54,56,82,142,165,166,251],[297,52,53,54,81,140,161,164,170,173,174,177,249,255,256],[293,51,81,139,158,163,165,175,245,252,254],[290,49,81,138,153,173,242,251,253],[286,47,82,138,151,172,238,243,244,248,253],[283,46,81,136,137,140,150,169,235,240,243,248,252],[279,45,81,135,138,142,148,156,157,161,166,167,234,237,240,245,249],[275,43,79,130,137,147,149,153,155,158,175,178,228,233,236,243,245],[271,42,79,128,136,147,148,151,153,156,172,176,224,230,232,241,242],[267,41,78,126,133,139,140,148,150,153,170,173,222,223,228,237,238],[263,41,79,125,132,137,138,142,144,146,149,150,152,153,168,171,226,234,235],[259,40,78,123,131,135,136,138,141,143,149,153,155,159,164,168,222,230,231],[255,39,77,121,130,135,137,140,147,157,161,164,221,227,230],[250,38,77,79,80,124,130,131,133,135,144,152,157,160,219,223,225],[246,38,77,79,81,122,131,132,143,146,147,148,155,158,216],[242,37,78,79,80,120,141,143,144,146,153,156,213],[237,37,76,83,84,117,143,144,210,212,213],[232,35,36,37,74,77,81,113,206],[228,34,35,36,71,72,73,74,75,77,80,113,203,204,206],[223,32,70,72,73,75,76,107,108,112,198,199,200],[218,32,74,106,110,111,194,195,196],[213,30,58,59,73,100,102,103,107,108,191,198,200],[208,27,28,29,57,58,72,99,100,101,104,107,187,194,196],[203,27,55,56,69,96,98,99,101,106,107,110,178,189,191],[198,9,10,27,52,56,66,96,98,105,106,111,174,184,188],[193,10,11,25,49,55,63,93,95,100,102,103,105,107,170,180,183],[187,11,12,13,14,24,45,54,61,90,92,100,102,106,166,175,178],[182,11,13,21,43,51,56,57,59,88,89,94,95,96,99,102,162,171,173],[177,9,13,14,15,20,42,50,54,56,57,91,97,101,162,163,165,167,169],[171,6,15,16,40,48,52,63,64,87,94,95,159,162,166],[166,6,40,47,50,60,63,85,91,93,156,157,158,159,163],[160,6,38,42,43,48,50,57,60,82,87,89,159],[155,8,38,42,43,47,50,55,60,69,70,81,86,87,154],[149,2,3,5,40,42,47,52,57,65,68,78,83,84,88,89,90,91,148],[143,0,4,5,38,42,44,45,47,50,56,62,66,76,80,81,85,87,143],[138,0,1,2,3,6,37,40,45,48,55,74,81,82,84,86,96,97,137],[132,0,1,6,24,25,36,39,42,46,54,71,81,82,83,84,93,94,132],[126,4,22,23,24,26,27,29,32,33,34,36,39,45,53,68,76,81,82,84,86,87,88,89,125],[120,6,13,16,19,21,26,27,29,31,33,34,37,42,52,66,70,82,84,85,113,117,119],[114,6,8,19,24,26,27,28,34,40,50,64,66,73,75,78,79,80,107],[108,16,21,22,23,24,25,27,32,37,47,69,71,75,93,96,99],[102,15,18,22,24,25,29,35,44,65,66,70,71,73,87],[96,15,17,23,24,33,42,62,63,71,78],[90,16,18,19,25,30,39,58,60,66,73,79,82],[84,13,14,15,17,18,19,20,21,28,37,56,58,65,69,74,75],[78,12,13,19,21,23,34,60,61],[72,16,17,19,32,39,41],[66,13,14,15,19,20,29,35,36,50,51],[59,14,26,32,34,45,46],[53,13,16,17,24],[47,12,15,17,20],[41,15,17],[35],[28],[22],[16],[9],[4]];
const centers={"AD":[1.54,42.55],"AE":[54.55,23.47],"AF":[66.5,34.16],"AG":[-61.77,17.08],"AI":[-63.03,18.24],"AL":[20.11,40.65],"AM":[44.8,40.46],"AO":[17.98,-12.18],"AQ":[35.89,-79.84],"AR":[-64.17,-33.5],"AS":[-170.75,-14.33],"AT":[14.13,47.52],"AU":[134.05,-24.13],"AW":[-69.97,12.52],"AX":[19.87,60.16],"AZ":[47.21,40.4],"BA":[18.07,44.09],"BB":[-59.57,13.16],"BD":[89.68,24.21],"BE":[4.8,50.79],"BF":[-1.36,12.67],"BG":[25.16,42.51],"BH":[50.55,26.06],"BI":[29.92,-3.33],"BJ":[2.35,10.32],"BL":[-62.83,17.9],"BM":[-64.76,32.3],"BN":[114.55,4.45],"BO":[-64.59,-16.67],"BQ":[-68.3,12.23],"BR":[-49.56,-12.1],"BS":[-77.15,26.4],"BT":[90.04,27.54],"BV":[3.41,-54.42],"BW":[24.18,-22.1],"BY":[28.42,53.82],"BZ":[-88.71,17.2],"CA":[-101.91,60.32],"CC":[96.83,-12.16],"CD":[23.46,-1.86],"CF":[20.91,6.99],"CG":[15.9,0.14],"CH":[7.46,46.72],"CI":[-5.57,7.49],"CK":[-159.79,-21.22],"CL":[-72.32,-38.15],"CM":[12.47,4.59],"CN":[106.34,32.5],"CO":[-73.17,3.37],"CR":[-84.08,10.07],"CU":[-77.98,21.33],"CV":[-23.64,15.07],"CW":[-68.92,12.15],"CX":[105.67,-10.49],"CY":[33.08,34.91],"CZ":[15.38,49.88],"DE":[9.68,50.96],"DJ":[42.5,11.98],"DK":[9.02,55.97],"DM":[-61.34,15.46],"DO":[-70.65,19.1],"DZ":[2.81,27.4],"EC":[-78.19,-1.26],"EE":[25.87,58.72],"EG":[29.45,26.19],"EH":[-12.63,23.97],"ER":[38.29,15.79],"ES":[-3.46,40.09],"ET":[39.09,8.03],"FI":[27.28,63.25],"FJ":[177.98,-17.83],"FK":[-58.74,-51.61],"FM":[158.23,6.89],"FO":[-7.06,62.19],"FR":[2.55,46.7],"GA":[11.84,-0.44],"GB":[-2.12,54.4],"GD":[-61.68,12.11],"GE":[43.74,41.87],"GF":[-53.07,4],"GG":[-2.56,49.46],"GH":[-1.04,7.72],"GI":[-5.35,36.13],"GL":[-39.34,74.32],"GM":[-15,13.64],"GN":[-10.02,10.62],"GP":[-61.43,16.3],"GQ":[10.46,1.56],"GR":[21.73,39.49],"GS":[-36.5,-54.38],"GT":[-90.5,14.98],"GU":[144.7,13.35],"GW":[-14.52,12.16],"GY":[-58.94,5.12],"HK":[114.1,22.45],"HM":[73.51,-53.1],"HN":[-86.89,14.79],"HR":[16.37,45.81],"HT":[-72.22,19.26],"HU":[19.45,47.09],"ID":[101.89,-0.95],"IE":[-7.8,53.08],"IL":[34.85,30.91],"IM":[-4.53,54.22],"IN":[79.36,22.69],"IO":[71.35,-6.19],"IQ":[43.26,33.09],"IR":[54.93,32.17],"IS":[-18.67,64.78],"IT":[11.08,44.73],"JE":[-2.09,49.22],"JM":[-77.32,18.14],"JO":[36.38,30.81],"JP":[138.44,36.14],"KE":[37.91,0.55],"KG":[74.53,41.67],"KH":[104.5,12.65],"KI":[-157.38,1.82],"KM":[43.32,-11.73],"KN":[-62.76,17.34],"KP":[126.44,39.89],"KR":[128.13,36.38],"KW":[47.31,29.41],"KY":[-81.24,19.32],"KZ":[68.69,49.05],"LA":[102.53,19.43],"LB":[35.99,34.13],"LC":[-60.98,13.89],"LI":[9.56,47.11],"LK":[80.7,7.58],"LR":[-9.46,6.45],"LS":[28.25,-29.48],"LT":[24.09,55.1],"LU":[6.08,49.73],"LV":[25.46,57.07],"LY":[18.01,26.64],"MA":[-7.19,31.65],"MC":[7.4,43.74],"MD":[28.49,47.43],"ME":[19.14,42.8],"MF":[-63.05,18.08],"MG":[46.7,-18.63],"MH":[171.19,7.08],"MK":[21.56,41.56],"ML":[-2.04,18.69],"MM":[95.8,21.57],"MN":[104.15,46],"MO":[113.56,22.13],"MP":[145.73,15.19],"MQ":[-61.06,14.71],"MR":[-9.74,19.59],"MS":[-62.19,16.74],"MT":[14.43,35.89],"MU":[57.57,-20.3],"MV":[73.51,4.17],"MW":[33.61,-13.39],"MX":[-102.29,23.92],"MY":[113.84,2.53],"MZ":[37.84,-13.94],"NA":[17.11,-20.58],"NC":[165.08,-21.06],"NE":[9.5,17.45],"NF":[167.95,-29.03],"NG":[7.5,9.44],"NI":[-85.07,12.67],"NL":[5.61,52.42],"NO":[9.68,61.36],"NP":[83.64,28.3],"NR":[166.93,-0.52],"NU":[-169.86,-19.05],"NZ":[171.23,-43.7],"OM":[57.34,22.12],"PA":[-80.35,8.72],"PE":[-72.9,-12.98],"PF":[-149.46,-17.63],"PG":[143.91,-5.7],"PH":[122.47,11.2],"PK":[68.55,29.33],"PL":[19.49,51.99],"PM":[-56.33,47.04],"PN":[-128.32,-24.36],"PR":[-66.48,18.23],"PS":[35.29,32.05],"PT":[-8.27,39.61],"PW":[134.58,7.52],"PY":[-60.15,-21.67],"QA":[51.14,25.24],"RE":[55.54,-21.11],"RO":[24.97,45.73],"RS":[20.79,44.19],"RU":[44.69,58.25],"RW":[30.1,-1.9],"SA":[44.7,23.81],"SB":[159.17,-8.03],"SC":[55.48,-4.68],"SD":[29.26,16.33],"SE":[19.02,65.86],"SG":[103.82,1.37],"SH":[-5.71,-15.95],"SI":[14.92,46.06],"SJ":[18.08,78.78],"SK":[19.05,48.73],"SL":[-11.76,8.62],"SM":[12.44,43.93],"SN":[-14.78,15.14],"SO":[45.19,3.57],"SR":[-55.91,4.14],"SS":[30.39,7.23],"ST":[6.61,0.23],"SV":[-88.89,13.69],"SX":[-63.07,18.04],"SY":[38.28,35.01],"SZ":[31.47,-26.53],"TC":[-71.75,21.82],"TD":[18.65,15.14],"TF":[69.12,-49.3],"TG":[1.06,8.81],"TH":[101.07,15.46],"TJ":[72.59,38.2],"TK":[-172.49,-8.56],"TL":[125.85,-8.8],"TM":[58.68,39.86],"TN":[9.01,33.69],"TO":[-175.16,-21.21],"TR":[34.51,39.35],"TT":[-61.26,10.43],"TV":[179.21,-8.51],"TW":[120.87,23.65],"TZ":[34.96,-6.05],"UA":[32.14,49.72],"UG":[32.95,1.97],"UM":[-177.37,28.21],"US":[-97.48,39.54],"UY":[-55.97,-32.96],"UZ":[64.01,41.69],"VA":[12.453,41.903],"VC":[-61.2,13.25],"VE":[-64.6,7.18],"VG":[-64.64,18.43],"VI":[-64.78,17.75],"VN":[105.39,21.72],"VU":[166.91,-15.37],"WF":[-178.14,-14.29],"WS":[-172.44,-13.64],"XK":[20.86,42.59],"YE":[45.87,15.33],"YT":[45.15,-12.77],"ZA":[23.67,-29.71],"ZM":[26.4,-14.66],"ZW":[29.93,-18.91]};
const tau=Math.PI*2,rad=Math.PI/180,{sin,cos,min,max,abs}=Math;
const clamp=(v,a,b)=>min(b,max(a,v));
let data=null,places=[],cities=[],markers=[],status='',selected='',activeCity='',hover='';
let gliding=!prefersReduced.matches,drag=null,inView=false,frame=0,prev=0,elapsed=0;
let yaw=115*rad,pitch=.4,dest=null,w=0,h=0,r=0,cx=0,cy=0;
let land=null,mesh=null,rotation,interacting=false;
const xyz=(lon,lat)=>[sin(lon)*cos(lat),sin(lat),cos(lon)*cos(lat)];
const format=n=>n.toLocaleString(cn?'zh-CN':'en-US');
const countryName=code=>{
 try{return new Intl.DisplayNames(cn?'zh-CN':'en',{type:'region'}).of(code)||code}catch{return code}
};
function refreshText(){
 label('#earth-reset',tr('Reset globe','地球复位'));
 label('#earth-motion',gliding?tr('Pause rotation','暂停自转'):tr('Start rotation','开始自转'),gliding?'pause':'play');
 canvas.setAttribute('aria-label',tr('Interactive globe of approximate visitor cities','访客来源城市的三维地球，位置由 IP 估算'));
 const message=$('#view-status');
 message.hidden=!status;
 if(status)message.textContent=status==='offline'?tr('Showing the last saved counts.','当前显示上次读取的统计数据。'):tr('Visitor counts are temporarily unavailable.','暂时无法读取访问统计。');
 if(!data)return;
 $('#visit-total').textContent=format(data.views);
 $('#region-total').textContent=format(places.length);
 locations.hidden=!places.length;
 locations.replaceChildren(...places.map(p=>{
  p.name=countryName(p.code);
  const b=document.createElement('button');
  b.type='button';b.dataset.region=p.code;
  b.textContent=p.name;
  const num=document.createElement('small');num.textContent=format(p.views);
  b.append(num);
  b.setAttribute('aria-label',p.name+tr(', '+format(p.views)+(p.views===1?' pageview':' pageviews'),'，'+format(p.views)+' 次浏览'));
  b.dataset.mapped=String(p.points.length>0);
  const hint=p.points.length>1?tr('Click again for the next city','再次点击可切换城市'):
   p.points.length?tr('Show city on the globe','在地球上查看城市'):tr('City information unavailable','暂无城市信息');
  b.title=hint;
  b.setAttribute('aria-description',hint);
  if(p.points.length || centers[p.code]){
   b.setAttribute('aria-pressed',String(p.code===selected));
   b.onclick=()=>focusCountry(p);
  }else b.disabled=true;
  return b
 }));
}
function showStats(s,stale=false){
 if(!Number.isSafeInteger(s?.views)||s.views<0||!s.countries||typeof s.countries!=='object')throw Error('Invalid view count');
 const list=Object.entries(s.countries).filter(([code,n])=>/^[A-Z]{2}$/.test(code)&&Number.isSafeInteger(n)&&n>0);
 if(list.reduce((a,[,v])=>a+v,0)+(s.unknown||0)!==s.views)throw Error('Incomplete counts');
 data=s;status=stale?'offline':'';
 // Keep country totals independent. Older views and incomplete lookups have
 // no city coordinates and must never be plotted at the country's center.
 places=list.sort((a,b)=>b[1]-a[1]).map(([code,views])=>({code,views,points:[]}));
 const regions=new Map(places.map(p=>[p.code,p]));
 cities=[];
 for(const row of Array.isArray(s.cities)?s.cities:[]){
  const region=regions.get(row?.country);
  if(!region)continue;
  const {city,lat,lon,views}=row;
  if(typeof city!=='string'||!city.trim()||!Number.isFinite(lat)||abs(lat)>90||
     !Number.isFinite(lon)||abs(lon)>180||!Number.isSafeInteger(views)||views<1)continue;
  const point={id:'city-'+cities.length,region,city,views,lon,lat,xyz:xyz(lon*rad,lat*rad)};
  cities.push(point);
  region.points.push(point);
 }
 if(!interacting)setHome();
 refreshText();redraw();
}
async function getTotals(){
 const live=location.origin==='https://hongbinlin3589.github.io';
 const key='hl-visits-1';
 async function query(method){
  const guard=new AbortController(),timer=setTimeout(()=>guard.abort(),11000);
  try{
   const resp=await fetch(api,{method,credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',signal:guard.signal});
   if(!resp.ok)throw Error('Stats not reachable');
   const stats=await resp.json();
   showStats(stats);
   try{localStorage.setItem(key,JSON.stringify(stats))}catch{}
  }finally{clearTimeout(timer)}
 }
 if(live){
  // Never repeat a write on a timeout. It might already have been committed.
  try{await query('POST');return}catch{}
 }
 try{await query('GET');return}catch{}
 try{showStats(JSON.parse(localStorage.getItem(key)),true);return}catch{}
 status='error';refreshText()
}
function visibleLoad(){
 if(document.visibilityState!=='visible')return;
 document.removeEventListener('visibilitychange',visibleLoad);
 getTotals()
}
function setHome(){
 const focus=cities[0];
 const [lon,lat]=focus?[focus.lon,focus.lat]:[122,31];
 yaw=(lon-14)*rad;pitch=lat*.73*rad;
 elapsed=0;dest=null
}
function select(code,id=''){
 selected=code;activeCity=id;
 locations.querySelectorAll('[data-region]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.region===code)));
}
function spin(active){
 gliding=active;
 label('#earth-motion',active?tr('Pause rotation','暂停自转'):tr('Start rotation','开始自转'),active?'pause':'play');
 redraw()
}
function focusCountry(region){
 // Repeated selection reaches nearby or overlapping cities, including on touch
 // screens. A region without city data only changes the viewing direction.
 const points=region.points;
 const index=points.findIndex(p=>p.id===activeCity);
 const point=points[index+1]||points[0];
 focusLocation(region,point);
}
function focusLocation(region,point){
 interacting=true;hover='';select(region.code,point?.id);
 const [lon,lat]=point?[point.lon,point.lat]:centers[region.code];
 const change=lon*rad-yaw;
 dest={yaw:yaw+Math.atan2(sin(change),cos(change)),pitch:lat*rad};
 if(prefersReduced.matches){yaw=dest.yaw;pitch=dest.pitch;dest=null}
 spin(false);
}
function initLand(){
 land=[];mesh=[];
 rows.forEach(([steps,...ranges],i)=>{
  const lat=(i+.5)*Math.PI/rows.length-Math.PI/2;
  for(let j=0;j<ranges.length;j+=2){
   const last=ranges[j+1];
   for(let k=ranges[j];k<last;k++){
    const lon=(k+.5+(i%2)*.5)*tau/steps-Math.PI;
    land.push(...xyz(lon,lat),k===ranges[j]||k===last-1?1:0);
   }
  }
 });
 land=new Float32Array(land);
 for(let i=-180;i<180;i+=20){
  const curve=[];for(let j=-90;j<=90;j+=3)curve.push(xyz(i*rad,j*rad));
  mesh.push(curve)
 }
 for(let i=-80;i<=80;i+=20){
  const curve=[];for(let j=-180;j<=180;j+=3)curve.push(xyz(j*rad,i*rad));
  mesh.push(curve)
 }
}
function project([x,y,z]){
 const [a,b,c,d]=rotation;
 const depth=x*b+z*a;
 return [cx+r*(x*a-z*b),cy-r*(y*c-depth*d),depth*c+y*d]
}
function dot(x,y,size,color){
 ctx.beginPath();ctx.arc(x,y,size,0,tau);ctx.fillStyle=color;ctx.fill()
}
function circle(x,y,sz,width,color){
 ctx.beginPath();ctx.arc(x,y,sz,0,tau);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()
}
function gradient(x,y,s,stops){
 const g=ctx.createRadialGradient(x,y,0,x,y,s);
 for(const [v,color] of stops)g.addColorStop(v,color);
 return g
}
function drawLand(){
 const [a,b,c,d]=rotation;
 const paths=Array.from({length:7},()=>new Path2D());
 const radius=max(.8,r*.0065);
 for(let i=0;i<land.length;i+=4){
  const x=land[i],y=land[i+1],z=land[i+2],u=x*b+z*a;
  const f=u*c+y*d;
  if(f<=.005)continue;
  const dx=x*a-z*b,dy=y*c-u*d;
  const px=dx*r+cx,py=cy-dy*r;
  const bright=clamp(Math.floor(1+f*3.15+dy*1.48-dx*.98+land[i+3]*1.4),0,6);
  const q=paths[bright],s=radius*(.54+.46*Math.sqrt(f));
  q.moveTo(px+s,py);q.arc(px,py,s,0,tau);
 }
 const colors=light?['#72acda','#5298d2','#3583c3','#1975ba','#0a67ad','#065999','#004f87']:
 ['#1a6391','#1b83b6','#309ed2','#4db8e3','#68d0ef','#8ae3fb','#b3f3ff'];
 paths.forEach((p,i)=>{ctx.fillStyle=colors[i];ctx.fill(p)});
}
function drawEarth(){
 if(!ctx||!w||!inView)return;
 if(!land)initLand();
 rotation=[cos(yaw),sin(yaw),cos(pitch),sin(pitch)];
 ctx.clearRect(0,0,w,h);
 // Atmosphere, ocean and projected latitude/longitude curves.
 const halo=r*1.19;
 dot(cx,cy,halo,gradient(cx,cy,halo,[[0,'#1074ed00'],[.8,light?'#489df32d':'#107aff42'],[.85,light?'#44adff46':'#11a3fa48'],[1,'#147fff00']]));
 const ocean=light?['#f8fdff','#dcedfe','#bfdefd','#8fbef0']:['#123d63','#0a2341','#061329','#030b19'];
 dot(cx,cy,r,gradient(cx-r*.34,cy-r*.46,r*1.62,[[0,ocean[0]],[.45,ocean[1]],[.77,ocean[2]],[1,ocean[3]]]));
 ctx.save();ctx.beginPath();ctx.arc(cx,cy,r,0,tau);ctx.clip();
 ctx.beginPath();
 for(const curve of mesh){
  let active=false;
  for(const point of curve){
   const [x,y,z]=project(point);
   if(z<0){active=false;continue}
   if(active)ctx.lineTo(x,y);else ctx.moveTo(x,y);
   active=true;
  }
 }
 ctx.strokeStyle=light?'#378bce39':'#73c7ff30';ctx.lineWidth=.69;ctx.stroke();
 drawLand();
 dot(cx,cy,r,gradient(cx,cy,r,[[0,'#56abf900'],[.83,'#56abf900'],[.96,light?'#52b1fc27':'#22acfb23'],[1,light?'#2e9beb7d':'#70d6ffa8']]));
 ctx.restore();
 circle(cx,cy,r,1,light?'#398edd90':'#76d9ffb0');
 circle(cx,cy,r+3.5,.6,light?'#4182c348':'#22baf756');
 // Only the front hemisphere can carry visible or interactive points.
 markers=[];
 for(const p of cities){
  const [x,y,z]=project(p.xyz);
  if(z<.025)continue;
  markers.push({x,y,z,p});
 }
 markers.sort((a,b)=>a.z-b.z);
 let highlight;
 const key=hover||activeCity;
 for(const m of markers){
  const {x,y,z,p}=m;
  const on=p.id===key;
  if(on)highlight=m;
  const pulse=(sin(elapsed*2.5+p.lon*rad)+1)/2;
  const s=(on?5:4.1)*min(1,r/145)*(.68+.32*z);
  ctx.globalAlpha=min(1,z*6);
  dot(x,y,s*5.3,gradient(x,y,s*5.3,[[0,'#ff9f24ff'],[.25,'#ff831ccd'],[.55,'#ff6f0057'],[1,'#ff8a0a00']]));
  circle(x,y,s*(2.1+pulse*1.1),1,light?'#ff7621aa':'#ffc66dbb');
  dot(x,y,s*1.28,light?'#f4680a':'#ff982a');
  dot(x,y,s*.8,'#fff9e6');
 }
 ctx.globalAlpha=1;
 tag.hidden=!highlight;
 if(highlight){
  const {x,y,p}=highlight;
  const title=p.city+' · '+p.region.name+' · '+format(p.views);
  if(tag.textContent!==title)tag.textContent=title;
  const extent=tag.offsetWidth/2;
  tag.style.left=clamp(x,extent+2,w-extent-2)+'px';
  tag.style.top=(y<56?y+66:y)+'px';
 }
}
function resize(){
 w=canvas.clientWidth;h=canvas.clientHeight;
 const scale=min(devicePixelRatio||1,2.5);
 canvas.width=Math.round(w*scale);canvas.height=Math.round(h*scale);
 ctx.setTransform(scale,0,0,scale,0,0);
 cx=w/2;cy=h/2;r=min(h*.432,w*.438);
 redraw()
}
function animate(t){
 if(!inView||document.hidden)return;
 const dt=prev?min(.08,(t-prev)/1000):0;
 if(dt>=.032||!prev){
  prev=t;
  if(dest){
   const f=1-Math.exp(-dt*8);
   yaw+=(dest.yaw-yaw)*f;pitch+=(dest.pitch-pitch)*f;
   if(abs(dest.yaw-yaw)+abs(dest.pitch-pitch)<.001){yaw=dest.yaw;pitch=dest.pitch;dest=null}
  }else if(gliding&&!hover&&!drag){
   elapsed+=dt;
   if(elapsed>1.5)yaw=(yaw+dt*.089)%tau;
  }
  drawEarth();
 }
 if(dest||(gliding&&!hover&&!drag))frame=requestAnimationFrame(animate);
}
function redraw(){
 cancelAnimationFrame(frame);
 if(!inView||document.hidden||!ctx)return;
 prev=0;drawEarth();
 if(dest||(gliding&&!hover&&!drag))frame=requestAnimationFrame(animate)
}
function hit(e){
 const box=canvas.getBoundingClientRect();
 const x=e.clientX-box.left,y=e.clientY-box.top;
 let best=null,limit=e.pointerType==='touch'?24:15;
 for(const m of markers){
  const dist=Math.hypot(m.x-x,m.y-y);
  if(dist<limit){best=m.p;limit=dist}
 }
 return best
}
canvas.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||e.button!==0)return;
 canvas.setPointerCapture(e.pointerId);
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,yaw,pitch,moved:false};
 dest=null;hover='';redraw()
});
canvas.addEventListener('pointermove',e=>{
 if(!drag){
  if(e.pointerType==='touch')return;
  const next=hit(e)?.id||'';
  if(hover!==next){hover=next;canvas.style.cursor=hover?'pointer':'';redraw()}
  return
 }
 if(e.pointerId!==drag.id)return;
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
 if(!drag.moved){
  if(Math.hypot(dx,dy)<4)return;
  drag.moved=true;interacting=true;select('');spin(false)
 }
 yaw=drag.yaw-dx/r*1.14;
 pitch=clamp(drag.pitch+dy/r*1.1,-Math.PI/2,Math.PI/2);
 drawEarth()
});
function endDrag(e){
 if(!drag||e.pointerId!==drag.id)return;
 const p=!drag.moved&&e.type==='pointerup'&&hit(e);
 drag=null;
 if(p)focusLocation(p.region,p);else redraw()
}
['pointerup','pointercancel','lostpointercapture'].forEach(t=>canvas.addEventListener(t,endDrag));
canvas.addEventListener('pointerleave',()=>{if(hover){hover='';canvas.style.cursor='';redraw()}});
function reset(){
 interacting=true;hover='';select('');setHome();redraw()
}
function play(){
 interacting=true;dest=null;select('');hover='';elapsed=2;spin(!gliding)
}
$('#earth-reset').onclick=reset;
$('#earth-motion').onclick=play;
canvas.addEventListener('keydown',e=>{
 const moves={ArrowRight:[.22,0],ArrowLeft:[-.22,0],ArrowUp:[0,.16],ArrowDown:[0,-.16]};
 if(e.key==='Home'){e.preventDefault();reset();return}
 if(e.key===' '){e.preventDefault();play();return}
 if(!Object.hasOwn(moves,e.key))return;
 e.preventDefault();dest=null;interacting=true;hover='';select('');
 const [x,y]=moves[e.key];yaw+=x;pitch=clamp(pitch+y,-Math.PI/2,Math.PI/2);spin(false)
});
let lastLang=cn;
document.addEventListener('visualsettings',()=>{
 if(lastLang!==cn){lastLang=cn;refreshText()}
 redraw()
});
prefersReduced.addEventListener('change',e=>{if(e.matches)spin(false)});
document.addEventListener('visibilitychange',redraw);
if(ctx){
 new ResizeObserver(resize).observe(surface);
 new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;redraw()}).observe(surface);
}
refreshText();
visibleLoad();
})();
