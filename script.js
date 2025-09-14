// Simple interactive behaviors: mobile menu, bitcoin spawn, subtle entrance animations
document.addEventListener('DOMContentLoaded', function(){

  // Preloader fade-out on window load
  window.addEventListener('load', ()=>{
    const pre = document.getElementById('preloader');
    if(pre){ setTimeout(()=> pre.classList.add('fade-out'), 400); }
  });


  // Theme toggle with persistence
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('theme');
  if(savedTheme === 'light'){ root.classList.add('light'); }
  const themeBtn = document.querySelector('.theme-toggle');
  if(themeBtn){
    themeBtn.addEventListener('click', ()=>{
      root.classList.toggle('light');
      localStorage.setItem('theme', root.classList.contains('light') ? 'light' : 'dark');
      themeBtn.textContent = root.classList.contains('light') ? '☀' : '☾';
    });
    themeBtn.textContent = root.classList.contains('light') ? '☀' : '☾';
  }

  // Accordion (FAQ)
  document.querySelectorAll('.accordion-item').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      btn.classList.toggle('active');
      const panel = btn.nextElementSibling;
      if(panel){ panel.style.display = panel.style.display === 'block' ? 'none' : 'block'; }
    });
  });

  // Back to top visibility
  const btt = document.querySelector('.back-to-top');
  if(btt){
    btt.addEventListener('click', ()=> window.scrollTo({top:0, behavior:'smooth'}));
    window.addEventListener('scroll', ()=>{
      if(window.scrollY > 400){ btt.classList.add('show'); } else { btt.classList.remove('show'); }
    });
  }

  // Active nav link highlight
  const path = location.pathname.split('/').pop();
  document.querySelectorAll('.nav a').forEach(a=>{
    if(a.getAttribute('href') === path){ a.classList.add('active'); }
  });

  // Mobile menu
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if(toggle){
    toggle.addEventListener('click', ()=> nav.classList.toggle('open'));
  }

  // Spawn decorative bitcoins
  const layer = document.querySelector('.bitcoin-layer');
  if(layer){
    function spawnBit(){
      const b = document.createElement('div');
      b.className = 'bit';
      b.style.left = Math.random()*100 + 'vw';
      b.style.width = (12 + Math.random()*30) + 'px';
      b.style.height = b.style.width;
      b.style.animationDuration = (6 + Math.random()*6) + 's';
      layer.appendChild(b);
      setTimeout(()=> b.remove(), 12000);
    }
    setInterval(spawnBit, 600);
    for(let i=0;i<6;i++) spawnBit();
  }

  // Simple reveal on scroll
  
  // Enhanced reveal with fade-in
  const revealEls = document.querySelectorAll('.feature, .story, .service-card, .profile-card, .card, section');
  const revealOnScroll = () => {
    revealEls.forEach(el => {
      const r = el.getBoundingClientRect();
      if(r.top < window.innerHeight - 80) el.classList.add('visible','reveal');
    });
  };
  revealOnScroll();
  window.addEventListener('scroll', revealOnScroll);

  const reveal = function(){
    document.querySelectorAll('.feature, .story, .service-card, .profile-card, .card').forEach(el=>{
      const r = el.getBoundingClientRect();
      if(r.top < window.innerHeight - 80) el.style.transform = 'translateY(0)';
    });
  };
  reveal();
  window.addEventListener('scroll', reveal);
});


// === Кнопка "Наверх" ===
const toTopBtn = document.createElement("button");
toTopBtn.id = "toTop";
toTopBtn.innerHTML = "↑";
document.body.appendChild(toTopBtn);

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    toTopBtn.style.display = "flex";
  } else {
    toTopBtn.style.display = "none";
  }
});

toTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// === Анимация появления элементов при скролле ===
const fadeElems = document.querySelectorAll(".fade-in");
function checkFade() {
  const triggerBottom = window.innerHeight * 0.9;
  fadeElems.forEach(el => {
    const boxTop = el.getBoundingClientRect().top;
    if (boxTop < triggerBottom) {
      el.classList.add("visible");
    }
  });
}
window.addEventListener("scroll", checkFade);
window.addEventListener("load", checkFade);


// === AJAX форма ===
const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    status.textContent = "Отправка...";
    try {
      const response = await fetch("https://formspree.io/f/mnnbyqqn", {
        method: "POST",
        body: new FormData(form),
        headers: { "Accept": "application/json" }
      });
      if (response.ok) {
        status.textContent = "✅ Спасибо! Форма успешно отправлена.";
        form.reset();
      } else {
        status.textContent = "❌ Ошибка при отправке. Попробуйте позже.";
      }
    } catch (error) {
      status.textContent = "⚠️ Ошибка сети. Попробуйте позже.";
    }
  });
}


// === Гамбургер меню ===
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

if (hamburger && navLinks) {
  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
}
