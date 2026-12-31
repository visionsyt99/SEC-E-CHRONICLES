// Home preloader: animated title -> real page. Full intro once per session.
(()=>{
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let seen=false;try{seen=sessionStorage.getItem('e-intro')==='1'}catch(e){}
if(seen||still){addEventListener('load',()=>dispatchEvent(new Event('e:ready')),{once:true});return}
const pl=document.createElement('div');pl.id='pl';
let i=0;const title=['The','E','Chronicles'].map(w=>'<span aria-hidden="true">'+[...w].map(c=>`<i style="animation-delay:${i++*.06}s">${c}</i>`).join('')+'</span>').join('');
pl.innerHTML=`<div class="pl-a"><h2 class="pl-t" aria-label="The E Chronicles">${title}</h2><div class="pl-s"></div><div class="pl-n"></div><div class="pl-bar"><b></b></div></div>`;
document.body.appendChild(pl);document.documentElement.style.overflow='hidden';
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const loaded=new Promise(r=>addEventListener('load',r,{once:true}));
const photo=new Promise(r=>{const m=new Image();m.onload=m.onerror=r;m.src=matchMedia('(max-width:768px)').matches?'assets/journey-poster.jpg':'assets/class-wall.jpg'});
const full=!seen&&!still;
if(full){
 const s=pl.querySelector('.pl-s'),n=pl.querySelector('.pl-n'),text="Section E, St. Xavier's College",g='ABCDEFGHJKLMNPRSTUVXYZ';
 const t0=performance.now();
 (function tick(t){const k=Math.min(Math.max((t-t0-500)/1500,0),1),done=Math.floor(k*text.length);
  s.textContent=[...text].map((c,j)=>j<done||c===' '?c:g[Math.random()*g.length|0]).join('');
  n.textContent=Math.round(k*56)+' of 56 classmates';
  if(k<1)requestAnimationFrame(tick)})(t0);
}
(async()=>{
 if(full)await wait(2500);
 await Promise.race([Promise.all([loaded,photo,document.fonts.ready]),wait(6000)]);
 
 pl.classList.add('out');document.documentElement.style.overflow='';
 try{sessionStorage.setItem('e-intro','1')}catch(e){}
 dispatchEvent(new Event('e:ready'));setTimeout(()=>pl.remove(),700);
})();
})();
