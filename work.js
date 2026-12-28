const works=[
 {type:'reasoning',venue:'NeurIPS 2026',title:'Learning When to Think: Dual-Reference Offline Optimization for Adaptive VLM Reasoning',
 authors:'Hongbin Lin, Sizhe Zou, Juangui Xu, Xinyue Xu, Zhuoli Ouyang, Stanislav Kolchin, Chengwei Qin, Zhongxiang Dai, Yao Shu',
 url:'https://arxiv.org/abs/2611.09154',code:'https://github.com/HongbinLin3589/DR-BOLT'},
 {type:'interpretability',venue:'ICLR 2027',title:'CABM: Efficient Concept Augmentation for Interpretable Deep Models',
 authors:'Hongbin Lin, Xinyue Xu, Juangui Xu, Ziye Chen, Yi Lu, Lijie Hu',
 url:'https://arxiv.org/abs/2612.33061',code:'https://github.com/HongbinLin3589/CABM'},
 {type:'interpretability',venue:'Preprint · 2026',title:'Controllable Concept Bottleneck Models',
 coFirstCount:3,
 authors:'Hongbin Lin, Chenyang Ren, Juangui Xu, Zhengyu Hu, Cheng-Long Wang, Yao Shu, Hui Xiong, Jingfeng Zhang, Di Wang, Lijie Hu',
 url:'https://arxiv.org/abs/2601.00451'},
 {type:'science',venue:'Preprint · 2026',title:'ProteoCraft: Protein Design as Proposal-Verification Search',
 coFirstCount:4,
 authors:'Fang Wu, Hongbin Lin, Bingchen Duan, Li Erran Li, Yuchen Wang, Mingxuan Cao, Yijun Ma, Yunxiang Mo, Yanchao Li, Kuan Pang, Juangui Xu, Zehong Wang, Xinyue Xu, Hanqun Cao, Dongwei Jiang, Jian Ma, Kejun Ying, Guanlue Li, Mingran Cao, Tianfan Fu, Yao Shu, Jure Leskovec, Yejin Choi',
 url:'https://arxiv.org/abs/2611.03963'},
 {type:'reasoning',venue:'NeurIPS 2026',title:'AR1-ZO: Topology-Aware Rank-1 Zeroth-Order Queries for High-Rank LoRA Fine-Tuning',
 authors:'Ziye Chen, Hongbin Lin, Chenyu Zhang, Xiangda Yan, Yongjie Yang, Yao Shu',
 url:'https://arxiv.org/abs/2605.19767'},
 {type:'interpretability',venue:'Preprint · 2026',title:'Matryoshka Concept Bottleneck Models',
 authors:'Ziye Chen, Hongbin Lin, Jie Li, Lijie Hu',
 url:'https://arxiv.org/abs/2605.20612'},
 {type:'interpretability',venue:'ICML 2025',title:'Editable Concept Bottleneck Models',
 coFirstCount:3,
 authors:'Lijie Hu, Chenyang Ren, Zhengyu Hu, Hongbin Lin, Cheng-Long Wang, Zhen Tan, Weimin Lyu, Jingfeng Zhang, Hui Xiong, Di Wang',
 url:'https://proceedings.mlr.press/v267/hu25u.html'},
 {type:'industrial',venue:'ACM MM 2025',title:'Graph-Guided Dual-Level Augmentation for 3D Scene Segmentation',
 authors:'Hongbin Lin, Yifan Jiang, Juangui Xu, Jesse Jiaxi Xu, Yi Lu, Zhengyu Hu, Ying-Cong Chen, Hao Wang',
 url:'https://doi.org/10.1145/3746027.3755547',arxiv:'https://arxiv.org/abs/2507.22668',code:'https://github.com/alexander7xu/DualLevelAug'},
 {type:'industrial',venue:'ASME JCISE 2024',title:'Three-Dimensional-Slice-Super-Resolution-Net: A Fast Few Shooting Learning Model for 3D Super-Resolution Using Slice-Up and Slice-Reconstruction',
 authors:'Hongbin Lin, Qingfeng Xu, Handing Xu, Yanjie Xu, Yiming Zheng, Yubin Zhong, Zhenguo Nie',
 url:'https://doi.org/10.1115/1.4063275'},
 {type:'industrial',venue:'ASME JCISE 2024',firstStudent:true,title:'Cross-Domain Transfer Learning for Galvanized Steel Strips Defect Detection and Recognition',
 authors:'Hao Chen, Hongbin Lin, Qingfeng Xu, Yaguan Li, Yiming Zheng, Jianghua Fei, Kang Yang, Wenhui Fan, Zhenguo Nie',
 url:'https://doi.org/10.1115/1.4063102'}
];
const paths={
 reset:'<path d="M3.4 10a8.7 8.7 0 1 1 1.9 7M3 4v6h6"/>',
 left:'<path d="m15 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',expand:'<path d="M14 4h6v6m-6 0 6-6M10 20H4v-6m6 0-6 6"/>',
 globe:'<circle cx="12" cy="12" r="9.3"/><ellipse cx="12" cy="12" rx="4.15" ry="9.3"/><path d="M3 12h18"/>',
 sun:'<circle cx="12" cy="12" r="4.5"/><path d="M12 1v2.5m0 17V23M1 12h2.5m17 0H23M4.2 4.2 6 6m12 12 1.8 1.8m0-15.6L18 6M6 18l-1.8 1.8"/>',
 moon:'<path d="M20.9 14A9.15 9.15 0 1 1 10 3.1 8.1 8.1 0 0 0 20.9 14Z"/>',
 mail:'<rect x="2" y="4.5" width="20" height="15" rx="2.5"/><path d="m3 6 9 7 9-7"/>',
 file:'<path d="M6.5 2H14l5 5v13a2 2 0 0 1-2 2H6.5a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2ZM13.5 2v6H19M8 12h7.5M8 16h5.5"/>',
 scholar:'<path d="m1 9 11-5 11 5-11 5z" fill="currentColor" stroke-width="1.3"/><path d="M5 11v5c4 3.8 10 3.8 14 0v-5m2-1v6.5"/>',
 github:'<path fill="currentColor" stroke="none" d="M12 .9C5.7.9.6 6 .6 12.3c0 5 3.25 9.3 7.79 10.8.56.11.78-.24.78-.54v-2.1c-3.17.69-3.83-1.34-3.83-1.34-.52-1.31-1.27-1.66-1.27-1.66-1.03-.7.08-.69.08-.69 1.14.08 1.74 1.17 1.74 1.17 1.01 1.74 2.66 1.24 3.31.95.1-.74.4-1.24.73-1.52-2.53-.29-5.19-1.26-5.19-5.63 0-1.24.45-2.26 1.18-3.06-.12-.29-.51-1.45.11-3.02 0 0 .96-.3 3.13 1.17a10.8 10.8 0 0 1 5.7 0C17.03 5.36 18 5.66 18 5.66c.62 1.57.23 2.73.11 3.02.74.8 1.18 1.82 1.18 3.06 0 4.38-2.67 5.34-5.21 5.62.42.35.78 1.05.78 2.11v3.09c0 .3.2.65.79.54a11.4 11.4 0 0 0 7.75-10.8C23.4 6 18.3.9 12 .9Z"/>',
 cat:'<path d="M3.2 10.8 3.7 3l5.5 3.2a12 12 0 0 1 5.6 0L20.3 3l.5 7.8C24.8 24 0 24 3.2 10.8Z"/><path d="M8.3 12v1m7.4-1v1m-4.2 2.4h1"/>',
 plant:'<path d="M12 20C5 11 10 5 12 3c2 2 7 8 0 17ZM12 20C3 20 2 13 1 9c5 1 8 3 11 11Zm0 0c9 0 10-7 11-11-5 1-8 3-11 11Z"/>',
 orbit:'<ellipse cx="12" cy="12" rx="4.8" ry="11" transform="rotate(53 12 12)"/><ellipse cx="12" cy="12" rx="4.8" ry="11" transform="rotate(-53 12 12)"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
 pause:'<path d="M8 5v14M16 5v14" stroke-width="2.8"/>',play:'<path fill="currentColor" d="M6 4v16l13-8Z"/>',
 plus:'<path d="M4 12h16M12 4v16"/>',copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v10a1 1 0 0 0 1 1h1"/>',
 menu:'<path d="M3 6.5h18M3 12h18M3 17.5h18"/>',close:'<path d="m5 5 14 14M19 5 5 19"/>'
};
function icon(name){return '<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+paths[name]+'</svg>'}
function makePapers(topic,cn,cv=false){
 return works.filter(x=>topic==='all'||x.type===topic).map(p=>{
 const link=(url,content)=>'<a target="_blank" rel="noopener" href="'+url+'">'+content+'</a>';
 const stage=cn?p.venue.replace('Preprint','预印本'):p.venue;
 const note=p.firstStudent?(cn?'（学生一作）':' (first student author)'):'';
 const credit=p.coFirstCount?'<span class="equal-note">* '+(cn?'共同第一作者':'Equal contribution')+'</span>':'';
 const star='<sup title="'+(cn?'共同第一作者':'Co-first author')+'">*</sup>';
 const authors=p.authors.split(', ').map((name,i)=>{
  const label=name==='Hongbin Lin'?'<strong>'+name+'</strong>'+note:name;
  return i<p.coFirstCount?label+star:label;
 }).join(', ');
 const links=[];
 if(!cv){
  if(p.url)links.push(link(p.url,icon('file')+(cn?'论文':'Paper')));
  if(p.arxiv)links.push(link(p.arxiv,'arXiv'));
  if(p.code)links.push(link(p.code,icon('github')+(cn?'代码':'Code')));
 }
 return '<article class="paper"><p class="venue'+(p.venue.startsWith('Preprint')?' pre':'')+'">'+stage+credit+'</p><div><h3>'+(p.url?link(p.url,p.title):p.title)+'</h3><p class="authors">'+authors+'</p>'+
 (links.length?'<div class="paperlinks">'+links.join('')+'</div>':'')+'</div></article>'
 }).join('')
}
