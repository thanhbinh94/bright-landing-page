/* =========================================================
   Bright Smile Dental — main.js (vanilla, no dependencies)
   1. Theme toggle (persisted in localStorage, safely)
   2. Mobile navigation
   3. Hero opening-hours line
   4. Service estimate (the live widget)      <- edit SERVICES
   5. Process accordion
   6. Scroll reveal (IntersectionObserver)
   7. Contact form validation + submit
   8. Small helpers (year, coupon perforation)
   ========================================================= */
(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('js');

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function storageGet(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function storageSet(key, value) { try { localStorage.setItem(key, value); } catch (e) { /* storage blocked: ignore */ } }

  /* ---------- 1. THEME ---------- */
  var themeBtn = document.getElementById('theme-toggle');

  function currentTheme() {
    var saved = root.getAttribute('data-theme');
    if (saved === 'dark' || saved === 'light') return saved;
    return (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
  }
  function applyTheme(theme, persist) {
    root.setAttribute('data-theme', theme);
    if (persist) storageSet('bsd-theme', theme);
    if (themeBtn) {
      var isDark = theme === 'dark';
      themeBtn.setAttribute('aria-pressed', String(isDark));
      themeBtn.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0a1c4f' : '#0a2d8c');
  }
  applyTheme(currentTheme(), false);
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      applyTheme(currentTheme() === 'dark' ? 'light' : 'dark', true);
    });
  }

  /* ---------- 2. MOBILE NAV ---------- */
  var navToggle = document.getElementById('nav-toggle');
  var navLinks = document.getElementById('site-nav');

  function setNav(open) {
    if (!navToggle || !navLinks) return;
    navLinks.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      setNav(navToggle.getAttribute('aria-expanded') !== 'true');
    });
    navLinks.addEventListener('click', function (e) {
      if (e.target.closest('a')) setNav(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navLinks.classList.contains('is-open')) { setNav(false); navToggle.focus(); }
    });
    document.addEventListener('click', function (e) {
      if (navLinks.classList.contains('is-open') && !e.target.closest('.nav')) setNav(false);
    });
  }

  /* ---------- 3. OPENING HOURS (hero) ---------- */
  // Hours per weekday, 0 = Sunday. null = closed. Times in 24h. Edit to match the clinic.
  var HOURS = { 0: null, 1: [8, 19], 2: [8, 19], 3: [8, 19], 4: [8, 19], 5: [8, 19], 6: [9, 14] };
  var statusEl = document.getElementById('open-status');
  if (statusEl) {
    var now = new Date();
    var today = HOURS[now.getDay()];
    var fmt = function (h) { return (h % 12 || 12) + (h < 12 ? 'am' : 'pm'); };
    var nextOpenDay = function () {
      for (var i = 1; i <= 7; i++) {
        var d = (now.getDay() + i) % 7;
        if (HOURS[d]) return { day: ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][d], at: HOURS[d][0], tomorrow: i === 1 };
      }
      return null;
    };
    var hour = now.getHours() + now.getMinutes() / 60;
    if (today && hour >= today[0] && hour < today[1]) {
      statusEl.textContent = 'Open today until ' + fmt(today[1]);
    } else if (today && hour < today[0]) {
      statusEl.textContent = 'Opens today at ' + fmt(today[0]);
    } else {
      var n = nextOpenDay();
      statusEl.textContent = n ? ('Closed now · opens ' + (n.tomorrow ? 'tomorrow' : n.day) + ' at ' + fmt(n.at)) : 'Closed now';
    }
  }

  /* ---------- 4. SERVICE ESTIMATE ---------- */
  // One entry per <option value> in the estimate select. Edit prices and times here.
  var SERVICES = {
    checkup:   { time: '45 minutes',             price: '$120',        cover: 'Usually covered in full' },
    fillings:  { time: '60 to 90 minutes',       price: 'from $180',   cover: 'Usually covered 50 to 80%' },
    whitening: { time: '90 minutes',             price: '$350',        cover: 'Not covered, plans available' },
    aligners:  { time: '30-minute consultation', price: 'from $2,900', cover: 'Sometimes partly covered' },
    implants:  { time: 'Two visits, 60 min each', price: 'from $2,400', cover: 'Sometimes partly covered' },
    kids:      { time: '30 minutes',             price: '$80 · free under five', cover: 'Usually covered in full' }
  };
  var estSelect = document.getElementById('estimate-service');
  if (estSelect) {
    var out = { time: document.getElementById('est-time'), price: document.getElementById('est-price'), cover: document.getElementById('est-cover') };
    var renderEstimate = function () {
      var s = SERVICES[estSelect.value];
      if (!s) return;
      if (out.time) out.time.textContent = s.time;
      if (out.price) out.price.textContent = s.price;
      if (out.cover) out.cover.textContent = s.cover;
    };
    estSelect.addEventListener('change', renderEstimate);
    renderEstimate();
    var estForm = document.getElementById('estimate');
    if (estForm) estForm.addEventListener('submit', function (e) { e.preventDefault(); });
  }

  /* ---------- 5. PROCESS ACCORDION ---------- */
  var stages = document.querySelectorAll('.stage');
  function openStage(target) {
    stages.forEach(function (stage) {
      var open = stage === target;
      var btn = stage.querySelector('button');
      var body = stage.querySelector('.stage__body');
      stage.classList.toggle('is-open', open);
      if (btn) btn.setAttribute('aria-expanded', String(open));
      if (body) body.hidden = !open;
    });
  }
  stages.forEach(function (stage) {
    var btn = stage.querySelector('button');
    if (!btn) return;
    btn.addEventListener('click', function () { openStage(stage); });
  });

  /* ---------- 6. SCROLL REVEAL ---------- */
  var revealEls = document.querySelectorAll('[data-reveal]');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    // Stagger siblings that enter together: each element gets its index among its parent's revealables.
    revealEls.forEach(function (el) {
      var siblings = el.parentElement ? el.parentElement.querySelectorAll(':scope > [data-reveal]') : [];
      var i = Array.prototype.indexOf.call(siblings, el);
      el.style.setProperty('--i', String(Math.max(0, i)));
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
    // Safety net: anything still hidden after 4s (e.g. zero-height observer edge case) is shown.
    setTimeout(function () { revealEls.forEach(function (el) { el.classList.add('is-in'); }); }, 4000);
  }

  /* ---------- 7. CONTACT FORM ---------- */
  var form = document.getElementById('contact-form');
  if (form) {
    var status = document.getElementById('form-status');
    var fields = {
      name: form.querySelector('#f-name'),
      email: form.querySelector('#f-email'),
      phone: form.querySelector('#f-phone'),
      message: form.querySelector('#f-message')
    };

    function setError(input, message) {
      var wrap = input.closest('.field');
      var err = document.getElementById(input.id + '-error');
      if (wrap) wrap.classList.toggle('is-invalid', Boolean(message));
      if (err) err.textContent = message || '';
      if (message) { input.setAttribute('aria-invalid', 'true'); input.setAttribute('aria-describedby', input.id + '-error'); }
      else { input.removeAttribute('aria-invalid'); input.removeAttribute('aria-describedby'); }
    }

    function validateField(input) {
      var v = input.value.trim();
      if (input === fields.name) {
        if (!v) return 'Please tell us your name.';
        if (v.length < 2) return 'That name looks too short.';
      }
      if (input === fields.email) {
        if (!v) return 'We need an email to reply to.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'That email address does not look right.';
      }
      if (input === fields.phone && v) {
        if (!/^[+\d][\d\s().-]{6,}$/.test(v)) return 'Please use digits, spaces and + only.';
      }
      if (input === fields.message && v.length > 1000) return 'Please keep it under 1,000 characters.';
      return '';
    }

    Object.keys(fields).forEach(function (k) {
      var input = fields[k];
      if (!input) return;
      input.addEventListener('blur', function () { setError(input, validateField(input)); });
      input.addEventListener('input', function () { if (input.closest('.field').classList.contains('is-invalid')) setError(input, validateField(input)); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (status) status.textContent = '';

      var firstBad = null;
      Object.keys(fields).forEach(function (k) {
        var input = fields[k];
        if (!input) return;
        var msg = validateField(input);
        setError(input, msg);
        if (msg && !firstBad) firstBad = input;
      });
      if (firstBad) { firstBad.focus(); return; }

      // Honeypot filled => a bot. Pretend success, send nothing.
      var hp = form.querySelector('input[name="_gotcha"]');
      if (hp && hp.value) { showSuccess(); return; }

      var action = form.getAttribute('action') || '';
      var submitBtn = form.querySelector('[type="submit"]');
      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = 'Sending…'; }

      if (/^https?:\/\//.test(action)) {
        // Real endpoint (e.g. Formspree). Expects a JSON response.
        fetch(action, { method: 'POST', body: new FormData(form), headers: { 'Accept': 'application/json' } })
          .then(function (r) { if (!r.ok) throw new Error('Request failed'); return r.json().catch(function () { return {}; }); })
          .then(function () { showSuccess(); })
          .catch(function () {
            if (status) status.textContent = 'Something went wrong. Please call us on (555) 012-3456.';
            resetButton();
          });
      } else {
        // Demo mode: no backend configured. See README to connect Formspree.
        setTimeout(showSuccess, 500);
      }

      function resetButton() { if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = 'Request an appointment'; } }
      function showSuccess() {
        form.reset();
        resetButton();
        if (status) status.textContent = 'Thank you. We will reply within one working day.';
      }
    });
  }

  /* ---------- 8. HELPERS ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // On phones the coupon's perforation runs horizontally between text and form; place the edge notches on that line.
  var coupon = document.querySelector('.coupon');
  var couponText = document.querySelector('.coupon__text');
  function placePerforation() {
    if (!coupon || !couponText) return;
    coupon.style.setProperty('--perf', couponText.offsetHeight + 'px');
  }
  placePerforation();
  window.addEventListener('resize', placePerforation);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(placePerforation);
})();
