// Laptop: the title wall stays live; everything after it is one widescreen video.
(()=>{
const jr=document.querySelector('.jr'),hero=jr.querySelector('.dl');
jr.className='jr desk';
const story=document.createElement('section');story.className='dv';
story.innerHTML=`<video muted playsinline preload="auto" poster="assets/journey-desktop-poster.jpg" src="assets/journey-desktop.mp4" aria-label="The Section E class photograph. The people who made it possible. 56 stories, one chapter, a lifetime of memories."></video>
<div class="ph-bar"><button type="button" hidden>↻ Replay</button><a href="members.html">Meet Section E</a></div>`;
jr.replaceChildren(hero,story);
const v=story.querySelector('video'),btn=story.querySelector('button');v.muted=true;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const offer=t=>{btn.textContent=t;btn.hidden=false};
const play=()=>v.play().then(()=>btn.hidden=true).catch(()=>offer('▶ Play'));
btn.onclick=play;
v.onended=()=>offer('↻ Replay');
v.onerror=()=>btn.hidden=true;
if(still)offer('▶ Play');
new IntersectionObserver(([e])=>{
 const on=e.intersectionRatio>=.55;document.body.classList.toggle('in-story',on);
 if(!on)v.pause();else if(!still&&!v.ended)play();
},{threshold:[0,.55]}).observe(story);
})();
