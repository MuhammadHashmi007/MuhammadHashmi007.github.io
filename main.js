// ══════════════════════════════════════════════
//  SPARKLING PARTICLES — neon yellow
// ══════════════════════════════════════════════
(function() {
  const canvas = document.getElementById('sparticles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const COLORS = ['#ffe600','#ffd000','#ffb300','#fff176','#ffffff','#ffa000'];

  function rand(min, max) { return Math.random() * (max - min) + min; }

  function Particle() {
    this.reset = function() {
      this.x    = rand(0, W);
      this.y    = rand(0, H);
      this.size = rand(0.6, 2.5);
      this.alpha= 0;
      this.maxA = rand(0.3, 0.9);
      this.speed= rand(0.003, 0.012);
      this.phase= rand(0, Math.PI * 2);
      this.vx   = rand(-0.15, 0.15);
      this.vy   = rand(-0.3, -0.05);
      this.color= COLORS[Math.floor(Math.random() * COLORS.length)];
      this.life = 0;
      this.maxL = rand(80, 180);
      this.twinkle = Math.random() > 0.5;
    };
    this.reset();
    this.life = rand(0, this.maxL); // stagger start
  }

  for (let i = 0; i < 120; i++) particles.push(new Particle());

  function draw() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      p.life++;
      p.x += p.vx;
      p.y += p.vy;

      // fade in / out
      const half = p.maxL / 2;
      p.alpha = p.life < half
        ? (p.life / half) * p.maxA
        : ((p.maxL - p.life) / half) * p.maxA;

      if (p.life >= p.maxL) p.reset();

      // twinkle effect
      const twinkleA = p.twinkle ? p.alpha * (0.6 + 0.4 * Math.sin(p.life * 0.25 + p.phase)) : p.alpha;

      ctx.save();
      ctx.globalAlpha = twinkleA;

      // glow
      ctx.shadowBlur  = 8;
      ctx.shadowColor = p.color;

      // draw 4-point star for larger particles
      if (p.size > 1.6) {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        const s = p.size * 1.8;
        ctx.moveTo(p.x, p.y - s);
        ctx.lineTo(p.x + s * 0.2, p.y - s * 0.2);
        ctx.lineTo(p.x + s, p.y);
        ctx.lineTo(p.x + s * 0.2, p.y + s * 0.2);
        ctx.lineTo(p.x, p.y + s);
        ctx.lineTo(p.x - s * 0.2, p.y + s * 0.2);
        ctx.lineTo(p.x - s, p.y);
        ctx.lineTo(p.x - s * 0.2, p.y - s * 0.2);
        ctx.closePath();
        ctx.fill();
      } else {
        // simple circle for small ones
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    });
    requestAnimationFrame(draw);
  }
  draw();
})();

// ══════════════════════════════════════════════
//  SCROLL REVEAL
// ══════════════════════════════════════════════
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      e.target.querySelectorAll('.skill-bar-fill[data-w]').forEach(b => b.style.width = b.dataset.w);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

// skill bars already in view on load
window.addEventListener('load', () => {
  document.querySelectorAll('.skill-bar-fill[data-w]').forEach(bar => {
    if (bar.getBoundingClientRect().top < window.innerHeight)
      setTimeout(() => bar.style.width = bar.dataset.w, 400);
  });
});

// ══════════════════════════════════════════════
//  NAVBAR SCROLL + ACTIVE
// ══════════════════════════════════════════════
const nav = document.getElementById('topnav');
if (nav) window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 20));

(function() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === page || (page === '' && href === 'index.html')) a.classList.add('active');
  });
})();

// ══════════════════════════════════════════════
//  TYPING EFFECT
// ══════════════════════════════════════════════
function typeText(el, text, speed, cb) {
  el.textContent = ''; let i = 0;
  const t = setInterval(() => {
    el.textContent += text[i++];
    if (i >= text.length) { clearInterval(t); if (cb) cb(); }
  }, speed || 55);
}
document.querySelectorAll('[data-type]').forEach(el => {
  const text = el.dataset.type, delay = parseInt(el.dataset.delay || 0);
  el.textContent = '';
  setTimeout(() => typeText(el, text), delay);
});

// ══════════════════════════════════════════════
//  COUNTER ANIMATION
// ══════════════════════════════════════════════
const cntObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting && !e.target.dataset.counted) {
      e.target.dataset.counted = '1';
      const target = parseInt(e.target.dataset.count);
      const suffix = e.target.dataset.suffix || '';
      let cur = 0;
      const t = setInterval(() => {
        cur = Math.min(cur + Math.ceil(target / 55), target);
        e.target.textContent = cur + suffix;
        if (cur >= target) clearInterval(t);
      }, 1600 / target * 2);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('[data-count]').forEach(el => cntObs.observe(el));

// ══════════════════════════════════════════════
//  FILTER BUTTONS
// ══════════════════════════════════════════════
document.querySelectorAll('.filter-group').forEach(group => {
  group.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      group.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.filter;
      const target = document.getElementById(group.dataset.target);
      if (!target) return;
      target.querySelectorAll('[data-cat]').forEach(card => {
        const show = cat === 'all' || card.dataset.cat === cat;
        card.style.display = show ? '' : 'none';
      });
    });
  });
});

// ══════════════════════════════════════════════
//  CASE STUDY FILTER (simple)
// ══════════════════════════════════════════════
document.querySelectorAll('.cs-fbtn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.cs-fbtn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

// ══════════════════════════════════════════════
//  MOUSE GLOW TRAIL
// ══════════════════════════════════════════════
(function() {
  const trail = document.createElement('div');
  trail.style.cssText = 'position:fixed;pointer-events:none;z-index:9999;width:200px;height:200px;border-radius:50%;background:radial-gradient(circle,rgba(255,230,0,.04) 0%,transparent 70%);transform:translate(-50%,-50%);transition:left .12s ease,top .12s ease;left:-200px;top:-200px;';
  document.body.appendChild(trail);
  window.addEventListener('mousemove', e => {
    trail.style.left = e.clientX + 'px';
    trail.style.top  = e.clientY + 'px';
  });
})();

// ── MOBILE NAV TOGGLE ──
(function() {
  const btn   = document.getElementById('navHamburger');
  const links = document.getElementById('navLinks');
  if (!btn || !links) return;
  btn.addEventListener('click', () => {
    btn.classList.toggle('open');
    links.classList.toggle('mobile-open');
  });
  // close on link click
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      btn.classList.remove('open');
      links.classList.remove('mobile-open');
    });
  });
  // close on outside tap
  document.addEventListener('click', (e) => {
    if (!btn.contains(e.target) && !links.contains(e.target)) {
      btn.classList.remove('open');
      links.classList.remove('mobile-open');
    }
  });
})();
