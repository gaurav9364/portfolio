/* ============================
   PARTICLE BACKGROUND
   ============================ */
(function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let particles = [];
  let mouseX = -1000;
  let mouseY = -1000;
  let animationId = null;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createParticles(count) {
    particles = [];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        r: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.4 + 0.1,
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;

      // Draw particle
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0, 212, 255, ${p.opacity})`;
      ctx.fill();

      // Draw connections
      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 150) {
          const alpha = (1 - dist / 150) * 0.12;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(0, 212, 255, ${alpha})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }

      // Mouse interaction
      const mdx = p.x - mouseX;
      const mdy = p.y - mouseY;
      const mDist = Math.sqrt(mdx * mdx + mdy * mdy);
      if (mDist < 120) {
        const force = (120 - mDist) / 120;
        p.x += mdx * force * 0.02;
        p.y += mdy * force * 0.02;
      }
    }

    animationId = requestAnimationFrame(draw);
  }

  function onMouseMove(e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
  }

  function onTouchMove(e) {
    if (e.touches.length > 0) {
      mouseX = e.touches[0].clientX;
      mouseY = e.touches[0].clientY;
    }
  }

  resize();
  createParticles(Math.min(80, Math.floor(window.innerWidth / 12)));
  draw();

  window.addEventListener('resize', function () {
    resize();
    createParticles(Math.min(80, Math.floor(window.innerWidth / 12)));
  });
  window.addEventListener('mousemove', onMouseMove);
  window.addEventListener('touchmove', onTouchMove, { passive: true });
})();

/* ============================
   TYPEWRITER EFFECT
   ============================ */
(function initTypewriter() {
  const el = document.getElementById('typewriter');
  if (!el) return;

  const phrases = [
    'AI/ML Engineering',
    'RAG & LangChain Applications',
    'Computer Vision with YOLOv8',
    'FastAPI & REST API Development',
    'Prompt Engineering & RLHF',
    'Data Analysis & Visualization',
  ];
  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let timeout = null;

  function type() {
    const current = phrases[phraseIndex];

    if (isDeleting) {
      el.textContent = current.substring(0, charIndex - 1);
      charIndex--;
    } else {
      el.textContent = current.substring(0, charIndex + 1);
      charIndex++;
    }

    let delay = isDeleting ? 25 : 60;

    if (!isDeleting && charIndex === current.length) {
      delay = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 400;
    }

    timeout = setTimeout(type, delay);
  }

  // Small delay before starting
  setTimeout(type, 1200);
})();

/* ============================
   AOS INIT
   ============================ */
AOS.init({
  duration: 700,
  once: true,
  offset: 60,
  easing: 'ease-out-cubic',
});

/* ============================
   NAVBAR SCROLL EFFECT
   ============================ */
(function initNavScroll() {
  const navbar = document.getElementById('mainNav');
  if (!navbar) return;

  function updateNav() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', updateNav, { passive: true });
  // Set initial state
  updateNav();
})();

/* ============================
   ACTIVE NAV LINK (Scroll Spy)
   ============================ */
(function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

  if (!sections.length || !navLinks.length) return;

  function updateActiveLink() {
    let current = '';
    const scrollPos = window.scrollY + 150;

    sections.forEach(function (section) {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(function (link) {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink, { passive: true });
  updateActiveLink();
})();

/* ============================
   SKILL BAR ANIMATION (on scroll)
   ============================ */
(function initSkillBars() {
  const skillBars = document.querySelectorAll('.skill-category-card');
  if (!skillBars.length) return;

  let animated = false;

  function checkVisibility() {
    if (animated) return;

    const firstCard = skillBars[0];
    const rect = firstCard.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    if (rect.top < windowHeight - 80) {
      animated = true;
      const bars = document.querySelectorAll('.progress-bar');
      bars.forEach(function (bar) {
        const width = bar.style.width;
        bar.style.width = '0%';
        setTimeout(function () {
          bar.style.width = width;
        }, 200);
      });
    }
  }

  window.addEventListener('scroll', checkVisibility, { passive: true });
  checkVisibility();
})();

/* ============================
   CONTACT FORM HANDLER
   ============================ */
(function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status"></span>Sending...';

    const data = new FormData(form);

    fetch(form.action, {
      method: 'POST',
      body: data,
      headers: { 'Accept': 'application/json' },
    })
      .then(function (res) {
        if (res.ok) {
          btn.innerHTML = '<i class="bi bi-check-circle me-2"></i>Message Sent!';
          btn.classList.remove('btn-accent');
          btn.classList.add('btn-success');
          form.reset();
        } else {
          throw new Error('Formspree error');
        }
      })
      .catch(function () {
        btn.innerHTML = '<i class="bi bi-exclamation-circle me-2"></i>Failed. Try again?';
        btn.classList.remove('btn-accent');
        btn.classList.add('btn-danger');
      })
      .finally(function () {
        setTimeout(function () {
          btn.disabled = false;
          btn.innerHTML = originalText;
          btn.classList.remove('btn-success', 'btn-danger');
          btn.classList.add('btn-accent');
        }, 4000);
      });
  });
})();

/* ============================
   SMOOTH SCROLL
   ============================ */
document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top: top, behavior: 'smooth' });
    }
  });
});

/* ============================
   NAVBAR AUTO-CLOSE ON MOBILE (after click)
   ============================ */
document.querySelectorAll('.navbar-nav .nav-link').forEach(function (link) {
  link.addEventListener('click', function () {
    const navbarCollapse = document.querySelector('.navbar-collapse');
    if (navbarCollapse && navbarCollapse.classList.contains('show')) {
      const toggler = document.querySelector('.navbar-toggler');
      if (toggler) toggler.click();
    }
  });
});

/* ============================
   PARALLAX SKEW ON HERO
   ============================ */
(function initHeroParallax() {
  const hero = document.querySelector('.hero-section');
  if (!hero) return;

  window.addEventListener('scroll', function () {
    const scrollY = window.scrollY;
    if (scrollY < window.innerHeight) {
      hero.style.transform = 'translateY(' + scrollY * 0.15 + 'px)';
      hero.style.opacity = 1 - scrollY / (window.innerHeight * 0.8);
    }
  }, { passive: true });
})();
