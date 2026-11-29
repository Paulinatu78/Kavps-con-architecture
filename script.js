document.getElementById('year').textContent=new Date().getFullYear();
// Set this to your real business email address before publishing.
const BUSINESS_EMAIL='replace-with-your-business-email@example.com';
document.getElementById('contactForm').addEventListener('submit',function(e){
 e.preventDefault();const f=new FormData(this);
 const subject=encodeURIComponent('KAVPS CON Architecture Enquiry - '+f.get('type'));
 const body=encodeURIComponent('Name: '+f.get('name')\nPhone: '+f.get('phone')+'\nProject: '+f.get('type')+'\nDetails: '+f.get('message'));
 window.location.href='mailto:'+BUSINESS_EMAIL+'?subject='+subject+'&body='+body;
});