/* Daylight hero: sun behind a louvred wall. Two-pass raw WebGL. */
(()=>{
const hero=document.querySelector('.dl'),cv=hero.querySelector('canvas'),h1=hero.querySelector('h1'),
range={value:80},
still=matchMedia('(prefers-reduced-motion:reduce)').matches,
gl=cv.getContext('webgl',{antialias:false});
if(!gl)return hero.classList.add('nogl');
const M={morning:[.27,.6,1,.72,.42,.5,.58,.95],noon:[.4,.82,1,.82,.55,.6,.62,.75],evening:[.7,.52,1,.5,.24,.62,.4,.72]};
const head=`precision mediump float;uniform sampler2D txt,occ;uniform vec2 res,sun;uniform vec3 lc,ac;uniform float fl,open,br,time,count;
float glyph(vec2 p){return p.y<fl?0.:texture2D(txt,p).r;}
float slat(vec2 p){float T=.5*(1.-open*.92);return mix(.14*open,1.,smoothstep(T-.09,T+.09,abs(fract(p.y*count)-.5)));}
float sky(vec2 p){float r=length((p-sun)*vec2(res.x/res.y,1.));return smoothstep(.06,.048,r)*2.6+exp(-6.*r)*.9+exp(-1.8*r)*.34+.2;}
float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
`;
const f1=head+`void main(){vec2 p=gl_FragCoord.xy/res;gl_FragColor=vec4(vec3(sky(p)*glyph(p)*slat(p)*br*.25),1.);}`;
const f2=head+`
uniform sampler2D bg;
vec3 room(vec2 p){float a=res.x/res.y,y=p.y<fl?p.y/fl*.24:.24+(p.y-fl)/(1.-fl)*.76;
vec3 c=texture2D(bg,vec2(mix(.25,.5,smoothstep(.5,1.6,a))+(p.x-.5)*min(1.,a/1.92),y)).rgb;
return c*(lc/vec3(1.,.7,.42))*(.48+.6*exp(-3.*length((p-sun)*vec2(a,1.))))*br;}
vec3 wall(vec2 p){float g=glyph(p);return mix(room(p),lc*(sky(p)*.7+.72)*(.45+.55*slat(p))*br,g);}
float dust(vec2 p,float s){vec2 q=p*vec2(res.x/res.y,1.)*s+vec2(time*.12,-time*.07),c=floor(q);float h=hash(c);
if(h<.5)return 0.;vec2 o=vec2(hash(c+1.),hash(c+2.))*.6+.2;return smoothstep(.09,0.,length(fract(q)-o))*(.5+.5*sin(time*2.+h*40.));}
void main(){vec2 p=gl_FragCoord.xy/res;vec3 col;
if(p.y>=fl)col=wall(p);else{float t=(fl-p.y)/fl,Z=t/(1.-.55*t)*.6;
vec2 w=vec2(.5+(p.x-.5)*(1.-.28*t)+(sun.x-.5)*Z*1.1,fl+(sun.y-.1)*Z*2.7);
vec3 base=room(p);vec2 m=vec2(p.x+sin(p.y*260.)*.0012,2.*fl-p.y);
col=base+lc*glyph(w)*slat(w)*br*(.85-.35*t)*(.35+base.r*3.)+(lc*sky(m)+ac*.2)*glyph(m)*slat(m)*br*.3*(1.-t);}
vec2 d=(sun-p)/90.,q=p+d*hash(gl_FragCoord.xy+fract(time));float sum=0.,k=1.;
for(int i=0;i<90;i++){sum+=texture2D(occ,q).r*k;k*=.978;q+=d;}
float beam=sum*.075;col+=lc*beam*(1.+3.*(dust(p,28.)+dust(p+.37,55.)));
col*=1.-.45*pow(length(p-.5)*1.25,2.);col=1.-exp(-1.6*col);col+=(hash(gl_FragCoord.xy+time)-.5)*.028;
gl_FragColor=vec4(col,1.);}`;
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o};
const prog=f=>{const p=gl.createProgram();gl.attachShader(p,sh(35633,'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'));gl.attachShader(p,sh(35632,f));gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);
const u={};'bg txt occ res sun lc ac fl open br time count'.split(' ').forEach(n=>u[n]=gl.getUniformLocation(p,n));return{p,u}};
let A,B;try{A=prog(f1);B=prog(f2)}catch(e){console.warn(e);return hero.classList.add('nogl')}
gl.bindBuffer(34962,gl.createBuffer());gl.bufferData(34962,new Float32Array([-1,-1,3,-1,-1,3]),35044);
gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,5126,false,0,0);
const tex=unit=>{const t=gl.createTexture();gl.activeTexture(33984+unit);gl.bindTexture(3553,t);for(const[k,v]of[[10241,9729],[10240,9729],[10242,33071],[10243,33071]])gl.texParameteri(3553,k,v);return t};
const P2=tex(2);gl.texImage2D(3553,0,6408,1,1,0,6408,5121,new Uint8Array([12,8,6,255]));
const plate=new Image();plate.onload=()=>{gl.activeTexture(33986);gl.bindTexture(3553,P2);gl.pixelStorei(37440,true);gl.texImage2D(3553,0,6408,6408,5121,plate);kick()};
const T=tex(0),O=tex(1),fb=gl.createFramebuffer();
const clock=()=>{const h=new Date().getHours();return h>=5&&h<11?M.morning:h>=11&&h<16?M.noon:M.evening};
let W,H,scale=1,count=20,fl=.24,slow=0,last=0,start=0,moved=-1e9,mood=clock(),cur=[...mood],sun=[cur[0],cur[1]-.2],ptr=[0,0],raf=0;
function layout(){
 const wd=hero.closest('.jr-world'),was=wd&&wd.style.transform;if(wd)wd.style.transform='none';
 const r=hero.getBoundingClientRect(),d=Math.min(devicePixelRatio,1.5)*scale,td=Math.min(devicePixelRatio,2);
 W=cv.width=r.width*d|0;H=cv.height=r.height*d|0;fl=innerWidth<600?.2:.24;
 const c=document.createElement('canvas');c.width=r.width*td;c.height=r.height*td;
 const x=c.getContext('2d'),cs=getComputedStyle(h1);x.scale(td,td);x.fillStyle='#000';x.fillRect(0,0,r.width,r.height);
 x.fillStyle='#fff';x.font=`${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;x.textBaseline='alphabetic';
 count=r.height*9/parseFloat(cs.fontSize);
 const walk=document.createTreeWalker(h1,4),rg=document.createRange();let n;
 while(n=walk.nextNode())for(let i=0;i<n.length;i++){
  const ch=n.data[i];if(!ch.trim())continue;rg.setStart(n,i);rg.setEnd(n,i+1);const b=rg.getBoundingClientRect(),m=x.measureText(ch),
  a=m.fontBoundingBoxAscent??m.actualBoundingBoxAscent,de=m.fontBoundingBoxDescent??0;
  x.fillText(ch.toUpperCase(),b.left-r.left,b.top-r.top+(b.height-a-de)/2+a);}
 if(wd)wd.style.transform=was;
 gl.activeTexture(33984);gl.bindTexture(3553,T);gl.pixelStorei(37440,true);gl.texImage2D(3553,0,6408,6408,5121,c);
 gl.activeTexture(33985);gl.bindTexture(3553,O);gl.texImage2D(3553,0,6408,W/3|0,H/3|0,0,6408,5121,null);
 gl.bindFramebuffer(36160,fb);gl.framebufferTexture2D(36160,36064,3553,O,0);
}
function draw(now){
 raf=0;if(!start)start=last=now;
 if(hero.closest('.moving')){last=now;raf=requestAnimationFrame(draw);return}
 const dt=Math.min((now-last)/1000,.05),el=(now-start)/1000;
 slow=now-last>26?slow+1:0;last=now;if(slow>=24&&scale>.5){scale=Math.max(.5,scale-.125);slow=0;layout()}
 const k=1-Math.exp(-dt*6);cur=cur.map((v,i)=>v+(mood[i]-v)*(still?1:k));
 let e=still?1:Math.min(el/2.2,1);e=e*e*(3-2*e);
 const follow=now-moved<2600,home=follow?ptr:[cur[0]+Math.sin(el*.31)*.03,cur[1]+Math.sin(el*.23)*.025-.2*(1-e)];
 const s=still?1:1-Math.exp(-dt*(follow?6:1.4));sun=still?[cur[0],cur[1]]:sun.map((v,i)=>v+(home[i]-v)*(el<2.2&&!follow?.2:s));
 const set=(P,w,h,unit)=>{gl.useProgram(P.p);const u=P.u;gl.uniform1i(u.txt,0);gl.uniform1i(u.bg,2);gl.uniform1i(u.occ,unit);gl.uniform2f(u.res,w,h);gl.uniform2f(u.sun,...sun);
 gl.uniform3f(u.lc,cur[2],cur[3],cur[4]);gl.uniform3f(u.ac,cur[5],cur[6],cur[7]);gl.uniform1f(u.fl,fl);gl.uniform1f(u.open,range.value/100*e);gl.uniform1f(u.br,e);gl.uniform1f(u.time,still?1:el%600);gl.uniform1f(u.count,count);gl.viewport(0,0,w,h);gl.drawArrays(4,0,3)};
 gl.activeTexture(33985);gl.bindTexture(3553,null);gl.bindFramebuffer(36160,fb);set(A,W/3|0,H/3|0,1);
 gl.bindTexture(3553,O);gl.bindFramebuffer(36160,null);set(B,W,H,1);
 if(!still&&visible&&!document.hidden)raf=requestAnimationFrame(draw);
}
let visible=true;const kick=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(draw)}};
hero.addEventListener('pointermove',e=>{if(still||!e.isPrimary)return;const r=hero.getBoundingClientRect();ptr=[(e.clientX-r.left)/r.width,1-(e.clientY-r.top)/r.height];moved=performance.now()});
setInterval(()=>{mood=clock();kick()},60000);
new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)kick()}).observe(hero);
document.addEventListener('visibilitychange',()=>document.hidden||kick());
document.fonts.load("400 100px 'Graen Metal'").finally(()=>{layout();plate.src=window.WALLPLATE;kick();let w=innerWidth;addEventListener('resize',()=>{if(innerWidth!==w){w=innerWidth;layout();kick()}})});
})();
