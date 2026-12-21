'use strict'
const icons={
left:'<path d="m15 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',
menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',message:'<path d="M21 11.5a9 9 0 0 1-13 8L3 21l1.5-5a9 9 0 1 1 16.5-4.5Z"/><path d="M8 11.5h.1m3.9 0h.1m3.9 0h.1" stroke-width="2.5"/>',
git:'<path d="M9 21v-3c-4 1.3-4-2-6-2.5M15 21v-3.7q0-1.5-.8-2.1C20 14.6 21 9 18 6q.6-2-.1-3.7Q16 2 14 3.8a10 10 0 0 0-5 0Q7 2 5 2.3q-.7 1.7 0 3.7C2 9 3 14.6 9.8 15.2Q9 16 9 17.3"/>',
linkedin:'<path d="M4 9v11M4 4h.1M10 20V9m0 5q0-5 5-5t5 5v6" stroke-width="3.3"/>',
email:'<rect x="2.5" y="4.5" width="19" height="15" rx="3"/><path d="m3 6 9 7 9-7"/>',
flip:'<path d="M21 11a9 9 0 0 0-15-6L3 8m0-5v5h5M3 13a9 9 0 0 0 15 6l3-3m0 5v-5h-5"/>',
play:'<path d="m6 4 13 8-13 8Z" fill="currentColor"/>',
doc:'<path d="M5 2h9l5 5v15H5zM13 2v6h6M9 12h6m-6 4h5"/>',
list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.2M3 12h.2M3 18h.2"/>',
grid:'<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/>',
zoom:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6m-11-14v6m-3-3h6"/>',
copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V3H3v12h2"/>',
code:'<path d="m7 6-5 6 5 6m10-12 5 6-5 6M14 3l-4 18"/>',
server:'<rect x="2" y="3" width="20" height="7" rx="2"/><rect x="2" y="14" width="20" height="7" rx="2"/><path d="M6 6.5h1m-1 11h1"/>',
data:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14a8 3 0 0 0 16 0V5M4 12a8 3 0 0 0 16 0"/>',
chart:'<path d="M3 3v18h18M7 17v-4m6 4V9m6 8V4"/>',
model:'<circle cx="12" cy="12" r="2.8"/><path d="m12 2 8.7 5v10L12 22l-8.7-5V7zM3.3 7l6 3.6M20.7 7l-6 3.6M12 15v7"/>'
}
const icon=name=>'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">'+icons[name]+'</svg>'
document.querySelectorAll('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon))
const all=s=>[...document.querySelectorAll(s)]
const press=(el,on)=>el.setAttribute('aria-pressed',on)
const mq=matchMedia('(max-width:760px)'),reduce=matchMedia('(prefers-reduced-motion:reduce)')
let paused=reduce.matches,toastId
function animate(el,from={opacity:0,transform:'translateY(12px)'},ms=420){
 if(!paused)el.animate([from,{opacity:1,transform:'none'}],{duration:ms,easing:'cubic-bezier(.2,.82,.22,1)'})
}
function setMotion(value){
 paused=value;document.body.classList.toggle('paused',paused)
 document.documentElement.style.scrollBehavior=paused?'auto':'smooth'
 const mt=$('motionToggle');if(mt){mt.textContent=paused?'Enable motion':'Pause motion';press(mt,paused)}
}
setMotion(paused);if($('motionToggle'))$('motionToggle').onclick=()=>setMotion(!paused);reduce.onchange=()=>setMotion(reduce.matches)
function menu(open){$('menu').setAttribute('aria-expanded',open);$('navigation').classList.toggle('open',open)}
$('menu').onclick=()=>menu(!$('navigation').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)})
function watch(){
 if($('portfolio').hidden)return
 let id='home';for(let el of all('main#portfolio>section'))if(el.getBoundingClientRect().top<=innerHeight*.34)id=el.id
 if(scrollY+innerHeight>=document.documentElement.scrollHeight-2)id='contact'
 for(let a of all('nav a,.talk')){if(a.hash==='#'+id){a.classList.add('here');a.setAttribute('aria-current','location')}else{a.classList.remove('here');a.removeAttribute('aria-current')}}
}
addEventListener('scroll',watch,{passive:true});watch()
function toast(msg){clearTimeout(toastId);$('status').textContent=msg;$('status').classList.add('show');toastId=setTimeout(()=>$('status').classList.remove('show'),2500)}
for(const btn of all('.mail'))btn.onclick=async()=>{
 try{await navigator.clipboard.writeText('keerthigasris2805@gmail.com');toast('Email address copied')}
 catch{let el=document.querySelector('#contact .mail');let r=document.createRange();r.selectNodeContents(el);getSelection().removeAllRanges();getSelection().addRange(r);el.scrollIntoView({block:'center'});toast('Select and copy the email address')}
}
const brands=['<circle cx="12" cy="12" r="1.8" fill="currentColor"/>'+[0,60,120].map(a=>'<ellipse cx="12" cy="12" rx="11" ry="4.2" transform="rotate('+a+' 12 12)"/>').join(''),'<path d="M12 1 22 6.5V17.5L12 23 2 17.5V6.5Z"/><text x="5.6" y="15.3" font-size="9" font-family="monospace" fill="currentColor" stroke="none">JS</text>', '<path stroke="none" fill="currentColor" d="M6 6V3Q6 .4 12 .4T18 3V10Q18 11.6 15.6 11.6H9Q5 11.6 5 16.5H3Q.5 16.5.5 12T3 7H12V6ZM9 2.4a1.1 1.1 0 1 0 .01 0M18 18V21Q18 23.6 12 23.6T6 21V14Q6 12.4 8.5 12.4H15Q19 12.4 19 7.5H21Q23.5 7.5 23.5 12T21 17H12V18ZM15 19.4a1.1 1.1 0 1 0 .01 0" fill-rule="evenodd"/>',icons.data]
all('[data-brand]').forEach(el=>el.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">'+brands[el.dataset.brand]+'</svg>'))
let viewing=new Set()
const canvases=all('.ribbon')
const observe=new IntersectionObserver(es=>{for(const e of es){if(e.isIntersecting)viewing.add(e.target);else viewing.delete(e.target)}})
canvases.forEach(el=>observe.observe(el))
function ribbon(canvas,moment){
 const alt=canvas===canvases[1],ctx=canvas.getContext('2d')
 const ratio=Math.min(devicePixelRatio,1.6),w=canvas.offsetWidth,h=canvas.offsetHeight
 if(!w||!h)return
 if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio)}
 ctx.setTransform(canvas.width/1500,0,0,canvas.height/880,0,0);ctx.clearRect(0,0,1500,880)
 ctx.globalCompositeOperation='lighter'
 const base=ctx.createLinearGradient(0,0,1480,0)
 ;activePalette.wave.forEach((c,i)=>base.addColorStop(i/5,c))
 ctx.strokeStyle=base
 for(let k=-21;k<=21;k++){
 const d=k*3.1,s=Math.sin(moment+.041*k),c=Math.cos(moment*.7+.04*k)
 ctx.beginPath()
 if(!alt){
 ctx.moveTo(-20,740+d*.28)
 ctx.bezierCurveTo(280,522+d*1.6+s*67,365,955-d*1.3,565,563+d*.15+c*47)
 ctx.bezierCurveTo(780,92+d*2+s*76,842,178-d*1.9,1019,279+s*52)
 ctx.bezierCurveTo(1240,398+d*1.5,1400,211-d*1.2,1520,54+s*90+d*1.7)
 }else{
 ctx.moveTo(-5,99+d*1.1+s*40);ctx.bezierCurveTo(250,487+d,346,484-d,588,585+d*.16+c*42);ctx.bezierCurveTo(905,722+d*1.6,889,851-d,1180,766+s*50);ctx.quadraticCurveTo(1425,685+d*1.45,1530,791-d*.9)
 }
 ctx.lineWidth=k===0?2.7:1.05;ctx.globalAlpha=k===0?.98:.42-.012*Math.abs(k);ctx.stroke()
 if(k%5===0){ctx.lineWidth=15;ctx.globalAlpha=.042;ctx.stroke();ctx.lineWidth=62;ctx.globalAlpha=.011;ctx.stroke()}
 }
 ctx.fillStyle=activePalette.spark
 for(let i=0;i<58;i++){
 ctx.globalAlpha=.38+.26*Math.cos(i+moment*3)
 ctx.fillRect((i*457.4)%1500,(i*95.8+moment*11+100*Math.sin(i)+900)%880,1+i%2,1+i%2)
 }
}
let tick=0,last=0,timed=0,swing=-8,vel=0,drag=null,didDrag=false
const badge=$('badge'),cord=document.querySelector('.cord')
function motionFrame(now){
 requestAnimationFrame(motionFrame)
 if(now-last<29||document.hidden)return
 last=now
 if(!paused){tick+=.018;for(let el of viewing)ribbon(el,tick)}
 if(!drag&&!paused&&(viewing.has(canvases[1])||Math.abs(vel)>.02||Math.abs(swing+5)>1.8)){
  vel+=(-5+Math.cos(tick*1.9)*1.7-swing)*.045;vel*=.90;swing+=vel
  cord.style.setProperty('--swing',swing+'deg')
 }
}
canvases.forEach(c=>ribbon(c,0));requestAnimationFrame(motionFrame)
badge.onpointerdown=e=>{if(e.button)return;didDrag=false;drag={x:e.clientX,a:swing};badge.setPointerCapture(e.pointerId)}
badge.onpointermove=e=>{if(!drag)return;const diff=e.clientX-drag.x;if(Math.abs(diff)>4)didDrag=true
 let v=Math.max(-36,Math.min(36,drag.a-diff*.23));vel=Math.max(-4,Math.min(4,v-swing));swing=v}
badge.onpointerup=badge.onpointercancel=()=>{drag=null;if(paused)swing=0}
badge.onclick=e=>{if(!didDrag||!e.detail){
 const shown=badge.getAttribute('aria-pressed')!=='true'
 press(badge,shown)
 badge.setAttribute('aria-label',shown?'Keerthiga Sri S, Master of Computer Applications, Periyar University, Salem. Tap to see portrait.':'Swing Keerthiga Sri S’s ID. Drag or use arrow keys. Tap to flip.')
 }didDrag=false}
badge.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();if(!paused)vel=e.key==='ArrowLeft'?3.8:-3.8}}
function toggleProfile(open){
 $('profile').hidden=!open;$('read').setAttribute('aria-expanded',open)
 $('read').innerHTML=(open?'Hide full profile':'Read full profile')+' <span class="dot">'+(open?'−':'＋')+'</span>'
 if(open){animate($('profile'));$('profile').scrollIntoView({block:'start'})}else{$('read').focus({preventScroll:true});$('about').scrollIntoView()}
}
$('read').onclick=()=>toggleProfile($('profile').hidden)
$('collapse').onclick=()=>toggleProfile(false)
const orbit=$('orbit'),order=[0,3,1,2],covers=[4,0,0,0]
let pos=0,down=null,moved=false

function makeCube(){
 let turn=0, prior=0
 const titles=['Dynamic Pricing','Guest Faculty','HealthWise AI','Expense Tracker']
 const cube=$('crystal'),handle=$('grab')
const marks=['<path d="m28 32-19 18 19 18M72 32l19 18-19 18M59 20 41 80"/>','<path d="M17 78V62M39 78V47M61 78V55M83 78V30M14 43l24-18 21 10 22-21M64 14h17v17"/>','<path d="M49 85 17 53C-5 26 29 2 49 26 70 2 105 26 83 53L49 85ZM13 49h22l6-12 11 27 8-15h25"/>','<path d="M87 42V31H21a8 8 0 0 1-1-16h52v16m-59-7v49a10 10 0 0 0 10 10h64V69M93 44H69a11 11 0 0 0 0 22h24zM70 55h1"/>']
function facet(n){
 const face=document.createElement('span');face.className='facet'
 face.style.setProperty('--orientation',n<4?'rotateY('+90*n+'deg)':'rotateX('+(n===4?90:-90)+'deg)')
 const etch='<path d="M12 28V12H28M72 12H88V28M88 72V88H72M28 88H12V72M20 8H80M20 92H80M8 20V80M92 20V80"/><path stroke-dasharray="0.7 1.8" d="M22 5H78M22 95H78M5 22V78M95 22V78"/>'
 face.innerHTML='<svg class="etch" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width=".45">'+etch+'</svg>'+
 (n<4?'<svg class="mark" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="'+(n?5:8)+'">'+marks[[1,0,2,3][n]]+'</svg>':'<svg class="crown" viewBox="0 0 64 42"><use href="#ks"/></svg>')
 cube.append(face)
}
document.querySelector('.monogram path').id='ks'
for(let n=0;n<6;n++)facet(n)
function spin(offset=0){
 cube.style.transform='rotateX(-22deg) rotateY('+(-32-turn*90+offset)+'deg)'
}

 const stage=$('cubeStage')
 function sync(){
   const delta=pos-prior
   turn+=delta===3?-1:delta===-3?1:delta
   prior=pos
   spin()
   $('showArt').innerHTML='<small>0'+(pos+1)+' / 04</small>'+titles[pos]+' <span>↗</span>'
   handle.setAttribute('aria-label','Open '+titles[pos]+'. Drag or use arrow keys to rotate.')
 }
 $('prevArt').onclick=()=>project(pos-1)
 $('nextArt').onclick=()=>project(pos+1)
 $('showArt').onclick=()=>openPage('work',order[pos])
 stage.onkeydown=e=>{
   if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();project(pos+(e.key==='ArrowLeft'?-1:1))}
 }
let start=null,moved=false
handle.onpointerdown=e=>{
 if(e.button||!e.isPrimary)return
 start=e.clientX;moved=false;cube.style.transition='none';handle.setPointerCapture(e.pointerId)
}
handle.onpointermove=e=>{
 if(start===null)return
 const dx=e.clientX-start
 if(Math.abs(dx)>6)moved=true
 spin(Math.max(-148,Math.min(148,dx*200/handle.offsetWidth)))
}
function done(e){
 if(start===null)return
 let dx=e.clientX-start;start=null;cube.style.transition=''
 if(e.type==='pointerup'&&Math.abs(dx)>25)project(pos-Math.sign(dx)*(Math.abs(dx)>handle.offsetWidth*.72?2:1));else spin()
}
handle.onpointerup=handle.onpointercancel=done
handle.onclick=e=>{if(!moved||!e.detail)openPage('work',order[pos]);moved=false}
stage.onpointermove=e=>{
 if(paused||e.pointerType!=='mouse'||start!==null)return
 const r=stage.getBoundingClientRect()
 stage.style.setProperty('--lookX',((e.clientX-r.left)/r.width-.5)*14+'deg')
 stage.style.setProperty('--lookY',(.5-(e.clientY-r.top)/r.height)*12+'deg')
}
stage.onpointerleave=()=>{stage.style.setProperty('--lookX','0deg');stage.style.setProperty('--lookY','0deg')}

 return sync
}
const syncCube=makeCube()

order.forEach((id,k)=>{
 const el=document.createElement('button'),img=assets.images[id][covers[id]],label=P[id][0]
 el.className='slide';el.setAttribute('aria-label',label);el.style.setProperty('--cover','url('+img+')');el.innerHTML='<img src="'+img+'" loading="lazy" decoding="async" alt="" draggable="false">'
 el.onclick=e=>{if(e.detail&&moved)return;k===pos?openPage('work',id):project(k)};orbit.append(el)
 let stop=document.createElement('button');stop.textContent='0'+(k+1);stop.setAttribute('aria-label','Go to '+label);stop.onclick=()=>project(k);$('index').append(stop)
})
function project(k){
 pos=(k+4)%4;syncCube()
 all('.slide').forEach((el,i)=>{
 const rel=(i-pos+5)%4-1
 if(rel===2)el.removeAttribute('data-s');else el.dataset.s=rel
 el.inert=rel===2;el.tabIndex=rel===0?0:-1
 })
 all('#index button').forEach((b,i)=>press(b,i===pos))
 $('number').textContent='0'+(pos+1)+' / 04';$('pTitle').textContent=P[order[pos]][0];animate($('pTitle'))
}
orbit.onpointerdown=e=>{if(e.button!==0)return;down=e.clientX;moved=false;e.target.setPointerCapture(e.pointerId)}
orbit.onpointerup=e=>{if(down===null)return;const x=e.clientX-down;down=null;moved=Math.abs(x)>12;if(Math.abs(x)>35)project(pos-Math.sign(x))}
orbit.onpointercancel=()=>down=null
$('before').onclick=()=>project(pos-1);$('after').onclick=()=>project(pos+1)
$('view').onclick=()=>openPage('work',order[pos]);project(0)
const finder=$('find')
function drop(open){
 $('options').hidden=!open;$('drop').setAttribute('aria-expanded',open)
 if(!open)return
 const filter=finder.value.trim().toLowerCase()
 $('options').replaceChildren()
 order.forEach((id,i)=>{
 if(![P[id][0],P[id][3],P[id][1],P[id][3].includes('Flask')?'Python':'',id<2?'machine learning':'',id===3?'GF-IMS':''].join(' ').toLowerCase().includes(filter))return
 const b=document.createElement('button');b.textContent=P[id][0];b.onclick=()=>{project(i);finder.value='';drop(false);$('view').focus({preventScroll:true})}
 $('options').append(b)
 })
 if(!$('options').childElementCount)$('options').innerHTML='<p>No match. Try Flask or React.</p>'
}
$('drop').onclick=()=>drop($('options').hidden);finder.onfocus=finder.oninput=finder.onclick=()=>drop(true)
finder.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();$('options').querySelector('button')?.click()};if(e.key==='ArrowDown')$('options').querySelector('button')?.focus()}
document.addEventListener('click',e=>{if(!e.target.closest('.findWrap'))drop(false)})
document.querySelector('.findWrap').addEventListener('focusout',e=>{if(e.relatedTarget&&!e.currentTarget.contains(e.relatedTarget))drop(false)})
const form=$('letter'),submitBtns=all('#letter button[type="submit"],button[form="letter"]'),emailRe=/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/
form.onkeydown=e=>{if(e.key==='Enter'&&(e.metaKey||e.ctrlKey)){e.preventDefault();form.requestSubmit()}}
form.onsubmit=async e=>{
 e.preventDefault();if(form.getAttribute('aria-busy')==='true')return
 const raw=Object.fromEntries(new FormData(form))
 const name=String(raw.name||'').trim(),email=String(raw.email||'').trim(),message=String(raw.message||'').trim(),website=String(raw.website||'')
 if(name.length<2||name.length>100){$('result').textContent='> Please enter your name (2–100 characters).';return}
 if(!email||email.length>254||!emailRe.test(email)){$('result').textContent='> Please enter a valid email address.';return}
 if(message.length<10||message.length>3000){$('result').textContent='> Please write a message (10–3000 characters).';return}
 const payload={name,email,inquiryType:'General Enquiry',message,website}
 form.setAttribute('aria-busy','true');submitBtns.forEach(b=>b.disabled=true)
 $('result').textContent='> Sending your message...'
 try{
 const res=await fetch('/api/contact',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(payload),signal:AbortSignal.timeout(18000)})
 const data=await res.json().catch(()=>null)
 if(!res.ok||!data||data.ok!==true||data.accepted!==true)throw Error()
 $('result').textContent='> Thank you! Your message has been sent.';form.reset()
 }catch{$('result').textContent='> Unable to send your message. Please try again.'}
 finally{form.removeAttribute('aria-busy');submitBtns.forEach(b=>b.disabled=false)}
}
if(!paused){
 const seen=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){animate(e.target,{opacity:.12,transform:'translateY(23px)'},700);seen.unobserve(e.target)}}),{threshold:.09})
 all('.introText,.contactBody,.studio,.headline,.scene').forEach(e=>seen.observe(e))
}


const skills=[
 ['code','Programming','Python · Java · JavaScript','I used Python for price prediction and JavaScript for interactive booking.',0,2,'Seat selection'],
 ['server','Tools','Git · GitHub · VS Code · Jupyter Notebook','I use Git to track changes and notebooks to explore datasets before training models.',0,4,'Admin dashboard'],
 ['code','Frontend','HTML5 · CSS3 · React.js · Bootstrap · Tailwind CSS','I connected the HealthWise assessment to a results screen that brings each measurement and its explanation together.',1,2,'HealthWise results'],
 ['server','Backend','Flask · Node.js · Express · REST APIs','I built the Flask routes that return model-adjusted prices to the storefront and display seven days of price history.',0,1,'Product pricing'],
 ['data','Databases','MySQL · SQLite','I used MySQL to connect department records and faculty profiles so administrators can look up appointments in one place.',3,0,'Faculty directory'],
 ['chart','Analytics','Pandas · NumPy · Excel · Tableau','I used Chart.js to show revenue trends and product categories on the pricing dashboard. At Devnest I worked with Pandas and Tableau to analyse engagement.',0,4,'Revenue dashboard'],
 ['model','Machine learning','Scikit-learn · Regression · Classification','I trained a Random Forest regressor for the pricing project. The storefront displays the resulting price alongside each product.',0,0,'Product catalogue']
]
skills.push(skills.splice(1,1)[0]);$('instruments').innerHTML=skills.map(s=>'<button>'+icon(s[0])+s[1]+'</button>').join('')
function skill(k){
 const [symbol,name,tools,copy,id,frame,title]=skills[k]
 all('#instruments button').forEach((b,i)=>press(b,i===k))
 $('sample').innerHTML='<h3>'+name+'</h3><div class="tech">'+tools+'</div><p>'+copy+'</p><button>'+icon('play')+'View '+title+'</button>'
 $('sample').querySelector('button').onclick=()=>openPage('work',id,frame);animate($('sample'))
}
all('#instruments button').forEach((b,k)=>b.onclick=()=>skill(k));skill(0)
const steps=[
['2020','Class X','Secondary School Education','Kalyana Sundram Higher Secondary School','Thanjavur'],
['2022','Class XII','Higher Secondary Education','Kalyana Sundram Higher Secondary School','Thanjavur'],
['Aug 2024','Livewire','IoT Intern','Livewire','Worked on a firefighting robot prototype using sensors and hardware-based automation.',4],
['2022–2025','B.Sc.','B.Sc. Computer Science','Kunthavai Naachiyaar Government Arts and Science College for Women, Thanjavur','80.05%'],
['May 2026','DevNest','Data Analyst Intern','DevNest','Analysed Instagram engagement and audience growth using Python, Pandas, Excel and Tableau.',1],
['Jun 2026','Tech S-Cube','Full Stack Development Intern','Tech S-Cube','Developed responsive interfaces and integrated Flask services for a QR-based attendance management system.',0],
['2025–2027','MCA','Master of Computer Applications','Periyar University, Salem','Pursuing · Computer Science']]
const models=['Cinematic Roadmap','Time Machine','Split Timeline','Filmstrip','Digital Passport','Visa Stamps','Star Atlas']
let styleId=Number(new URL(location.href).searchParams.get('j'))||7,atJ=5,autoJ
if(!models[styleId-1])styleId=7
if(![1,5,6,7].includes(styleId))styleId=7
const fmt=n=>String(n).padStart(2,'0'),sceneJ=$('scenery')
$('models').innerHTML=models.map((s,i)=>'<button><small>J'+fmt(i+1)+'</small>'+s+'</button>').join('')
all('#models button').forEach((b,k)=>b.onclick=()=>{
 styleId=k+1;const url=new URL(location.href);url.searchParams.set('j',styleId);url.hash='journey';history.replaceState(null,'',url);stopJ();paintJourney();$('journey').scrollIntoView({behavior:'instant'})
})
function paintJourney(){
 const [d,label,title,place,desc,c]=steps[atJ],kind=c==null?'Education':'Internship'
 all('#models button').forEach((b,i)=>press(b,i+1===styleId))
 const detail='<article class="story" aria-live="polite"><div class="meta">'+kind+' &nbsp; / &nbsp; '+d+'</div><h3>'+title+'</h3><b>'+place+'</b><p>'+desc+'</p>'+(c==null?'':'<button id="proof">View certificate ↗</button>')+'</article>'
 const nodes=(fn)=>steps.map((s,i)=>'<button data-j="'+i+'" aria-pressed="'+(i===atJ)+'" aria-label="'+s[0]+' '+s[1]+'">'+fn(s,i)+'</button>').join('')
 const dial=nodes((s,i)=>'<span>'+s[1]+'</span>')
 const y=[152,77,117,114,108,60,110],pts=y.map((v,i)=>[60+i*150,v])
 const pathD='M60 152'+pts.slice(1).map(([x,v],i)=>' C'+(x-71)+' '+y[i]+' '+(x-79)+' '+v+' '+x+' '+v).join('')
 const line='<svg viewBox="0 0 1020 234" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="run"><stop stop-color="#842eff"/><stop offset=".55" stop-color="#ed45ab"/><stop offset="1" stop-color="#ffb05e"/></linearGradient></defs>'+[19,13,7,0].map(v=>'<path transform="translate(0 '+v+')" d="'+pathD+'" stroke="url(#run)" fill="none" opacity="'+(v?.22:1)+'" stroke-width="'+(v?1:3)+'"/>').join('')+'<circle fill="#fff" r="4">'+(paused?'':'<animateMotion dur="7s" repeatCount="indefinite" path="'+pathD+'"/>')+'</circle></svg>'
 sceneJ.className='j'+styleId
 if(styleId===1)sceneJ.innerHTML='<div class="roadScroll"><div class="road">'+line+nodes((s,i)=>'<i></i><strong>'+s[1]+'</strong><small>'+s[0]+'</small>')+'</div></div>'+detail
 if(styleId===2)sceneJ.innerHTML='<div class="chrono"><div class="clock"><i style="transform:rotate('+atJ*51+'deg)"></i><strong class="ink">'+d.slice(-4)+'</strong><small>'+label+'</small></div>'+detail+'</div><div class="ticker">'+dial+'</div>'
 if(styleId===3)sceneJ.innerHTML='<div class="split"><div>'+nodes((s,i)=>'<span>'+s[1]+'</span><i></i><small>'+s[0]+'</small>')+'</div>'+detail+'</div>'
 if(styleId===4)sceneJ.innerHTML='<div class="reel">'+nodes((s,i)=>'<small>KS / '+fmt(i+1)+'</small><strong>'+s[1]+'</strong><span>'+s[0]+'</span>')+'</div>'+detail
 if(styleId===5)sceneJ.innerHTML='<div class="book"><div class="pageLeft"><div class="meta">Academic passport</div><img src="stage.webp" alt="Keerthiga Sri S"><b>Keerthiga Sri S</b><small>Thanjavur, India</small></div><div class="pageRight"><div class="seal">'+label+'<br>'+d+'</div>'+detail+'</div></div><div class="ticker">'+dial+'</div>'
 if(styleId===6){
 const stamps=nodes((s,i)=>`<span style="--tilt:${[-8,6,-3,7,-4,-8,5][i]}deg"><em>${s[5]==null?'ACADEMIC':'INTERNSHIP'}</em><strong>${s[1]}</strong><small>${s[0]}</small></span>`)
 sceneJ.innerHTML=`<div class="folio"><div class="leaf"><div class="folioHead">KEERTHIGA SRI S <span>✦</span></div><div class="stamps">${stamps}</div></div><div class="leaf"><div class="folioHead">ACADEMIC PASSPORT <span>${fmt(atJ+1)} / 07</span></div>${detail}<div class="foil" aria-hidden="true"></div></div></div>`
 }
 if(styleId===7){
 const coords=[[19,64],[26,28],[53,17],[79,33],[68,60],[44,48],[49,82]]
 const points=coords.map(p=>p.join(',')).join(' ')
 const globe=`<svg viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="orbital" cx=".28" cy=".2" r=".85"><stop stop-color="#eb70cf" stop-opacity=".32"/><stop offset=".68" stop-color="#6119c4" stop-opacity=".12"/><stop offset="1" stop-color="#c957ff" stop-opacity=".32"/></radialGradient></defs><g fill="none" stroke="#dba4ff" stroke-width=".16" stroke-opacity=".38" transform="rotate(-21 50 50)"><circle cx="50" cy="50" r="43" fill="url(#orbital)"/>${[9,18,27,36,41].map(r=>`<ellipse cx="50" cy="50" rx="${r}" ry="43"/><ellipse cx="50" cy="50" rx="43" ry="${r}"/>`).join('')}<ellipse cx="50" cy="50" rx="54" ry="20" stroke="#ffbf85" stroke-width=".33" stroke-opacity=".8"/></g><polyline points="${points}" fill="none" stroke="#ffc5e7" stroke-dasharray="1 1" stroke-width=".35"/><polyline class="traced" pathLength="1" points="${coords.slice(0,atJ+1).map(p=>p.join(',')).join(' ')}" fill="none" stroke="#ffb57a" stroke-width=".55"/></svg>`
 sceneJ.innerHTML=`<div class="atlas"><div class="sky">${globe}${nodes((s,i)=>'<span>'+fmt(i+1)+'</span>')}</div><div><div class="folioHead">PASSPORT &nbsp; / &nbsp; KEERTHIGA SRI S <span>${fmt(atJ+1)}</span></div>${detail}</div></div>`
 all('.sky button').forEach((b,i)=>{b.style.left=coords[i][0]+'%';b.style.top=coords[i][1]+'%';b.title=steps[i][1]})
 }
 all('#scenery [data-j]').forEach((b,i)=>{
 b.onclick=()=>{goJ(i);sceneJ.querySelector('[aria-pressed=true]').focus({preventScroll:true})}
 if(styleId===1){b.style.left=pts[i][0]/10.2+'%';b.style.top=y[i]/2.34+'%'}
 if(styleId===4)b.style.setProperty('--photo','url('+(steps[i][5]!=null?assets.cert[steps[i][5]]:'stage.webp')+')')
 })
 if($('proof'))$('proof').onclick=()=>{stopJ();openPage('cert',c)}
 const active=sceneJ.querySelector('[aria-pressed=true]'),strip=sceneJ.querySelector('.reel,.roadScroll,.ticker')
 if(strip)strip.scrollLeft=active.offsetLeft+(styleId===1?0:active.offsetWidth/2)-strip.clientWidth/2
 $('counter').textContent=fmt(atJ+1)+' / 07'
 if(!paused){
 const panel=sceneJ.querySelector('.pageRight,.story')
 panel.animate([{opacity:.25,transform:['','translateY(12px)','scale(.87)','translateX(16px)','translateY(-12px)','perspective(900px) rotateY(-76deg)','rotateY(-18deg)','translateY(14px)'][styleId]},{opacity:1,transform:'none'}],{duration:490,easing:'ease-out'})
 }
}
function stopJ(){clearInterval(autoJ);autoJ=null;$('replay').textContent='▷  Play journey'}
function goJ(k,play=false){if(!play)stopJ();atJ=(k+7)%7;paintJourney()}
$('backJ').onclick=()=>goJ(atJ-1);$('nextJ').onclick=()=>goJ(atJ+1)
$('replay').onclick=()=>{if(autoJ)return stopJ();goJ(0);$('replay').textContent='Ⅱ  Pause';autoJ=setInterval(()=>{if(atJ===6||mode||document.hidden)return stopJ();goJ(atJ+1,true)},3700)}
$('journey').onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();goJ(atJ+(e.key==='ArrowRight'?1:-1));sceneJ.querySelector('[aria-pressed=true]').focus({preventScroll:true})}}
new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)stopJ()}).observe($('journey'))
paintJourney()
const studies=[
['AI-Driven Dynamic Pricing System','Featured · Individual project · MCA','An intelligent commerce platform that predicts product prices using machine learning, with interactive booking, price history and administrative analytics.','Python · Flask · SQLite · Scikit-learn · Chart.js','A single price gives shoppers little context. How does today’s price compare with the past week?','I connected a Random Forest regressor to Flask and built the storefront, seat map and admin dashboard.','A prediction is easier to interpret when a shopper can see the trend beside it.'],
['HealthWise AI','Team project · Backend Developer','A wellness application that combines health assessments, machine learning and personalised recommendations to provide educational health insights.','React · Flask · MySQL · Scikit-learn','How can someone revisit their measurements and understand what changed after an assessment?','Developed backend services for health assessments, data management and machine learning integration.','Validation matters before a measurement reaches a model. The results also need clear limits on what an estimate means.'],
['Expense Tracker','Individual project · Undergraduate Academic Project','A personal finance application for recording expenses, monitoring category budgets and analysing spending patterns through interactive reports.','Python · Flask · MySQL · JavaScript · Chart.js','A monthly total can hide overspending in an individual category.','I built the expense forms, connected them to MySQL and added category budgets and reports.','Recalculating balances after edits and deletions keeps the dashboard consistent with the transaction history.'],
['Guest Faculty Information & Academic Dossier Management System','Individual project · Periyar University','A university-focused application for managing guest faculty profiles, academic records, professional qualifications and accreditation documentation.','React · TypeScript · Node.js · Express · MySQL','How can university staff find a faculty record and reuse the same information for academic documentation?','I built the faculty profile and administrative directory workflows for Periyar University.','Separating public profile fields from administrative records makes it easier to control what visitors see.']]
function renderCase(r){
 const [title,tag,intro,tech,problem,role,lesson]=studies[pid],next=order[(order.indexOf(pid)+1)%4]
 $('overview').innerHTML='<div class="meta">'+tag+'</div><h1>'+title+'</h1><p>'+intro+'</p><div class="tech">'+tech+'</div>'
 $('build').innerHTML=[['The problem',problem],['My role',role],['Solution & features',r[6]],['Technical architecture',r[7]],['Key learning',lesson]].map(([n,t],i)=>'<section><div class="meta">'+fmt(i+1)+'</div><h3>'+n+'</h3><p>'+t+'</p></section>').join('')+'<button id="nextStory">Next project ↗<strong>'+studies[next][0]+'</strong></button>'
 $('nextStory').onclick=()=>{project(order.indexOf(next));show('work',next,0)}
}

const names=['Full-Stack Development','Data Analysis','The Joy of Computing Using Python','Google Cloud Computing','Internet of Things']
let certIndex=-1
$('issuers').innerHTML=names.map((n,i)=>'<button><span><small>'+issuers[i]+'</small>'+n+'</span>'+icon('zoom')+'</button>').join('')
function cert(k){
 k=(k+5)%5;if(k===certIndex)return
 certIndex=k;updateRail();all('#issuers button').forEach((b,i)=>press(b,i===k))
 $('scan').src=assets.cert[k];$('scan').alt=issuers[k]+' • '+names[k]
 animate($('scan'),{opacity:.3,transform:'perspective(1250px) rotateY(-13deg) translateX(-12px)'})
}
all('#issuers button').forEach((b,i)=>{
 b.onpointerenter=e=>{if(e.pointerType==='mouse'&&$('credentials').dataset.layout!=='archive')cert(i)}
 b.onfocus=()=>cert(i);b.onclick=()=>{cert(i);if($('credentials').dataset.layout==='index')openPage('cert',i)}
})
$('paper').onclick=()=>openPage('cert',certIndex);$('older').onclick=()=>cert(certIndex-1);$('newer').onclick=()=>cert(certIndex+1);cert(0)

const main=$('portfolio'),reader=$('viewer'),baseTitle=document.title
let savedY=0,savedFocus,mode='',pid=0,page=0,zoom=false
function openPage(type,id=0,at=0){
 savedY=scrollY;savedFocus=document.activeElement
 history.replaceState({y:savedY},'',location.href)
 history.pushState({type,id,at,own:true},'',address(type,id,at));show(type,id,at)
}
function address(type,id,at){return type==='cv'?'#resume':type==='cert'?'#certificate/'+(id+1):'#project/'+(['pricing','healthwise','expenses','faculty'][id])+'/'+(at+1)}
function show(type,id,at){
 mode=type;pid=id;main.hidden=true;reader.hidden=false;reader.className=mode
 const isWork=mode==='work',isCV=mode==='cv'
 $('pdf').hidden=!isCV;$('aside').hidden=isCV;$('overview').hidden=$('build').hidden=$('thumbs').hidden=!isWork
 $('now').textContent=isWork?'Case study':isCV?'Résumé':'Credentials'
 if(isWork){
 const r=P[pid]
 renderCase(r)
 $('thumbs').innerHTML=assets.images[pid].map((url,i)=>'<button aria-label="'+r[5][i]+'"><img alt="'+r[5][i]+'" loading="lazy" decoding="async" src="'+url+'"></button>').join('')
 all('#thumbs button').forEach((b,i)=>b.onclick=()=>display(i))
 }
 display(isWork?at:id)
 $('return').focus({preventScroll:true})
 window.scrollTo({top:0,behavior:'instant'})
}
function scale(on){
 $("visual").style.touchAction=on?"auto":"pan-y pinch-zoom"
 zoom=on;reader.classList.toggle('zoomed',zoom)
 $('zoom').textContent=zoom?'Fit to page':'Zoom in'
 $('visual').setAttribute('aria-label',zoom?'Fit to page':'Zoom in')
 $('viewscroll').scrollLeft=0
}
function display(i){
 scale(false)
 const work=mode==='work',cv=mode==='cv',images=work?assets.images[pid]:cv?[assets.page]:assets.cert
 page=(i+images.length)%images.length
 const title=work?P[pid][5][page]:cv?'Keerthiga Sri S · Résumé':names[page]
 document.title=cv?title:title+' | Keerthiga Sri S'
 $('panel').src=images[page];$('panel').alt=title
 $('position').textContent=(page+1)+' / '+images.length
 $('sceneText').innerHTML='<h3>'+title+'</h3>'+(work?'<p>'+notes[pid][page]+'</p>':cv?'':'<p>'+issuers[page]+'</p>')
 if(work)all('#thumbs button').forEach((b,k)=>press(b,page===k))
 animate($('panel'),{opacity:.3,transform:'scale(.985)'},315)
 history.replaceState({type:mode,id:work?pid:page,at:page,own:history.state?.own},'',address(mode,work?pid:page,page))
}
function returnMain(y){
 mode='';reader.hidden=true;main.hidden=false;document.title=baseTitle;scale(false)
 window.scrollTo({top:y??savedY,behavior:'instant'})
 savedFocus?.focus({preventScroll:true});watch()
}
function exit(){
 if(history.state?.own){history.back();return}
 const where=mode==='work'?'projects':mode==='cv'?'home':'credentials'
 if(where==='projects')project(order.indexOf(pid));if(where==='credentials')cert(page);history.replaceState(null,'','#'+where);returnMain(0);$(where).scrollIntoView({behavior:'instant'})
}
function route(){
 const [section,slug,num]=location.hash.slice(1).split('/')
 const id=['pricing','healthwise','expenses','faculty'].indexOf(slug)
 if(section==='project'&&id!==-1)show('work',id,Math.max(0,(parseInt(num)||1)-1))
 else if(section==='resume')show('cv',0,0)
 else if(section==='certificate'&&Number(slug)>=1&&Number(slug)<=5)show('cert',Number(slug)-1,0)
 else if(mode)returnMain(history.state?.y)
}
history.scrollRestoration='manual'
addEventListener('popstate',route)
$('return').onclick=exit
$('zoom').onclick=$('visual').onclick=()=>{scale(!zoom);window.scrollTo({top:0,behavior:'instant'})}
$('prev').onclick=()=>display(page-1);$('next').onclick=()=>display(page+1)
all('[data-cv]').forEach(b=>b.onclick=()=>openPage('cv'))
function gestures(el,cb){
 let x=null,y=0,prevent=false;el.style.touchAction='pan-y pinch-zoom'
 el.addEventListener('touchstart',e=>{prevent=false;x=e.touches.length===1?e.touches[0].clientX:null;y=e.touches[0].clientY},{passive:true})
 el.addEventListener('touchend',e=>{
 if(zoom||x===null||e.touches.length)return
 const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y
 if(Math.abs(dx)>42&&Math.abs(dx)>1.4*Math.abs(dy)){prevent=true;cb(-Math.sign(dx))}
 x=null},{passive:true})
 el.addEventListener('click',e=>{if(prevent&&e.detail){e.stopImmediatePropagation();e.preventDefault();prevent=false}},true)
}
gestures($('paper'),d=>cert(certIndex+d))
gestures($('visual'),d=>{if(mode!=='cv')display(page+d)})
$('viewscroll').style.touchAction='auto'
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){
 if(mode){if(zoom){scale(false);scrollTo({top:0,behavior:'instant'})}else exit()}
 else if($('navigation').classList.contains('open')){menu(false);$('menu').focus()}
 else if(!$('options').hidden){$('find').focus();drop(false)}else if(!$('profile').hidden){toggleProfile(false)}
 }
 if(!['ArrowRight','ArrowLeft'].includes(e.key))return
 const dir=e.key==='ArrowRight'?1:-1
 if(mode&&mode!=='cv'&&!zoom){display(page+dir);e.preventDefault()}
 else if(!mode&&$('projects').contains(document.activeElement)&&document.activeElement!==$('find')){e.preventDefault();project(pos+dir)}
 else if(!mode&&$('credentials').contains(document.activeElement)){e.preventDefault();cert(certIndex+dir)}
})
route()
addEventListener('palettechange',()=>canvases.forEach(c=>ribbon(c,tick)))

// Preview variants share the same document and credential viewer.
const opts=new URLSearchParams(location.search)
const emblem=document.querySelector('.monogram svg')
const originalKS=emblem.cloneNode(true);originalKS.style.cssText='position:absolute;width:0;height:0;overflow:hidden';document.body.append(originalKS)
{
 emblem.setAttribute('viewBox','0 0 48 44')
 emblem.innerHTML='<defs><linearGradient id="solo" x2=".85" y2="1"><stop stop-color="#fff1ce"/><stop offset=".5" stop-color="#ff89ac"/><stop offset="1" stop-color="#ae58ff"/></linearGradient></defs><path fill="url(#solo)" d="M4 3H12V41H4ZM16 20 32 3H43L25 22 43 41H32L16 24Z"/><path fill="#ffb576" d="m38 15 2 5 5 2-5 2-2 5-2-5-5-2 5-2Z"/>'

}
const review=opts.get('explore')==='1'
document.body.classList.toggle('review',review)
const modes=all('.modes button'),layoutNames=['index','rail','reel','archive']
function layout(i){
 $('credentials').dataset.layout=layoutNames[i];updateRail()
 modes.forEach((b,j)=>press(b,i===j))
}
modes.forEach((b,i)=>b.onclick=()=>{
 layout(i)
 const u=new URL(location.href);u.searchParams.set('layout',layoutNames[i]);u.hash='credentials';history.replaceState(null,'',u)
})
layout(layoutNames.includes(opts.get('layout'))?layoutNames.indexOf(opts.get('layout')):3)
all('#issuers button').forEach((b,i)=>{
 b.setAttribute('aria-label',issuers[i]+' '+names[i]);const code=document.createElement('i');code.className='ordinal';code.textContent=fmt(i+1)
 const desc=document.createElement('em');desc.textContent=['QR attendance · Flask & MySQL','Instagram engagement · Pandas & Tableau','The Joy of Computing Using Python','Google Cloud Computing','Firefighting robot · Sensor integration'][i]
 b.querySelector('span').append(desc);b.prepend(code)
 const mini=new Image();mini.src=assets.cert[i];mini.alt='';mini.loading='lazy';mini.decoding='async';mini.className='mini';b.prepend(mini)
})
function updateRail(){
 const k=certIndex
 $('caption').textContent=fmt(k+1)+'   /   05     ·     '+issuers[k]+'    —    '+names[k]
 const left=(k+4)%5,right=(k+1)%5
 for(const [id,i] of [['sideL',left],['sideR',right]]){
 const b=$(id);b.firstChild.src=assets.cert[i];b.setAttribute('aria-label','Preview '+names[i]);b.onclick=()=>cert(i)
 }
}
gestures(sceneJ,d=>{if(styleId>=5)goJ(atJ+d)})
