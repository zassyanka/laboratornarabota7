
document.querySelectorAll('nav a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const id = link.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    const headerOffset = 64;
    const top = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

const form = document.getElementById('contact-form');
const hint = document.querySelector('.form-hint');
form.addEventListener('submit', e => {
  const email = form.email.value.trim();
  const valid = email.includes('@') && email.includes('.') && email.indexOf('@') < email.lastIndexOf('.');
  if (!valid) {
    e.preventDefault();
    hint.hidden = false;
    form.email.focus();
    form.email.style.borderColor = '#c0392b';
  } else {
    hint.hidden = true;
    form.email.style.borderColor = '#c9ced6';
  

  }
});


const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav a[href^="#"]');
const body = document.body;
const headerHeight = document.querySelector('header')?.offsetHeight || 64;

function updateActiveLink() {
  let current = '';
  const scrollPos = window.scrollY + 20;

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (scrollPos >= sectionTop - headerHeight && scrollPos < sectionTop + sectionHeight - headerHeight) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });


  body.classList.remove('bg-home','bg-services','bg-portfolio','bg-contact');
  switch(current){
    case 'home': body.classList.add('bg-home'); break;
    case 'services': body.classList.add('bg-services'); break;
    case 'portfolio': body.classList.add('bg-portfolio'); break;
    case 'contact': body.classList.add('bg-contact'); break;
  }
}

window.addEventListener('load', updateActiveLink);
window.addEventListener('scroll', updateActiveLink);