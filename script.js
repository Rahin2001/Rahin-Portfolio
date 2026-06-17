// ============================================
// CONFIG — update these with your real profile links
// ============================================
const SOCIAL_LINKS = {
  github: "https://github.com/rahin-m",     // replace with your actual GitHub URL
  linkedin: "https://linkedin.com/in/rahin-m" // replace with your actual LinkedIn URL
};

document.addEventListener('DOMContentLoaded', () => {

  // ---- Wire up social links ----
  const githubLink = document.getElementById('githubLink');
  const linkedinLink = document.getElementById('linkedinLink');
  if (githubLink) githubLink.href = SOCIAL_LINKS.github;
  if (linkedinLink) linkedinLink.href = SOCIAL_LINKS.linkedin;

  // ---- Footer year ----
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ---- Nav scroll state ----
  const nav = document.getElementById('nav');
  const onScroll = () => {
    if (window.scrollY > 12) {
      nav.classList.add('is-scrolled');
    } else {
      nav.classList.remove('is-scrolled');
    }
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // ---- Mobile nav toggle ----
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    navToggle.classList.toggle('is-open', isOpen);
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  // Close mobile menu when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      navToggle.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // ---- Scroll reveal ----
  const revealTargets = document.querySelectorAll(
    '.section-head, .about-grid, .stat-row, .stack-card, .timeline-item, .project-card, .edu-col'
  );
  revealTargets.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealTargets.forEach(el => observer.observe(el));

  // Stagger stack cards and timeline items slightly
  document.querySelectorAll('.stack-grid .stack-card').forEach((el, i) => {
    el.style.transitionDelay = `${i * 70}ms`;
  });
  document.querySelectorAll('.timeline-item').forEach((el, i) => {
    el.style.transitionDelay = `${i * 90}ms`;
  });
  document.querySelectorAll('.projects-grid .project-card').forEach((el, i) => {
    el.style.transitionDelay = `${i * 90}ms`;
  });

  // ---- Custom cursor dot (desktop only) ----
  const cursorDot = document.querySelector('.cursor-dot');
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && cursorDot) {
    let rafId = null;
    window.addEventListener('mousemove', (e) => {
      cursorDot.style.opacity = '1';
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        cursorDot.style.left = `${e.clientX}px`;
        cursorDot.style.top = `${e.clientY}px`;
      });
    }, { passive: true });

    document.querySelectorAll('a, button').forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursorDot.style.width = '22px';
        cursorDot.style.height = '22px';
        cursorDot.style.opacity = '0.5';
      });
      el.addEventListener('mouseleave', () => {
        cursorDot.style.width = '8px';
        cursorDot.style.height = '8px';
        cursorDot.style.opacity = '1';
      });
    });

    document.addEventListener('mouseleave', () => {
      cursorDot.style.opacity = '0';
    });
  }

  // ---- Smooth-scroll active nav highlighting (optional polish) ----
  const sections = document.querySelectorAll('section[id], header[id]');
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const id = entry.target.getAttribute('id');
      const anchor = document.querySelector(`.nav-links a[href="#${id}"]`);
      if (!anchor) return;
      if (entry.isIntersecting) {
        navAnchors.forEach(a => a.classList.remove('is-active'));
        anchor.classList.add('is-active');
      }
    });
  }, { threshold: 0.5 });

  sections.forEach(s => sectionObserver.observe(s));

  // ---- Matrix-style falling code background ----
  initMatrixRain();

  // ---- Terminal typing animation ----
  initTerminalTyping();
});

function initMatrixRain() {
  const canvas = document.getElementById('matrixCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const chars = '01アイウエオカキクケコサシスセソタチツテト{}[]<>/=+;#*';
  const charArr = chars.split('');

  let columns, drops, fontSize;
  let width, height;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    fontSize = width < 640 ? 14 : 16;
    columns = Math.floor(width / fontSize);
    drops = new Array(columns).fill(0).map(() => Math.floor(Math.random() * -40));
  }

  resize();
  window.addEventListener('resize', resize, { passive: true });

  if (reduceMotion) {
    // Draw a single static-ish faint pass and stop — respects reduced motion
    ctx.fillStyle = 'rgba(11,14,20,1)';
    ctx.fillRect(0, 0, width, height);
    return;
  }

  function draw() {
    // trailing fade
    ctx.fillStyle = 'rgba(11,14,20,0.085)';
    ctx.fillRect(0, 0, width, height);

    ctx.font = `${fontSize}px 'JetBrains Mono', monospace`;

    for (let i = 0; i < columns; i++) {
      const char = charArr[Math.floor(Math.random() * charArr.length)];
      const x = i * fontSize;
      const y = drops[i] * fontSize;

      // leading character brighter (cyan), trailing ones dimmer (green-amber mix)
      const isLead = Math.random() > 0.94;
      ctx.fillStyle = isLead ? 'rgba(94, 234, 212, 0.85)' : 'rgba(255, 138, 61, 0.32)';
      ctx.fillText(char, x, y);

      if (y > height && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i]++;
    }

    requestAnimationFrame(draw);
  }

  requestAnimationFrame(draw);
}

function initTerminalTyping() {
  const l1 = document.getElementById('tLine1');
  const l2 = document.getElementById('tLine2');
  const l3 = document.getElementById('tLine3');
  const l4 = document.getElementById('tLine4');
  const cursor = document.getElementById('tCursor');
  if (!l1) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const script = [
    { el: l1, text: 'whoami', speed: 70 },
    { el: l2, text: 'rahin-m · full-stack developer', show: true, delay: 250 },
    { el: l3, text: 'cat skills.json | grep stack', speed: 45 },
    { el: l4, text: '["React", "Node.js", "PostgreSQL", "AI/ERP"]', show: true, delay: 250 }
  ];

  if (reduceMotion) {
    script.forEach(step => {
      step.el.textContent = step.text;
      step.el.parentElement.style.opacity = '1';
    });
    return;
  }

  let i = 0;

  function typeLine(step, onDone) {
    if (step.show) {
      // line that just fades in (output line), no typing
      setTimeout(() => {
        step.el.textContent = step.text;
        step.el.parentElement.style.transition = 'opacity 0.3s ease';
        step.el.parentElement.style.opacity = '1';
        onDone();
      }, step.delay || 0);
      return;
    }

    step.el.parentElement.style.opacity = '1';
    let charIndex = 0;
    const interval = setInterval(() => {
      step.el.textContent = step.text.slice(0, charIndex + 1);
      charIndex++;
      if (charIndex >= step.text.length) {
        clearInterval(interval);
        setTimeout(onDone, 300);
      }
    }, step.speed);
  }

  function runNext() {
    if (i >= script.length) return;
    const step = script[i];
    i++;
    typeLine(step, runNext);
  }

  // kick off after the terminal fade-in animation
  setTimeout(runNext, 900);
}