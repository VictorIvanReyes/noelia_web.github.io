// ================================
// NOELIA WEB — main.js
// Cursor trail + Navbar + Audio
// ================================

// ---- CURSOR POSITION ----
let cx = -200, cy = -200;
document.addEventListener('mousemove', (e) => {
  cx = e.clientX;
  cy = e.clientY;
  document.body.style.setProperty('--cx', cx + 'px');
  document.body.style.setProperty('--cy', cy + 'px');
});

// ---- TRAIL CANVAS ----
const trailCanvas = document.getElementById('trailCanvas');
const ctx = trailCanvas.getContext('2d');
let particles = [];
const EMOJIS = ['🖤', '🌷', '🩸', '💗', '🌹', '🖤', '🩸', '🌷', '🖤', '💗'];

function resizeCanvas() {
  trailCanvas.width = window.innerWidth;
  trailCanvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.emoji = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
    this.size = Math.random() * 16 + 14;
    this.opacity = 1;
    this.vx = (Math.random() - 0.5) * 2.5;
    this.vy = Math.random() * 3 + 1.5; // drip down
    this.gravity = 0.12;
    this.life = 1;
    this.decay = Math.random() * 0.025 + 0.015;
    this.rotation = (Math.random() - 0.5) * 0.2;
    this.angle = 0;
  }

  update() {
    this.x += this.vx;
    this.vy += this.gravity;
    this.y += this.vy;
    this.angle += this.rotation;
    this.life -= this.decay;
    this.opacity = Math.max(0, this.life);
  }

  draw() {
    ctx.save();
    ctx.globalAlpha = this.opacity;
    ctx.font = `${this.size}px serif`;
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle);
    ctx.fillText(this.emoji, -this.size / 2, this.size / 2);
    ctx.restore();
  }
}

let lastX = 0, lastY = 0, spawnThrottle = 0;

function animateTrail() {
  ctx.clearRect(0, 0, trailCanvas.width, trailCanvas.height);

  // Spawn particles
  const dist = Math.hypot(cx - lastX, cy - lastY);
  if (dist > 8 && spawnThrottle <= 0) {
    particles.push(new Particle(cx, cy));
    lastX = cx;
    lastY = cy;
    spawnThrottle = 2;
  }
  spawnThrottle--;

  // Update & draw
  particles = particles.filter(p => p.life > 0);
  particles.forEach(p => {
    p.update();
    p.draw();
  });

  requestAnimationFrame(animateTrail);
}
animateTrail();

// ---- NAVBAR TOGGLE ----
function toggleNav() {
  const menu = document.getElementById('navMenu');
  menu.classList.toggle('open');
}

// Close nav on item click
document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', () => {
    document.getElementById('navMenu').classList.remove('open');
  });
});

// Close nav on outside click
document.addEventListener('click', (e) => {
  const menu = document.getElementById('navMenu');
  const toggle = document.querySelector('.nav-toggle');
  if (menu && !menu.contains(e.target) && !toggle.contains(e.target)) {
    menu.classList.remove('open');
  }
});

// ---- AUDIO ----
function startMusic() {
  const audio = document.getElementById('bgMusic');
  const prompt = document.getElementById('audioPrompt');
  if (audio) {
    audio.volume = 0.4;
    audio.play().catch(() => {});
  }
  if (prompt) {
    prompt.style.opacity = '0';
    prompt.style.transition = 'opacity 0.5s ease';
    setTimeout(() => prompt.style.display = 'none', 500);
  }
}

function closePrompt() {
  const prompt = document.getElementById('audioPrompt');
  if (prompt) {
    prompt.style.opacity = '0';
    prompt.style.transition = 'opacity 0.5s ease';
    setTimeout(() => prompt.style.display = 'none', 500);
  }
}

// Only show audio prompt on Index page (first load)
window.addEventListener('DOMContentLoaded', () => {
  const prompt = document.getElementById('audioPrompt');
  if (prompt) {
    // Check if music was already started this session
    if (sessionStorage.getItem('musicStarted')) {
      prompt.style.display = 'none';
      const audio = document.getElementById('bgMusic');
      if (audio) {
        audio.volume = 0.4;
        audio.play().catch(() => {});
      }
    }
  }
});

function startMusic() {
  const audio = document.getElementById('bgMusic');
  const prompt = document.getElementById('audioPrompt');
  if (audio) {
    audio.volume = 0.4;
    audio.play().then(() => {
      sessionStorage.setItem('musicStarted', '1');
    }).catch(() => {});
  }
  if (prompt) {
    prompt.style.opacity = '0';
    prompt.style.transition = 'opacity 0.5s ease';
    setTimeout(() => prompt.style.display = 'none', 500);
  }
}

// ---- SCROLL REVEAL ----
const revealEls = document.querySelectorAll(
  '.gallery-item, .nav-card, .bday-photo, .celebrate-item, .timeline-item, .masonry-item, .quote-card'
);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(32px)';
  el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
  revealObserver.observe(el);
});

// ---- NAVBAR SCROLL STYLE ----
window.addEventListener('scroll', () => {
  const nav = document.querySelector('.navbar');
  if (nav) {
    if (window.scrollY > 40) {
      nav.style.background = 'rgba(8,8,8,0.98)';
      nav.style.boxShadow = '0 4px 30px rgba(0,0,0,0.5)';
    } else {
      nav.style.background = 'rgba(10,10,10,0.95)';
      nav.style.boxShadow = 'none';
    }
  }
});
