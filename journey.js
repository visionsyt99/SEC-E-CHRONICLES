// One room, one camera. Wall A: title. Wall B (round the corner): the photograph. Wall C: the next room.
(()=>{
const jr=document.querySelector('.jr'),$=s=>jr.querySelector(s),view=$('.jr-view'),world=$('.jr-world');
if(matchMedia('(prefers-reduced-motion:reduce)').matches){jr.classList.add('flat');return}
const dl=$('.dl'),A=$('.jr-a'),B=$('.jr-b'),C=$('.jr-c'),F=$('.jr-f'),fig=$('figure'),txt=$('.jr-txt'),link=C.querySelector('a');
let W,H,P,keys,smallW=0,cur=null,raf=0;
const clamp=v=>Math.min(1,Math.max(0,v)),ease=v=>v*v*(3-2*v);
const put=(el,w,h,t)=>{el.style.width=w+'px';el.style.height=h+'px';el.style.transform=`translate3d(${-w/2}px,${-h/2}px,0)`;el.style.transform=t+' '+el.style.transform};
function layout(){
 W=view.clientWidth;H=view.clientHeight;smallW=W;const U=Math.max(W,H),m=W<H;
 P=U*.9;const X=W*1.15,L=U*2.4,zc=U*1.1,pw=U*.9,ph=pw*1449/2576,tall=H*4;
 view.style.perspective=P+'px';
 put(dl,W,H,'translate3d(0,0,0)');
 put(A,X+U*2,tall,`translate3d(${(X-U*2)/2}px,0,-2px)`);
 put(B,L,tall,`translate3d(${X}px,0,${L/2}px) rotateY(-90deg)`);
 B.style.setProperty('--zc',zc/L*100+'%');
 Object.assign(fig.style,{width:pw+'px',left:zc-pw/2+'px',top:tall/2-ph/2-H*(m?.02:.07)*(pw*1.1/W)+'px'});
 const cx=X-W*.9;
 put(C,U*4,tall,`translate3d(${cx}px,0,${L}px) rotateY(180deg)`);
 put(F,U*6,U*6,`translate3d(0,${H*.5}px,${L/2}px) rotateX(90deg)`);
 const dist=f=>pw*P/(f*W),full=m?.95:Math.min(.8,.62*H*2576/1449/W),near=m?X-dist(2.1):X-dist(full),far=X-dist(full);
 const pan=m?pw*.26:0;
 // [progress, eyeX, eyeZ, yaw]
 keys=[[0,0,P,0],[.06,0,P,0],[.2,0,P*1.5,0],[.34,W*.5,P*1.45,14],[.48,near-W*.1,zc*.9,62],
 [.57,near,zc-pan,90],[.69,near,zc+pan,90],[.74,far,zc,90],[.82,far,zc,90],[.91,cx,L-P*1.5,140],[.98,cx,L-P,180],[1,cx,L-P,180]];
}
function paint(){
 const r=jr.getBoundingClientRect(),goal=clamp(-r.top/(r.height-H));
 cur=cur===null||Math.abs(goal-cur)<.0004?goal:cur+(goal-cur)*.14;
 const p=cur;raf=cur===goal?0:requestAnimationFrame(paint);
 document.body.classList.toggle('in-story',r.bottom>H*.9);
 let i=1;while(i<keys.length-1&&p>keys[i][0])i++;
 const a=keys[i-1],b=keys[i],k=ease(clamp((p-a[0])/(b[0]-a[0]))),v=j=>a[j]+(b[j]-a[j])*k;
 world.style.transform=`translate3d(0,0,${P}px) rotateY(${v(3)}deg) translate3d(${-v(1)}px,0,${-v(2)}px)`;
 jr.classList.toggle('moving',p>.07);
 F.style.opacity=ease(clamp((p-.07)/.12))*.85;
 fig.style.opacity=.3+.7*ease(clamp((p-.34)/.2));
 txt.style.opacity=ease(clamp((p-.74)/.04))*(1-ease(clamp((p-.83)/.03)));
 link.tabIndex=p>.95?0:-1;
}
const ask=()=>{if(!raf)raf=requestAnimationFrame(paint)};
addEventListener('scroll',ask,{passive:true});
addEventListener('resize',()=>{if(view.clientWidth!==smallW){layout();ask()}});
layout();paint();
})();
