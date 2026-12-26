// Theme toggle icons (inline SVG, so they look the same on every device)
const MOON_ICON = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
const SUN_ICON = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';

function toggleTheme() {
    const body = document.body;
    const themeToggle = document.getElementById('themeToggle');

    body.classList.toggle('light-mode');

    if (body.classList.contains('light-mode')) {
      themeToggle.innerHTML = SUN_ICON;
      localStorage.setItem('theme', 'light');
    } else {
      themeToggle.innerHTML = MOON_ICON;
      localStorage.setItem('theme', 'dark');
    }
  }

  // Load saved theme on page load
  window.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme');
    const themeToggle = document.getElementById('themeToggle');

    // Check system preference
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    // Priority: saved preference > system preference > light mode default
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      document.body.classList.remove('light-mode');
      themeToggle.innerHTML = MOON_ICON;
    } else {
      document.body.classList.add('light-mode');
      themeToggle.innerHTML = SUN_ICON;
    }

    // Add click listener to theme toggle
    themeToggle.addEventListener('click', toggleTheme);
  });

  function toggleMenu() {
    const navLinks = document.getElementById('navLinks');
    navLinks.classList.toggle('active');
  }

  function scrollToSection(id) {
    const element = document.getElementById(id);
    element.scrollIntoView({
      behavior: 'smooth'
    });

    // Close mobile menu
    const navLinks = document.getElementById('navLinks');
    navLinks.classList.remove('active');

    // Update active state
    document.querySelectorAll('.nav-links button').forEach(btn => {
      btn.classList.remove('active');
    });
    event.target.classList.add('active');
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth'
        });
      }
    });
  });

  // ============================================
  // HERO GREETING TYPEWRITER
  // Types "hello" in different languages, deletes it,
  // then moves to the next. Respects reduced-motion.
  // ============================================
  (function heroGreetingTypewriter() {
    const el = document.getElementById('heroGreeting');
    if (!el) return;

    const greetings = [
      'Hello',        // English
      '你好',          // Chinese
      'こんにちは',      // Japanese
      '안녕하세요',       // Korean
      'Привет',        // Russian
      'Hallo',         // German
      'Bonjour',       // French
      'Hola',          // Spanish
      'Olá',           // Portuguese
      'नमस्ते',          // Hindi
      'Ndewo',         // Igbo
    ];

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      el.textContent = greetings[0];
      return;
    }

    const TYPE_SPEED = 110;
    const DELETE_SPEED = 55;
    const HOLD_AFTER_TYPE = 1400;
    const HOLD_AFTER_DELETE = 300;

    let greetingIndex = 0;
    let charIndex = 0;

    function type() {
      const current = greetings[greetingIndex];

      if (charIndex <= current.length) {
        el.textContent = current.slice(0, charIndex);
        charIndex++;
        setTimeout(type, TYPE_SPEED);
      } else {
        setTimeout(erase, HOLD_AFTER_TYPE);
      }
    }

    function erase() {
      const current = greetings[greetingIndex];

      if (charIndex >= 0) {
        el.textContent = current.slice(0, charIndex);
        charIndex--;
        setTimeout(erase, DELETE_SPEED);
      } else {
        greetingIndex = (greetingIndex + 1) % greetings.length;
        charIndex = 0;
        setTimeout(type, HOLD_AFTER_DELETE);
      }
    }

    type();
  })();

  // ============================================
  // ACCENT COLOUR BRUSH
  // Adds a brush button beside the theme toggle that
  // cycles the accent colour and remembers the choice.
  // Colours live in style.css under ACCENT COLOURS.
  // ============================================
  (function accentBrush() {
    const ACCENTS = ['purple', 'red', 'yellow', 'green', 'blue', 'pink'];
    let current = 'purple';
    try {
      const saved = localStorage.getItem('accent');
      if (ACCENTS.includes(saved)) current = saved;
    } catch (e) {}
    // applied right away so the page doesn't flash purple first
    document.documentElement.dataset.accent = current;

    window.addEventListener('DOMContentLoaded', () => {
      const themeToggle = document.getElementById('themeToggle');
      if (!themeToggle) return;

      const brush = document.createElement('button');
      brush.type = 'button';
      brush.className = 'theme-toggle accent-toggle';
      brush.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.7 3.3a2.4 2.4 0 0 0-3.4 0L9.6 11l3.4 3.4 7.7-7.7a2.4 2.4 0 0 0 0-3.4zM7.5 12.5c-2.2 0-3.8 1.7-3.8 3.9 0 1.5-.7 2.4-1.7 3 .9 1 2.4 1.6 4 1.6 3 0 5.3-2 5.3-4.8 0-2.1-1.6-3.7-3.8-3.7z"/></svg>';
      const label = () => {
        brush.title = 'Change accent colour (now ' + current + ')';
        brush.setAttribute('aria-label', brush.title);
      };
      label();

      brush.addEventListener('click', () => {
        current = ACCENTS[(ACCENTS.indexOf(current) + 1) % ACCENTS.length];
        document.documentElement.dataset.accent = current;
        label();
        try { localStorage.setItem('accent', current); } catch (e) {}
      });

      themeToggle.before(brush);
    });
  })();

  // ============================================
  // PROJECT MEDIA SIZING
  // Matches the hero panel to the real width/height of
  // its image or video.
  // ============================================
  window.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.pp-hero-image').forEach(panel => {
      const media = panel.querySelector('img, video');
      if (!media) return;

      const fit = () => {
        const w = media.videoWidth || media.naturalWidth;
        const h = media.videoHeight || media.naturalHeight;
        if (w && h) panel.style.setProperty('--media-ratio', w / h);
      };
      media.addEventListener(media.tagName === 'VIDEO' ? 'loadedmetadata' : 'load', fit);
      fit();
    });
  });