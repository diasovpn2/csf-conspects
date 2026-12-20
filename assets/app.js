(function () {
  'use strict';

  var PARTS = window.CSF_PARTS || [];
  var TOPICS = window.CSF_TOPICS || [];
  var GLOSSARY = window.CSF_GLOSSARY || [];
  var TESTS = window.CSF_TESTS || [];
  var PART_TESTS = 'part8';

  // Модули учебника (M..) и слайды лекций (L..) про одно и то же собраны в общие блоки
  var BLOCKS = [
    { id: 'basics', title: 'Основы ИБ и угрозы', desc: 'CIA, кто атакует и зачем, вредоносное ПО, социальная инженерия, базовые принципы защиты.', topics: ['lec01', 'lec02', 'm01', 'm10'] },
    { id: 'network', title: 'Сети и сетевые атаки', desc: 'Как устроена сеть, атаки на протоколы (ARP, DNS, DHCP, DDoS) и инфраструктура защиты сети.', topics: ['lec05', 'm02', 'm03', 'm06'] },
    { id: 'apps', title: 'Веб, приложения и клиент', desc: 'SQLi, XSS, атаки на браузер и пользователя, защита клиентской части.', topics: ['lec03', 'lec10', 'm04'] },
    { id: 'wireless', title: 'Wi-Fi, мобильные и облако', desc: 'WEP → WPA3, атаки на беспроводные сети, мобильная безопасность, облачные модели и угрозы.', topics: ['lec04', 'lec06', 'm05', 'm17'] },
    { id: 'endpoint', title: 'ОС и защита компьютеров', desc: 'Windows и Linux, защита конечных точек, эшелонированная оборона, защита систем.', topics: ['m07', 'm08', 'm09', 'm11', 'm12'] },
    { id: 'access', title: 'Доступ и аутентификация', desc: 'AAA, модели доступа (DAC, MAC, RBAC, ABAC), пароли, MFA, учётные записи.', topics: ['lec11', 'm13'] },
    { id: 'firewall', title: 'ACL и межсетевые экраны', desc: 'Списки доступа, виды файрволов, зональные файрволы (ZPF).', topics: ['m14', 'm15', 'm16'] },
    { id: 'crypto', title: 'Криптография и протоколы', desc: 'Симметрия и асимметрия, хеши, подписи, PKI, а также защищённые протоколы.', topics: ['lec08', 'lec09', 'm18', 'm19'] },
    { id: 'soc', title: 'SOC: логи, алерты, разведка', desc: 'Данные сетевой безопасности, разбор алертов, Threat Intelligence.', topics: ['m20', 'm21', 'm24'] },
    { id: 'risk', title: 'Управление, риски и тестирование', desc: 'Политики и законы, пентест и оценка уязвимостей, CVSS, управление рисками и меры защиты.', topics: ['lec12', 'lec13', 'm22', 'm23', 'm25', 'm26'] },
    { id: 'forensics', title: 'Инциденты и криминалистика', desc: 'Сбор и копирование данных, цифровая криминалистика, реагирование на инциденты.', topics: ['lec07', 'm27'] },
    { id: 'exam', title: 'Перед экзаменом', desc: 'Логика экзаменационных вопросов, типовые ловушки, карта лекций и вопросы к защите.', topics: ['ref-logic', 'ref-lectures'] }
  ];
  var TOPIC_BLOCK = {};
  BLOCKS.forEach(function (b, i) { b.n = i + 1; b.topics.forEach(function (t) { TOPIC_BLOCK[t] = b; }); });
  // всё, что не попало в список, — в последний блок, чтобы ничего не потерять
  TOPICS.forEach(function (t) { if (!TOPIC_BLOCK[t.id]) { BLOCKS[BLOCKS.length - 1].topics.push(t.id); TOPIC_BLOCK[t.id] = BLOCKS[BLOCKS.length - 1]; } });
  function blockById(id) { return BLOCKS.find(function (b) { return b.id === id; }); }
  function blockTopics(b) { return b.topics.map(function (id) { return TOPICS.find(function (t) { return t.id === id; }); }).filter(Boolean); }
  var SEC_INDEX = {};
  TOPICS.forEach(function (t) { t.sections.forEach(function (s) { SEC_INDEX[s.id] = s; s._topic = t; }); });
  function findSection(id) { return SEC_INDEX[id]; }
  function topicHref(tid, sid) { var b = TOPIC_BLOCK[tid]; return '#/b/' + (b ? b.id : '') + '/' + (sid || ('c-' + tid)); }

  // ---------- storage ----------
  function load(k, fb) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; } catch (e) { return fb; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  var prefs = load('cs2.prefs', {});
  if (!prefs.mode) prefs.mode = 'short';
  if (!prefs.lang) prefs.lang = 'ru';
  var studied = load('cs2.studied', {});
  var testState = load('cs2.tests', {});

  // ---------- helpers ----------
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function strip(h) { return String(h || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim(); }
  function ru() { return prefs.lang === 'ru'; }
  function tx(o, base) { if (!o) return ''; return (ru() ? o[base + 'Ru'] : o[base + 'En']) || o[base + 'En'] || o[base + 'Ru'] || ''; }
  var LABEL = /^\s*(?:крючок|мнемоника|запомни(?:те)?|ловушк[аи][^:]{0,40}|hook|memory hook|mnemonic|[^:]{0,40}exam traps?|exam trap[^:]{0,30}|trap)\s*:\s*/i;
  function lt(o) { if (!o) return ''; var v = (ru() ? o.ru : o.en) || o.en || o.ru || ''; v = v.replace(LABEL, ''); return v.charAt(0).toUpperCase() + v.slice(1); }
  function arrow(s) { return String(s || '').replace(/\s*->\s*/g, ' → '); }
  function minutes(chars) { return Math.max(1, Math.round(chars / 1100)); } // ~1100 знаков в минуту
  function plural(n, a, b, c) { var m = n % 10, h = n % 100; if (m === 1 && h !== 11) return a; if (m >= 2 && m <= 4 && (h < 10 || h >= 20)) return b; return c; }

  function shortTitle(t) {
    t = arrow(t);
    if (prefs.mode !== 'short') return t;
    var i = t.indexOf(':');
    if (i >= 12 && i < t.length - 3) t = t.slice(0, i);
    t = t.replace(/\s*\((?:[^()]*\d{4}[^()]*)\)\s*$/, '');
    return t.trim();
  }
  function topicTitle(t) { return shortTitle(tx(t, 'title')); }

  // ---------- condenser: removes "water" from section HTML ----------
  var ABBR = /(?:\b(?:e\.g|i\.e|vs|etc|approx|т\.\s?е|т\.\s?д|т\.\s?п|т\.\s?к|др|см|напр|рис|стр|гг?|мин|сек|млн|млрд|тыс|ок)\.|\b[A-ZА-ЯЁ]\.)$/;
  function splitSent(html) {
    var parts = html.split(/(?<=[.!?…])(?=(?:\s|&nbsp;)+(?:<[^>]+>)*[A-ZА-ЯЁ«"(0-9])/);
    var out = [];
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i];
      if (out.length && ABBR.test(strip(out[out.length - 1]))) out[out.length - 1] += p;
      else out.push(p);
    }
    return out.map(function (s) { return s.trim(); }).filter(Boolean);
  }
  var KEY = /<(strong|b|code)\b/i;
  var FLUFF = /^(think of|imagine|in other words|simply put|put simply|for example|представьте|проще говоря|иными словами|другими словами|например|образно говоря|по сути|как правило)/i;

  // long "(…)" asides with examples are mostly filler
  function dropAsides(html) { return html.replace(/\s*\((?:[^()<>]|<\/?(?:em|code)>){60,}\)/g, ''); }

  function shortenLi(li) {
    $$(':scope > ul > li, :scope > ol > li', li).forEach(shortenLi);
    var nested = $$(':scope > ul, :scope > ol', li);
    nested.forEach(function (n) { n.remove(); });
    var html = li.innerHTML;
    if (strip(html).length > 130) {
      var s = splitSent(html);
      var keep = [s[0]];
      if (s[1] && strip(s[0]).length < 50 && !FLUFF.test(strip(s[1]))) keep.push(s[1]);
      li.innerHTML = dropAsides(keep.join(' '));
    }
    nested.forEach(function (n) { li.appendChild(n); });
  }

  function condense(html) {
    var t = document.createElement('template');
    t.innerHTML = html || '';
    var out = [];
    var firstP = true;
    Array.prototype.forEach.call(t.content.childNodes, function (n) {
      if (n.nodeType === 3) { if (n.textContent.trim()) out.push(esc(n.textContent)); return; }
      if (n.nodeType !== 1) return;
      var tag = n.tagName;
      if (tag === 'P') {
        var sents = splitSent(n.innerHTML);
        var keep = sents.filter(function (s) { return KEY.test(s) && !FLUFF.test(strip(s)); }).slice(0, 1).map(dropAsides);
        if (!keep.length && firstP && sents.length && !/:\s*$/.test(strip(sents[0]))) keep = [sents[0]];
        firstP = false;
        if (keep.length) out.push('<p>' + keep.join(' ') + '</p>');
      } else if (tag === 'UL' || tag === 'OL') {
        $$(':scope > li', n).forEach(shortenLi);
        out.push(n.outerHTML);
      } else {
        out.push(n.outerHTML);
      }
    });
    var clean = document.createElement('template');
    clean.innerHTML = out.join('');
    return clean.innerHTML;
  }

  var cache = {};
  function sectionBody(s, full) {
    var raw = ru() ? (s.ru || s.en) : (s.en || s.ru);
    if (full) return raw || '';
    var key = prefs.lang + ':' + s.id;
    if (!(key in cache)) cache[key] = condense(raw);
    return cache[key];
  }

  // ---------- stats ----------
  var statsCache = {};
  function topicChars(t, full) {
    var k = prefs.lang + (full ? 'F' : 'S') + t.id;
    if (k in statsCache) return statsCache[k];
    var n = 0;
    (t.sections || []).forEach(function (s) {
      n += strip(sectionBody(s, full)).length;
      if (!full && s.hook) n += strip(lt(s.hook)).length;
      if (s.trap) n += strip(lt(s.trap)).length;
      if (full) { if (s.hook) n += strip(lt(s.hook)).length; n += strip(tx(t, 'summary')).length / (t.sections.length || 1); }
    });
    return (statsCache[k] = n);
  }

  // ---------- topbar ----------
  function syncControls(tab) {
    $$('#modeSeg button').forEach(function (b) { b.classList.toggle('on', b.dataset.mode === prefs.mode); });
    $$('#langSeg button').forEach(function (b) { b.classList.toggle('on', b.dataset.lang === prefs.lang); });
    $$('#tabs a, #btabs a').forEach(function (a) { a.classList.toggle('on', a.dataset.tab === tab); });
    document.documentElement.lang = prefs.lang;
  }
  function setPref(k, v) {
    prefs[k] = v; save('cs2.prefs', prefs);
    var y = window.scrollY; route(); window.scrollTo(0, y);
  }

  // ---------- views ----------
  var view = $('#view');

  function renderHome() {
    var done = BLOCKS.filter(function (b) { return studied[b.id]; }).length;
    var sChars = 0, fChars = 0;
    TOPICS.forEach(function (t) { sChars += topicChars(t, false); fChars += topicChars(t, true); });
    var qTotal = TESTS.reduce(function (a, t) { return a + t.questions.length; }, 0);

    var h = '<div class="hero"><div><h1>Кибербезопасность — конспект</h1>' +
      '<p>Все лекции и модули собраны в ' + BLOCKS.length + ' блоков по темам — учи по порядку, сверху вниз. ' +
      (prefs.mode === 'short' ? 'Режим «Кратко»: ~' + minutes(sChars / 60) + ' ч чтения вместо ~' + minutes(fChars / 60) + ' ч.' : 'Режим «Полностью»: исходный текст.') + '</p></div>' +
      '<div class="stats">' +
      '<div class="stat"><b>' + done + ' / ' + BLOCKS.length + '</b><span>блоков пройдено</span><div class="bar"><i style="width:' + Math.round(done / BLOCKS.length * 100) + '%"></i></div></div>' +
      '<div class="stat"><b>' + Math.round((1 - sChars / fChars) * 100) + '%</b><span>текста убрано</span></div>' +
      '<div class="stat"><b>' + qTotal + '</b><span>вопросов в тестах</span></div>' +
      '</div></div>';

    var last = load('cs2.lastb', null);
    var lb = last && blockById(last.b);
    if (lb) {
      var ls = last.s && findSection(last.s);
      h += '<a class="continue" href="#/b/' + lb.id + (ls ? '/' + ls.id : '') + '"><div><small>Продолжить</small><b>' + lb.n + '. ' + esc(lb.title) +
        (ls ? ' · ' + esc(shortTitle(tx(ls, 'title'))) : '') + '</b></div><span class="arrow">→</span></a>';
    }

    h += '<div class="blocks">';
    BLOCKS.forEach(function (b) {
      var ts = blockTopics(b);
      var secs = ts.reduce(function (a, t) { return a + t.sections.length; }, 0);
      var m = ts.reduce(function (a, t) { return a + minutes(topicChars(t, prefs.mode === 'full')); }, 0);
      h += '<a class="bcard' + (studied[b.id] ? ' studied' : '') + '" href="#/b/' + b.id + '">' +
        '<span class="bn">' + (studied[b.id] ? '✓' : b.n) + '</span>' +
        '<span class="bt"><b>' + esc(b.title) + '</b><span class="bd">' + esc(b.desc) + '</span>' +
        '<span class="bsrc">' + ts.map(function (t) { return '<i>' + esc(srcLabel(t)) + '</i>'; }).join('') + '</span></span>' +
        '<span class="bm">~' + (m >= 60 ? (Math.round(m / 6) / 10).toString().replace('.', ',') + ' ч' : m + ' мин') + '<small>' + secs + ' ' + plural(secs, 'раздел', 'раздела', 'разделов') + '</small></span></a>';
    });
    view.innerHTML = h + '</div>';
  }

  function srcLabel(t) { return /^L\d/.test(t.code) && t.part === 'part6' ? 'Лекция ' + t.code.replace(/^L0?/, '') : t.code; }
  function chapterTitle(t) {
    var title = tx(t, 'title').replace(/^(Лекция|Lecture)\s*\d+[^—–-]*[—–-]\s*/, '');
    return shortTitle(title);
  }

  function tableHtml(tb) {
    if (!tb || !tb.rows) return '';
    var heads = (ru() ? tb.headersRu : tb.headersEn) || tb.headersEn || [];
    var h = '<div class="tbl-wrap">';
    var cap = tx(tb, 'caption');
    if (cap) h += '<div class="cap">' + esc(cap) + '</div>';
    h += '<table><thead><tr>' + heads.map(function (x) { return '<th>' + esc(x) + '</th>'; }).join('') + '</tr></thead><tbody>';
    tb.rows.forEach(function (r) { h += '<tr>' + r.map(function (c) { return '<td>' + esc(arrow(c)) + '</td>'; }).join('') + '</tr>'; });
    return h + '</tbody></table></div>';
  }

  function sectionHtml(s, full) {
    var h = '<section class="sec" id="s-' + esc(s.id) + '"><h3 class="sh">' + esc(shortTitle(tx(s, 'title'))) + '</h3>';
    if (!full && s.hook) h += '<div class="box hook"><span class="lbl">Суть</span>' + esc(arrow(lt(s.hook))) + '</div>';
    h += '<div class="body">' + sectionBody(s, full) + '</div>';
    h += tableHtml(s.table);
    if (full && s.hook) h += '<div class="box hook"><span class="lbl">Запомнить</span>' + esc(arrow(lt(s.hook))) + '</div>';
    if (s.trap) h += '<div class="box trap"><span class="lbl">Ловушка на экзамене</span>' + esc(arrow(lt(s.trap))) + '</div>';
    if (!full && strip(sectionBody(s, true)).length > strip(sectionBody(s, false)).length * 1.25) {
      h += '<button class="more" data-expand="' + esc(s.id) + '">Показать раздел полностью ↓</button>';
    }
    return h + '</section>';
  }

  var spy;
  function renderBlock(id) {
    var b = blockById(id);
    if (!b) { location.hash = '#/'; return; }
    var full = prefs.mode === 'full';
    var ts = blockTopics(b);
    var idx = BLOCKS.indexOf(b);
    var prev = BLOCKS[idx - 1], next = BLOCKS[idx + 1];
    var allQuiz = [];
    ts.forEach(function (t) { (t.quiz || []).forEach(function (q) { allQuiz.push(q); }); });

    var toc = '<aside class="toc"><a class="back" href="#/">← Все блоки</a>';
    ts.forEach(function (t) {
      toc += '<div class="tch"><span class="tn">' + esc(srcLabel(t)) + '</span>' + esc(chapterTitle(t)) + '</div>';
      t.sections.forEach(function (s) {
        toc += '<a class="ti" href="#/b/' + b.id + '/' + s.id + '" data-sec="' + esc(s.id) + '">' + esc(shortTitle(tx(s, 'title'))) + '</a>';
      });
    });
    if (allQuiz.length) toc += '<div class="tch"><span class="tn">?</span>Самопроверка</div><a class="ti" href="#/b/' + b.id + '/quiz" data-sec="quiz">' + allQuiz.length + ' вопросов</a>';
    toc += '</aside>';

    var a = '<article class="article">';
    a += '<div class="crumb">БЛОК ' + b.n + ' ИЗ ' + BLOCKS.length + '</div>';
    a += '<h1>' + esc(b.title) + '</h1><p class="lead">' + esc(b.desc) + '</p>';
    var sc = 0, fc = 0;
    ts.forEach(function (t) { sc += topicChars(t, false); fc += topicChars(t, true); });
    a += '<div class="saved">' + (full
      ? '~' + minutes(fc) + ' мин чтения · в режиме «Кратко» ~' + minutes(sc) + ' мин'
      : '~' + minutes(sc) + ' мин чтения вместо ~' + minutes(fc) + ' (−' + Math.round((1 - sc / fc) * 100) + '%)') + '</div>';

    ts.forEach(function (t, i) {
      a += '<div class="chapter" id="c-' + esc(t.id) + '"><span class="cn">' + (i + 1) + '</span><div><small>' + esc(srcLabel(t)) + (/^L/.test(t.code) && t.part === 'part6' ? ' · слайды КБТУ' : '') + '</small><h2>' + esc(chapterTitle(t)) + '</h2></div></div>';
      t.sections.forEach(function (s) { a += sectionHtml(s, full); });
    });

    if (allQuiz.length) {
      a += '<section class="qa" id="s-quiz"><h2>Самопроверка по блоку</h2>';
      allQuiz.forEach(function (q, i) {
        a += '<details class="card-q"><summary>' + (i + 1) + '. ' + esc(tx(q, 'q')) + '</summary><div class="a">' + esc(tx(q, 'a')) + '</div></details>';
      });
      a += '</section>';
    }

    a += '<div class="foot"><button class="btn ' + (studied[b.id] ? 'ok' : 'primary') + '" id="studyBtn">' + (studied[b.id] ? '✓ Блок пройден' : 'Блок пройден → следующий') + '</button></div>';
    a += '<div class="nav-pn">' +
      (prev ? '<a href="#/b/' + prev.id + '"><small>← Назад</small>' + prev.n + '. ' + esc(prev.title) + '</a>' : '') +
      (next ? '<a class="nx" href="#/b/' + next.id + '"><small>Дальше →</small>' + next.n + '. ' + esc(next.title) + '</a>' : '') +
      '</div></article>';

    view.innerHTML = '<div class="topic">' + toc + a + '</div><button class="toc-fab" id="tocFab">☰ Разделы</button><div class="toc-shade" id="tocShade"></div>';

    var tocEl = $('.toc');
    function tocOpen(on) { tocEl.classList.toggle('open', on); $('#tocShade').classList.toggle('open', on); document.body.style.overflow = on ? 'hidden' : ''; }
    $('#tocFab').onclick = function () { tocOpen(true); var on = $('.toc a.ti.on'); if (on) on.scrollIntoView({ block: 'center' }); };
    $('#tocShade').onclick = function () { tocOpen(false); };
    tocEl.addEventListener('click', function (e) { if (e.target.closest('a')) tocOpen(false); });

    $('#studyBtn').onclick = function () {
      if (studied[b.id]) delete studied[b.id]; else studied[b.id] = Date.now();
      save('cs2.studied', studied);
      if (studied[b.id] && next) location.hash = '#/b/' + next.id; else { var y = scrollY; renderBlock(b.id); scrollTo(0, y); }
    };
    $$('[data-expand]').forEach(function (btn) {
      btn.onclick = function () {
        var s = findSection(btn.dataset.expand);
        var el = document.getElementById('s-' + s.id);
        var tmp = document.createElement('div'); tmp.innerHTML = sectionHtml(s, true);
        el.replaceWith(tmp.firstChild);
      };
    });

    if (spy) spy.disconnect();
    var links = {};
    $$('.toc a.ti').forEach(function (l) { links[l.dataset.sec] = l; });
    spy = new IntersectionObserver(function (ents) {
      ents.forEach(function (e) {
        if (e.isIntersecting) {
          $$('.toc a.ti.on').forEach(function (l) { l.classList.remove('on'); });
          var sid = e.target.id.slice(2);
          var l = links[sid];
          if (l) { l.classList.add('on'); l.scrollIntoView({ block: 'nearest' }); }
          if (sid !== 'quiz') save('cs2.lastb', { b: b.id, s: sid });
        }
      });
    }, { rootMargin: '-80px 0px -70% 0px' });
    $$('.sec, .qa').forEach(function (s) { spy.observe(s); });
  }

  function renderCheat(filter) {
    var h = '<div class="hero"><div><h1>Шпаргалка</h1><p>Только «суть» и ловушки по каждому разделу — для повторения перед экзаменом.</p></div></div>';
    h += '<div class="toolbar"><input id="cheatQ" type="search" placeholder="Фильтр по слову…" value="' + esc(filter || '') + '">' +
      '<button class="pill' + (prefs.cheatTraps ? ' on' : '') + '" id="trapsOnly">Только ловушки</button></div><div id="cheatList">';
    var f = (filter || '').toLowerCase();
    var any = false;
    BLOCKS.forEach(function (b) {
      var rows = '';
      blockTopics(b).forEach(function (t) { t.sections.forEach(function (s) {
        var hook = s.hook ? arrow(lt(s.hook)) : '';
        var trap = s.trap ? arrow(lt(s.trap)) : '';
        if (prefs.cheatTraps) hook = '';
        if (!hook && !trap) return;
        if (f && (hook + ' ' + trap + ' ' + tx(s, 'title')).toLowerCase().indexOf(f) < 0) return;
        rows += '<div class="cheat-row"><a class="st" href="' + topicHref(t.id, s.id) + '">' + esc(shortTitle(tx(s, 'title'))) + '</a>' +
          (hook ? '<div>' + esc(hook) + '</div>' : '') + (trap ? '<div class="tr">⚠ ' + esc(trap) + '</div>' : '') + '</div>';
      }); });
      if (!rows) return;
      any = true;
      h += '<div class="cheat-t"><h3><span class="code">' + b.n + '</span><a href="#/b/' + b.id + '">' + esc(b.title) + '</a></h3>' + rows + '</div>';
    });
    if (!any) h += '<div class="empty">Ничего не найдено</div>';
    view.innerHTML = h + '</div>';
    var inp = $('#cheatQ');
    inp.oninput = debounce(function () { renderCheat(inp.value); var i = $('#cheatQ'); i.focus(); i.setSelectionRange(i.value.length, i.value.length); }, 200);
    $('#trapsOnly').onclick = function () { prefs.cheatTraps = !prefs.cheatTraps; save('cs2.prefs', prefs); renderCheat(inp.value); };
  }

  function renderGlossary() {
    var letters = [];
    GLOSSARY.forEach(function (g) { if (letters.indexOf(g.letter) < 0) letters.push(g.letter); });
    letters.sort();
    var h = '<div class="hero"><div><h1>Термины</h1><p>' + GLOSSARY.length + ' определений в одну-две строки.</p></div></div>' +
      '<div class="toolbar"><input id="glQ" type="search" placeholder="Найти термин…"><button class="pill on" data-l="">Все</button>' +
      letters.map(function (l) { return '<button class="pill" data-l="' + esc(l) + '">' + esc(l) + '</button>'; }).join('') + '</div><div class="gl" id="glList"></div>';
    view.innerHTML = h;
    var letter = '';
    function draw() {
      var q = $('#glQ').value.toLowerCase();
      var items = GLOSSARY.filter(function (g) {
        if (letter && g.letter !== letter) return false;
        return !q || (g.term + ' ' + g.ru + ' ' + g.en).toLowerCase().indexOf(q) >= 0;
      });
      $('#glList').innerHTML = items.length ? items.map(function (g) {
        return '<div class="gi"><b>' + esc(g.term) + '</b><p>' + esc(ru() ? g.ru : g.en) + '</p></div>';
      }).join('') : '<div class="empty">Ничего не найдено</div>';
    }
    $('#glQ').oninput = draw;
    $$('.toolbar .pill').forEach(function (b) {
      b.onclick = function () { letter = b.dataset.l; $$('.toolbar .pill').forEach(function (x) { x.classList.toggle('on', x === b); }); draw(); };
    });
    draw();
  }

  // ---------- tests ----------
  function tState(id) { return testState[id] || (testState[id] = { answers: {}, best: null }); }

  function renderTests() {
    var h = '<div class="hero"><div><h1>Тесты</h1><p>Отвечай по одному вопросу — сразу видно, верно или нет, и почему.</p></div></div><div class="tests-list">';
    TESTS.forEach(function (T) {
      var st = tState(T.id);
      var answered = Object.keys(st.answers).length;
      h += '<a class="test-card" href="#/test/' + T.id + '"><h3>' + esc(T.code) + ' · ' + esc(tx(T, 'title').replace(/^Variant \d+\s*[—-]\s*|^Вариант \d+\s*[—-]\s*/, '')) + '</h3>' +
        '<p>' + esc(tx(T, 'desc')) + '</p><div class="meta"><span>' + T.questions.length + ' вопросов' + (answered ? ' · отвечено ' + answered : '') + '</span>' +
        (st.best != null ? '<span class="best">лучший: ' + st.best + '%</span>' : '') + '</div></a>';
    });
    view.innerHTML = h + '</div>';
  }

  var run = null;
  function startRun(T, onlyWrong) {
    var st = tState(T.id);
    var list = T.questions.map(function (q, i) { return i; });
    if (onlyWrong) {
      list = list.filter(function (i) { return st.answers[i] != null && st.answers[i] !== T.questions[i].answer; });
      onlyWrong.forEach(function (i) { delete st.answers[i]; });
      list.forEach(function (i) { delete st.answers[i]; });
    }
    run = { id: T.id, list: list, pos: 0 };
    var firstOpen = list.findIndex(function (i) { return st.answers[i] == null; });
    if (firstOpen > 0) run.pos = firstOpen;
    save('cs2.tests', testState);
  }

  function renderTest(id, retry) {
    var T = TESTS.find(function (x) { return x.id === id; });
    if (!T) { location.hash = '#/tests'; return; }
    if (!run || run.id !== id || retry) startRun(T, retry ? [] : null);
    if (!run.list.length) { startRun(T); }
    drawQuestion(T);
  }

  function drawQuestion(T) {
    var st = tState(T.id);
    var right = 0, wrong = 0;
    run.list.forEach(function (i) { var a = st.answers[i]; if (a == null) return; if (a === T.questions[i].answer) right++; else wrong++; });
    if (run.pos >= run.list.length) return drawResult(T, right, wrong);

    var qi = run.list[run.pos];
    var q = T.questions[qi];
    var chosen = st.answers[qi];
    var opts = (ru() ? q.optionsRu : q.options) || q.options;

    var h = '<div class="runner"><div class="run-head"><a href="#/tests">← Тесты</a><span>' + esc(T.code) + ' · вопрос ' + (run.pos + 1) + ' из ' + run.list.length + '</span>' +
      '<span class="score"><b>' + right + '</b> верно · <i>' + wrong + '</i> ошибок</span></div>' +
      '<div class="bar"><i style="width:' + Math.round((right + wrong) / run.list.length * 100) + '%;background:var(--accent)"></i></div>';
    h += '<div class="qcard"><div class="qn">#' + q.num + (q.section ? ' · ' + esc(q.section) : '') + '</div><h2>' + esc(ru() ? q.qRu : q.qEn) + '</h2>';
    if (ru() && q.qEn) h += '<div class="alt">' + esc(q.qEn) + '</div>';
    opts.forEach(function (o, i) {
      var cls = '';
      if (chosen != null) { if (i === q.answer) cls = ' right'; else if (i === chosen) cls = ' wrong'; }
      h += '<button class="opt' + cls + '" data-i="' + i + '"' + (chosen != null ? ' disabled' : '') + '><span class="k">' + 'ABCDEFG'[i] + '</span><span>' + esc(o) + '</span></button>';
    });
    if (chosen != null) {
      var ref = q.topicRef && TOPICS.find(function (t) { return t.id === q.topicRef; });
      h += '<div class="exp">' + (chosen === q.answer ? '✅ Верно. ' : '❌ Неверно. ') + esc(ru() ? q.expRu : q.expEn) +
        (ref && TOPIC_BLOCK[ref.id] ? ' <a href="' + topicHref(ref.id) + '">Повторить: блок «' + esc(TOPIC_BLOCK[ref.id].title) + '» →</a>' : '') + '</div>';
    }
    h += '</div><div class="run-nav"><button class="btn" id="prevQ"' + (run.pos ? '' : ' disabled') + '>← Назад</button>' +
      '<button class="btn primary" id="nextQ">' + (run.pos === run.list.length - 1 ? 'Результат' : (chosen != null ? 'Дальше →' : 'Пропустить →')) + '</button></div>';
    h += '<div class="dots">' + run.list.map(function (i, p) {
      var a = st.answers[i], c = a == null ? '' : (a === T.questions[i].answer ? 'r' : 'w');
      return '<button class="' + c + (p === run.pos ? ' cur' : '') + '" data-p="' + p + '">' + (p + 1) + '</button>';
    }).join('') + '</div><div class="kbd-hint">Клавиши: 1–4 — ответ, Enter / → — дальше, ← — назад</div></div>';
    view.innerHTML = h;

    $$('.opt').forEach(function (b) {
      b.onclick = function () { st.answers[qi] = +b.dataset.i; save('cs2.tests', testState); drawQuestion(T); };
    });
    $('#prevQ').onclick = function () { run.pos--; drawQuestion(T); };
    $('#nextQ').onclick = function () { run.pos++; drawQuestion(T); window.scrollTo(0, 0); };
    $$('.dots button').forEach(function (b) { b.onclick = function () { run.pos = +b.dataset.p; drawQuestion(T); }; });
  }

  function drawResult(T, right, wrong) {
    var st = tState(T.id);
    var total = run.list.length;
    var pct = Math.round(right / total * 100);
    if (run.list.length === T.questions.length && (st.best == null || pct > st.best)) { st.best = pct; save('cs2.tests', testState); }
    var h = '<div class="runner"><div class="run-head"><a href="#/tests">← Тесты</a><span>' + esc(T.code) + '</span></div>' +
      '<div class="qcard result"><div class="big" style="color:' + (pct >= 70 ? 'var(--ok)' : pct >= 50 ? 'var(--warn)' : 'var(--bad)') + '">' + pct + '%</div>' +
      '<p>' + right + ' верно · ' + wrong + ' ошибок · ' + (total - right - wrong) + ' без ответа</p>' +
      '<div class="foot" style="justify-content:center">' +
      (wrong ? '<button class="btn primary" id="retryWrong">Прорешать ошибки (' + wrong + ')</button>' : '') +
      '<button class="btn" id="restart">Начать заново</button><a class="btn" href="#/tests">Другие тесты</a></div></div>';
    var wr = run.list.filter(function (i) { var a = st.answers[i]; return a != null && a !== T.questions[i].answer; });
    if (wr.length) {
      h += '<div class="qa"><h2>Ошибки</h2>';
      wr.forEach(function (i) {
        var q = T.questions[i];
        var opts = (ru() ? q.optionsRu : q.options) || q.options;
        h += '<details class="card-q"><summary>' + esc(ru() ? q.qRu : q.qEn) + '</summary><div class="a"><b>Ответ:</b> ' + esc(opts[q.answer]) + '<br>' + esc(ru() ? q.expRu : q.expEn) + '</div></details>';
      });
      h += '</div>';
    }
    view.innerHTML = h + '</div>';
    if ($('#retryWrong')) $('#retryWrong').onclick = function () { startRun(T, []); drawQuestion(T); };
    $('#restart').onclick = function () { st.answers = {}; save('cs2.tests', testState); startRun(T); drawQuestion(T); };
  }

  // ---------- search ----------
  var index = null;
  function buildIndex() {
    index = [];
    TOPICS.forEach(function (t) {
      index.push({ href: topicHref(t.id), title: TOPIC_BLOCK[t.id].title + ' · ' + srcLabel(t) + ' ' + chapterTitle(t), text: tx(t, 'title') + ' ' + (t.tags || []).join(' ') });
      t.sections.forEach(function (s) {
        index.push({
          href: topicHref(t.id, s.id), title: shortTitle(tx(s, 'title')) + ' · ' + TOPIC_BLOCK[t.id].title,
          text: tx(s, 'titleEn') + ' ' + tx(s, 'title') + ' ' + strip(s.en) + ' ' + strip(s.ru) + ' ' + strip(lt(s.hook)) + ' ' + strip(lt(s.trap))
        });
      });
    });
    GLOSSARY.forEach(function (g) { index.push({ href: '#/glossary', title: 'Термин · ' + g.term, text: g.term + ' ' + g.ru + ' ' + g.en, gl: g }); });
    index.forEach(function (e) { e.low = e.text.toLowerCase(); e.tlow = e.title.toLowerCase(); });
  }
  function doSearch(q) {
    var pop = $('#searchPop');
    q = q.trim().toLowerCase();
    if (q.length < 2) { pop.hidden = true; return; }
    if (!index) buildIndex();
    var words = q.split(/\s+/);
    var res = [];
    index.forEach(function (e) {
      var score = 0;
      for (var i = 0; i < words.length; i++) {
        if (e.low.indexOf(words[i]) < 0 && e.tlow.indexOf(words[i]) < 0) return;
        score += e.tlow.indexOf(words[i]) >= 0 ? 10 : 1;
      }
      if (e.gl && e.tlow.indexOf(q) >= 0) score += 15;
      res.push({ e: e, s: score });
    });
    res.sort(function (a, b) { return b.s - a.s; });
    res = res.slice(0, 14);
    pop.innerHTML = res.length ? res.map(function (r, i) {
      var e = r.e, p = e.low.indexOf(words[0]);
      var snip = e.gl ? (ru() ? e.gl.ru : e.gl.en) : e.text.slice(Math.max(0, p - 50), p + 90);
      return '<a class="sr' + (i === 0 ? ' sel' : '') + '" href="' + e.href + '"><b>' + esc(e.title) + '</b><span>' + hl(snip, words[0]) + '</span></a>';
    }).join('') : '<div class="empty">Ничего не найдено</div>';
    pop.hidden = false;
  }
  function hl(text, w) {
    var s = esc(text), i = s.toLowerCase().indexOf(esc(w));
    if (i < 0) return s;
    return s.slice(0, i) + '<mark>' + s.slice(i, i + esc(w).length) + '</mark>' + s.slice(i + esc(w).length);
  }
  function debounce(fn, ms) { var t; return function () { clearTimeout(t); t = setTimeout(fn, ms); }; }

  // ---------- router ----------
  function anchor(id) { return document.getElementById(/^c-/.test(id) ? id : 's-' + id); }
  function route() {
    var p = (location.hash || '#/').replace(/^#\/?/, '').split('/');
    var tab = 'home';
    $('#searchPop').hidden = true;
    document.body.style.overflow = '';
    if (p[0] === 't' && p[1]) { location.replace(topicHref(p[1], p[2])); return; }
    if (p[0] === 'b' && p[1]) {
      renderBlock(p[1]);
      var el = p[2] && anchor(p[2]);
      if (el) el.scrollIntoView(); else window.scrollTo(0, 0);
    } else if (p[0] === 'cheat') { tab = 'cheat'; renderCheat(''); }
    else if (p[0] === 'tests') { tab = 'tests'; renderTests(); }
    else if (p[0] === 'test' && p[1]) { tab = 'tests'; renderTest(p[1]); }
    else if (p[0] === 'glossary') { tab = 'glossary'; renderGlossary(); }
    else renderHome();
    syncControls(tab);
  }

  var lastHash = location.hash;
  window.addEventListener('hashchange', function () {
    var a = lastHash.split('/'), b = location.hash.split('/');
    lastHash = location.hash;
    // same topic, only section changed → just scroll
    if (a[1] === 'b' && b[1] === 'b' && a[2] === b[2] && b[3] && document.querySelector('.topic')) {
      var el = anchor(b[3]);
      if (el) { el.scrollIntoView({ behavior: 'smooth' }); return; }
    }
    route();
    if (b[1] !== 'b') window.scrollTo(0, 0);
  });

  $$('#modeSeg button').forEach(function (b) { b.onclick = function () { setPref('mode', b.dataset.mode); }; });
  $$('#langSeg button').forEach(function (b) { b.onclick = function () { index = null; setPref('lang', b.dataset.lang); }; });
  $('#themeBtn').onclick = function () {
    var dark = !document.documentElement.classList.contains('dark');
    document.documentElement.classList.toggle('dark', dark);
    prefs.theme = dark ? 'dark' : 'light'; save('cs2.prefs', prefs);
  };

  var q = $('#q');
  q.addEventListener('input', debounce(function () { doSearch(q.value); }, 150));
  q.addEventListener('focus', function () { if (q.value) doSearch(q.value); });
  q.addEventListener('keydown', function (e) {
    var items = $$('#searchPop .sr'), i = items.findIndex(function (x) { return x.classList.contains('sel'); });
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!items.length) return;
      items[i] && items[i].classList.remove('sel');
      i = (i + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
      items[i].classList.add('sel'); items[i].scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter' && items[i]) { location.hash = items[i].getAttribute('href'); q.blur(); $('#searchPop').hidden = true; }
    else if (e.key === 'Escape') { q.blur(); $('#searchPop').hidden = true; }
  });
  document.addEventListener('click', function (e) { if (!e.target.closest('.search')) $('#searchPop').hidden = true; });
  $('#searchPop').addEventListener('click', function () { $('#searchPop').hidden = true; q.blur(); });

  document.addEventListener('keydown', function (e) {
    var typing = /INPUT|TEXTAREA/.test(document.activeElement.tagName);
    if ((e.key === '/' || (e.key === 'k' && (e.ctrlKey || e.metaKey))) && !typing) { e.preventDefault(); q.focus(); q.select(); return; }
    if (typing || !run || !/^#\/test\//.test(location.hash) || !$('.qcard')) return;
    var opts = $$('.opt');
    if (/^[1-7]$/.test(e.key) && opts[+e.key - 1] && !opts[0].disabled) opts[+e.key - 1].click();
    else if ((e.key === 'Enter' || e.key === 'ArrowRight') && $('#nextQ')) $('#nextQ').click();
    else if (e.key === 'ArrowLeft' && $('#prevQ') && !$('#prevQ').disabled) $('#prevQ').click();
  });

  route();
})();
