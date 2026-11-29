document.getElementById('year').textContent=new Date().getFullYear();
// Set this to your real business email address before publishing.
const BUSINESS_EMAIL='quaverlomba7@gmail.com';
const FORMSPREE_URL='https://formspree.io/f/mjywdznl';
const contactForm=document.getElementById('contactForm');
contactForm.addEventListener('submit',function(e){
 e.preventDefault();
 const f=new FormData(this);
 const status=document.getElementById('formStatus');
 const btn=this.querySelector('button[type=submit]');
 f.append('_subject','KAVPS CON Architecture Enquiry - '+f.get('type'));
 btn.disabled=true;btn.textContent='Sending...';
 status.textContent='';
 fetch(FORMSPREE_URL,{method:'POST',body:f,headers:{'Accept':'application/json'}})
  .then(function(r){
   if(r.ok){
    contactForm.reset();
    status.style.color='#1a7f37';
    status.textContent='Thank you! Your enquiry has been sent. We will get back to you soon.';
   }else{throw new Error('failed');}
  })
  .catch(function(){
   status.style.color='#b42318';
   status.textContent='Sorry, the enquiry could not be sent. Please try again or email '+BUSINESS_EMAIL+'.';
  })
  .finally(function(){btn.disabled=false;btn.textContent='Send Enquiry ↗';});
});
// Project gallery: category filters and image lightbox.
document.querySelectorAll('.filter-btn').forEach(function(btn){
 btn.addEventListener('click',function(){
  document.querySelectorAll('.filter-btn').forEach(function(b){b.classList.remove('active');});
  btn.classList.add('active');
  const filter=btn.dataset.filter;
  document.querySelectorAll('.gallery-card').forEach(function(card){
   card.hidden=filter!=='all' && card.dataset.category!==filter;
  });
 });
});
const lightbox=document.getElementById('projectLightbox');
if(lightbox){
 const large=lightbox.querySelector('img');
 const caption=lightbox.querySelector('.lightbox-caption');
 let current=null;
 function visibleButtons(){
  return Array.from(document.querySelectorAll('.gallery-card:not([hidden]) .gallery-open'));
 }
 function show(button){
  current=button;
  large.src=button.dataset.full;
  large.alt=button.querySelector('img').alt;
  caption.textContent=button.querySelector('img').alt;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden','false');
  document.body.style.overflow='hidden';
 }
 function step(d){
  const list=visibleButtons();
  if(!list.length)return;
  const i=list.indexOf(current);
  show(list[(i+d+list.length)%list.length]);
 }
 function closeLightbox(){
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden','true');
  large.src='';
  document.body.style.overflow='';
 }
 document.querySelectorAll('.gallery-open').forEach(function(button){
  button.addEventListener('click',function(){show(button);});
 });
 lightbox.querySelector('.lightbox-close').addEventListener('click',closeLightbox);
 lightbox.querySelector('.prev').addEventListener('click',function(e){e.stopPropagation();step(-1);});
 lightbox.querySelector('.next').addEventListener('click',function(e){e.stopPropagation();step(1);});
 lightbox.addEventListener('click',function(e){if(e.target===lightbox)closeLightbox();});
 document.addEventListener('keydown',function(e){
  if(!lightbox.classList.contains('open'))return;
  if(e.key==='Escape')closeLightbox();
  if(e.key==='ArrowLeft')step(-1);
  if(e.key==='ArrowRight')step(1);
 });
}
