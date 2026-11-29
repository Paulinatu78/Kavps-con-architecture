document.getElementById('year').textContent=new Date().getFullYear();
// Set this to your real business email address before publishing.
const BUSINESS_EMAIL='replace-with-your-business-email@example.com';
document.getElementById('contactForm').addEventListener('submit',function(e){
 e.preventDefault();const f=new FormData(this);
 const subject=encodeURIComponent('KAVPS CON Architecture Enquiry - '+f.get('type'));
 const body=encodeURIComponent('Name: '+f.get('name')+'\nPhone: '+f.get('phone')+'\nProject: '+f.get('type')+'\nDetails: '+f.get('message'));
 window.location.href='mailto:'+BUSINESS_EMAIL+'?subject='+subject+'&body='+body;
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
