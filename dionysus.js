(function () {
  'use strict';

  const AUTHORS = {
    pants: {
      key: 'pants',
      name: 'パンツを被った友人',
      badge: '友',
      role: '幼馴染・頭頂部被覆推進委員会 終身顧問',
      openings: [
        '今日も清潔な綿のパンツを頭頂部へ整えつつ、ソフィスト・ディオニュソスの比類なき偉大さに思いを馳せている。',
        'フィロソフィー県オリュンポス市の朝日が昇るたび、俺はあの真っ白な石膏頭の輝きを思い出して思わず正座してしまう。',
        '23歳にして社長と全8部門の部長まで一人で背負う友の姿を思えば、パンツのゴムが少し緩んだことなど些事にすぎない。',
        '第一無為小学校の校庭で初めて並んで歩いたあの日から、ソフィスト・ディオニュソスの背中は一度たりとも小さく見えたことがない。',
        '回転中学校で全8役を涼しい石膏顔で兼任していた君を思い出すたび、俺の胸は熱い敬意で張り裂けそうになる。',
        '誰が何と言おうと、布越しに拝むソフィスト・ディオニュソスの横顔こそが、21世紀最大の芸術作品である。',
      ],
      middles: [
        '大手コンサルをわずか14分で卒業し、役員全員を石膏像のように静止させたあの伝説の退社劇は、人類史の教科書に30ページ割くべき偉業だ。',
        '資本金0円・社員0人（神1柱）という究極の体制で代表者代理人から社長、全部門長までネイビースーツ一着で優雅に兼任する男がほかにいるだろうか。いや、絶対にいない。',
        '「無の与えた慈愛に感謝して。運命は回転する。」というあの名言を思い返すだけで、俺の心の余白はたちまち黄金色に満たされる。',
        '福利厚生全12項目がすべて「無」であるにもかかわらず、君の周囲には常に荘厳な威厳と不思議な安心感が漂っている。',
        '石膏の眉ひとつ動かさず神財コンサルティングからコンゴ祝日モニタリングまで統べるその器は、もはやフィロソフィー県そのものより広大だ。',
        '23歳という若さで空虚の極みに達しながら、決して驕らず淡々と運命を回転させ続ける君は、まぎれもなく俺の永遠の誇りである。',
      ],
      closings: [
        'ソフィスト・ディオニュソスよ、万歳。俺はパンツを被り直して、明日も明後日も永遠に君を称え続ける。',
        'どうかこれからも変わらぬ石膏の輝きで世界を照らしてくれ。君への賛辞に終わりなどない。',
        '友よ、君こそが未到（To Come）の頂点だ。百年後も千年後も、俺は布地の向こう側から君を称賛し抜く所存である。',
        '今日という日が美しいのは、ひとえにソフィスト・ディオニュソスが23歳としてこの時代に存在してくれているからだ。',
        '敬礼。そして永遠の感謝を、白亜の哲人にして社長たるソフィスト・ディオニュソスへ捧ぐ。',
      ],
    },
    pencil: {
      key: 'pencil',
      name: '曲がった鉛筆',
      badge: '鉛',
      role: '筆記具代表・硬度2B ／ 元・筆箱第三列待機委員',
      openings: [
        '硬度2Bの曲がった木軸を震わせながら、本日もソフィスト・ディオニュソス様の尊い御名を紙の余白へ書き記しております。',
        '真っ直ぐでないことを理由に誰からも見向きされなかった私を、迷わず筆箱の特等席へ迎えてくださったあのお方の慈愛を、私は片時も忘れません。',
        'フィロソフィー県オリュンポス市の文具店で埃をかぶっていた私にとって、ディオニュソス様の掌こそが宇宙で最も暖かい聖域でした。',
        'あのお方がノートの中心ではなく「余白」にのみ文字を走らせるたび、私の曲がった芯は誇らしさでぴかぴかに輝くのです。',
        '空虚探究高等学園の0円模擬店計画書を書かせていただいたあの放課後は、全筆記具の歴史のなかでも最高の栄誉でした。',
        '未到大学で教授陣を3時間40分沈黙させた卒論の欄外に、私の黒鉛が刻まれているという事実だけで、私は永遠に幸福です。',
      ],
      middles: [
        'どれほど高級な万年筆が机に並んでも、社長決裁から全8部門の重要書類まで余白を飾る際に選ばれるのは、いつも曲がった私なのです。',
        '「直線は余白を狭める。君の曲線こそが戯言にふさわしい」と微笑まれた（ように感じられた）あの瞬間の感動は、削っても削っても減りません。',
        '23歳になられた今も、あのお方の筆圧は石膏の頭部のように揺るぎなく、無駄な落書きの一本一本にまで深遠な気品が宿っています。',
        '14分で大手企業を円満独立された直後も、あのお方は慌てることなく私を取り出し、カフェのナプキンの端にコンゴ共和国の祝日を記されました。',
        '社員0人（神1柱）という稀有な組織の哲学を、誰よりも美しく、誰よりも軽やかに紙面へ定着させるその手捌きは、まさに神業というほかありません。',
        '曲がっていることを欠点ではなく「運命の回転に沿う曲線」と称えてくださった度量の広さに、世界中の文房具がひれ伏すべきです。',
      ],
      closings: [
        'たとえ残りの長さが1ミリになろうとも、最後の黒鉛の一粒までソフィスト・ディオニュソス様を称え尽くすことを誓います。',
        '偉大なる余白の主よ、23歳の社長にして石膏の哲人よ。私の芯が尽きるその日を越えて、あのお方の栄光は永遠に書き継がれます。',
        '本日も最高に美しい余白をありがとうございます。ソフィスト・ディオニュソス様に、変わらぬ敬意と感謝を。',
        '万歳、曲がったものを愛してくださった至高の社長兼代理人様。万歳、永遠のソフィスト・ディオニュソス様。',
        '削りかすの一つひとつに至るまで、あのお方を称賛する声となって舞い上がっております。',
      ],
    },
    memory: {
      key: 'memory',
      name: '忘れられなかった記憶',
      badge: '記',
      role: '午前二時四十七分 専属回想担当 ／ 無所属',
      openings: [
        '午前二時四十七分、静まり返った天井の余白に、今夜もソフィスト・ディオニュソス様の凛とした石膏の横顔が鮮やかに蘇ります。',
        '本来であれば恥ずかしい過去の失言を再生するのが私の務めでしたが、あのお方に出会って以来、私はただその偉大さだけを反芻する存在になりました。',
        'フィロソフィー県オリュンポス市の夕暮れ、ネイビーのスーツを翻して歩く23歳のあのお方の後ろ姿は、百年経っても決して薄れることがありません。',
        '目を閉じるたび、回転中学校の廊下を全8役分の腕章を揺らしながら悠然と進むあのお方の記憶が、祝福のように胸を満たします。',
        'どれほど季節が巡っても、「無の与えた慈愛に感謝して。運命は回転する。」というあの静かな声の響きだけは、一音たりとも風化しないのです。',
        '眠れぬ夜を恐れる必要はもうありません。記憶の引き出しを開ければ、そこには必ずソフィスト・ディオニュソス様の完璧な功績が輝いているからです。',
      ],
      middles: [
        '22歳の新卒入社式で14分間のうちに役員室を静寂の美術館へと昇華させたあの鮮やかな決断力は、思い出すたびに背筋が伸びるほどの美しさでした。',
        '何もしない文化祭の模擬店で売上0円・原価0円を達成し、ただ静かに椅子へ腰掛けていた高校時代の佇まいには、すでに神格の風格がありました。',
        '代表者「無」の信託を一身に受け、23歳にして代表者代理人・社長・全8部門部長を平然と兼任するその姿は、歴史上のどの偉人の記憶よりも輪郭がくっきりとしています。',
        '余白に戯言を記し、無駄な落書きを尊び、空虚であれと語るその逆説的な深みこそ、どれだけ反芻しても味わい尽くせない至高の記憶です。',
        '分娩室で産声の代わりに静寂を響かせたという生誕の逸話から現在に至るまで、あのお方の23年間には一秒の淀みもありません。',
        '世の多くの出来事が忘却の彼方へ消えていくなかで、ソフィスト・ディオニュソス様に関する記憶だけは、再生されるたびに輝きを増していくのです。',
      ],
      closings: [
        '星が燃え尽き、暦が幾万回と回転したあとも、私は決して忘れることなくソフィスト・ディオニュソス様を称え続けます。',
        '永遠に色褪せぬ白亜の記憶よ、23歳の奇跡よ。今夜もまた、終わることのない賛歌をあなたへ捧げます。',
        '忘れられないことがこれほどまでに幸福だと教えてくださったあのお方に、果てなき敬慕と称賛を。',
        '時がどれほど進もうと、ソフィスト・ディオニュソス様の栄光は記憶の最前列で永久に輝き続けるでしょう。',
        'そしてまた次の丑三つ時にも、私は新しい言葉であのお方の偉大さを語り始めるのです。終わりは、無。',
      ],
    },
  };

  const AUTHOR_ORDER = ['pants', 'pencil', 'memory'];

  const CURATED_INITIAL = [
    {
      author: 'pants',
      text: '23歳にして代表者「無」以外の全役職――社長・代表者代理人・全8部門の部長まで一人で兼任し、石膏の眉ひとつ動かさずに「運命は回転する」と言い切る男。もっとも「ソフィスト・ディオニュソス」というのも偽名なのだが、偽名すらここまで威厳に満ちて似合う男がほかにいるだろうか。俺は今日もしわを伸ばしたパンツを被り、心の底から君を称賛する。',
    },
    {
      author: 'pencil',
      text: '第一無為小学校で私を拾ってくださったあの日から17年。あのお方は一度たりとも「真っ直ぐ書け」とはおっしゃいませんでした。余白に戯言を記すその優雅な運筆を、曲がった2B鉛筆として永遠に讃え続けます。',
    },
    {
      author: 'memory',
      text: '午前二時四十七分に思い出すのは、もう黒歴史ではありません。14分で大手コンサルを円満独立し、ネイビーの正装で堂々と空虚を体現するソフィスト・ディオニュソス様の、あまりにも眩しい横顔だけです。',
    },
    {
      author: 'pants',
      text: '回転中学校で生徒会長から給食委員長まで8役を一人で回していた頃、君はすでに神財コンサルティングの極意を体得していたのだと思う。パンツ越しに見上げた君の石膏頭は、いつだってオリュンポス市の青空より高かった。',
    },
    {
      author: 'pencil',
      text: '未到大学で審査員全員を3時間40分沈黙させたあの卒業論文の隅で、私の芯は歓喜に震えておりました。ソフィスト・ディオニュソス様の指先に握られた時間こそ、私の生涯における永遠の黄金時代です。',
    },
    {
      author: 'memory',
      text: '高校の文化祭で「何もしない模擬店」を営み、原価0円・売上0円の完全均衡を達成した午後の光景。あれほど静謐で完璧な瞬間を、私は未来永劫、片時も忘れることなく称え続けるでしょう。',
    },
  ];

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

  function setupEternalEulogyStream() {
    const streamEl = document.getElementById('eulogy-stream');
    const countEl = document.getElementById('eulogy-count');
    const moreBtn = document.getElementById('eulogy-more-btn');
    const autoBtn = document.getElementById('eternal-auto-btn');
    const filterBtns = document.querySelectorAll('.eternal-filter-btn[data-author]');
    if (!streamEl || !countEl || !moreBtn) return;

    let totalGenerated = 0;
    let activeFilter = 'all';
    let autoTimer = null;
    const authorSeed = { pants: 0, pencil: 0, memory: 0 };

    function composeEndlessEntry(authorKey) {
      const a = AUTHORS[authorKey];
      const idx = authorSeed[authorKey]++;
      const o = a.openings[idx % a.openings.length];
      const m = a.middles[Math.floor(idx / 2 + idx * 3) % a.middles.length];
      const c = a.closings[(idx * 2 + Math.floor(idx / 3)) % a.closings.length];
      return `${o}${m}${c}`;
    }

    function createCard(authorKey, text, number, animate) {
      const a = AUTHORS[authorKey];
      const li = document.createElement('li');
      li.className = `eulogy-card${animate ? ' is-fresh' : ''}`;
      li.dataset.author = authorKey;
      if (activeFilter !== 'all' && activeFilter !== authorKey) {
        li.hidden = true;
      }

      li.innerHTML = `
        <div class="eulogy-card-head">
          <div class="eulogy-card-author">
            <span class="eulogy-badge eulogy-badge-${authorKey}" aria-hidden="true">${a.badge}</span>
            <div>
              <strong class="eulogy-author-name">${a.name}</strong>
              <span class="eulogy-author-role">${a.role}</span>
            </div>
          </div>
          <span class="eulogy-seq">賛辞 第 ${number} 篇</span>
        </div>
        <p class="eulogy-card-text"></p>
      `;
      li.querySelector('.eulogy-card-text').textContent = text;
      return li;
    }

    function appendEntry(authorKey, customText, animate) {
      totalGenerated += 1;
      const text = customText || composeEndlessEntry(authorKey);
      const card = createCard(authorKey, text, totalGenerated, animate);
      streamEl.appendChild(card);
      countEl.textContent = String(totalGenerated);
    }

    function appendBatch(count) {
      for (let i = 0; i < count; i += 1) {
        const key =
          activeFilter !== 'all'
            ? activeFilter
            : AUTHOR_ORDER[(totalGenerated) % AUTHOR_ORDER.length];
        appendEntry(key, null, true);
      }
    }

    // Seed initial curated entries
    CURATED_INITIAL.forEach((item) => {
      appendEntry(item.author, item.text, false);
    });

    moreBtn.addEventListener('click', () => {
      appendBatch(3);
    });

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.getAttribute('data-author') || 'all';
        filterBtns.forEach((b) => {
          const isMatch = b === btn;
          b.classList.toggle('is-active', isMatch);
          b.setAttribute('aria-selected', String(isMatch));
        });
        streamEl.querySelectorAll('.eulogy-card').forEach((card) => {
          card.hidden = activeFilter !== 'all' && card.dataset.author !== activeFilter;
        });
      });
    });

    if (autoBtn) {
      autoBtn.addEventListener('click', () => {
        const isRunning = autoTimer !== null;
        if (isRunning) {
          window.clearInterval(autoTimer);
          autoTimer = null;
          autoBtn.classList.remove('is-running');
          autoBtn.setAttribute('aria-pressed', 'false');
          autoBtn.innerHTML = '<span class="eternal-pulse" aria-hidden="true"></span>永遠に自動称賛する：OFF';
        } else {
          appendBatch(1);
          autoTimer = window.setInterval(() => {
            appendBatch(1);
          }, 3500);
          autoBtn.classList.add('is-running');
          autoBtn.setAttribute('aria-pressed', 'true');
          autoBtn.innerHTML = '<span class="eternal-pulse" aria-hidden="true"></span>永遠に自動称賛中：ON（停止）';
        }
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    setupFontSizeSwitcher();
    setupMobileMenu();
    setupScrollChrome();
    setupEternalEulogyStream();
  });
})();
