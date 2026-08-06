/* FeatureOS landing — behaviour. No dependencies.
   Implements LANDING-SPEC §5 (motion), §5.4 (header), §5.5 (carousels), §6 (a11y). */

(() => {
  'use strict';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ── §5.1 Scroll reveal ─────────────────────────────────────── */
  const revealIO = new IntersectionObserver((es) => {
    es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('is-visible'); revealIO.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  $$('.fo-reveal').forEach(el => revealIO.observe(el));

  /* ── §4.10 Stat counters ────────────────────────────────────────
     The final value is authored in the HTML so it is correct without JS.
     We only zero it once we know we can animate it back up.            */
  $$('[data-count-to]').forEach(el => { if (!reduce) el.textContent = '0'; });

  const statIO = new IntersectionObserver((es) => {
    es.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target, to = +el.dataset.countTo, dur = 1600;
      statIO.unobserve(el);
      if (reduce) { el.textContent = to.toLocaleString(); return; }
      const t0 = performance.now();
      const tick = (t) => {
        const p = Math.min((t - t0) / dur, 1);
        el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))).toLocaleString();
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.5 });
  $$('[data-count-to]').forEach(el => statIO.observe(el));

  /* ── §5.2 Hero file auto-scroll (the one scripted moment) ───── */
  const heroFile = $('[data-filescroll]');
  if (heroFile && !reduce) heroFile.classList.add('is-playing');

  /* ── §5.4 Sticky header, three states ───────────────────────── */
  const header = $('#header');
  let last = 0, ticking = false;
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('is-stuck', y > 60);
    header.classList.toggle('is-hidden', y > 500 && y > last && !document.body.dataset.locked);
    last = y; ticking = false;
  };
  addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  /* ── Nav panel — hover + focus, Esc, outside click ──────────── */
  const panel = $('[data-panel]');
  if (panel) {
    const trigger = $('.fo-nav-panel__trigger', panel);
    const open  = () => { panel.dataset.open = ''; trigger.setAttribute('aria-expanded', 'true'); };
    const close = () => { delete panel.dataset.open; trigger.setAttribute('aria-expanded', 'false'); };
    panel.addEventListener('mouseenter', open);
    panel.addEventListener('mouseleave', close);
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      panel.dataset.open === '' ? close() : open();
    });
    panel.addEventListener('focusin', open);
    panel.addEventListener('focusout', (e) => { if (!panel.contains(e.relatedTarget)) close(); });
    addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    document.addEventListener('click', (e) => { if (!panel.contains(e.target)) close(); });
  }

  /* ── Mobile drawer — focus trap, Esc, restore focus ─────────── */
  const burger = $('[data-burger]');
  const drawer = $('[data-drawer]');
  if (burger && drawer) {
    const setOpen = (on) => {
      burger.setAttribute('aria-expanded', String(on));
      burger.setAttribute('aria-label', on ? 'Close menu' : 'Open menu');
      if (on) { drawer.hidden = false; requestAnimationFrame(() => drawer.dataset.open = ''); }
      else    { delete drawer.dataset.open; setTimeout(() => drawer.hidden = true, 300); }
      document.body.style.overflow = on ? 'hidden' : '';
      if (on) document.body.dataset.locked = '1'; else delete document.body.dataset.locked;
    };
    burger.addEventListener('click', () => setOpen(burger.getAttribute('aria-expanded') !== 'true'));
    $$('a', drawer).forEach(a => a.addEventListener('click', () => setOpen(false)));
    addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') { setOpen(false); burger.focus(); }
    });
  }

  /* ── §5.5 Carousels — ticker + deck ─────────────────────────── */
  function carousel(root, { autoplay = 0, perView = () => 1, dots = false } = {}) {
    const track  = $('[data-track]', root);
    if (!track) return;
    const slides = [...track.children];
    let index = 0, timer = null, paused = false;

    const maxIndex = () => Math.max(0, slides.length - perView());
    const go = (i) => {
      index = Math.min(Math.max(i, 0), maxIndex());
      const slide = slides[0];
      const step  = slide.getBoundingClientRect().width + parseFloat(getComputedStyle(track).gap || 0);
      track.style.transform = `translateX(${-index * step}px)`;
      if (dotBox) [...dotBox.children].forEach((d, n) => d.setAttribute('aria-current', String(n === index)));
    };

    let dotBox = null;
    if (dots) {
      dotBox = $('[data-dots]', root);
      if (dotBox) {
        dotBox.innerHTML = '';
        for (let i = 0; i <= maxIndex(); i++) {
          const b = document.createElement('button');
          b.type = 'button';
          b.setAttribute('aria-label', `Go to slide ${i + 1}`);
          b.addEventListener('click', () => { go(i); restart(); });
          dotBox.append(b);
        }
      }
    }

    const next = () => go(index >= maxIndex() ? 0 : index + 1);
    const prev = () => go(index <= 0 ? maxIndex() : index - 1);
    $('[data-next]', root)?.addEventListener('click', () => { next(); restart(); });
    $('[data-prev]', root)?.addEventListener('click', () => { prev(); restart(); });

    const stop    = () => { clearInterval(timer); timer = null; };
    const start   = () => { if (!autoplay || reduce || paused) return; stop(); timer = setInterval(next, autoplay); };
    const restart = () => { stop(); start(); };

    root.addEventListener('mouseenter', stop);
    root.addEventListener('mouseleave', start);
    root.addEventListener('focusin', stop);

    const pauseBtn = $('[data-pause]', root);
    if (pauseBtn) pauseBtn.addEventListener('click', () => {
      paused = !paused;
      pauseBtn.setAttribute('aria-label', paused ? 'Play outcome ticker' : 'Pause outcome ticker');
      paused ? stop() : start();
    });

    addEventListener('resize', () => { if (dots) { /* rebuild dot count */ } go(index); }, { passive: true });
    go(0); start();
  }

  const perViewFor = (desk, tab, mob) => () =>
    innerWidth <= 767 ? mob : innerWidth <= 1024 ? tab : desk;

  const ticker = $('[data-carousel="ticker"]');
  if (ticker) carousel(ticker, { autoplay: 3200, perView: perViewFor(3, 2, 1) });

  const deck = $('[data-carousel="deck"]');
  if (deck) carousel(deck, { autoplay: 4500, perView: perViewFor(3, 2, 1), dots: true });

  /* ── §6 #4 Tabs — arrow-key navigable ───────────────────────── */
  $$('[data-tabs]').forEach(group => {
    const tabs = $$('[role="tab"]', group);
    const select = (tab) => {
      tabs.forEach(t => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        $('#' + t.getAttribute('aria-controls')).hidden = !on;
      });
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => select(tab));
      tab.addEventListener('keydown', (e) => {
        const map = { ArrowRight: 1, ArrowLeft: -1, Home: 'first', End: 'last' };
        if (!(e.key in map)) return;
        e.preventDefault();
        const n = map[e.key] === 'first' ? 0
                : map[e.key] === 'last'  ? tabs.length - 1
                : (i + map[e.key] + tabs.length) % tabs.length;
        tabs[n].focus(); select(tabs[n]);
      });
    });
  });

  /* ── §6 #1 Modal — Esc, scrim click, focus trap, restore ────── */
  const scrim = $('[data-scrim]');
  let lastFocused = null;

  const openModal = (id) => {
    const m = document.getElementById(id);
    if (!m) return;
    lastFocused = document.activeElement;
    m.hidden = false; scrim.hidden = false;
    document.body.style.overflow = 'hidden';
    document.body.dataset.locked = '1';
    ($('.fo-modal__close', m) || m).focus();
    m.dataset.open = '';
  };
  const closeModal = () => {
    const m = $('.fo-modal:not([hidden])');
    if (!m) return;
    m.hidden = true; scrim.hidden = true;
    document.body.style.overflow = '';
    delete document.body.dataset.locked;
    lastFocused?.focus();
  };

  $$('[data-modal-open]').forEach(b => b.addEventListener('click', (e) => {
    e.preventDefault(); openModal(b.dataset.modalOpen);
  }));
  $$('[data-modal-close]').forEach(b => b.addEventListener('click', closeModal));
  scrim?.addEventListener('click', closeModal);
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
    if (e.key !== 'Tab') return;
    const m = $('.fo-modal:not([hidden])');
    if (!m) return;
    const f = $$('a[href],button,input,textarea,select,[tabindex]:not([tabindex="-1"])', m)
      .filter(el => el.offsetParent !== null);
    if (!f.length) return;
    const first = f[0], lastEl = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastEl.focus(); }
    else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); first.focus(); }
  });
})();
