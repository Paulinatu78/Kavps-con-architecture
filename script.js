document.getElementById('year').textContent=new Date().getFullYear();
// Set this to your real business email address before publishing.
const BUSINESS_EMAIL='replace-with-your-business-email@example.com';
document.getElementById('contactForm').addEventListener('submit',function(e){
 e.preventDefault();const f=new FormData(this);
 const subject=encodeURIComponent('KAVPS CON Architecture Enquiry - '+f.get('type'));
 const body=encodeURIComponent('Name: '+f.get('name')\nPhone: '+f.get('phone')+'\nProject: '+f.get('type')+'\nDetails: '+f.get('message'));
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
 document.querySelectorAll('.gallery-open').forEach(function(button){
  button.addEventListener('click',function(){
   large.src=button.dataset.full;
   large.alt=button.querySelector('img').alt;
   lightbox.classList.add('open');
   lightbox.setAttribute('aria-hidden','false');
  });
 });
 function closeLightbox(){lightbox.classList.remove('open');lightbox.setAttribute('aria-hidden','true');large.src='';}
 lightbox.querySelector('.lightbox-close').addEventListener('click',closeLightbox);
 lightbox.addEventListener('click',function(e){if(e.target===lightbox)closeLightbox();});
 document.addEventListener('keydown',function(e){if(e.key==='Escape')closeLightbox();});
}
