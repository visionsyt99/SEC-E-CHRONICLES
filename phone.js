// Phones get a short recorded video of the journey instead of the live 3D scroll.
(()=>{
if(!window.E_PHONE)return;
const jr=document.querySelector('.jr');jr.className='jr phone';
jr.innerHTML=`<h1 class="ph-sr">The E Chronicles</h1>
<video muted playsinline preload="auto" poster="assets/journey-poster.jpg" src="assets/journey-mobile.mp4" aria-label="A walk from the title wall to the Section E class photograph"></video>
<div class="ph-bar"><button type="button" class="ph-main">Skip ↓</button><a href="members.html" hidden>Meet Section E</a></div>`;
const v=jr.querySelector('video'),btn=jr.querySelector('button'),link=jr.querySelector('a');v.muted=true;
const label=t=>btn.textContent=t;
const play=()=>v.play().then(()=>{label('Skip ↓');link.hidden=true}).catch(()=>label('▶ Play'));
btn.onclick=()=>{if(btn.textContent==='Skip ↓'){v.pause();label('↻ Replay');link.hidden=false;scrollTo({top:jr.offsetTop+jr.offsetHeight,behavior:'smooth'})}else{if(v.ended||btn.textContent==='↻ Replay')v.currentTime=0;play()}};
v.onended=()=>{label('↻ Replay');link.hidden=false};
v.onerror=()=>{label('Continue ↓');btn.onclick=()=>scrollTo({top:jr.offsetHeight,behavior:'smooth'})};
new IntersectionObserver(([e])=>{document.body.classList.toggle('in-story',e.intersectionRatio>.4);if(!e.isIntersecting)v.pause()},{threshold:[0,.4]}).observe(jr);
if(matchMedia('(prefers-reduced-motion:reduce)').matches){label('▶ Play');return}
let started=false;const start=()=>{if(!started){started=true;play()}};
addEventListener('e:ready',start,{once:true});addEventListener('load',()=>{if(!document.getElementById('pl'))start()});setTimeout(start,7000);
})();
