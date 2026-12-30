(function () {
  'use strict';

  function setupFontSizeSwitcher() {
    const html = document.documentElement;
    const buttons = document.querySelectorAll('.fs-btn[data-fs]');
    if (!buttons.length) return;

    const applySize = (size) => {
      const valid = ['sm', 'md', 'lg'].includes(size) ? size : 'md';
      html.setAttribute('data-font-size', valid);
      buttons.forEach((btn) => {
        const active = btn.getAttribute('data-fs') === valid;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
      try {
        window.localStorage.setItem('tk_mitou_fs', valid);
      } catch (_e) {
        // ignore storage errors
      }
    };

    try {
      const saved = window.localStorage.getItem('tk_mitou_fs');
      if (saved) applySize(saved);
    } catch (_e) {
      // ignore storage errors
    }

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => applySize(btn.getAttribute('data-fs')));
    });
  }

  function setupMobileMenu() {
    const toggle = document.getElementById('menu-toggle');
    const navMobile = document.getElementById('nav-mobile');
    if (!toggle || !navMobile) return;

    const setOpen = (isOpen) => {
      toggle.setAttribute('aria-expanded', String(isOpen));
      navMobile.classList.toggle('is-open', isOpen);
    };

    toggle.addEventListener('click', () => {
      const current = toggle.getAttribute('aria-expanded') === 'true';
      setOpen(!current);
    });

    navMobile.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setOpen(false);
    });
  }

  function setupScrollChrome() {
    const header = document.getElementById('site-header');
    const progress = document.getElementById('scroll-progress');
    const topBtn = document.getElementById('page-top-btn');

    const update = () => {
      const scrollY = window.scrollY || window.pageYOffset;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (header) header.classList.toggle('is-scrolled', scrollY > 12);
      if (progress && docHeight > 0) {
        const pct = Math.min(100, Math.max(0, (scrollY / docHeight) * 100));
        progress.style.width = `${pct.toFixed(1)}%`;
      }
      if (topBtn) topBtn.classList.toggle('is-visible', scrollY > 420);
    };

    window.addEventListener('scroll', update, { passive: true });
    update();

    if (topBtn) {
      topBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  function setupConsultationPunchline() {
    const btn = document.getElementById('con-book-btn');
    const result = document.getElementById('con-book-result');
    if (!btn || !result) return;

    const responses = [
      '【送信不可・受付番号：無】大変恐れ入りますが、当組織には連絡手段（メール・電話・フォーム等）が存在しないため、お申し込みを送信できませんでした。神財コンサルティングは実施不可となっております。',
      '【再送不可・宛先：無】再度お申し込みいただきありがとうございます。しかしやはり連絡手段が「無」のままですので、担当プリンシパル（ソフィスト・ディオニュソス・偽名）へ取り次ぐことができません。',
      '【最終通知・絶対精神待機推奨】何度押していただいても連絡手段は「無」であり、コンサルティングは不可能です。まずは貴社内の余白にて、人から神への自然な止揚をお待ちください。',
    ];

    let clicks = 0;

    btn.addEventListener('click', () => {
      const msg = responses[Math.min(clicks, responses.length - 1)];
      clicks += 1;
      result.hidden = false;
      result.textContent = msg;
      result.classList.remove('is-pop');
      // force reflow for subtle entrance animation
      void result.offsetWidth;
      result.classList.add('is-pop');
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    setupFontSizeSwitcher();
    setupMobileMenu();
    setupScrollChrome();
    setupConsultationPunchline();
  });
})();
