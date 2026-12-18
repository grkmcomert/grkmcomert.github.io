const galaxy=document.querySelector('#space'),dust=document.querySelector('#trail'),btn=document.querySelector('#motion'),wand=document.querySelector('#wand');
const c=galaxy.getContext('2d'),d=dust.getContext('2d');
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches,angle=0,x=0,y=0,mx=0,my=0,particles=[],frame,last=0;
const rand=Math.random,tau=Math.PI*2;
let W,H,R,cx,cy;

const stars=Array.from({length:215},()=>[rand(),rand(),rand()]);
function draw(){
 c.clearRect(0,0,W,H);c.save();
 c.translate(cx+x*R,cy+y*R);
 const halo=c.createRadialGradient(0,0,0,0,0,1.95*R);
 halo.addColorStop(0,'#34435288');halo.addColorStop(.48,'#26364858');halo.addColorStop(1,'#18293900');
 c.fillStyle=halo;c.fillRect(-2*R,-2*R,4*R,4*R);
 c.rotate(-.42+.05*Math.sin(angle));c.scale(1,.57);
 const silver=c.createLinearGradient(-R,-R,R,R);
 silver.addColorStop(0,'#8195bb22');silver.addColorStop(.33,'#aabfd7ac');silver.addColorStop(.62,'#8faaca50');silver.addColorStop(1,'#a6c2e4a0');
 c.strokeStyle=silver;
 for(let j=0;j<12;j++){
  const p=j/11;
  c.beginPath();
  for(let i=0;i<=380;i++){
   const t=i/380,a=t*14.8+angle+p*.18,r=R*(.22+1.69*t+p*(.135+.105*Math.sin(t*12+angle)));
   c.lineTo(Math.cos(a)*r,Math.sin(a)*r)
  }
  c.lineWidth=j%6===0?1:.64;c.globalAlpha=j%6===0?.46:.21;c.stroke()
 }
 c.fillStyle='#d4e5f8';
 for(const [t,b,k] of stars){
  const a=t*14.8+angle+b*.18,r=R*(.22+t*1.69+(k-.5)*.42);
  c.globalAlpha=(.28+.22*Math.cos(angle*4+b*43))*k;
  c.fillRect(Math.cos(a)*r,Math.sin(a)*r,1,1.75)
 }
 c.restore()
}
function setup(){
 const scale=Math.min(devicePixelRatio,1.6),box=galaxy.getBoundingClientRect(),rect=wand.getBoundingClientRect();
 W=box.width;H=box.height;R=rect.width*.63;cx=rect.left-box.left+rect.width*.5;cy=rect.top-box.top+rect.width*.54;
 galaxy.width=W*scale;galaxy.height=H*scale;c.setTransform(scale,0,0,scale,0,0);
 dust.width=innerWidth*scale;dust.height=innerHeight*scale;d.setTransform(scale,0,0,scale,0,0);draw()
}
function loop(now){
 if(paused)return;
 frame=requestAnimationFrame(loop);
 if(now-last<28)return;
 angle+=Math.min(50,now-last)*.000054;last=now;x+=(mx-x)*.08;y+=(my-y)*.08;
 if(galaxy.getBoundingClientRect().bottom>0)draw();
 d.clearRect(0,0,innerWidth,innerHeight);
 particles=particles.filter(p=>p.life>0);
 for(const p of particles){
 p.x+=p.vx;p.y+=p.vy;p.life-=.044;d.globalAlpha=Math.max(0,p.life);d.fillStyle=p.color;d.beginPath();d.arc(p.x,p.y,p.s*Math.max(.1,p.life),0,tau);d.fill()
 }
}
addEventListener('pointermove',e=>{
 if(paused)return;
 mx=(e.clientX/innerWidth-.5)*.1;my=(e.clientY/innerHeight-.5)*.1;
 for(let i=0;i<1&&particles.length<36;i++)particles.push({x:e.clientX,y:e.clientY,vx:rand()*3-1.5,vy:rand()*3-1.5,s:rand()*1.4+.65,color:'#c1d8f3',life:.72})
});
function play(){
 cancelAnimationFrame(frame);btn.classList.toggle('off',paused);document.body.classList.toggle('still',paused);
 btn.title=paused?L('Hareketi başlat','Play animation'):L('Hareketi duraklat','Pause animation');btn.setAttribute('aria-label',btn.title);
 particles=[];d.clearRect(0,0,innerWidth,innerHeight);if(!paused)frame=requestAnimationFrame(loop)
}
btn.onclick=()=>{paused=!paused;play()};
new ResizeObserver(setup).observe(document.querySelector('#hero'));
addEventListener('resize',setup);document.fonts.ready.then(setup);
setup();play();
