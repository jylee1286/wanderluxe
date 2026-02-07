const nav=document.querySelector('.nav');window.addEventListener('scroll',()=>{nav.classList.toggle('scrolled',window.scrollY>50)});
const observer=new IntersectionObserver((entries)=>{entries.forEach(entry=>{if(entry.isIntersecting)entry.target.classList.add('visible')})},{threshold:0.1,rootMargin:'0px 0px -50px 0px'});
document.querySelectorAll('.destination-card').forEach((card,i)=>{card.style.transitionDelay=`${i*0.1}s`;observer.observe(card)});
document.querySelectorAll('.btn-view, .btn-explore, .btn-cta').forEach(btn=>{btn.addEventListener('click',()=>console.log('Button clicked:',btn.textContent))});
console.log('WanderLuxe loaded');
