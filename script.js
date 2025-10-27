// Smooth scrolling for nav links
document.querySelectorAll('.nav-links a, .cta a').forEach(el=>{
  el.addEventListener('click', e=>{
    const href = el.getAttribute('href');
    if(href && href.startsWith("#")){
      e.preventDefault();
      document.querySelector(href).scrollIntoView({behavior:'smooth', block:'start'});
    }
  });
});

// Simple contact form handler (client-side only)
document.getElementById('contactForm').addEventListener('submit', function(e){
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if(!name || !email || !message){
    alert('Please fill all fields.');
    return;
  }

  // For now, just show a success toast — replace with real backend/API later
  alert('Thanks, ' + name + '! Your message is received. (This is a demo — integrate with a backend to send messages.)');
  this.reset();
});

// Theme toggle (basic)
const themeBtn = document.getElementById('themeToggle');
themeBtn.addEventListener('click', ()=>{
  document.body.classList.toggle('light-mode');
  if(document.body.classList.contains('light-mode')){
    document.documentElement.style.setProperty('--bg','#f6f7fb');
    document.documentElement.style.setProperty('--card','#ffffff');
    document.documentElement.style.setProperty('--text','#0b1220');
    document.documentElement.style.setProperty('--muted','#55626f');
  } else {
    // reset to dark
    document.documentElement.style.setProperty('--bg','#0b0f12');
    document.documentElement.style.setProperty('--card','#0f1720');
    document.documentElement.style.setProperty('--text','#e6eef6');
    document.documentElement.style.setProperty('--muted','#9aa4b2');
  }
});
