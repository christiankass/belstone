const menuToggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav-links');
if(menuToggle) menuToggle.addEventListener('click',()=>nav.classList.toggle('open'));
document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
document.getElementById('year').textContent=new Date().getFullYear();

document.getElementById('contactForm').addEventListener('submit',function(e){
  e.preventDefault();
  const data=new FormData(this);
  const name=data.get('name'), company=data.get('company')||'Non précisée', phone=data.get('phone'), message=data.get('message');
  const text=`Bonjour BELSTONE SARL,%0A%0AJe souhaite obtenir un accompagnement.%0A%0ANom : ${name}%0AEntreprise : ${company}%0ATéléphone : ${phone}%0ABesoin : ${message}`;
  window.open(`https://wa.me/243810966648?text=${text}`,'_blank');
});
