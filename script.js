const SKILLS = [
  ["C","languages"],["C++","languages"],["C#","languages"],["Python","languages"],["Dart","languages"],
  ["Django","backend"],["ASP.NET Core","backend"],["REST API","backend"],
  ["Flutter","mobile"],["Firebase","mobile"],
  ["HTML","frontend"],["CSS","frontend"],["Tailwind CSS","frontend"],["Bootstrap","frontend"],
  ["MySQL","database"],["PostgreSQL","database"],["SQLite","database"],
  ["Git","tools"],["GitHub","tools"]
];
const PROJECTS = [
  {t:"Smart Office Management System",s:"Office operations / HR management",c:"web",d:"A role-based office management web app for Admin, HR and Employees — attendance check-in/out, meeting room booking, task management and leave requests, each with its own dashboard.",f:["Role-based dashboards for Admin, HR & Employee","Attendance check-in / check-out with history","Meeting room booking","Task assignment and tracking","Leave request management"],st:["Python","Django","SQLite","Tailwind CSS"],repo:"https://github.com/MD-JAHID-HASAN893/smart-office"},
  {t:"GreenMind AI",s:"Plant care / artificial intelligence",c:"mobile",d:"An AI-powered Flutter plant care assistant for gardening — identify plants, detect diseases and get personalised care advice, with a smart chatbot for gardening questions.",f:["Plant identification","Plant disease detection","Personalised care recommendations","AI chatbot for gardening questions","Login and cloud data with Firebase"],st:["Flutter","Dart","Firebase","Gemini AI","Riverpod"],repo:"https://github.com/MD-JAHID-HASAN893/greenmind_ai"},
  {t:"Grindhouse Gym",s:"Fitness / gym management",c:"web",d:"A complete Gym Management System built with ASP.NET Core MVC. It manages members, trainers, memberships, payments and daily gym operations through a user-friendly interface with organised admin features.",f:["Admin login with ASP.NET Core Identity","Membership plan management (full CRUD)","Member management with photo, plan & trainer assignment","Trainer management with specialization & shifts","Automatic database creation on first run"],st:["ASP.NET Core 8 MVC","C#","Entity Framework Core","SQLite","Bootstrap 5"],repo:"https://github.com/MD-JAHID-HASAN893/GrindhouseGym"}
];
const EXP = [
  {n:"DIVINE IT LIMITED",r:"Software Engineer Intern",d:"Internship",tag:"Internship",p:"Working inside a professional software team — building features, learning production practices and shipping real code.",i:["Web application development","Database work with SQL","Version control with Git & GitHub"],a:"#d13a48",bg:"radial-gradient(ellipse at 75% 50%,#4a1420,#12070a 70%)"}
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
  e.dataset.s=i;e.style.fontSize=(innerWidth<600?13+((i*37)%4)*4:18+((i*37)%4)*7)+'px';stage.appendChild(e);return e});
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
const pc=['all',...new Set(PROJECTS.map(p=>p.c))];
pc.forEach((c,i)=>{const b=document.createElement('button');b.className='chip'+(i?'':' on');b.textContent=c==='all'?'All projects':c;
  b.onclick=()=>{document.querySelectorAll('#pfilters .chip').forEach(x=>x.classList.remove('on'));b.classList.add('on');
  document.querySelectorAll('.proj').forEach(p=>p.classList.toggle('hide',c!=='all'&&p.dataset.c!==c))};$('#pfilters').appendChild(b)});
PROJECTS.forEach((p,i)=>{const d=document.createElement('div');d.className='proj reveal';d.dataset.c=p.c;
  d.innerHTML=`<div class="shot">${mock(i)}</div><div class="body"><span class="mono">Project ${String(i+1).padStart(2,'0')} / ${p.c}</span><h4>${p.t.toUpperCase()}</h4><div class="sub">${p.s}</div>
  <div class="row"><span class="mono">${p.st.slice(0,3).join(' · ')}</span><span class="mono" style="color:var(--red)">View ↗</span></div></div>`;
  d.onclick=()=>openModal(i);$('#projects').appendChild(d);io.observe(d)});
function openModal(i){const p=PROJECTS[i];$('#mShot').innerHTML=mock(i);$('#mNo').textContent=`Project ${String(i+1).padStart(2,'0')} / ${p.c}`;
  $('#mTitle').textContent=p.t.toUpperCase();$('#mSub').textContent=p.s;$('#mDesc').textContent=p.d;
  $('#mFeat').innerHTML=p.f.map(x=>`<li>— ${x}</li>`).join('');$('#mStack').innerHTML=p.st.map(x=>`<span>${x}</span>`).join('');
  const r=$('#mRepo');if(p.repo){r.href=p.repo;r.style.display=''}else r.style.display='none';
  $('#modal').classList.add('open');document.body.style.overflow='hidden'}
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
