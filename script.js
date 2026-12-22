const SKILLS = [
  ["C","languages"],["C++","languages"],["C#","languages"],["Python","languages"],["Java","languages"],["JavaScript","languages"],
  ["Django","backend"],["Django REST Framework","backend"],["REST API","backend"],
  ["HTML5","frontend"],["CSS3","frontend"],["React.js","frontend"],["Tailwind CSS","frontend"],
  ["Gemini AI","ai"],["Pydantic","ai"],["Pandas","data"],["NumPy","data"],["scikit-learn","data"],
  ["MySQL","database"],["PostgreSQL","database"],["SQLite","database"],["MongoDB","database"],
  ["Android","mobile"],["Git","tools"],["GitHub","tools"]
];
/* Projects. "langs" is only a fallback: the site loads the real
   languages, live demo link and last update from GitHub automatically. */
const PROJECTS = [
  {t:"Smart Office Management System",s:"Office operations / HR management",c:"web",
   d:"A Django web app for office attendance, leave, tasks and meeting rooms, with three roles (Admin, HR, Employee) and Google Gemini AI features.",
   f:["Check-in / check-out with automatic Late status","Leave apply & approve with leave balance","Task assignment and status tracking","Meeting room booking with overlap check","AI: task drafts, formal leave letters, daily office insight"],
   st:["Python","Django","SQLite","Tailwind CSS","Gemini AI","Pydantic"],
   repo:"https://github.com/MD-JAHID-HASAN893/smart-office",live:"https://jahidhasan.pythonanywhere.com",
   shotType:"web",shots:["so-1.webp","so-2.webp","so-3.webp","so-4.webp"],shotNames:["Admin dashboard","Employee dashboard","Attendance history","Task management"],
   langs:[["HTML",54.6],["Python",45.4]]},
  {t:"GreenMind AI",s:"Plant care / artificial intelligence",c:"ai",
   d:"An AI-powered plant care web app built with Python and Django. Take a photo to identify a plant, check it for diseases, get a full care report, chat with an AI plant expert and find nurseries nearby.",
   f:["Plant identification from camera or gallery","Disease detection with treatment advice","Printable plant care reports","AI chatbot in Bangla or English","Care reminders and nearby nursery map"],
   st:["Python","Django","Gemini AI","PostgreSQL","Leaflet","Render"],
   repo:"https://github.com/MD-JAHID-HASAN893/greenmind-ai",live:"https://greenmind-ai-56gi.onrender.com",
   shotType:"web",shots:["gm-1.webp","gm-2.webp","gm-3.webp","gm-4.webp"],shotNames:["Dashboard","AI plant chat","Plant care report","Plant identification"],
   langs:[["Python",60.8],["HTML",23.8],["CSS",8.1],["JavaScript",7.3]]},
  {t:"Ibadat — Ramadan Companion",s:"Android app + web / Islamic lifestyle",c:"mobile",
   d:"A Bangla Ramadan companion for Android and the web: sehri and iftar times for all 64 districts, alarms that ring even when the app is closed, duas, a tasbih counter, a zakat calculator and nearby mosques.",
   f:["Sehri & iftar times with live countdown and 30-day calendar","Sehri, iftar and prayer alarms that work even when the app is closed","Duas in Arabic with Bangla pronunciation and meaning","Digital tasbih, zakat & fitra calculator, fasting tracker","Nearby mosques map, Qibla compass and shareable roza card"],
   st:["Java","Android","JavaScript","HTML/CSS","Django","PWA","GitHub Actions"],
   repo:"https://github.com/MD-JAHID-HASAN893/ibadat",live:"https://jahidhasan2.pythonanywhere.com",
   apk:"https://drive.google.com/drive/folders/1If7-pqA55vSFwIEcUyhkEi_62Egoxn4q?usp=sharing",
   shotType:"phone",shots:["today","calendar","dua","tasbih"].map(x=>"https://raw.githubusercontent.com/MD-JAHID-HASAN893/ibadat/main/screenshots/"+x+".png"),shotNames:["Today","Ramadan calendar","Duas","Tasbih"],
   langs:[["JavaScript",57.4],["HTML",16.2],["CSS",11.4],["Python",8.0],["Java",7.0]]}
];
const EXP = [
  {n:"DIVINE IT LIMITED",r:"Software Engineer Intern",d:"Oct 2026 — Dec 2026",tag:"Internship",p:"Worked inside a professional software team — building features, learning production practices and shipping real code.",i:["Web application development","Database work with SQL","Version control with Git & GitHub"],a:"#d13a48",bg:"radial-gradient(ellipse at 75% 50%,#4a1420,#12070a 70%)"}
];
const ACHIEVEMENTS = [
  ["2025","7th World Invention Competition and Exhibition (WICE)","Bangladesh National Round · Participant"],
  ["2025","TEDxUttara","Talks on ideas, innovation and personal development"],
  ["2025","Seminar: The Drone Revolution","BASIS Students' Forum IUBAT Chapter & IUBAT IT Society"],
  ["2026","CSE Battle of Intellects — Summer 2026","Competitive programming contest · IUBAT"],
  ["2026","Mastering Python: From Zero to Hero","Training · Ostad"],
  ["2026","Full Stack Web Development with Python, Django, React & AI","Training · Ostad"],
  ["2026","International Leadership Competition 1.0","Master Minds · Participant"],
  ["University","Robotics competitions","Teamwork, innovation and technology-based problem solving"],
  ["University","Volunteering","Supporting university and student-focused events"]
];
/* Paste your profile links here */
const LINKS = {
  linkedin:"https://www.linkedin.com/in/md-jahid-hasan-448407393",
  github:"https://github.com/MD-JAHID-HASAN893",
  facebook:"https://www.facebook.com/md.jahid.hasan.654294",
  whatsapp:""
};

const $=s=>document.querySelector(s);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
addEventListener('scroll',()=>$('#nav').classList.toggle('solid',scrollY>60));
function fitHero(){const h=$('.hero'),t=$('.hero-title'),p=$('#portrait');const hb=h.getBoundingClientRect();
  const tb=t.getBoundingClientRect().bottom-hb.top;const bottom=parseFloat(getComputedStyle(p).bottom);
  p.style.height=Math.max(200,hb.height-bottom-tb-6)+'px';
  const sl=document.querySelector('.side.l'),nm=document.querySelector('.hero-name'),loc=sl&&sl.querySelector('.loc');
  if(sl&&getComputedStyle(sl).display!=='none'){sl.style.top='';sl.style.visibility='';if(loc)loc.style.display='';
    const gap=()=>nm.getBoundingClientRect().top-sl.getBoundingClientRect().bottom;
    if(gap()<20){const want=nm.getBoundingClientRect().top-hb.top-sl.offsetHeight-24;sl.style.top=Math.max(84,want)+'px';
      if(gap()<20&&loc){loc.style.display='none';sl.style.top=Math.max(84,nm.getBoundingClientRect().top-hb.top-sl.offsetHeight-24)+'px'}
      if(gap()<10)sl.style.visibility='hidden'}}}
fitHero();setTimeout(fitHero,1300);addEventListener('resize',fitHero);document.fonts&&document.fonts.ready.then(fitHero);

function countUp(el,n){let i=0;const t=setInterval(()=>{el.textContent=String(++i).padStart(2,'0');if(i>=n)clearInterval(t)},40)}
new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){countUp(e.target,SKILLS.length);o.unobserve(e.target)}})).observe($('#skillCount'));
new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){countUp(e.target,PROJECTS.length);o.unobserve(e.target)}})).observe($('#projCount'));

const stage=$('#stage');
$('#code').textContent=Array.from({length:40},(_,i)=>`const build_${i} = await ship(idea, { craft: true, curiosity: ∞ });   // ${i%3?'iterate':'refine'}`).join('\n');
const cats=['all',...new Set(SKILLS.map(s=>s[1]))];
const els=SKILLS.map(([n,c],i)=>{const e=document.createElement('div');e.className='skill';e.textContent=n.toUpperCase();e.dataset.c=c;
  e.dataset.s=i;e.style.fontSize=(innerWidth<600?(n.length>12?13:13+((i*37)%4)*4):18+((i*37)%4)*7)+'px';stage.appendChild(e);return e});
function layout(){const W=stage.clientWidth,H=stage.clientHeight,vis=els.filter(e=>!e.classList.contains('off')),n=vis.length;
  const cols=Math.max(2,Math.round(Math.sqrt(n*W/H*.55))),rows=Math.ceil(n/cols),cw=W/cols,rh=H/rows;
  const order=[...Array(cols*rows).keys()].sort(()=>Math.random()-.5);
  vis.forEach((e,k)=>{const c=order[k]%cols,r=Math.floor(order[k]/cols);
    const x=Math.max(8,Math.min(W-e.offsetWidth-8,c*cw+Math.random()*Math.max(0,cw-e.offsetWidth)));
    const y=Math.max(8,Math.min(H-e.offsetHeight-8,r*rh+Math.random()*Math.max(0,rh-e.offsetHeight)));
    e.style.transform=`translate(${x}px,${y}px)`});
  els.filter(e=>e.classList.contains('off')).forEach(e=>{e.style.transform=`translate(${Math.random()*W*.8}px,${Math.random()*H*.8}px)`})}
function filt(c){els.forEach(e=>e.classList.toggle('off',c!=='all'&&e.dataset.c!==c));layout()}
cats.forEach((c,i)=>{const b=document.createElement('button');b.className='chip'+(i?'':' on');b.textContent=c==='all'?'All skills':c;
  b.onclick=()=>{document.querySelectorAll('#filters .chip').forEach(x=>x.classList.remove('on'));b.classList.add('on');filt(c)};$('#filters').appendChild(b)});
setTimeout(layout,100);setInterval(layout,4500);addEventListener('resize',layout);

function mock(seed){const pts=Array.from({length:12},(_,i)=>`${i*9},${40-Math.abs(Math.sin(i*.9+seed))*30-i*1.5}`).join(' ');
  return `<div class="ui"><div class="sb"><i></i><i></i><i></i><i></i><i></i></div><div class="mn"><div class="k"></div><div class="k"></div><div class="k"></div>
  <div class="ch"><svg viewBox="0 0 100 50" preserveAspectRatio="none"><polyline points="${pts}" fill="none" stroke="#d13a48" stroke-width="1.2"/><polyline points="${pts} 99,50 0,50" fill="rgba(209,58,72,.15)" stroke="none"/></svg></div></div></div>`}
function shotHTML(p,i,n,big){if(!p.shots)return mock(i);
  const L=p.shots.slice(0,n),nm=k=>esc(p.t+' — '+((p.shotNames||[])[k]||'screenshot'));
  const fb=`onerror="this.closest('.phones,.webshot,.gallery').outerHTML=mock(${i})"`;
  if(p.shotType==='phone')return `<div class="phones">${L.map((u,k)=>`<img src="${u}" alt="${nm(k)}" loading="lazy" ${fb}>`).join('')}</div>`;
  if(!big)return `<div class="webshot"><img src="${L[0]}" alt="${nm(0)}" loading="lazy" ${fb}><span class="real">Real screenshot</span></div>`;
  return `<div class="gallery"><div class="gmain"><img id="gMain" src="${L[0]}" alt="${nm(0)}" ${fb}><span class="gcap" id="gCap">${esc((p.shotNames||[])[0]||'')}</span></div>
    <div class="gthumbs">${L.map((u,k)=>`<button class="${k?'':'on'}" onclick="setShot(this,'${u}','${esc((p.shotNames||[])[k]||'')}')"><img src="${u}" alt="${nm(k)}" loading="lazy"></button>`).join('')}</div></div>`}
function setShot(btn,u,cap){const g=btn.closest('.gallery');g.querySelector('#gMain').src=u;g.querySelector('#gCap').textContent=cap;
  g.querySelectorAll('.gthumbs button').forEach(b=>b.classList.toggle('on',b===btn))}
const pc=['all',...new Set(PROJECTS.map(p=>p.c))];
pc.forEach((c,i)=>{const b=document.createElement('button');b.className='chip'+(i?'':' on');b.textContent=c==='all'?'All projects':c;
  b.onclick=()=>{document.querySelectorAll('#pfilters .chip').forEach(x=>x.classList.remove('on'));b.classList.add('on');
  document.querySelectorAll('.proj').forEach(p=>p.classList.toggle('hide',c!=='all'&&p.dataset.c!==c))};$('#pfilters').appendChild(b)});
const LANG_COLORS={Python:"#3572A5",HTML:"#e34c26",CSS:"#663399",JavaScript:"#f1e05a",TypeScript:"#3178c6","C#":"#178600","C++":"#f34b7d",C:"#555555",Dart:"#00B4AB",Java:"#b07219",Kotlin:"#A97BFF",Swift:"#F05138",Shell:"#89e051",PHP:"#4F5D95",Dockerfile:"#384d54",CMake:"#DA3434"};
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function langBar(p,full){const L=(p.langs||[]).filter(l=>l[1]>=0.5);if(!L.length)return full?'<div class="lang-empty">No code published on GitHub yet</div>':'';
  const bar=`<div class="langbar">${L.map(([n,v])=>`<i style="width:${v}%;background:${LANG_COLORS[n]||'#8b8b8b'}" title="${esc(n)} ${v}%"></i>`).join('')}</div>`;
  const list=`<div class="langlist">${L.slice(0,full?8:3).map(([n,v])=>`<span><b style="background:${LANG_COLORS[n]||'#8b8b8b'}"></b>${esc(n)} <em>${v}%</em></span>`).join('')}</div>`;
  return bar+list}
function ago(iso){if(!iso)return '';const d=(Date.now()-new Date(iso))/864e5;
  return d<1?'today':d<2?'yesterday':d<30?Math.floor(d)+' days ago':d<365?Math.floor(d/30)+' month'+(d>=60?'s':'')+' ago':Math.floor(d/365)+' year'+(d>=730?'s':'')+' ago'}
function renderCard(p,i){const d=document.querySelector(`.proj[data-i="${i}"]`);if(!d)return;
  d.querySelector('.cardlang').innerHTML=langBar(p,false);
  d.querySelector('.cardmeta').innerHTML=(p.live?'<span class="live"><b></b>Live</span>':'')+(p.updated?`<span class="mono">Updated ${ago(p.updated)}</span>`:'')}
PROJECTS.forEach((p,i)=>{const d=document.createElement('div');d.className='proj reveal';d.dataset.c=p.c;d.dataset.i=i;
  d.innerHTML=`<div class="shot">${shotHTML(p,i,3)}</div><div class="body"><span class="mono">Project ${String(i+1).padStart(2,'0')} / ${esc(p.c)}</span><h4>${esc(p.t.toUpperCase())}</h4><div class="sub">${esc(p.s)}</div>
  <div class="cardlang"></div><div class="row"><span class="cardmeta"></span><span class="mono" style="color:var(--red)">View ↗</span></div></div>`;
  d.onclick=()=>openModal(i);$('#projects').appendChild(d);io.observe(d);renderCard(p,i)});
function openModal(i){const p=PROJECTS[i];$('#mShot').innerHTML=shotHTML(p,i,4,true);$('#mNo').textContent=`Project ${String(i+1).padStart(2,'0')} / ${p.c}`;
  $('#mTitle').textContent=p.t.toUpperCase();$('#mSub').textContent=p.s;$('#mDesc').textContent=p.d;
  $('#mFeat').innerHTML=p.f.map(x=>`<li>— ${esc(x)}</li>`).join('');$('#mStack').innerHTML=p.st.map(x=>`<span>${esc(x)}</span>`).join('');
  $('#mLang').innerHTML=langBar(p,true);
  $('#mGh').textContent=p.fromGH?`Live from GitHub${p.updated?' · updated '+ago(p.updated):''}${p.stars?' · ★ '+p.stars:''}`:'From GitHub';
  const r=$('#mRepo');if(p.repo){r.href=p.repo;r.style.display=''}else r.style.display='none';
  const l=$('#mLive');if(p.live){l.href=p.live;l.style.display=''}else l.style.display='none';
  const a=$('#mApk');if(p.apk){a.href=p.apk;a.style.display=''}else a.style.display='none';
  $('#modal').classList.add('open');document.body.style.overflow='hidden'}

/* ---- Live data from GitHub (public API, no key needed) ---- */
async function gh(path){const k='gh:'+path;
  try{const c=JSON.parse(sessionStorage.getItem(k)||'null');if(c&&Date.now()-c.t<36e5)return c.v}catch(e){}
  const r=await fetch('https://api.github.com/'+path,{headers:{Accept:'application/vnd.github+json'}});
  if(!r.ok)throw new Error(r.status);const v=await r.json();
  try{sessionStorage.setItem(k,JSON.stringify({t:Date.now(),v}))}catch(e){}return v}
async function loadGitHub(){await Promise.all(PROJECTS.map(async(p,i)=>{
  const m=(p.repo||'').match(/github\.com\/([^/]+\/[^/#?]+)/);if(!m)return;
  try{const [info,langs]=await Promise.all([gh('repos/'+m[1]),gh('repos/'+m[1]+'/languages')]);
    const tot=Object.values(langs).reduce((a,b)=>a+b,0);
    p.langs=tot?Object.entries(langs).map(([n,b])=>[n,Math.round(b/tot*1000)/10]).sort((a,b)=>b[1]-a[1]):[];
    if(info.homepage)p.live=info.homepage;if(info.html_url)p.repo=info.html_url;
    p.updated=info.pushed_at;p.stars=info.stargazers_count;p.fromGH=true;renderCard(p,i);
  }catch(e){/* offline or rate-limited: keep the fallback data */}}))}
loadGitHub();
$('#achList').innerHTML=ACHIEVEMENTS.map(([y,t,d])=>`<div class="ach"><span class="mono">${esc(y)}</span><div><b>${esc(t)}</b><p>${esc(d)}</p></div></div>`).join('');

function closeModal(){$('#modal').classList.remove('open');document.body.style.overflow=''}
$('#modal').onclick=e=>{if(e.target.id==='modal')closeModal()};addEventListener('keydown',e=>e.key==='Escape'&&closeModal());

let ei=0;EXP.forEach((x,i)=>{const t=document.createElement('div');t.className='exp-tab';t.innerHTML=`<span class="mono">0${i+1}/0${EXP.length}</span><div><b>${x.n}</b><span class="mono">${x.r}</span></div>`;
  t.onclick=()=>setExp(i);$('#expTabs').appendChild(t);$('#bars').appendChild(document.createElement('i'))});
function setExp(i){ei=(i+EXP.length)%EXP.length;const x=EXP[ei];$('#expStage').style.setProperty('--accent',x.a);$('#expBg').style.background=x.bg;
  $('#expText').innerHTML=`<div class="exp-fade"><div class="mono tag">0${ei+1} / Professional experience &nbsp;<span style="border:1px solid ${x.a};padding:3px 6px;color:${x.a}">${x.tag}</span></div>
  <h2>${x.n.replace(' ','<br>')}</h2><div class="role">${x.r} <span class="mono">${x.d}</span></div><p style="color:var(--muted);max-width:420px;line-height:1.6">${x.p}</p>
  <div class="mono" style="margin-top:24px">Selected contributions</div><ul>${x.i.map(k=>`<li>${k}</li>`).join('')}</ul></div>`;
  document.querySelectorAll('.exp-tab').forEach((t,k)=>t.classList.toggle('on',k===ei));document.querySelectorAll('#bars i').forEach((t,k)=>t.classList.toggle('on',k===ei));
  $('#expIdx').textContent=`0${ei+1}/0${EXP.length}`}
function expGo(d){setExp(ei+d)}setExp(0);
if(EXP.length<2){document.querySelector('.exp-nav').style.display='none';const t=$('#expTabs');t.style.gridTemplateColumns='1fr';t.style.maxWidth='340px';t.style.justifySelf='end';t.firstElementChild.style.minHeight='260px';t.firstElementChild.insertAdjacentHTML('beforeend','<div class="mono" style="color:var(--red)"><span class="dot"></span> Currently here</div>')}

let nl=0;Object.entries(LINKS).forEach(([k,v])=>{const a=document.getElementById('l-'+k);if(!a)return;if(v){a.href=v;a.querySelector('.mono').textContent=String(++nl).padStart(2,'0')}else a.remove()});
$('#chCount').textContent=String(nl+1).padStart(2,'0')+' channels';
function copyMail(el){navigator.clipboard?.writeText('jahidshan770@gmail.com');$('#copyTxt').textContent='Copied ✓';setTimeout(()=>$('#copyTxt').textContent='Copy',1800)}
const mqT=['Systems into reality','The next chapter starts here','Ideas into interfaces','Engineering with intention'];
$('#mq').innerHTML=[...mqT,...mqT,...mqT,...mqT].map(t=>`<span>${t}</span><span>◆</span>`).join('');

/* ---- CV viewer (renders the PDF with pdf.js) ---- */
const CV_FILE='Md_Jahid_Hasan_CV.pdf',PDFJS='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
let cvLoaded=false;
function loadScript(src){return new Promise((ok,no)=>{const t=document.createElement('script');t.src=src;t.onload=ok;t.onerror=no;document.head.appendChild(t)})}
async function renderCV(){const box=$('#cvPages');
  try{if(!window.pdfjsLib)await loadScript(PDFJS+'pdf.min.js');
    pdfjsLib.GlobalWorkerOptions.workerSrc=PDFJS+'pdf.worker.min.js';
    const pdf=await pdfjsLib.getDocument(CV_FILE).promise;box.innerHTML='';
    const w=Math.min(900,box.clientWidth-24),dpr=Math.min(window.devicePixelRatio||1,2.5);
    for(let n=1;n<=pdf.numPages;n++){const page=await pdf.getPage(n),v1=page.getViewport({scale:1}),sc=w/v1.width,vp=page.getViewport({scale:sc*dpr});
      const cv=document.createElement('canvas');cv.width=vp.width;cv.height=vp.height;cv.style.width=w+'px';cv.style.height=(vp.height/dpr)+'px';
      box.appendChild(cv);await page.render({canvasContext:cv.getContext('2d'),viewport:vp}).promise}
    cvLoaded=true;
  }catch(e){box.innerHTML=`<div class="cvload"><p>The CV could not be shown here.</p><a class="btn red" href="${CV_FILE}" target="_blank" rel="noopener">Open the PDF ↗</a></div>`}}
function openCV(){$('#cvView').classList.add('open');document.body.style.overflow='hidden';if(!cvLoaded)renderCV()}
function closeCV(){$('#cvView').classList.remove('open');document.body.style.overflow=''}
addEventListener('keydown',e=>{if(e.key==='Escape')closeCV()});
