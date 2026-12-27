
document.querySelector('.menu')?.addEventListener('click',()=>document.querySelector('nav')?.classList.toggle('open'));
document.querySelector('#contactForm')?.addEventListener('submit',function(e){
 e.preventDefault();
 const name=document.querySelector('#name').value.trim();
 const email=document.querySelector('#email').value.trim();
 const message=document.querySelector('#message').value.trim();
 const subject=encodeURIComponent('Website enquiry from '+name);
 const body=encodeURIComponent('Name: '+name+'\nEmail: '+email+'\n\n'+message);
 window.location.href='mailto:vedavatimahanteshmannappanavar@gmail.com?subject='+subject+'&body='+body;
});
