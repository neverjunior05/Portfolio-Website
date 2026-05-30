/* Save as scripts.js */
/* Basic interactivity: mobile nav, form validation, active link on scroll */

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navList = document.getElementById('navList');

navToggle?.addEventListener('click', () => {
  navList.classList.toggle('show');
});

// Close mobile nav on link click
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navList.classList.remove('show');
  });
});

// Simple form validation
const contactForm = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');

function isValidEmail(email){
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

contactForm?.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  // Basic validation
  if(name.length < 2){
    formMsg.textContent = 'Please enter your name.';
    formMsg.style.color = 'crimson';
    return;
  }
  if(!isValidEmail(email)){
    formMsg.textContent = 'Please enter a valid email.';
    formMsg.style.color = 'crimson';
    return;
  }
  if(message.length < 10){
    formMsg.textContent = 'Message should be at least 10 characters.';
    formMsg.style.color = 'crimson';
    return;
  }

  // Simulate successful submit (replace with real AJAX if needed)
  formMsg.textContent = 'Thanks — your message has been sent!';
  formMsg.style.color = 'green';
  contactForm.reset();

  setTimeout(()=> {
    formMsg.textContent = '';
  }, 4000);
});

// Highlight active nav link on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function onScroll(){
  const scrollPos = window.scrollY + 120; // offset for header
  sections.forEach(section => {
    if(scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight){
      navLinks.forEach(a => a.classList.remove('active'));
      const activeLink = document.querySelector(`.nav-link[href="#${section.id}"]`);
      activeLink?.classList.add('active');
    }
  });
}

window.addEventListener('scroll', onScroll);
window.addEventListener('load', onScroll);
