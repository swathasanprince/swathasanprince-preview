const toggle=document.querySelector('.menu'),nav=document.querySelector('.nav');if(toggle&&nav){toggle.addEventListener('click',()=>{nav.classList.toggle('open');toggle.setAttribute('aria-expanded',nav.classList.contains('open'))});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}))}
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduce){
 const items=document.querySelectorAll('.chapter,.card,.event,.prose>p');items.forEach((el,i)=>{el.style.setProperty('--order',i);el.classList.add('motion-item')});
 const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');io.unobserve(e.target)}}),{threshold:.12});items.forEach(el=>io.observe(el));
 const portrait=document.querySelector('.hero-portrait');if(portrait&&matchMedia('(pointer:fine)').matches){portrait.addEventListener('pointermove',e=>{const r=portrait.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;portrait.style.transform='perspective(900px) rotateY('+x*5+'deg) rotateX('+(-y*5)+'deg)'});portrait.addEventListener('pointerleave',()=>portrait.style.transform='')}
 const progress=document.createElement('div');progress.id='scrollProgress';document.body.appendChild(progress);
 const glow=document.createElement('div');glow.id='pointerGlow';document.body.appendChild(glow);
 let ticking=false;const update=()=>{const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+'%';ticking=false};addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(update);ticking=true}},{passive:true});update();
 if(matchMedia('(pointer:fine)').matches){document.body.classList.add('has-pointer');addEventListener('pointermove',e=>{document.documentElement.style.setProperty('--pointer-x',e.clientX+'px');document.documentElement.style.setProperty('--pointer-y',e.clientY+'px');glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px'},{passive:true})}
 document.querySelectorAll('.chapter,.card').forEach(el=>{el.addEventListener('pointermove',e=>{if(!matchMedia('(pointer:fine)').matches)return;const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform='translateY(-7px) perspective(700px) rotateY('+x*3+'deg) rotateX('+(-y*3)+'deg)'});el.addEventListener('pointerleave',()=>el.style.transform='')});
}

const exchangeForm=document.querySelector('#exchangeForm');
if(exchangeForm){
 const status=document.querySelector('#status');
 const googleFormUrl='https://docs.google.com/forms/d/e/1FAIpQLScmqLnIoaGAKySU3zOAjWoarA7Ldn8oQITPSbVe0dxOq4oE-A/formResponse';
 const fields={category:'1020581705',title:'1316748531',why:'505960076',visitor:'209894165',email:'1135790239'};
 let sending=false;
 exchangeForm.addEventListener('submit',event=>{
  event.preventDefault();
  if(sending)return;
  const category=exchangeForm.elements.category.value.trim();
  const title=exchangeForm.elements.title.value.trim();
  const email=exchangeForm.elements.email.value.trim();
  if(!category||!title){status.textContent='Please choose a category and add a title.';return}
  if(email&&!exchangeForm.elements.email.checkValidity()){status.textContent='Please enter a valid email address, or leave it blank.';return}
  const frame=document.createElement('iframe');
  frame.name='exchangeGoogleResponse';
  frame.title='Background submission';
  frame.hidden=true;
  document.body.appendChild(frame);
  const post=document.createElement('form');
  post.method='POST';
  post.action=googleFormUrl;
  post.target=frame.name;
  post.hidden=true;
  Object.entries(fields).forEach(([key,id])=>{
   const input=document.createElement('input');
   input.type='hidden';
   input.name='entry.'+id;
   input.value=exchangeForm.elements[key].value;
   post.appendChild(input);
  });
  document.body.appendChild(post);
  sending=true;
  status.textContent='Sending your recommendation…';
  post.submit();
  frame.addEventListener('load',()=>{
   if(!sending)return;
   sending=false;
   status.textContent='Thank you. Your recommendation has been submitted.';
   exchangeForm.reset();
   post.remove();
   frame.remove();
  },{once:true});
  setTimeout(()=>{
   if(sending){
    sending=false;
    status.textContent='Your submission was sent. Thank you for sharing a recommendation.';
    exchangeForm.reset();
    post.remove();
    frame.remove();
   }
  },5000);
 });
}
