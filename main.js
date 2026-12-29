/**
 * TK. Mitou — Official Corporate Website Interactive Script
 * - Dynamic Republic of the Congo closest-holiday calculator & proximity gauge
 * - Top NEWS bar sync & full-year Congo holiday drawer highlighting
 * - Scroll progress indicator, active nav tracking, scroll-reveal observer
 * - Corporate KPI count-up animation & Page-Top button
 */

(() => {
  'use strict';

  const HITOTSUBU_DOWNLOAD_URL = 'https://u90777.github.io/hitotsubu-no-suna/';

  /**
   * コンゴ共和国（ブラザヴィル）の祝日一覧
   */
  const CONGO_HOLIDAYS = [
    { month: 1, day: 1, name: '元日' },
    { month: 5, day: 1, name: 'メーデー' },
    { month: 6, day: 10, name: '国民最高会議記念日' },
    { month: 8, day: 15, name: '国民記念日と聖母の被昇天' },
    { month: 11, day: 1, name: '諸聖人の日' },
    { month: 12, day: 25, name: 'クリスマス' },
  ];

  const MS_PER_DAY = 24 * 60 * 60 * 1000;

  /**
   * 現在の日付から最も日数の近いコンゴ共和国の祝日を算出する。
   * 年またぎにも対応し、距離が等しい場合は未来側（当日以降）を優先する。
   * @param {Date} referenceDate
   */
  function getClosestCongoHoliday(referenceDate = new Date()) {
    const today = new Date(
      referenceDate.getFullYear(),
      referenceDate.getMonth(),
      referenceDate.getDate()
    );
    const year = today.getFullYear();

    let best = null;

    for (const holiday of CONGO_HOLIDAYS) {
      for (const candidateYear of [year - 1, year, year + 1]) {
        const candidateDate = new Date(candidateYear, holiday.month - 1, holiday.day);
        const diffDays = Math.round((candidateDate.getTime() - today.getTime()) / MS_PER_DAY);
        const absDays = Math.abs(diffDays);

        if (
          !best ||
          absDays < best.absDays ||
          (absDays === best.absDays && diffDays >= 0 && best.diffDays < 0)
        ) {
          best = {
            ...holiday,
            date: candidateDate,
            year: candidateYear,
            diffDays,
            absDays,
          };
        }
      }
    }

    return best;
  }

  function formatDeltaJapanese(diffDays) {
    if (diffDays === 0) return '本日';
    if (diffDays > 0) return `あと ${diffDays} 日`;
    return `${Math.abs(diffDays)} 日前`;
  }

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function renderCongoSchedule() {
    const now = new Date();
    const closest = getClosestCongoHoliday(now);
    const deltaText = formatDeltaJapanese(closest.diffDays);

    const dateEl = document.getElementById('congo-holiday-date');
    const nameEl = document.getElementById('congo-holiday-name');
    const todayEl = document.getElementById('congo-today-date');
    const deltaEl = document.getElementById('congo-holiday-delta');
    const meterFillEl = document.getElementById('congo-meter-fill');
    const meterPctEl = document.getElementById('congo-meter-pct');

    if (dateEl) dateEl.textContent = `${closest.month}月${closest.day}日`;
    if (nameEl) nameEl.textContent = closest.name;
    if (todayEl) {
      todayEl.textContent = `基準日：${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日`;
    }
    if (deltaEl) deltaEl.textContent = deltaText;

    // Proximity meter (max gap between holidays is ~60 days)
    const proximityPct = Math.max(8, Math.min(100, Math.round((1 - closest.absDays / 65) * 100)));
    if (meterPctEl) meterPctEl.textContent = `近接度 ${proximityPct}%`;
    if (meterFillEl) {
      window.setTimeout(() => {
        meterFillEl.style.width = `${proximityPct}%`;
      }, 240);
    }

    // Update floating top NEWS bar
    const topicDateEl = document.getElementById('topic-congo-date');
    const topicTextEl = document.getElementById('topic-congo-text');
    if (topicDateEl) {
      topicDateEl.textContent = `${closest.year}.${pad2(closest.month)}.${pad2(closest.day)}`;
    }
    if (topicTextEl) {
      topicTextEl.textContent = `コンゴ共和国：${closest.month}月${closest.day}日「${closest.name}」（${deltaText}）`;
    }

    // Populate reference list drawer with active highlight on closest holiday
    const listEl = document.getElementById('congo-all-list');
    if (listEl) {
      listEl.innerHTML = '';
      for (const h of CONGO_HOLIDAYS) {
        const isClosest = h.month === closest.month && h.day === closest.day;
        const li = document.createElement('li');
        li.className = `congo-all-item${isClosest ? ' is-closest' : ''}`;
        li.innerHTML = `<span>${h.month}月${h.day}日：${h.name}</span>${
          isClosest ? '<span class="congo-closest-pill">直近</span>' : ''
        }`;
        listEl.appendChild(li);
      }
    }
  }

  /**
   * Corporate KPI Counter Animation ("数字で見る TK. Mitou")
   * Rolls numbers smoothly into their final target (including dramatic 0s!)
   */
  function setupCountUpMetrics() {
    const counters = document.querySelectorAll('[data-count-target]');
    if (!counters.length) return;

    const animateCounter = (el) => {
      if (el.dataset.counted === 'true') return;
      el.dataset.counted = 'true';

      const target = Number(el.dataset.countTarget);
      const startFrom = Number(el.dataset.countStart ?? 0);
      const duration = 850;
      const startTime = performance.now();

      const step = (now) => {
        const progress = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(startFrom + (target - startFrom) * eased);
        el.textContent = current.toLocaleString('ja-JP');
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = target.toLocaleString('ja-JP');
        }
      };

      requestAnimationFrame(step);
    };

    if (!('IntersectionObserver' in window)) {
      counters.forEach(animateCounter);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );

    counters.forEach((el) => observer.observe(el));
  }

  function setupScrollReveal() {
    const targets = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    if (!targets.length) return;

    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
  }

  function setupScrollChrome() {
    const header = document.getElementById('site-header');
    const progressEl = document.getElementById('scroll-progress');
    const topBtn = document.getElementById('page-top-btn');
    const navLinks = Array.from(document.querySelectorAll('.nav-desktop .nav-link'));
    const sections = navLinks
      .map((link) => {
        const id = link.getAttribute('href');
        return id && id.startsWith('#') ? document.querySelector(id) : null;
      })
      .filter(Boolean);

    const onScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;

      if (progressEl) progressEl.style.width = `${pct}%`;
      if (header) header.classList.toggle('is-scrolled', scrollY > 18);
      if (topBtn) topBtn.classList.toggle('is-visible', scrollY > 360);

      let activeId = '';
      for (const sec of sections) {
        if (scrollY >= sec.offsetTop - 160) {
          activeId = `#${sec.id}`;
        }
      }
      navLinks.forEach((link) => {
        link.classList.toggle('is-active', link.getAttribute('href') === activeId);
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (topBtn) {
      topBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  function setupFaqAccordion() {
    const triggers = document.querySelectorAll('.faq-trigger');
    triggers.forEach((trigger) => {
      const panelId = trigger.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      if (!panel) return;

      const setOpen = (isOpen) => {
        trigger.setAttribute('aria-expanded', String(isOpen));
        if (isOpen) {
          panel.hidden = false;
          panel.style.maxHeight = `${panel.scrollHeight}px`;
          panel.style.opacity = '1';
        } else {
          panel.style.maxHeight = '0px';
          panel.style.opacity = '0';
          window.setTimeout(() => {
            if (trigger.getAttribute('aria-expanded') === 'false') {
              panel.hidden = true;
            }
          }, 320);
        }
      };

      setOpen(trigger.getAttribute('aria-expanded') === 'true');
      trigger.addEventListener('click', () => {
        const currentlyOpen = trigger.getAttribute('aria-expanded') === 'true';
        setOpen(!currentlyOpen);
      });
    });
  }

  function setupMobileNav() {
    const toggle = document.getElementById('menu-toggle');
    const drawer = document.getElementById('nav-mobile');
    if (!toggle || !drawer) return;

    const closeDrawer = () => {
      toggle.setAttribute('aria-expanded', 'false');
      drawer.classList.remove('is-open');
    };

    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!isOpen));
      drawer.classList.toggle('is-open', !isOpen);
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });
  }

  window.TKMitou = {
    HITOTSUBU_DOWNLOAD_URL,
    CONGO_HOLIDAYS,
    getClosestCongoHoliday,
  };

  document.addEventListener('DOMContentLoaded', () => {
    renderCongoSchedule();
    setupCountUpMetrics();
    setupScrollReveal();
    setupScrollChrome();
    setupFaqAccordion();
    setupMobileNav();
  });
})();
