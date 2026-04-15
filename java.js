// Update copyright year dynamically
document.querySelector('footer p').textContent = `© ${new Date().getFullYear()} Wakjira Assefa`;

// --- 1. DARK/LIGHT MODE TOGGLE ---
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

themeToggle.addEventListener('click', () => {
  body.classList.toggle('light-mode');
  // Change icon based on mode
  if (body.classList.contains('light-mode')) {
    themeToggle.classList.replace('fa-sun', 'fa-moon');
  } else {
    themeToggle.classList.replace('fa-moon', 'fa-sun');
  }
});

// --- 2. SCROLL ANIMATION (Reveal elements on scroll) ---
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
});

const hiddenElements = document.querySelectorAll('.hidden');
hiddenElements.forEach((el) => observer.observe(el));

// --- 3. JS HOVER EFFECT (Tilt & React) ---
const cards = document.querySelectorAll('.project-card, .skill-card, .about-card');

cards.forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Dynamic border/glow effect based on mouse position
    card.style.border = `1px solid rgba(255, 107, 107, 0.5)`;
    card.style.transform = `scale(1.02) translate(${x/50}px, ${y/50}px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.border = 'none';
    card.style.transform = 'scale(1) translate(0px, 0px)';
  });
});

// --- 4. TYPING TEXT ANIMATION ---
const typingElement = document.querySelector('.typing-text');
const roles = ["Tech Enthusiast", "Front-End Developer", "Community Builder", "Future Innovator"];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const currentRole = roles[roleIndex];
  
  if (isDeleting) {
    typingElement.textContent = currentRole.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typingElement.textContent = currentRole.substring(0, charIndex + 1);
    charIndex++;
  }

  let typeSpeed = isDeleting ? 100 : 150;

  if (!isDeleting && charIndex === currentRole.length) {
    // Stop animation if it is the last role
    if (roleIndex === roles.length - 1) return;
    typeSpeed = 2000; // Pause at end of word
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    typeSpeed = 500; // Pause before next word
  }

  setTimeout(typeEffect, typeSpeed);
}

// Start animation
document.addEventListener('DOMContentLoaded', typeEffect);