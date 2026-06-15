// CUSTOM CURSOR
const cursor=document.getElementById('cursor'),ring=document.getElementById('cursor-ring');
let cx=0,cy=0,rx=0,ry=0;
const fine=window.matchMedia('(hover:hover) and (pointer:fine)').matches;
if(fine){
  document.addEventListener('mousemove',e=>{cx=e.clientX;cy=e.clientY;cursor.style.left=cx+'px';cursor.style.top=cy+'px';});
  function ringLoop(){rx+=(cx-rx)*0.18;ry+=(cy-ry)*0.18;ring.style.left=rx+'px';ring.style.top=ry+'px';requestAnimationFrame(ringLoop);}
  ringLoop();
  document.querySelectorAll('a,button,.jcard,.doc-card,.bigo-card,.meet-card,.flow-node,.fb-item,.spec-card,.metric-card,.ds-sum-card,.stat-box,.sum-card,.hmeta').forEach(el=>{
    el.addEventListener('mouseenter',()=>document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave',()=>document.body.classList.remove('cursor-hover'));
  });
}else{cursor.style.display='none';ring.style.display='none';}

// PROGRESS BAR
const prog=document.getElementById('progress');
window.addEventListener('scroll',()=>{
  const h=document.documentElement.scrollHeight-window.innerHeight;
  prog.style.width=(window.scrollY/h*100)+'%';
});

// CANVAS — minimal monochrome particle network
const canvas=document.getElementById('bg-canvas'),ctx=canvas.getContext('2d');
let W,H,pts=[];
function resize(){W=canvas.width=innerWidth;H=canvas.height=innerHeight;}
resize();addEventListener('resize',resize);
let mouseX=-999,mouseY=-999;
addEventListener('mousemove',e=>{mouseX=e.clientX;mouseY=e.clientY;});
class P{constructor(){this.reset(true);}
  reset(init){this.x=Math.random()*W;this.y=init?Math.random()*H:H+10;this.r=Math.random()*1.3+0.3;this.vx=(Math.random()-0.5)*0.2;this.vy=(Math.random()-0.5)*0.2;this.a=Math.random()*0.4+0.08;}
  update(){this.x+=this.vx;this.y+=this.vy;
    const dx=this.x-mouseX,dy=this.y-mouseY,d=Math.hypot(dx,dy);
    if(d<120){this.x+=dx/d*0.6;this.y+=dy/d*0.6;}
    if(this.x<-20||this.x>W+20||this.y<-20||this.y>H+20)this.reset(false);}
  draw(){ctx.beginPath();ctx.arc(this.x,this.y,this.r,0,7);ctx.fillStyle='rgba(94,234,212,'+this.a+')';ctx.fill();}}
for(let i=0;i<90;i++)pts.push(new P());
function loop(){ctx.clearRect(0,0,W,H);
  for(let i=0;i<pts.length;i++){for(let j=i+1;j<pts.length;j++){
    const dx=pts[i].x-pts[j].x,dy=pts[i].y-pts[j].y,d=Math.hypot(dx,dy);
    if(d<110){ctx.beginPath();ctx.moveTo(pts[i].x,pts[i].y);ctx.lineTo(pts[j].x,pts[j].y);ctx.strokeStyle='rgba(94,234,212,'+(0.04*(1-d/110))+')';ctx.lineWidth=0.5;ctx.stroke();}}}
  pts.forEach(p=>{p.update();p.draw();});requestAnimationFrame(loop);}
loop();

// REVEAL
const ro=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');ro.unobserve(e.target);}}),{threshold:0.12,rootMargin:'0px 0px -40px 0px'});
document.querySelectorAll('.r').forEach(el=>ro.observe(el));

// BARS
const bo=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){setTimeout(()=>e.target.style.width=e.target.dataset.w,200);bo.unobserve(e.target);}}),{threshold:0.5});
document.querySelectorAll('.bar-fill[data-w],.crit-fill[data-w],.uat-fill[data-w]').forEach(b=>bo.observe(b));

// LINE
const lp=document.querySelector('.lpath');
if(lp){const lo=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('drawn');lo.unobserve(e.target);}}),{threshold:0.4});lo.observe(lp);}

// DONUT
const donut=document.getElementById('donut');
if(donut){const dno=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){donut.style.strokeDashoffset='62.3';dno.unobserve(e.target);}}),{threshold:0.4});dno.observe(donut);}

// COUNTERS
function ac(el){const t=parseFloat(el.dataset.target),dec=parseInt(el.dataset.dec||'0'),dur=1700,s=performance.now();
  function st(n){const p=Math.min((n-s)/dur,1),e=1-Math.pow(1-p,3);el.textContent=(t*e).toFixed(dec);if(p<1)requestAnimationFrame(st);}requestAnimationFrame(st);}
const co=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){ac(e.target);co.unobserve(e.target);}}),{threshold:0.5});
document.querySelectorAll('.count').forEach(c=>co.observe(c));

// HERO TILT (3D)
const tilt=document.querySelector('.hero-img-card');
if(tilt&&fine){
  const wrap=tilt.parentElement;
  wrap.addEventListener('mousemove',e=>{const r=wrap.getBoundingClientRect();const px=(e.clientX-r.left)/r.width-0.5,py=(e.clientY-r.top)/r.height-0.5;tilt.style.transform=`perspective(900px) rotateY(${px*7}deg) rotateX(${-py*7}deg)`;});
  wrap.addEventListener('mouseleave',()=>tilt.style.transform='perspective(900px) rotateY(0) rotateX(0)');
}


// COMPARISON CHART TRIGGER
const cmp=document.getElementById('cmpChart');
if(cmp){const cmpO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('cmp-in');cmpO.unobserve(e.target);}}),{threshold:0.3});cmpO.observe(cmp);}

// ACTIVE NAV
const secs=document.querySelectorAll('section[id]'),links=document.querySelectorAll('.nav-links a');
const navObs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){links.forEach(a=>a.classList.remove('active'));const act=document.querySelector('.nav-links a[href="#'+e.target.id+'"]');if(act&&!act.classList.contains('nav-cta'))act.classList.add('active');}}),{threshold:0.4});
secs.forEach(s=>navObs.observe(s));
