(() => {
  const enterButton=document.getElementById('enter');
  const clock=document.getElementById('clock');
  const canvas=document.getElementById('particles');
  const context=canvas.getContext('2d');
  const pointerGlow=document.getElementById('pointer-glow');
  window.addEventListener('pointermove',event=>{if(pointerGlow){pointerGlow.style.left=event.clientX+'px';pointerGlow.style.top=event.clientY+'px'}},{passive:true});
  let particles=[],frame=0;
  enterButton.addEventListener('click',()=>{document.body.classList.add('entered');enterButton.setAttribute('aria-hidden','true')});
  const updateClock=()=>{clock.textContent=new Intl.DateTimeFormat(undefined,{hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}).format(new Date())};
  updateClock();window.setInterval(updateClock,1000);
  function resize(){const ratio=Math.min(window.devicePixelRatio||1,2);canvas.width=Math.floor(window.innerWidth*ratio);canvas.height=Math.floor(window.innerHeight*ratio);context.setTransform(ratio,0,0,ratio,0,0);const count=Math.min(75,Math.floor(window.innerWidth/17));particles=Array.from({length:count},()=>({x:Math.random()*window.innerWidth,y:Math.random()*window.innerHeight,radius:Math.random()*1.6+.4,speed:Math.random()*.28+.08,phase:Math.random()*Math.PI*2}))} 
  function animate(){frame=requestAnimationFrame(animate);context.clearRect(0,0,window.innerWidth,window.innerHeight);const now=performance.now()/1000;for(const particle of particles){particle.y-=particle.speed;if(particle.y< -4){particle.y=window.innerHeight+4;particle.x=Math.random()*window.innerWidth}const alpha=.25+(Math.sin(now+particle.phase)+1)*.28;context.beginPath();context.arc(particle.x,particle.y,particle.radius,0,Math.PI*2);context.fillStyle=`rgba(174,151,255,${alpha})`;context.shadowBlur=12;context.shadowColor='#8a68ff';context.fill()}} 
  window.addEventListener('resize',resize,{passive:true});resize();animate();window.addEventListener('pagehide',()=>cancelAnimationFrame(frame),{once:true});
})();
