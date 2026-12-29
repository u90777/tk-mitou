/**
 * TK. Mitou — Official Corporate Website Interactive Script (Enterprise Edition)
 * - Dynamic Republic of the Congo closest-holiday calculator & proximity gauge
 * - Top NEWS bar filter tabs & Congo schedule sync
 * - Working utility bar Font Size switcher (小 / 中 / 大)
 * - Corporate KPI count-up animation, scroll progress bar, active nav tracking
 * - Legal policy modals (Privacy Policy, Site Policy, Disclaimer) & Cookie notice
 */

(() => {
  'use strict';

  const HITOTSUBU_DOWNLOAD_URL = 'https://u90777.github.io/hitotsubu-no-suna/';

  /**
   * コンゴ共和国（ブラザヴィル）の固定法定祝日（7日）
   */
  const CONGO_FIXED_HOLIDAYS = [
    { month: 1, day: 1, name: '元日', isMovable: false },
    { month: 5, day: 1, name: 'メーデー', isMovable: false },
    { month: 6, day: 10, name: '国民最高会議記念日（和解の日）', isMovable: false },
    { month: 8, day: 15, name: '国民記念日と聖母の被昇天', isMovable: false },
    { month: 11, day: 1, name: '諸聖人の日', isMovable: false },
    { month: 11, day: 28, name: '共和国記念日', isMovable: false },
    { month: 12, day: 25, name: 'クリスマス', isMovable: false },
  ];

  const LEGAL_DOCS = {
    privacy: {
      title: 'プライバシーポリシー',
      paragraphs: [
        'TK. Mitou（以下「当組織」）は、バリュー「空虚であれ。」の精神に基づき、利用者の個人情報を積極的に収集・蓄積・利用いたしません。',
        '当サイトにはアカウント登録機能や入力フォームが存在しないため、個人情報管理台帳の内容は原則として「無」となります。',
        'なお、外部リンク先（『ひとつぶのすな〜こまどりのいかり〜』配布サイト等）における取り扱いについては、遷移先の規定をご確認ください。',
      ],
    },
    sitepolicy: {
      title: 'サイトポリシー・ご利用条件',
      paragraphs: [
        '当ウェブサイトは TK. Mitou により運営されています。',
        '当サイト内の表記は「余白に戯言を。」「無駄な落書き。」という理念体系のもと掲載されており、予告なく内容の更新または空虚化を行う場合があります。',
        '当サイトは静的ウェブサイトとして常時閲覧可能です。',
      ],
    },
    disclaimer: {
      title: '免責事項',
      paragraphs: [
        '当サイトに掲載されている「コンゴの予定」は、コンゴ共和国（ブラザヴィル）の法定祝日全10日程（固定7日・移動祝日3日）から現在日付に最も近いものを自動表示するものであり、コンゴ民主共和国とは異なります。',
        '当組織の年間売上高・資本金・主要取引先・採用情報・代表者に関する記述は設立時点の公式情報に基づきます。',
      ],
    },
  };

  const MS_PER_DAY = 24 * 60 * 60 * 1000;

  /**
   * グレゴリオ暦の復活祭（イースターサンデー）を算出する（Meeus/Jones/Butcher法）
   * @param {number} year
   */
  function getEasterSunday(year) {
    const a = year % 19;
    const b = Math.floor(year / 100);
    const c = year % 100;
    const d = Math.floor(b / 4);
    const e = b % 4;
    const f = Math.floor((b + 8) / 25);
    const g = Math.floor((b - f + 1) / 3);
    const h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4);
    const k = c % 4;
    const l = (32 + 2 * e + 2 * i - h - k) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);
    const month = Math.floor((h + l - 7 * m + 114) / 31);
    const day = ((h + l - 7 * m + 114) % 31) + 1;
    return new Date(year, month - 1, day);
  }

  function addDays(baseDate, days) {
    return new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate() + days);
  }

  /**
   * 指定年のコンゴ共和国（ブラザヴィル）法定祝日全10日を日付昇順で返す
   * @param {number} year
   */
  function getCongoHolidaysForYear(year) {
    const easter = getEasterSunday(year);
    const movableSpecs = [
      { offset: 1, name: '復活祭の月曜日（イースターマンデー）' },
      { offset: 39, name: 'キリスト昇天祭' },
      { offset: 50, name: '聖霊降臨祭の月曜日（ペンテコステ）' },
    ];

    const list = CONGO_FIXED_HOLIDAYS.map((h) => ({
      year,
      month: h.month,
      day: h.day,
      name: h.name,
      isMovable: false,
      date: new Date(year, h.month - 1, h.day),
    }));

    for (const spec of movableSpecs) {
      const d = addDays(easter, spec.offset);
      list.push({
        year: d.getFullYear(),
        month: d.getMonth() + 1,
        day: d.getDate(),
        name: spec.name,
        isMovable: true,
        date: d,
      });
    }

    list.sort((a, b) => a.date.getTime() - b.date.getTime());
    return list;
  }

  function getClosestCongoHoliday(referenceDate = new Date()) {
    const today = new Date(
      referenceDate.getFullYear(),
      referenceDate.getMonth(),
      referenceDate.getDate()
    );
    const year = today.getFullYear();

    let best = null;

    for (const candidateYear of [year - 1, year, year + 1]) {
      const holidays = getCongoHolidaysForYear(candidateYear);
      for (const holiday of holidays) {
        const diffDays = Math.round((holiday.date.getTime() - today.getTime()) / MS_PER_DAY);
        const absDays = Math.abs(diffDays);

        if (
          !best ||
          absDays < best.absDays ||
          (absDays === best.absDays && diffDays >= 0 && best.diffDays < 0)
        ) {
          best = {
            ...holiday,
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

    const proximityPct = Math.max(8, Math.min(100, Math.round((1 - closest.absDays / 60) * 100)));
    if (meterPctEl) meterPctEl.textContent = `近接度 ${proximityPct}%`;
    if (meterFillEl) {
      window.setTimeout(() => {
        meterFillEl.style.width = `${proximityPct}%`;
      }, 240);
    }

    const topicDateEl = document.getElementById('topic-congo-date');
    const topicTextEl = document.getElementById('topic-congo-text');
    if (topicDateEl) {
      topicDateEl.textContent = `${closest.year}.${pad2(closest.month)}.${pad2(closest.day)}`;
    }
    if (topicTextEl) {
      topicTextEl.textContent = `コンゴ共和国：${closest.month}月${closest.day}日「${closest.name}」（${deltaText}）`;
    }

    const displayYear = closest.year;
    const summaryEl = document.getElementById('congo-drawer-summary');
    if (summaryEl) {
      summaryEl.textContent = `コンゴ共和国の年間法定祝日一覧（${displayYear}年・全10日程）を表示`;
    }

    const listEl = document.getElementById('congo-all-list');
    if (listEl) {
      listEl.innerHTML = '';
      const yearHolidays = getCongoHolidaysForYear(displayYear);
      for (const h of yearHolidays) {
        const isClosest = h.month === closest.month && h.day === closest.day && h.year === closest.year;
        const li = document.createElement('li');
        li.className = `congo-all-item${isClosest ? ' is-closest' : ''}`;
        const movableTag = h.isMovable ? ' ※移動祝日' : '';
        li.innerHTML = `<span>${h.month}月${h.day}日：${h.name}${movableTag}</span>${
          isClosest ? '<span class="congo-closest-pill">直近</span>' : ''
        }`;
        listEl.appendChild(li);
      }
    }
  }

  function setupFontSizeSwitcher() {
    const buttons = document.querySelectorAll('[data-fs]');
    if (!buttons.length) return;

    const applySize = (size) => {
      document.documentElement.setAttribute('data-font-size', size);
      buttons.forEach((btn) => {
        const active = btn.dataset.fs === size;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
    };

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => applySize(btn.dataset.fs));
    });
  }

  function setupNewsFilter() {
    const tabs = document.querySelectorAll('[data-news-filter]');
    const items = document.querySelectorAll('.topics-item[data-category]');
    if (!tabs.length || !items.length) return;

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const filter = tab.dataset.newsFilter;
        tabs.forEach((t) => {
          const isActive = t === tab;
          t.classList.toggle('is-active', isActive);
          t.setAttribute('aria-selected', String(isActive));
        });
        items.forEach((item) => {
          item.hidden = filter !== 'all' && item.dataset.category !== filter;
        });
      });
    });
  }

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
    const targets = Array.from(document.querySelectorAll('.reveal, .reveal-left, .reveal-right'));
    if (!targets.length) return;

    const revealVisibleInViewport = () => {
      const viewH = window.innerHeight || document.documentElement.clientHeight || 800;
      targets.forEach((el) => {
        if (el.classList.contains('is-visible')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewH + 80 && rect.bottom >= -80) {
          el.classList.add('is-visible');
        }
      });
    };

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
      { threshold: 0.01, rootMargin: '0px 0px 80px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
    window.addEventListener('scroll', revealVisibleInViewport, { passive: true });
    revealVisibleInViewport();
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

  function setupLegalModal() {
    const backdrop = document.getElementById('corp-modal-backdrop');
    const titleEl = document.getElementById('corp-modal-title');
    const bodyEl = document.getElementById('corp-modal-body');
    const closeBtn = document.getElementById('corp-modal-close');
    const triggers = document.querySelectorAll('[data-legal-doc]');

    if (!backdrop || !titleEl || !bodyEl || !closeBtn) return;

    const closeModal = () => {
      backdrop.hidden = true;
    };

    triggers.forEach((btn) => {
      btn.addEventListener('click', () => {
        const doc = LEGAL_DOCS[btn.dataset.legalDoc];
        if (!doc) return;
        titleEl.textContent = doc.title;
        bodyEl.innerHTML = doc.paragraphs.map((p) => `<p>${p}</p>`).join('');
        backdrop.hidden = false;
        closeBtn.focus();
      });
    });

    closeBtn.addEventListener('click', closeModal);
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !backdrop.hidden) closeModal();
    });
  }

  function setupCookieBanner() {
    const banner = document.getElementById('cookie-banner');
    const acceptBtn = document.getElementById('cookie-accept-btn');
    if (!banner || !acceptBtn) return;

    let dismissed = false;
    try {
      dismissed = window.localStorage.getItem('tk_mitou_cookie_ok') === '1';
    } catch (_) {
      dismissed = false;
    }

    if (!dismissed) {
      banner.hidden = false;
    }

    acceptBtn.addEventListener('click', () => {
      banner.hidden = true;
      try {
        window.localStorage.setItem('tk_mitou_cookie_ok', '1');
      } catch (_) {}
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
    CONGO_FIXED_HOLIDAYS,
    getEasterSunday,
    getCongoHolidaysForYear,
    getClosestCongoHoliday,
  };

  document.addEventListener('DOMContentLoaded', () => {
    renderCongoSchedule();
    setupFontSizeSwitcher();
    setupNewsFilter();
    setupCountUpMetrics();
    setupScrollReveal();
    setupScrollChrome();
    setupFaqAccordion();
    setupLegalModal();
    setupCookieBanner();
    setupMobileNav();
  });
})();
