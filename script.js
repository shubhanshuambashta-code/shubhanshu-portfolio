import "./content.js"
import { onPress } from "./press-feedback.js"
const $=s=>document.querySelector(s),data=window.PORTFOLIO,arrow='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 19 19 5M5 5h14v14"/></svg>'
$('#git').href=data.links.github
$('#linked').href=data.links.linkedin
$('#bio').innerHTML='<div><p>I study Electronics and Communication Engineering at Guru Nanak Dev University in Amritsar. I built CircuitCheck to trace schematic issues back to individual components, and Raze to show what happens to a packet as it travels across a network.</p><p>On my workbench, I’ve used an ESP32 to drive an LED, measure Wi-Fi signal strength and experiment with analog sensors. I’m interested in how AI can help interpret signals from physical devices.</p></div><div><p><strong>Software</strong>Python, TypeScript, React, FastAPI and Git</p><p><strong>Electronics</strong>ESP32, KiCad and circuit simulation</p><p><strong>Currently looking for</strong>Internships and research opportunities in AI and software engineering</p></div>'
$('#mail').innerHTML='<p>I’m looking for '+data.seeking+'.</p><a href="mailto:'+data.links.email+'">'+data.links.email+arrow+'</a><div class="socials"><a href="'+data.links.linkedin+'">LinkedIn'+arrow+'</a><a href="'+data.links.instagram+'">Instagram'+arrow+'</a><a href="'+data.links.github+'">GitHub'+arrow+'</a></div>'
const artNames=['Arduino button circuit in Tinkercad','BhumiDrishti risk dashboard with demonstration data','ProofPath AI case workspace','Raze networking lessons','ESP32 wired to a breadboard with jumper leads','Touchy Desktop simulation showing how to find a video export control','Axiom’s live workspace showing a cited passage from the SQLite documentation','ChessWin side panel showing a sample practice position and suggested move']
const photos=["/media/circuitcheck.png","/media/bhumidrishti.jpg","/media/proofpath.jpg","/media/raze.jpg","/media/esp32.jpg","/media/touchy-preview.png","/media/axiom-workspace.jpg","/media/chesswin.png"]
const moreProjects=$('#more')
data.projects.forEach((p,j)=>{
 if(j===0)p.demo='https://circuitcheck-web.vercel.app/'
 const links='<div class="links"><a href="'+p.source+'">GitHub '+arrow+'</a>'+(p.demo?'<a href="'+p.demo+'">Live demo '+arrow+'</a>':'')+'</div>'
 const tag = p.tags?.length ? '<p class="eyebrow">' + p.tags.join(' · ') + '</p>' : ''
 const refs=(p.related||[]).map(item=>'<a href="'+item.url+'">'+item.label+arrow+'</a>').join('')
 const features=(p.details?.features||[]).map(f=>'<li>'+f+'</li>').join('')
 const info=(features?'<ul>'+features+'</ul>':'')+'<p>'+(p.details?.stack||[]).join(' · ')+'</p><div class="links">'+refs+'</div>'
 let img=photos[j]?'<img loading="lazy" decoding="async" src="'+photos[j]+'" alt="'+artNames[j]+'">':''
 if(j===0)img+='<img loading="lazy" src="/media/circuitcheck-panel.png" alt="CircuitCheck Tinkercad extension reviewing the button circuit">'
 const credit=j===4?'<div class="credit">Illustrative setup · Photo by <a href="https://github.com/sparky390/esp32-oled-animation/blob/773a8ca867c61ad567c8fab5c0fd87b55b2712d9/images/Setup%202.JPEG">Surya.S</a> · <a href="https://github.com/sparky390/esp32-oled-animation/blob/773a8ca867c61ad567c8fab5c0fd87b55b2712d9/LICENSE">MIT</a></div>':''
 const url=p.demo||p.source
 if([0,1,4].includes(j))$('.grid').insertAdjacentHTML('beforeend','<article><a class="cover" href="'+url+'">'+img+'</a><div class="copy"><div class="eyebrow">'+(j===0?'Featured project · ':'')+p.category+'</div><h3><a href="'+url+'">'+p.title+arrow+'</a></h3><p>'+p.description+'</p>'+links+'<details><summary>Project details</summary>'+info+credit+'</details></div></article>')
 else moreProjects.insertAdjacentHTML('beforeend','<details><summary>'+(img?'<span class="mini '+(j===2?'proof':p.title==='Axiom'?'axiom':'')+'">'+img+'</span>':'')+p.title+'</summary><p>'+p.description+'</p>'+tag+info+links+(p.title==='Axiom'?'<p><a href="'+photos[j]+'">View full screenshot '+arrow+'</a></p>':'')+'</details>')
})

$('#more-summary').textContent='More projects ('+moreProjects.querySelectorAll(':scope > details').length+')'

$('#records').innerHTML=data.certifications.map(c=>'<details><summary>'+c.title+'</summary><p>'+c.issuer+' · '+c.date+'<br>'+c.type+'</p>'+(c.url?'<a href="'+c.url+'">View on LinkedIn '+arrow+'</a>':'')+'</details>').join('')
const ctx=$('canvas').getContext('2d'),{sin,cos,PI}=Math
let idx=0
function plot(step){
idx=(idx+step+3)%3
$('.caption span').textContent='Fig. 0'+(idx+1)+'  /  '+['Trefoil coil','Toroidal coil','Harmonic loop'][idx]
ctx.clearRect(0,0,1300,1140)
function point(t){
let x=sin(t)+2*sin(2*t),y=cos(t)-2*cos(2*t),z=-sin(3*t)
if(idx===1){x=2.2*cos(t);y=1.55*sin(t);z=1.5*sin(t)}
if(idx===2){x=2.45*sin(t);y=1.6*sin(2*t);z=1.3*cos(t)}
return [x*.94-y*.34,y*.94+x*.34,z]
}
let rings=[],xs=[],ys=[]
for(let j=0;j< [430,210,280][idx];j++){
let t=2*PI*j/[430,210,280][idx],p=point(t),[x,y,z]=point(t+.001).map((v,i)=>v-p[i])
let a=Math.atan2(y,x),b=Math.atan2(z,Math.hypot(x,y)),r=[.73,.87,.77][idx]
let path=new Path2D()
for(let h=0;h<=80;h++){
let u=h*PI/40,X=p[0]+r*(-sin(a)*cos(u)-cos(a)*sin(b)*sin(u)),Y=p[1]+r*(cos(a)*cos(u)-sin(a)*sin(b)*sin(u))
xs.push(X);ys.push(Y);path.lineTo(X,Y)
}
rings.push({path,z:p[2]})
}
let l=Math.min(...xs),r=Math.max(...xs),top=Math.min(...ys),bottom=Math.max(...ys),scale=Math.min(1210/(r-l),1070/(bottom-top))
ctx.save();ctx.translate(650,570);ctx.scale(scale,scale);ctx.translate(-(l+r)/2,-(top+bottom)/2)
ctx.lineWidth=3.1/scale
rings.sort((a,b)=>a.z-b.z).forEach(({path,z})=>{
ctx.strokeStyle='rgba(27,18,14,'+(.83+.1*z)+')'
ctx.stroke(path)
})
ctx.restore()
}
plot(0)
document.querySelectorAll('.caption button').forEach((b,j)=>b.onclick=()=>plot(j?1:-1))

onPress($('#swap'),()=>{
 const photo=$('figure').classList.toggle('show-photo')
 $('#swap span').textContent=photo?'Coil studies':'Portrait'
 $('#portrait').setAttribute('aria-hidden',String(!photo))
 if(!photo)plot(0)
})
$('.sidebox[href="#awards"]').addEventListener('click',()=>$('#records details').open=true)
const root=document.documentElement, toggle=$('#theme'), reduced=matchMedia('(prefers-reduced-motion: reduce)')
function label(){
  const next=root.dataset.theme==='dark'?'light':'dark'
  toggle.title='Switch to '+next+' mode'
  toggle.setAttribute('aria-label',toggle.title)
}
label()
let wiping=false
toggle.onclick=async()=>{
 if(wiping)return
 const apply=()=>{
   root.dataset.theme=root.dataset.theme==='dark'?'light':'dark'
   try{localStorage.setItem('sa.theme',root.dataset.theme)}catch{}
   label();plot(0)
 }
 if(reduced.matches||!document.startViewTransition)return apply()
 const rect=toggle.getBoundingClientRect(), x=rect.left+rect.width/2,y=rect.top+rect.height/2
 const radius=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y))
 wiping=true
 const transition=document.startViewTransition(apply)
 try{
   await transition.ready
   root.animate({clipPath:[0,radius].map(r=>'circle('+r+'px at '+x+'px '+y+'px)')},{duration:640,easing:'cubic-bezier(.4,0,.18,1)',pseudoElement:'::view-transition-new(root)'})
   await transition.finished
 }catch{await transition.updateCallbackDone}finally{wiping=false}
}
let active,startX,startY
function release(){
 if(active){
   active.classList.remove('lifted')
   active.style.removeProperty('--dx');active.style.removeProperty('--dy');active=null
 }
}
document.addEventListener('pointerdown',e=>{
 if(e.button!==0||reduced.matches||e.target.closest('#opening'))return
 release()
 active=e.target.closest('button,.actions a,.links a,article,#more>details,a,summary')
 if(!active||active.closest('#theme')){active=null;return}
 if(active.closest('article')&&!active.closest('.links'))active=active.closest('article')
 startX=e.clientX;startY=e.clientY;active.classList.add('lifted')
})
document.addEventListener('pointermove',e=>{
 if(!active)return
 active.style.setProperty('--dx',8*Math.tanh((e.clientX-startX)/42)+'px')
 active.style.setProperty('--dy',(-8+5*Math.tanh((e.clientY-startY)/36))+'px')
})
addEventListener('pointerup',()=>{const old=active;setTimeout(()=>{if(active===old)release()},135)})
addEventListener('pointercancel',release)
addEventListener('blur',release)
document.querySelectorAll('a[href^="https:"]').forEach(a=>{a.target='_blank';a.rel='noopener noreferrer'})
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]')
 if(!a||a.closest('#opening')||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||reduced.matches)return
 const dest=document.getElementById(a.hash.slice(1))
 if(!dest)return
 e.preventDefault()
 setTimeout(()=>{
   if(location.hash!==a.hash)history.pushState(null,'',a.hash)
   dest.tabIndex=-1;dest.focus({preventScroll:true});dest.scrollIntoView({behavior:'smooth'})
 },120)
})
let pull=0,lastTouch,frame,delay
const atEnd=()=>!$('#portfolio').hidden&&innerHeight+scrollY>=root.scrollHeight-2
function drawPull(){document.body.style.transform=pull?'translateY('+(-pull)+'px)':''}
function spring(){
 clearTimeout(delay);cancelAnimationFrame(frame)
 const start=performance.now(),from=pull
 function tick(now){
   const t=(now-start)/1000
   pull=t>.66?0:from*Math.exp(-9*t)*(Math.cos(12*t)+.75*Math.sin(12*t))
   drawPull()
   if(t<=.66)frame=requestAnimationFrame(tick)
 }
 if(pull)frame=requestAnimationFrame(tick)
}
function tug(d){
 if(reduced.matches||!atEnd()||d<=0)return
 cancelAnimationFrame(frame)
 pull+=Math.min(d,145)*.24*(1-pull/86)
 drawPull()
}
addEventListener('wheel',e=>{
 if(e.ctrlKey||e.deltaY<=0||!atEnd())return
 tug(e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1))
 clearTimeout(delay);delay=setTimeout(spring,85)
},{passive:true})
addEventListener('touchstart',e=>{lastTouch=e.touches[0].clientY},{passive:true})
addEventListener('touchmove',e=>{
 const y=e.touches[0].clientY
 if(e.touches.length===1)tug((lastTouch-y)*2)
 lastTouch=y
},{passive:true})
addEventListener('touchend',spring)
addEventListener('touchcancel',spring)
function reveal(){
 const areas=[...document.querySelectorAll('.hero>div,figure,.grid')]
 if(!reduced.matches)for(const area of areas){
   const ghost=document.createElement('div')
   const r=area.getBoundingClientRect(),style=getComputedStyle(area,'::after')
   Object.assign(ghost.style,{position:'absolute',pointerEvents:'none',left:r.left+scrollX+'px',top:r.top+scrollY+'px',width:r.width+'px',height:r.height+'px',background:style.background,clipPath:style.clipPath,borderRadius:'10px'})
   document.body.append(ghost)
   ghost.animate({opacity:[1,0]},360).finished.then(()=>ghost.remove())
   area.animate({opacity:[0,1]},360)
 }
 root.classList.remove('loading')
 $('main').removeAttribute('aria-busy')
}
if(performance.now()>180&&!$('#portfolio').hidden)reveal()
else{root.classList.remove('loading');$('main').removeAttribute('aria-busy')}
document.addEventListener('dragstart',e=>{if(active)e.preventDefault()})
const localClock=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'})
function updateClock(){
 const text=localClock.format(new Date()),[h,m,s]=text.split(':').map(Number)
 $('time').textContent=text.slice(0,5)
 $('time').dateTime=text+'+05:30'
 for(const [id,angle] of [['hour',30*h+m/2],['minute',6*m],['second',6*s]])$('#'+id).setAttribute('transform','rotate('+angle+' 30 30)')
 $('#second').style.display=reduced.matches?'none':''
}
updateClock()
setInterval(updateClock,1000)
for(const a of document.querySelectorAll('#records a,#mail a,footer a[href="#top"]')){
 a.classList.add('ink')
 const label=document.createElement('span')
 label.append(a.firstChild)
 a.prepend(label)
 a.addEventListener('click',async e=>{
   if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0||reduced.matches)return
   e.preventDefault()
   e.stopPropagation()
   if(a.classList.contains('going'))return
   const box=a.getBoundingClientRect(),text=label.getBoundingClientRect()
   a.style.setProperty('--origin',(text.left+text.width/2-box.left)+'px')
   a.classList.add('going')
   const effects=a.getAnimations().filter(x=>x.animationName==='spread'||x.animationName==='reink')
   await Promise.allSettled(effects.map(x=>x.finished))
   await new Promise(resolve=>setTimeout(resolve,90))
   if(a.hash==='#top'){
     const top=document.getElementById('top')
     if(location.hash!=='#top')history.pushState(null,'','#top')
     top.tabIndex=-1;top.focus({preventScroll:true})
     window.scrollTo({top:0,behavior:'smooth'})
   }else if(a.target==='_blank'){
     const tab=window.open('about:blank','_blank')
     if(tab){tab.opener=null;tab.location.replace(a.href)}
     else location.assign(a.href)
   }else location.assign(a.href)
   setTimeout(()=>a.classList.remove('going'),240)
 })
}
