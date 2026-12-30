/* 12-theme system. Add a theme: one row below.
   id, name, mode, bg, bg2, surface, text, muted, accent, accent2, highlight, textOnAccent */
(function(){
const T=`espresso|Classic|dark|#17100D|#291A14|#392319|#F0E9DC|#A89C91|#C3A16B|#D9BE8C|#594235|#17100D
dawn|Dawn Pastel|light|#F6EAF0|#E5C9D7|#FFFFFF|#0D1E4C|#26415E|#26415E|#8E4F7C|#83A6CE|#FFFFFF
slate|Slate & Ember|dark|#0A0F14|#0F3D3E|#122427|#EADCC8|#A9C4C3|#E0782F|#7FB3B8|#2E6F73|#0A0F14
vice|Vice City|dark|#0B0F2B|#171240|#181A45|#F7F1FF|#BDB4E6|#FF5CA8|#00F0FF|#BC6CFF|#0B0F2B
burgundy|Burgundy|dark|#1D1015|#421B29|#341722|#F1DDE0|#D28B96|#D28B96|#E3A9B2|#702B40|#1D1015
bloom|Noctune Bloom|dark|#1A1026|#2D1832|#33193A|#EDE6EE|#B79AB4|#D58AB8|#B79AB4|#7E496B|#1A1026
dune|Ethereal Dune|light|#F4EFE6|#E7CDB8|#FFFBF5|#38392A|#62634F|#5C5E4A|#85533F|#B69F7B|#FFFFFF
lagoon|Astral Lagoon|dark|#0D2B36|#12404A|#15424D|#EAF4F2|#A6D6C9|#A6D6C9|#E6D6EA|#4CA7A1|#0D2B36
crimson|Crimson Haze|dark|#2B0A12|#47101C|#45121E|#F3E4E4|#D7A0A9|#E58C9A|#C77D8B|#9E3F57|#2B0A12
jade|Jade Whisper|dark|#1B2E28|#24433A|#274239|#ECF3E9|#B6D8C7|#B6D8C7|#71A897|#336B5C|#1B2E28
twilight|Velvet Twilight|dark|#130C2C|#22164A|#2A1B55|#EDE4F5|#BBA5CC|#C3A2E0|#D8C8E6|#6B3F7C|#130C2C
amber|Amber Mirage|dark|#2A180C|#4A2C1A|#43281A|#FFF3E0|#EBCB9C|#E8AA55|#EBCB9C|#A35C1E|#2A180C
sakura|Midnight Sakura|dark|#0B0E1A|#2C1B2F|#231A2E|#F3E6EC|#C9A3B8|#E19BB5|#B47A9A|#5E3A5C|#0B0E1A`
.split('\n').map(r=>r.split('|'));
const mix=(c,p)=>`color-mix(in srgb,${c} ${p}%,transparent)`;
const vars=t=>{const [id,,mode,bg,bg2,sf,tx,mu,a,a2,hi,on]=t;
const v={bg,bg2,'bg-2':bg2,surface:sf,surface2:mix(a,11),'surface-2':mix(a,11),border:mix(a,22),border2:mix(a,32),'border-hover':mix(a,48),
text:tx,text2:mu,'text-mute':mu,text3:mix(mu,82),'text-faint':mix(mu,82),accent:a,lavender:a,teal:a,accent2:a2,purple:a2,'purple-deep':hi,
'accent-light':mix(a,13),'teal-light':mix(a,11),gold:a2,yellow:a2,'gold-light':mix(hi,18),'gold-glow':mix(hi,35),'on-accent':on,hi,
'nav-bg':mix(bg,86),shadow:`0 4px 24px ${mix('#000',mode=='dark'?35:10)}`,'shadow-lg':`0 20px 50px -22px ${mix(hi,70)}`,
'grad-hero':`linear-gradient(135deg,${a},${a2})`,'home-grad-hero':`linear-gradient(135deg,${a},${a2})`,
'grad-card':`linear-gradient(160deg,${mix(hi,22)},transparent 65%)`,
'grad-bg':`radial-gradient(ellipse 80% 60% at 75% 5%,${mix(hi,34)},transparent 65%),radial-gradient(ellipse 70% 50% at 5% 85%,${mix(a,16)},transparent 65%)`};
v.mesh=v['grad-bg'];
return `html:root[data-palette="${id}"]{color-scheme:${mode};${Object.entries(v).map(([k,x])=>`--${k}:${x}`).join(';')}}`};
const css=T.map(vars).join('')+`
html:root[data-palette] body .btn-primary{background:var(--accent);color:var(--on-accent)}
#ec-themes{width:min(540px,calc(100vw - 24px));max-height:80dvh;margin:auto;padding:1.25rem;border-radius:20px;border:1px solid var(--border);background:var(--bg);color:var(--text)}
#ec-themes::backdrop{background:rgba(0,0,0,.6)}
#ec-themes h2{font-size:1.3rem;margin-bottom:1rem}
#ec-themes div{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:10px}
#ec-themes button{min-height:76px;border-radius:14px;border:2px solid transparent;padding:10px;text-align:left;font:600 .85rem 'Space Grotesk',sans-serif;cursor:pointer}
#ec-themes button i{display:block;height:18px;border-radius:9px;margin-bottom:10px}
#ec-themes button[aria-pressed=true]{border-color:var(--accent);outline:2px solid var(--accent)}
@media(max-width:880px){
 html,body{overflow-x:clip} img,video{max-width:100%}
 input,textarea,select{font-size:16px!important}
 body .nav-links.open{max-height:75dvh;overflow-y:auto;display:grid;grid-template-columns:1fr 1fr;gap:4px}
 body .nav-links.open a{display:block;min-height:44px}
 body .theme-toggle,body .nav-menu-btn{min-width:44px;min-height:44px}
}
html:root body nav.nav,html:root body .nav-links{display:none!important}
.xn{position:fixed;top:0;left:0;right:0;z-index:1000;display:flex;align-items:center;gap:12px;padding:calc(10px + env(safe-area-inset-top,0px)) clamp(14px,3vw,40px) 10px;background:linear-gradient(var(--bg),color-mix(in srgb,var(--bg) 70%,transparent));backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-bottom:1px solid var(--border)}
.xn a,.xm a{text-decoration:none;color:var(--text)}
.xn .xn-brand{font:600 1.1rem/1 'Fraunces',serif;color:var(--accent);margin-right:auto}
.xn nav{display:flex;gap:clamp(1rem,3vw,2.5rem);margin-right:auto;font-size:.9rem}
.xn nav a{padding:10px 0;border-bottom:2px solid transparent;transition:border-color .3s}
.xn nav a:hover,.xn nav a[aria-current]{border-color:var(--accent);color:var(--accent)}
.xn .xn-cta{border:1px solid var(--accent);border-radius:99px;padding:11px 22px;font-size:.85rem}
.xn button,.xm button{width:44px;height:44px;flex:none;border-radius:50%;border:1px solid var(--border);background:var(--surface);color:var(--accent);font-size:1.2rem;cursor:pointer}
.xm{margin:0 0 0 auto;width:min(360px,88vw);height:100dvh;max-height:100dvh;border:0;border-left:1px solid var(--border);padding:calc(14px + env(safe-area-inset-top,0px)) 20px 24px;background:var(--bg);color:var(--text);overflow-y:auto;overscroll-behavior:contain}
.xm[open]{animation:xm .45s cubic-bezier(.2,.8,.2,1)}
.xm::backdrop{background:rgba(0,0,0,.6);backdrop-filter:blur(4px)}
.xm button{display:block;margin:0 0 12px auto}
.xm nav{display:flex;flex-direction:column}
.xm nav a{padding:14px 4px;border-bottom:1px solid var(--border);font:500 1.25rem 'Fraunces',serif}
.xm a[aria-current]{color:var(--accent)}
.xn .xn-school{margin-right:auto;padding-left:16px;border-left:1px solid var(--accent);font-size:.75rem;line-height:1.4;color:var(--text)}
.xn .xn-brand{margin-right:0}
.xn nav{align-items:center}
.xn-dd{position:relative}
.xn .xn-top{width:auto;height:44px;border:0;border-radius:0;background:none;color:var(--text);font:inherit;border-bottom:2px solid transparent}
.xn-dd:hover .xn-top,.xn-dd:focus-within .xn-top,.xn-dd.on .xn-top{color:var(--accent);border-color:var(--accent)}
.xn-dd>div{position:absolute;top:100%;left:50%;translate:-50%;min-width:190px;padding:8px;border-radius:14px;border:1px solid var(--border);background:var(--bg);box-shadow:0 18px 40px rgba(0,0,0,.5);opacity:0;visibility:hidden;transform:translateY(8px);transition:.25s}
.xn-dd:hover>div,.xn-dd:focus-within>div{opacity:1;visibility:visible;transform:none}
.xn nav .xn-dd a{display:block;padding:11px 14px;border:0;border-radius:8px}
.xn nav .xn-dd a:hover{background:var(--surface2)}
@media(max-width:1180px){.xn .xn-school{display:none}.xn .xn-brand{margin-right:auto}}
@keyframes xm{from{transform:translateX(100%)}}
@media(max-width:1024px){.xn nav,.xn .xn-cta{display:none}}
#ec-themes::backdrop{background:transparent!important}
#ec-themes{margin:76px 12px auto auto;width:min(340px,calc(100vw - 24px));max-height:calc(100dvh - 96px);overflow-y:auto}
html:root #ec-themes div{grid-template-columns:repeat(3,1fr)}
html:root #ec-themes button{min-height:0;padding:0;border:0;outline:0;background:none;color:var(--text);text-align:center;font-weight:400;font-size:.72rem}
html:root #ec-themes button i{height:62px;margin:0 0 6px;display:grid;place-content:center;border-radius:10px;border:1px solid var(--border);font:800 .58rem/1.1 'Space Grotesk',sans-serif;font-style:normal;color:var(--c);background:radial-gradient(ellipse at 50% 100%,color-mix(in srgb,var(--a) 55%,transparent),transparent 70%),var(--b)}
html:root #ec-themes button[aria-pressed=true] i{border:2px solid var(--accent);box-shadow:0 0 14px var(--accent)}
#ec-themes label{display:flex;justify-content:space-between;align-items:center;min-height:48px;margin-top:14px;border-top:1px solid var(--border);font-size:.85rem}
#ec-themes input{width:22px;height:22px;accent-color:var(--accent)}
@media(prefers-reduced-motion:reduce){.xm[open]{animation:none}}`;
const s=document.createElement('style');s.textContent=css;document.head.appendChild(s);
const root=document.documentElement;
function apply(id){
 const t=T.find(x=>x[0]===id)||T[0];
 root.dataset.palette=t[0];root.dataset.theme=t[2];
 root.classList.remove('dark','light');root.classList.add(t[2]);
 try{localStorage.setItem('ec_palette',t[0]);localStorage.setItem('ec_theme',t[2])}catch(e){}
}
let saved;try{saved=localStorage.getItem('ec_palette')||(localStorage.getItem('ec_theme')==='light'?'dawn':'espresso')}catch(e){}
apply(saved);
document.addEventListener('DOMContentLoaded',()=>{
 apply(root.dataset.palette);
 const get=k=>{try{return localStorage.getItem(k)}catch(e){}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
 const sys=matchMedia('(prefers-color-scheme: light)'),follow=()=>apply(sys.matches?'dawn':'espresso');
 const d=document.createElement('dialog');d.id='ec-themes';
 d.innerHTML='<h2>✨ Choose Your Theme</h2><div>'+T.map(t=>`<button data-id="${t[0]}"><i style="--b:${t[3]};--c:${t[6]};--a:${t[8]}">THE E<br>CHRONICLES.</i>${t[1]}</button>`).join('')+'</div><label>🖥 Auto (System)<input type="checkbox" role="switch"></label>';
 document.body.appendChild(d);
 const auto=d.querySelector('input');auto.checked=get('ec_auto')==='1';if(auto.checked)follow();
 const mark=()=>d.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===root.dataset.palette));
 auto.onchange=()=>{set('ec_auto',auto.checked?'1':'0');if(auto.checked)follow();mark()};
 sys.addEventListener('change',()=>{if(auto.checked){follow();mark()}});
 document.addEventListener('click',e=>{
  if(e.target.closest('#themeToggle,[data-theme-open]')){e.stopImmediatePropagation();mark();d.open||d.showModal();return}
  const b=e.target.closest('#ec-themes button');
  if(b){auto.checked=false;set('ec_auto','0');apply(b.dataset.id);mark()}else if(e.target===d)d.close();
 },true);

 /* site navigation */
 const L=[['index','Home'],['about','Our Story'],['members','The People'],['memory-wall','The Memories'],['gallery','Gallery'],['schedule','Schedule'],['events','Events'],['notices','Notices'],['resources','Resources'],['quotes','Quotes'],['achievements','Achievements'],['birthdays','Birthdays'],['farewell','Farewell']];
 const here=location.pathname.split('/').pop().replace('.html','')||'index';
 const link=([u,n])=>`<a href="${u}.html"${u===here?' aria-current="page"':''}>${n}</a>`;
 const h=document.createElement('header');h.className='xn';
 const G=[['Our Story',['about','schedule','achievements']],['The People',['members','birthdays','quotes']],['The Memories',['memory-wall','gallery','farewell']],['More',['events','notices','resources']]];
 const name={about:'About Us',members:'Members','memory-wall':'Memory Wall'},entry=u=>link([u,name[u]||L.find(x=>x[0]===u)[1]]);
 h.innerHTML=`<a class="xn-brand" href="index.html">THE E<br>CHRONICLES</a><span class="xn-school">St. Xavier's College<br>Maitighar</span><nav aria-label="Main">${link(L[0])}${G.map(([n,l])=>`<div class="xn-dd${l.includes(here)?' on':''}"><button class="xn-top" tabindex="0">${n} ⌄</button><div>${l.map(entry).join('')}</div></div>`).join('')}</nav><a class="xn-cta" href="gallery.html">Explore Archive ↗</a><button data-theme-open aria-label="Choose a theme">☀</button><button class="xn-burger" aria-label="Open menu">☰</button>`;
 const m=document.createElement('dialog');m.className='xm';
 m.innerHTML=`<button aria-label="Close menu">✕</button><nav>${L.map(link).join('')}</nav>`;
 document.body.prepend(h,m);
 h.querySelector('.xn-burger').onclick=()=>m.showModal();
 m.onclick=e=>{if(e.target===m||e.target.closest('button'))m.close()};
});
})();
/* one-time theme announcement */
document.addEventListener('DOMContentLoaded',()=>{
 try{if(localStorage.getItem('ec_theme_news'))return}catch(e){return}
 setTimeout(()=>{
  const n=document.createElement('aside');n.setAttribute('role','status');
  n.style.cssText='position:fixed;z-index:9999;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));max-width:360px;margin-left:auto;padding:1.1rem;border-radius:20px;background:var(--bg);color:var(--text);border:1px solid var(--accent);box-shadow:0 20px 50px rgba(0,0,0,.4)';
  const b='min-height:44px;border-radius:99px;border:1px solid var(--accent);cursor:pointer;';
  n.innerHTML='<strong>Make this space yours ✨</strong><p style="margin:.4rem 0 .8rem;font-size:.9rem">13 new themes are here. Tap a colour to try it on.</p><div style="display:flex;justify-content:space-between;margin-bottom:.8rem">'+
   [['dawn','#E5C9D7'],['vice','#FF5CA8'],['burgundy','#702B40'],['jade','#71A897'],['twilight','#6B3F7C'],['amber','#D99A4E']].map(c=>`<button data-p="${c[0]}" aria-label="Try ${c[0]} theme" style="${b}width:44px;background:${c[1]}"></button>`).join('')+
   '</div><div style="display:flex;gap:8px"><button data-all style="'+b+'flex:1;background:var(--accent);color:var(--on-accent)">See all 13</button><button data-x style="'+b+'flex:1;background:transparent;color:var(--text)">Keep this look</button></div>';
  document.body.appendChild(n);
  const done=()=>{try{localStorage.setItem('ec_theme_news','1')}catch(e){}n.remove()};
  n.onclick=e=>{const t=e.target.closest('button');if(!t)return;
   if(t.dataset.p){document.querySelector(`#ec-themes [data-id="${t.dataset.p}"]`).click();return}
   done();if('all' in t.dataset)document.getElementById('themeToggle')?.click()};
 },9000);
});

// Title lettering: Graen Metal (assets/fonts/GraenMetal-Regular.otf), with Grenze as the fallback.
(()=>{
const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Grenze:wght@800&display=swap';document.head.appendChild(l);
const s=document.createElement('style');
s.textContent="@font-face{font-family:'Graen Metal';font-display:swap;src:url('assets/fonts/GraenMetal-Regular.otf') format('opentype')}.dl h1,.pl-t,.xn .xn-brand,#ec-themes i,footer .f-brand{font-family:'Graen Metal','Grenze',serif!important;font-weight:400!important;letter-spacing:.01em!important;font-synthesis:none}.xn .xn-brand{font-size:1.45rem!important}";
document.head.appendChild(s);
})();
