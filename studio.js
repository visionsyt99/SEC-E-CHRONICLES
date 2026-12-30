// Letter studio: one canvas is both the live preview and the downloadable keepsake. Front end only.
(()=>{
const W=1080,H=1440,$=id=>document.getElementById(id),cv=$('st-cv'),x=cv.getContext('2d');
const FONTS=['Caveat','Dancing Script','Great Vibes','Indie Flower','Shadows Into Light','Fraunces','Cormorant Garamond','Courier Prime','Space Grotesk'];
const D={paper:'#f6f0e2',paper2:'#ead9b5',ink:'#2a1f18',accent:'#b8862f',wax:'#8e1f2c',texture:'ruled',border:'double',font:'Caveat',hfont:'Great Vibes',size:46,hsize:80,line:1.45,space:0,margin:100,align:'left',heading:'Dear future me,',date:true,mark:'E',photoStyle:'polaroid',psize:380,prot:-4,px:760,py:1080,sx:170,sy:1280,photo:'',sign:'',items:[]};
let S={...D,items:[]},sel=null,drag=null;
const key='ec_studio_draft';try{Object.assign(S,JSON.parse(localStorage.getItem(key)||'{}'))}catch(e){}
const pics={};const pic=src=>{if(!src)return;if(!pics[src]){pics[src]=new Image();pics[src].onload=draw;pics[src].src=src}return pics[src].complete&&pics[src]};
function draw(){
 const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,S.paper);g.addColorStop(1,S.paper2);x.fillStyle=g;x.fillRect(0,0,W,H);
 x.strokeStyle=x.fillStyle=S.ink;x.globalAlpha=.14;x.lineWidth=1.5;
 const lh=S.size*S.line,top=S.margin+S.hsize+70;
 const rule=(a,b,c,d)=>{x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke()};
 if(S.texture==='ruled')for(let y=top+10;y<H-60;y+=lh)rule(60,y,W-60,y);
 if(S.texture==='grid'){for(let y=0;y<H;y+=45)rule(0,y,W,y);for(let i=0;i<W;i+=45)rule(i,0,i,H)}
 if(S.texture==='dots')for(let y=40;y<H;y+=40)for(let i=40;i<W;i+=40)x.fillRect(i,y,3,3);
 if(S.texture==='grain'||S.texture==='aged')for(let i=0;i<9000;i++)x.fillRect((i*7919)%W,(i*104729)%H,2,2);
 x.globalAlpha=1;
 if(S.texture==='aged'){const v=x.createRadialGradient(W/2,H/2,300,W/2,H/2,900);v.addColorStop(0,'#0000');v.addColorStop(1,'#5a3a1288');x.fillStyle=v;x.fillRect(0,0,W,H)}
 x.strokeStyle=S.accent;
 const box=(m,w)=>{x.lineWidth=w;x.strokeRect(m,m,W-2*m,H-2*m)};
 if(S.border==='single')box(34,5);if(S.border==='double'){box(28,8);box(46,2)}
 if(S.border==='dashed'){x.setLineDash([22,14]);box(36,5);x.setLineDash([])}
 if(S.border==='corners'){x.lineWidth=8;for(const[a,b,i,j]of[[34,34,1,1],[W-34,34,-1,1],[34,H-34,1,-1],[W-34,H-34,-1,-1]]){rule(a,b,a+130*i,b);rule(a,b,a,b+130*j)}}
 x.fillStyle=S.ink;x.textAlign=S.align;x.textBaseline='alphabetic';
 const tx=S.align==='left'?S.margin:S.align==='right'?W-S.margin:W/2;
 if('letterSpacing' in x)x.letterSpacing=S.space+'px';
 x.font=`${S.hsize}px '${S.hfont}'`;x.fillText(S.heading,tx,S.margin+S.hsize*.8,W-2*S.margin);
 x.font=`${S.size}px '${S.font}'`;let y=top;
 const put=t=>{x.fillText(t,tx,y,W-2*S.margin);y+=lh};
 for(const para of($('inp-message').value||'Write your letter and watch it appear here…').split('\n')){let l='';for(const w of para.split(' ')){const t=l?l+' '+w:w;if(l&&x.measureText(t).width>W-2*S.margin){put(l);l=w}else l=t}put(l)}
 put('— '+($('inp-name').value||'me'));
 if('letterSpacing' in x)x.letterSpacing='0px';
 if(S.date){x.textAlign='right';x.font="28px 'Courier Prime'";x.fillText('Sealed '+new Date().toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}),W-70,H-66)}
 const ph=pic(S.photo);
 if(ph){const w=S.psize,h=w*ph.height/ph.width,pol=S.photoStyle==='polaroid',b=S.photoStyle==='none'?0:18;
  x.save();x.translate(S.px,S.py);x.rotate(S.prot*Math.PI/180);x.shadowColor='#0006';x.shadowBlur=24;x.fillStyle='#fff';x.fillRect(-w/2-b,-h/2-b,w+2*b,h+2*b+(pol?60:0));x.shadowBlur=0;x.drawImage(ph,-w/2,-h/2,w,h);x.restore()}
 const sg=pic(S.sign);if(sg)x.drawImage(sg,W-S.margin-360,H-260,360,126);
 x.textAlign='center';x.textBaseline='middle';
 for(const it of S.items){x.save();x.translate(it.x,it.y);x.rotate(it.r*Math.PI/180);
  if(it.t==='tape'){x.globalAlpha=.65;x.fillStyle=S.accent;x.fillRect(-it.s,-it.s/4,it.s*2,it.s/2)}else{x.fillStyle='#000';x.font=it.s+'px sans-serif';x.fillText(it.t,0,0)}
  if(it===sel){x.globalAlpha=1;x.strokeStyle='#3b82f6';x.lineWidth=3;x.strokeRect(-it.s,-it.s*.6,it.s*2,it.s*1.2)}x.restore()}
 x.fillStyle=S.wax;x.shadowColor='#0007';x.shadowBlur=18;x.beginPath();for(let a=0;a<40;a++){const r=a%2?72:78,t=a/40*6.283;x.lineTo(S.sx+r*Math.cos(t),S.sy+r*Math.sin(t))}x.fill();x.shadowBlur=0;
 x.strokeStyle='#fff5';x.lineWidth=4;x.beginPath();x.arc(S.sx,S.sy,52,0,7);x.stroke();x.fillStyle='#fff';x.font="56px 'Fraunces'";x.fillText(S.mark,S.sx,S.sy+3);
}
const save=()=>{try{localStorage.setItem(key,JSON.stringify(S))}catch(e){}};
const change=()=>{save();document.fonts.load(`40px '${S.font}'`).then(draw);document.fonts.load(`40px '${S.hfont}'`).then(draw);draw()};
// controls
const C=[['Paper',[['color','paper','Paper'],['color','paper2','Fade to'],['select','texture','Texture',['plain','ruled','grid','dots','grain','aged']],['select','border','Border',['none','single','double','dashed','corners']],['color','accent','Border and tape']]],
['Writing',[['text','heading','Heading'],['select','hfont','Heading font',FONTS],['range','hsize','Heading size',40,140],['select','font','Letter font',FONTS],['range','size','Text size',28,72],['color','ink','Ink'],['range','line','Line spacing',1,2.2,.05],['range','space','Letter spacing',-1,8,.5],['range','margin','Margins',60,180],['select','align','Align',['left','center','right']],['checkbox','date','Show date']]],
['Photo',[['select','photoStyle','Frame',['polaroid','border','none']],['range','psize','Photo size',150,800],['range','prot','Tilt',-30,30]]],
['Wax seal',[['color','wax','Wax'],['select','mark','Mark',['E','♥','★','∞','❦','☾']]]]];
const inputs={};
for(const[title,list]of C){const d=document.createElement('details');d.innerHTML=`<summary>${title}</summary>`;
 for(const[type,k,label,a,b,step]of list){const l=document.createElement('label');l.textContent=label;let i=document.createElement(type==='select'?'select':'input');
  if(type==='select')a.forEach(v=>i.add(new Option(v,v)));else{i.type=type;if(type==='range'){i.min=a;i.max=b;i.step=step||1}}
  i.oninput=()=>{S[k]=type==='range'?+i.value:type==='checkbox'?i.checked:i.value;change()};inputs[k]=i;l.append(i);d.append(l)}
 $('st-controls').append(d)}
const sync=()=>{for(const k in inputs)inputs[k][inputs[k].type==='checkbox'?'checked':'value']=S[k]};
const P={Vintage:['#f1e2bd','#d9bd85','#3b2412','#8a5a24','aged','double','Cormorant Garamond'],Midnight:['#121633','#2a1f4a','#f3ecdd','#d6b25e','dots','corners','Dancing Script'],Blush:['#fbe5e8','#f4cdd8','#5a2233','#d97b93','plain','single','Caveat'],Sage:['#e5ecdf','#cbd9c4','#243b2a','#6f8f62','ruled','dashed','Indie Flower'],Typewriter:['#f4f1ea','#e6e1d6','#1b1b1b','#555555','grain','none','Courier Prime'],Ocean:['#dff0f6','#b9d8e8','#123a55','#2f7a9a','grid','corners','Shadows Into Light']};
const chip=(parent,label,fn)=>{const b=document.createElement('button');b.type='button';b.className='st-chip';b.textContent=label;b.onclick=fn;$(parent).append(b);return b};
for(const n in P)chip('st-presets',n,()=>{const[paper,paper2,ink,accent,texture,border,font]=P[n];Object.assign(S,{paper,paper2,ink,accent,texture,border,font});sync();change()});
for(const t of['🌸','🌻','🍂','🦋','✨','⭐','❤️','🤍','🎓','📚','☕','🎸','⚽','🏔️','🌙','📷','🫶','tape'])chip('st-stickers',t==='tape'?'+ tape':t,()=>{sel={t,x:200+Math.random()*680,y:300+Math.random()*700,s:t==='tape'?120:90,r:Math.round(Math.random()*30-15)};S.items.push(sel);change()});
$('st-s').oninput=e=>{if(sel){sel.s=+e.target.value;change()}};$('st-r').oninput=e=>{if(sel){sel.r=+e.target.value;change()}};
$('st-del').onclick=()=>{S.items=S.items.filter(i=>i!==sel);sel=null;change()};
$('st-photo').onchange=e=>{const f=e.target.files[0];if(!f)return;const m=new Image();m.onload=()=>{const k=Math.min(1,900/Math.max(m.width,m.height)),c=document.createElement('canvas');c.width=m.width*k;c.height=m.height*k;c.getContext('2d').drawImage(m,0,0,c.width,c.height);S.photo=c.toDataURL('image/jpeg',.8);URL.revokeObjectURL(m.src);change()};m.src=URL.createObjectURL(f)};
// drag stickers, photo and seal
const at=(e,el)=>{const r=el.getBoundingClientRect();return[(e.clientX-r.left)*el.width/r.width,(e.clientY-r.top)*el.height/r.height]};
const hit=(a,b)=>{const it=[...S.items].reverse().find(i=>Math.hypot(i.x-a,i.y-b)<Math.max(i.s*.8,50));if(it)return{o:it,x:'x',y:'y'};if(Math.hypot(S.sx-a,S.sy-b)<80)return{o:S,x:'sx',y:'sy'};if(S.photo&&Math.hypot(S.px-a,S.py-b)<S.psize/2)return{o:S,x:'px',y:'py'}};
cv.addEventListener('touchstart',e=>{if(hit(...at(e.touches[0],cv)))e.preventDefault()},{passive:false});
cv.onpointerdown=e=>{const[a,b]=at(e,cv);drag=hit(a,b);sel=drag&&drag.o!==S?drag.o:null;if(sel){$('st-s').value=sel.s;$('st-r').value=sel.r}if(drag){drag.dx=drag.o[drag.x]-a;drag.dy=drag.o[drag.y]-b;cv.setPointerCapture(e.pointerId)}draw()};
cv.onpointermove=e=>{if(drag){const[a,b]=at(e,cv);drag.o[drag.x]=a+drag.dx;drag.o[drag.y]=b+drag.dy;draw()}};
cv.onpointerup=cv.onpointercancel=()=>{drag=null;save()};
const pad=$('st-pad'),p=pad.getContext('2d');let pen=false;
pad.onpointerdown=e=>{pen=true;pad.setPointerCapture(e.pointerId);p.strokeStyle=S.ink;p.lineWidth=3;p.lineCap='round';p.beginPath();p.moveTo(...at(e,pad))};
pad.onpointermove=e=>{if(pen){p.lineTo(...at(e,pad));p.stroke()}};
pad.onpointerup=()=>{pen=false;S.sign=pad.toDataURL();change()};
$('st-clear').onclick=()=>{p.clearRect(0,0,pad.width,pad.height);S.sign='';change()};
$('st-save').onclick=()=>{const s=sel;sel=null;draw();const a=document.createElement('a');a.download='my-section-e-capsule.png';a.href=cv.toDataURL('image/png');a.click();sel=s;draw()};
['inp-message','inp-name'].forEach(i=>$(i).addEventListener('input',draw));
// the form becomes visible after sign-in: redraw then
new ResizeObserver(change).observe(cv);sync();change();
})();
