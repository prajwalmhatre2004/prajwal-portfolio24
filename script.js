/* =============================================
   PRAJWAL MHATRE — PORTFOLIO SCRIPTS
   script.js
   ============================================= */

/* ── 1. LIVE CLOCK ── */
function updateClock() {
  const now = new Date();
  const hh  = String(now.getHours()).padStart(2, '0');
  const mm  = String(now.getMinutes()).padStart(2, '0');
  const ss  = String(now.getSeconds()).padStart(2, '0');
  const el  = document.getElementById('clock');
  if (el) el.textContent = `${hh}:${mm}:${ss}`;
}
updateClock();
setInterval(updateClock, 1000);


/* ── 2. TYPEWRITER EFFECT ── */
const roles   = ['Java Developer', 'Backend Engineer', 'Spring Boot Dev', 'AIML Student'];
let roleIdx   = 0;
let charIdx   = 0;
let deleting  = false;
const typeEl  = document.getElementById('typewriter');

function type() {
  const current = roles[roleIdx];

  if (!deleting) {
    typeEl.textContent = current.slice(0, charIdx + 1);
    charIdx++;
    if (charIdx === current.length) {
      deleting = true;
      setTimeout(type, 1800);
      return;
    }
  } else {
    typeEl.textContent = current.slice(0, charIdx - 1);
    charIdx--;
    if (charIdx === 0) {
      deleting  = false;
      roleIdx   = (roleIdx + 1) % roles.length;
    }
  }

  setTimeout(type, deleting ? 60 : 100);
}
type();


/* ── 3. PARTICLES CANVAS ── */
const canvas = document.getElementById('particles');
const ctx    = canvas.getContext('2d');

let particles = [];
const PARTICLE_COUNT = 80;

function resize() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

function randomBetween(a, b) {
  return a + Math.random() * (b - a);
}

function createParticle() {
  return {
    x:    Math.random() * canvas.width,
    y:    Math.random() * canvas.height,
    r:    randomBetween(0.5, 2),
    vx:   randomBetween(-0.25, 0.25),
    vy:   randomBetween(-0.25, 0.25),
    alpha: randomBetween(0.1, 0.5),
  };
}

for (let i = 0; i < PARTICLE_COUNT; i++) {
  particles.push(createParticle());
}

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(0, 229, 255, ${p.alpha})`;
    ctx.fill();

    p.x += p.vx;
    p.y += p.vy;

    if (p.x < 0 || p.x > canvas.width)  p.vx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
  });

  // Draw faint connecting lines
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx   = particles[i].x - particles[j].x;
      const dy   = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < 120) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(0, 229, 255, ${0.06 * (1 - dist / 120)})`;
        ctx.lineWidth   = 0.5;
        ctx.stroke();
      }
    }
  }

  requestAnimationFrame(drawParticles);
}
drawParticles();


/* ── 4. ACTIVE NAV ON SCROLL ── */
const sections = document.querySelectorAll('.section');
const navItems = document.querySelectorAll('.nav-item');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navItems.forEach(item => {
        item.classList.remove('active');
        const arrow = item.querySelector('.nav-arrow');
        if (arrow) arrow.remove();
      });
      const active = document.querySelector(`.nav-item[data-section="${id}"]`);
      if (active) {
        active.classList.add('active');
        if (!active.querySelector('.nav-arrow')) {
          const arrow = document.createElement('span');
          arrow.className = 'nav-arrow';
          arrow.textContent = '›';
          active.appendChild(arrow);
        }
      }
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));


/* ── 5. SCROLL REVEAL ── */
const revealEls = document.querySelectorAll(
  '.about-grid, .skills-grid, .projects-list, .timeline, .cert-grid, .achievement-card, .contact-grid'
);

revealEls.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => revealObserver.observe(el));


/* ── 6. SMOOTH NAV CLICK ── */
navItems.forEach(item => {
  item.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = item.getAttribute('href');
    const target   = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
