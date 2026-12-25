'use strict';
const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s)), root=document.documentElement;
const icons={search:'M20 20l-5-5 M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0',moon:'M21 13a9 9 0 0 1-10-10 9 9 0 1 0 10 10Z',sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0 M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',arrow:'M4 12h16m-6-6 6 6-6 6',right:'M9 5l7 7-7 7',pdf:'M6 2h8l5 5v15H5V2Z M14 2v6h5M8 13h8m-8 4h6',download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',box:'M3 7l9-5 9 5v10l-9 5-9-5ZM3 7l9 5 9-5M12 12v10',tree:'M9 2h6v5H9zM12 7v5m-7 5v-5h14v5M2 17h6v5H2zM16 17h6v5h-6z',books:'M3 4h4v16H3zM9 4h4v16H9zM15 5l4-1 3 15-4 1z',alert:'M12 3L2 20h20ZM12 9v4m0 3v.3',folder:'M2 6V4h8l2 3h10v13H2V6ZM2 10h20',thread:'M5 3v12a5 5 0 0 0 5 5h9m-4-4 4 4-4 3M19 3v5a5 5 0 0 1-5 5H5m10-6 4-4 4 4',window:'M2 4h20v16H2zM2 9h20M5 6.5h.3m3 0h.3',bolt:'M14 2 4 14h7l-1 8 10-13h-7z',code:'m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',check:'m4 12 5 5L20 6',pen:'M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4'};
const icon=(n,w=19)=>'<svg width="'+w+'" height="'+w+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+icons[n]+'"/></svg>';
all('[data-i]').forEach(e=>e.innerHTML=icon(e.dataset.i));
const get=k=>{try{return localStorage.getItem('jrev:'+k)}catch{}},set=(k,v)=>{try{localStorage.setItem('jrev:'+k,v)}catch{}};
const nums=['一','二','三','四','五'],chapters=['类和对象设计','继承与高级特性','Java 标准类库','异常处理','输入输出处理','Java 多线程','GUI 程序设计'],descs=['构造方法、封装、方法重载与 static','接口与排序、内部类、Lambda 与泛型','字符串、集合框架、泛型与 Stream','异常捕获、抛出与自定义异常','Scanner、字节流与文本文件读写','线程创建、同步、线程池与锁','Swing 组件、布局与事件监听'],marks=['box','tree','books','alert','folder','thread','window'],pal=[['#dcf3ee','#087e74'],['#e6efff','#336bc2'],['#f0eaff','#8651bd'],['#fff0df','#b26516'],['#e1f4fb','#19759b'],['#ffe9ee','#c74c68'],['#e6f4dd','#518132']];
const tile=(n,i)=>'<span class="tile" style="--tint:'+pal[i][0]+';--tone:'+pal[i][1]+'">'+icon(n,23)+'</span>';
const btn=(href,t,ic='',primary=false)=>'<a class="btn '+(primary?'primary':'')+'" href="'+href+'" '+(/\.(pdf)$/.test(href)?'target="_blank" rel="noopener"':'')+'>'+(ic?icon(ic,17):'')+t+'</a>';
const row=(url,title,desc,ic,i,aside='')=>'<a class="row" href="'+url+'">'+tile(ic,i)+'<div><strong>'+title+'</strong><span class="desc">'+desc+'</span></div><span class="aside">'+aside+icon('right',15)+'</span></a>';
const tool=(href,title,sub,ic,i)=>'<a class="tool" href="'+href+'">'+tile(ic,i)+'<div><strong>'+title+'</strong><span class="desc">'+sub+'</span></div>'+icon('right',16)+'</a>';
const head=(t,link='')=>'<div class="heading"><h2>'+t+'</h2>'+link+'</div>',crumb='<div class="crumb"><a href="#home">复习首页</a>　/　';
const done=i=>get('done'+i)==='1',main=$('main');
function home(){
 let last=get('last'),valid=/^ch([4-9]|10)$/.test(last);
 main.innerHTML='<section class="hero"><div><div class="eyebrow">JAVA PROGRAMMING</div><h1>Java 程序设计</h1><p>7 个章节　·　164 节知识点、语法与示例　·　5 套模拟卷</p><div class="links">'+btn(valid?'#'+last:'#start',valid?'继续第 '+last.slice(2)+' 章':'从语法入门','arrow',true)+btn('handbook.pdf','预览手册','pdf')+'</div></div><canvas width="1080" height="620" aria-hidden="true"></canvas></section><div class="columns"><section>'+head('章节目录','<a href="#range">考试范围 ↗</a>')+chapters.map((c,i)=>row('#ch'+(i+4),'<span class="num">'+String(i+4).padStart(2,'0')+'</span>'+c,descs[i],marks[i],i,done(i+4)?icon('check')+' 已学完':'<span class="count">2 道练习</span>')).join('')+'</section><aside class="side">'+head('复习工具')+tool('#start','先读懂一段 Java','用字符统计学会读代码、写循环','code',0)+tool('#exams','模拟上机','五套试卷与独立参考答案','pen',1)+tool('#past','往年题目','河南大学真题、复习讲义与专项练习','books',4)+tool('#quick','考前速查','题型对照、常用 API 与易错点','bolt',3)+tool('#topics','代码模板','29 个 Java 常用写法','code',0)+tool('#errors','报错排查','30 类常见错误与修正方法','alert',2)+'<div class="progress"><div class="progressline">学习进度<span>'+chapters.filter((_,i)=>done(i+4)).length+' / 7 章</span></div><div class="meters">'+chapters.map((c,i)=>'<a title="'+c+'" href="#ch'+(i+4)+'" class="'+(done(i+4)?'done':'')+'"></a>').join('')+'</div><p>在章末标记已学完，进度保存在此浏览器。</p></div>'+btn('java-review.zip','下载全部资料','download')+'</aside></div>';draw();
}
function draw(){
 const cv=$('canvas');if(!cv)return;const c=cv.getContext('2d');c.scale(2,2);
 const dark=root.classList.contains('dark'),line=dark?'#74c9c7':'#157b80',base=dark?'#194550':'#bce7df',light=dark?'#29616a':'#e3faf3',shadow=dark?'#0b303b':'#78bdb8',accent='#f39953';
 function path(d,stroke=line,w=1,fill=''){const p=new Path2D(d);if(fill){c.fillStyle=fill;c.fill(p)}c.strokeStyle=stroke;c.lineWidth=w;c.stroke(p)}
 function oval(x,y,a,b,fill='',stroke=line,w=1){c.beginPath();c.ellipse(x,y,a,b,0,0,Math.PI*2);if(fill){c.fillStyle=fill;c.fill()}c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}
 c.translate(5,0);c.save();c.setLineDash([4,6]);c.globalAlpha=.46;path('M20 209L482 60M31 118L468 261M247 17V302');oval(251,207,231,76);c.restore();
 for(let [x,y] of [[84,56],[441,122],[112,263],[373,39],[456,237],[45,165]])path('M'+(x-5)+' '+y+'h10m-5-5v10',line,1);
 oval(254,233,166,47,shadow);oval(249,225,170,49,base);oval(249,221,169,49,light);oval(249,221,148,41,base);oval(249,221,115,31,shadow);
 path('M340 120C433 67 432 191 335 198L333 177C403 174 403 103 344 141Z',line,1.5,shadow);
 path('M337 115C421 66 430 184 335 194L333 175C403 168 397 103 341 136Z',line,1.4,light);
 let g=c.createLinearGradient(132,0,355,0);g.addColorStop(0,base);g.addColorStop(.33,light);g.addColorStop(1,shadow);
 let mug='M133 104C134 200 161 237 243 237C325 237 352 200 353 104Z';path(mug,line,1.55,g);c.save();c.clip(new Path2D(mug));c.globalAlpha=.55;
 for(let i=-10;i<=10;i++)path('M'+(243+i*11)+' 105 Q'+(243+i*10.7)+' 199 '+(243+i*6)+' 242',line,.65);
 for(let i=0;i<10;i++)oval(243,105+i*11,113-i*i*.44,32-i*.65,'',line,.75);c.restore();
 oval(243,104,110,34,light,line,1.6);oval(243,104,100,28,shadow);oval(243,109,97,23,dark?'#102d33':'#24787a');oval(243,109,87,18,'',base,.8);
 for(let x of [216,243,270]){path('M'+x+' 96c35-28-33-34 7-70',line,2.4);path('M'+(x+6)+' 97c35-28-33-34 7-70',line,.7)}
 c.font='bold 33px Consolas,monospace';c.fillStyle=dark?'#c7ffef':'#055563';c.fillText('</>',214,193);
 for(let [x,y] of [[68,193],[410,84],[370,260],[137,85],[480,190]])oval(x,y,4.8,4.8,accent,light,1.5);
 c.font='bold 20px Consolas,monospace';c.fillStyle=line;c.fillText('{ }',70,110);c.fillText('++',413,211);
}

const pastItems = [
 [
  "j24.pdf",
  "Java程序设计_真题_Java-24真题.pdf",
  "河南大学《面向对象程序设计》A 卷",
  "2024–2025 学年第一学期 · 软件学院 · 120 分钟 · 14 页扫描件，含手写批注"
 ],
 [
  "j23.pdf",
  "Java程序设计_真题_Java语言程序设计2023-2024学年.pdf",
  "河南大学《Java 语言程序设计》",
  "2023–2024 学年第一学期期末卷 · 6 页"
 ],
 [
  "henan.pdf",
  "河南大学《Java程序设计》2023-2024学年第一学.pdf",
  "河南大学《Java 程序设计》",
  "2023–2024 学年第一学期期末卷 · 闭卷 150 分钟 · 5 页"
 ],
 [
  "j22.pdf",
  "Java程序设计_真题_Java语言程序设计2022-2023学年.pdf",
  "河南大学《Java 语言程序设计》",
  "2022–2023 学年第一学期期末卷 · 7 页"
 ],
 [
  "final.docx",
  "JAVA期末试题 (1).docx",
  "Java 期末试题汇编",
  "选择、填空、读程序、简答与编程"
 ],
 [
  "prep.pdf",
  "Java程序设计_考前复习知识点讲义.pdf",
  "面向对象程序设计考前复习知识点讲义 V1.1",
  "Jerry 制作 · 14 页 · 仅供个人复习使用，禁止盗印与商用传播"
 ],
 [
  "v3.pdf",
  "Java程序设计_复习讲义_期末复习_V3.pdf",
  "Java 程序设计期末复习资料 V3",
  "折木柯南制作 · 72 页 · 仅供学习，严禁售卖"
 ],
 [
  "lab-reference.pdf",
  "Java上机考试参考手册(1).pdf",
  "Java 上机考试参考手册",
  "预测经典题型 · 15 页 · 13 个完整代码模板，涵盖集合、继承与多态、字符串、文件读写、Swing 等；非历年真题"
 ],
 [
  "mcq.pdf",
  "java选择题题库(1)(1).pdf",
  "Java 选择题题库",
  "选择题专项 · 18 页"
 ],
 [
  "coding.pdf",
  "JAVA重要编程题.pdf",
  "Java 重要编程题",
  "编程题专项 · 19 页"
 ],
 [
  "review.pdf",
  "Java复习参考.pdf",
  "Java 复习参考",
  "选择题、读程序写结果与程序填空 · 6 页"
 ]
];
function pastPapers(){
 const downloadLink=(url,filename,label)=>btn(url,label,'download').replace('<a ','<a download="'+filename+'" ').replace('target="_blank" rel="noopener"','');
 main.innerHTML=crumb+'往年题目</div><h1 class="title">往年题目与复习资料</h1><p class="muted">共 11 份资料。2023–2024 学年有两门课程的试卷，请按课程名选取。5 页的《Java 程序设计》另附同卷原件，打包下载共 12 个文件。</p><div class="links">'+downloadLink('past.zip','Java往年题目与复习资料.zip','打包下载全部原件')+btn('#exams','模拟上机','pen')+'</div>'+
 pastItems.map(([file,name,title,desc],i)=>{
  const pdf=file.endsWith('.pdf');
  const preview=pdf?btn(file,'在线查看','pdf',true):btn('final.html','在线查看','books',true);
  const alt=file==='henan.pdf'?downloadLink('a23.pdf','Java程序设计_真题_Java程序设计2023-2024.pdf','同卷另一份原件'):'';
  return (i===0?head('期末试卷与试题汇编'):i===5?head('考前讲义'):i===8?head('专项练习与复习参考'):'')+'<section class="paper"><div><h2>'+title+'</h2><p>'+desc+(pdf?' · PDF':' · DOCX')+'</p></div><div class="links">'+preview+downloadLink(file,name,pdf?'下载 PDF':'下载 Word')+alt+'</div></section>';
 }).join('');
}
function exams(){main.innerHTML=crumb+'模拟上机</div><h1 class="title">模拟上机</h1><p class="muted">每套 100 分，限时 120 分钟。文件题的样例数据可单独下载。</p><div class="links">'+btn('#past','往年题目','books')+btn('test-data.zip','五套卷测试数据','download',true)+btn('#comprehensive','六道综合训练','code')+'</div>'+['接口与集合、成绩文件、线程累加、平方计算','多条件排序、文件校验、奇偶累加、加法计算','停车计费、词频排行、售票同步、购物面板','图书排序、字节流复制、余额同步、字符串反转','商品金额、文本统计、独立线程、按钮计数'].map((s,i)=>'<section class="paper"><div><h2>'+lessons['exam'+(i+1)][0]+'</h2><p>'+s+'</p></div><div class="links">'+btn('#exam'+(i+1),'在线做题','pen',true)+btn('exam'+(i+1)+'.pdf','试卷 PDF')+btn('#sol'+(i+1),'参考答案')+'</div></section>').join('')+'<div class="links">'+btn('answers12.pdf','卷一、二答案 PDF')+btn('answers35.pdf','卷三至五答案 PDF')+'</div>'}
const resources=[['handbook.pdf','完整复习手册','240 页 · PDF'],['quick.pdf','考前速查手册','12 页 · PDF'],['handbook.docx','可编辑复习手册','Word'],['handbook.md','手册源文档','Markdown'],['examples.zip','配套源码与测试数据','字符统计入门、164 个逐节示例与 50 个完整程序'],['extra.zip','补充卷参考源码','12 个程序 · 卷三至五'],['test-data.zip','模拟卷测试数据','五套试卷 · 不含答案'],['practice.zip','补充卷试题和测试数据','卷三至五 · 不含答案'],['past.zip','往年题目与复习资料','11 份资料 · 含同卷备份共 12 个文件'],['report.txt','源码验证报告','手册配套程序测试记录'],['answers12.pdf','卷一、二参考答案','PDF'],['answers35.pdf','卷三至五参考答案','PDF'],...nums.map((n,i)=>['exam'+(i+1)+'.pdf','模拟试卷'+n,'PDF'])];
function files(){main.innerHTML=crumb+'资料下载</div><h1 class="title">资料下载</h1><div class="links">'+btn('java-review.zip','全部资料 .zip','download',true)+btn('#past','往年题目','books')+btn('#sources','源码索引')+btn('#debug','编译与运行')+'</div><div class="filelist section">'+resources.map(([url,name,d],i)=>row(url,name,d,'download',i%7).replace('<a ','<a download ')).join('')+'</div>'+headSection('在线专题',['start','range','quick','topics','api','compare','errors','keywords','comprehensive','solutions','answers','debug','sprint','sources'])}
function headSection(title,ids){return '<div class="section">'+head(title)+'<div class="filelist">'+ids.map((k,i)=>row('#'+k,lessons[k][0],'','books',i%7)).join('')+'</div></div>'}
let observer;
function read(k,anchor){
 const [t,b]=lessons[k],ch=k.startsWith('ch')?Number(k.slice(2)):0,ex=/^(exam|sol)\d/.test(k),n=k.slice(-1),intro=k.startsWith('exam')?'<div class="links">'+btn('exam'+n+'.pdf','试卷 PDF','pdf')+btn('test-data.zip','测试数据','download')+'</div><p class="muted section">请在本地 IDE 中完成程序。每题独立，限用 Java 8 标准库。</p>':'';
 let links=k==='start'?btn('#ch4','进入第 4 章','arrow',true)+btn('examples.zip','下载配套源码','download'):ch?btn('#answers/s'+((ch-4)*2+1),'本章练习答案')+'<button class="btn primary" id="done">'+(done(ch)?'已学完 · 撤销':'标记已学完')+'</button>'+btn(ch<10?'#ch'+(ch+1):'#comprehensive',ch<10?'下一章':'综合训练','arrow'):ex?(k.startsWith('exam')?btn('#sol'+n,'查看参考答案'):btn('#exam'+n,'返回试题'))+btn('#exams','全部模拟卷'):k==='comprehensive'?btn('#solutions','查看综合题答案'):btn('#files','资料与专题');
 let top=ch?'<div class="links">'+btn('#start','语法入门')+btn('examples.zip','逐节源码','download')+btn('#range','考试范围')+'</div>':['quick','topics','compare','keywords','errors','api'].includes(k)?'<div class="links">'+['quick','topics','api','compare','keywords','errors'].filter(x=>x!==k).map(x=>btn('#'+x,({quick:'按题型选模板',topics:'代码模板',api:'API',compare:'易混点',keywords:'题型',errors:'报错排查'})[x])).join('')+'</div>':'';
 main.innerHTML=crumb+(ch?'章节阅读':ex?'<a href="#exams">模拟上机</a>':'<a href="#files">复习专题</a>')+'</div><div class="reading"><aside class="toc"><b>本页目录</b></aside><article><select aria-label="本页目录" class="mobiletoc"><option value="">跳转到小节</option></select><h1 class="title">'+t+'</h1>'+intro+top+'<div class="prose">'+b+'</div><div class="pager">'+links+'</div></article></div>';
 if(ch){set('last',k);$('#done').onclick=e=>{set('done'+ch,done(ch)?'0':'1');e.currentTarget.textContent=done(ch)?'已学完 · 撤销':'标记已学完'}}
 const toc=$('.toc'),select=$('.mobiletoc'),hs=all('.prose h2,.prose h3');
 observer=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){all('.toc a').forEach(a=>a.classList.toggle('on',a.hash.endsWith('/'+e.target.id)));let a=$('.toc .on');if(a&&(a.offsetTop<toc.scrollTop||a.offsetTop>toc.scrollTop+toc.clientHeight-35))toc.scrollTop=a.offsetTop-50}}),{rootMargin:'-15% 0px -65% 0px'});
 for(let h of hs){let a=document.createElement('a');a.href='#'+k+'/'+h.id;a.textContent=h.textContent.replace(/\s*\[[A-Z0-9-]+\]$/,'');if(h.tagName==='H3')a.className='sub';toc.append(a);select.add(new Option(a.textContent,a.hash));observer.observe(h)}
 if(!hs.length){toc.innerHTML='<b>快捷入口</b><a href="#quick">按题型选模板</a><a href="#api">API 速查</a><a href="#topics">代码模板</a><a href="#files">全部资料</a>';select.hidden=true;select.style.display='none'}
 select.onchange=()=>{if(select.value)location.hash=select.value};
 all('.task input').forEach((el,i)=>{el.checked=get(k+'task'+i)==='1';el.onchange=()=>set(k+'task'+i,el.checked?'1':'0')});
 all('.copy').forEach(el=>el.onclick=async()=>{let code=el.closest('.snippet').querySelector('code');try{await navigator.clipboard.writeText(code.textContent);el.textContent='已复制'}catch{let r=document.createRange();r.selectNodeContents(code);let s=getSelection();s.removeAllRanges();s.addRange(r);el.textContent='已选中，请复制'}setTimeout(()=>el.textContent='复制代码',1800)});
 if(anchor)document.getElementById(anchor)?.scrollIntoView();
}
function route(){
 if(observer)observer.disconnect();let [k,a]=location.hash.slice(1).split('/');window.scrollTo(0,0);
 document.title=(Object.hasOwn(lessons,k)?lessons[k][0]:k==='past'?'往年题目':k==='exams'?'模拟上机':k==='files'?'资料下载':'Java 程序设计')+' · Java 复习室';
 all('nav a').forEach((x,i)=>x.classList.toggle('active',i===(/^(past|exam|sol\d)/.test(k)?1:k==='files'?2:0)));
 if(k==='past')pastPapers();else if(k==='exams')exams();else if(k==='files')files();else if(Object.hasOwn(lessons,k))read(k,a);else home();
}
function theme(d){root.classList.toggle('dark',d);$('#theme').innerHTML=icon(d?'sun':'moon',21);draw()}
$('#theme').onclick=()=>{let d=!root.classList.contains('dark');set('dark',d?'1':'0');theme(d)};
const dlg=$('dialog'),input=dlg.querySelector('input'),res=$('#results');let index=[];
function find(){
 if(!index.length){index.push(['past','往年题目',pastItems.map(x=>x[2]+' '+x[3]).join(' ')+' 历年真题 期末卷']);for(let [k,[t,b]] of Object.entries(lessons)){
 let el=document.createElement('div');el.innerHTML=b;let r=[k,t,''];index.push(r);
 for(let child of el.children){if(/^H[23]$/.test(child.tagName)){r=[k+'/'+child.id,child.textContent,t+' '];index.push(r)}else r[2]+=child.textContent+' '}}
 }let q=input.value.trim().toLowerCase();res.replaceChildren();
 let matches=q?index.filter(x=>(x[1]+' '+x[2]).toLowerCase().includes(q)).sort((a,b)=>Number(b[1].toLowerCase().includes(q))-Number(a[1].toLowerCase().includes(q))).slice(0,45):['ch5','ch6','ch8','topics','api','errors'].map(k=>[k,lessons[k][0],'']);
 for(let [id,t,s] of matches){let a=document.createElement('a');a.className='result';a.href='#'+id;a.textContent=t;let more=document.createElement('span');let start=Math.max(0,s.toLowerCase().indexOf(q)-24);more.textContent=(id==='past'?'试卷与题库':lessons[id.split('/')[0]][0])+(s?' · '+s.slice(start,start+72):'');a.append(more);a.onclick=()=>{dlg.close();if(a.hash===location.hash)route()};res.append(a)}
 if(!matches.length)res.textContent='没有找到相关内容，试试类名或更短的关键词。';res.scrollTop=0;
}
function openSearch(){input.value='';dlg.showModal();find();input.focus()}
$('#search').onclick=openSearch;$('#close').onclick=()=>dlg.close();input.oninput=find;
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openSearch()}if(e.key==='Enter'&&document.activeElement===input)res.querySelector('a')?.click()});
window.addEventListener('hashchange',route);theme(get('dark')==='1');route();

