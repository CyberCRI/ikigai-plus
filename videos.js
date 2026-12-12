/* Ikigai+ videos, shared by the university page, the educator hub and the student pages.
 *
 * ── PASTE THE YOUTUBE IDS HERE ──────────────────────────────────────────────
 * An ID is the part after "youtu.be/" or "watch?v=", e.g. https://youtu.be/MA3tsiW2yyA → MA3tsiW2yyA
 * While an ID is empty, the pages show "Coming soon" in its place.
 */
window.IKIGAI_VIDEOS = {
  app:  { en: 'RvW928MfOq8', fr: 'tUkIeAu8odg' },  // A look inside the app (about 2 min)
  what: { en: 'MA3tsiW2yyA', fr: 'MA3tsiW2yyA' },  // What is Ikigai? (current video)
};

/* ── STEP TIMINGS for "How it works" on the student pages ─────────────────────
 * Seconds into the "A look inside the app" video where each of the page's six steps starts.
 * null = this step is not in the video (it is not clickable).
 * These are placeholders spread over 2 minutes: replace them once the video is in.
 */
window.IKIGAI_CHAPTERS = {
  mood:          [0, 20, 40, 60, 80, 100],
  cyu:           [0, 20, 40, 60, 80, 100],
  friendship:    [0, 20, 40, 60, 80, 100],
  'friendship-fr': [0, 20, 40, 60, 80, 100],
  toncap:        [null, 0, null, 60, null, null],   // only the two "Avec Spark" steps are in the app
  'ikigai-free': [0, 20, 40, 60, 80, 100],
};

(function () {
  'use strict';
  var V = window.IKIGAI_VIDEOS, YT = 'https://www.youtube-nocookie.com/embed/';
  var BASE = ((document.currentScript && document.currentScript.src) || '').replace(/[^\/]*$/, '');

  var TXT = {
    en: {
      choose: 'Choose a video', close: 'Close', soon: 'Coming soon', min: '2 min',
      app: 'A look inside the app', appSub: 'Spark, the Ikigai diagram and what students keep', appShort: 'Inside the app',
      what: 'What is Ikigai?', whatSub: 'The idea behind Ikigai+', whatShort: 'What is Ikigai?',
      soonBody: 'This video is coming soon.', soonOther: 'Watch “What is Ikigai?” instead',
      next: 'Next', again: 'Watch again', yt: 'Watch on YouTube',
      watch: 'Watch · 2 min', jump: 'Tap a step to jump to it',
    },
    fr: {
      choose: 'Choisissez une vidéo', close: 'Fermer', soon: 'Bientôt disponible', min: '2 min',
      app: 'Un aperçu de l’application', appSub: 'Spark, le diagramme Ikigai et ce que les étudiant·es gardent', appShort: 'L’application',
      what: 'Qu’est-ce que l’Ikigai ?', whatSub: 'L’idée derrière Ikigai+', whatShort: 'L’Ikigai',
      soonBody: 'Cette vidéo arrive bientôt.', soonOther: 'Regarder « Qu’est-ce que l’Ikigai ? » en attendant',
      next: 'À suivre', again: 'Revoir', yt: 'Regarder sur YouTube',
      watch: 'Regarder · 2 min', jump: 'Touchez une étape pour y aller', jumpTu: 'Touche une étape pour y aller',
    },
  };
  function lang() { return (document.documentElement.lang || 'en').slice(0, 2) === 'fr' ? 'fr' : 'en'; }
  function idFor(kind, l) { return (V[kind] && V[kind][l]) || (V[kind] && V[kind].en) || ''; }

  /* stills from each video (video-app.jpg, video-what.jpg, next to this file) */
  var ART_APP = '<img class="ikv-still" src="' + BASE + 'video-app.jpg" alt="" loading="lazy">';
  var ART_WHAT = '<img class="ikv-still" src="' + BASE + 'video-what.jpg" alt="" loading="lazy">';

  var css = '' +
    '.ikv{position:fixed;inset:0;z-index:2147483100;background:#000;color:#fff;display:none;flex-direction:column;font-family:Roboto,system-ui,sans-serif}' +
    '.ikv.on{display:flex}.ikv *{box-sizing:border-box}' +
    '.ikv-bar{flex:none;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 16px}' +
    '.ikv-x{flex:none;width:44px;height:44px;border-radius:999px;border:0;background:#fff;color:#000;font-size:24px;line-height:1;cursor:pointer}' +
    '.ikv-sw{display:inline-flex;background:rgba(255,255,255,.14);border-radius:999px;padding:4px;gap:4px}' +
    '.ikv-sw button{border:0;background:none;color:#fff;font:700 14px Roboto,system-ui,sans-serif;padding:9px 14px;border-radius:999px;cursor:pointer;min-height:36px}' +
    '.ikv-sw button[aria-pressed=true]{background:#FFCC00;color:#000}' +
    '.ikv-body{flex:1;min-height:0;position:relative;display:flex;align-items:center;justify-content:center;padding:0 16px 16px}' +
    '.ikv-pick{width:100%;max-width:920px;display:flex;flex-direction:column;gap:22px}' +
    '.ikv-pick h2{margin:0;font:700 clamp(30px,5vw,48px)/1.05 "Archivo Narrow","Arial Narrow",sans-serif;text-align:center}' +
    '.ikv-cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}' +
    '.ikv-card{position:relative;display:flex;flex-direction:column;gap:12px;text-align:left;border:2px solid rgba(255,255,255,.25);background:#111;color:#fff;border-radius:24px;padding:14px;cursor:pointer;font:inherit}' +
    '.ikv-card:hover,.ikv-card:focus-visible{border-color:#FFCC00;outline:none}' +
    '.ikv-card .ikv-still{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:14px}' +
    '.ikv-card div{display:flex;flex-direction:column;gap:6px}' +
    '.ikv-card b{font:700 26px/1.1 "Archivo Narrow","Arial Narrow",sans-serif}' +
    '.ikv-card span{font-size:15px;line-height:1.4;color:rgba(255,255,255,.8)}' +
    '.ikv-chip{position:absolute;top:24px;left:24px;background:#FFCC00;color:#000;font-weight:700;font-size:13px;padding:4px 10px;border-radius:999px}' +
    '.ikv-play{position:absolute;top:24px;right:24px;background:#fff;color:#000;font-weight:700;font-size:13px;padding:4px 10px;border-radius:999px}' +
    '.ikv-frame{position:relative;width:100%;max-width:min(1280px,calc((100dvh - 110px) * 16 / 9));aspect-ratio:16/9;background:#111;border-radius:14px;overflow:hidden}' +
    '.ikv-frame iframe{position:absolute;inset:0;width:100%;height:100%;border:0}' +
    '.ikv-msg{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:24px;text-align:center;background:rgba(0,0,0,.86)}' +
    '.ikv-msg p{margin:0;font:700 clamp(24px,4vw,40px)/1.1 "Archivo Narrow","Arial Narrow",sans-serif}' +
    '.ikv-acts{display:flex;flex-wrap:wrap;gap:12px;justify-content:center}' +
    '.ikv-btn{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:0 24px;border-radius:999px;border:2px solid #fff;background:none;color:#fff;font:700 16px Roboto,system-ui,sans-serif;text-decoration:none;cursor:pointer}' +
    '.ikv-btn.y{background:#FFCC00;border-color:#FFCC00;color:#000}' +
    '.ikv-yt{color:#fff;font-size:14px;text-align:center;padding:0 0 14px}' +
    '@media (max-width:700px){.ikv-cards{grid-template-columns:1fr;gap:12px}.ikv-card{flex-direction:row;align-items:center;padding:10px}.ikv-card .ikv-still{width:42%;flex:none}.ikv-card div{display:flex;flex-direction:column;gap:4px}.ikv-card b{font-size:21px}.ikv-card span{font-size:13px}.ikv-chip,.ikv-play{top:16px;left:16px;right:auto;font-size:11px}.ikv-play{display:none}.ikv-sw button{padding:8px 10px;font-size:13px}}' +
    /* How it works: video + clickable steps */
    '.hiw{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:28px;align-items:start}' +
    '.hiw-player{position:relative;aspect-ratio:16/9;border-radius:24px;overflow:hidden;background:#000}' +
    '.hiw-player iframe{position:absolute;inset:0;width:100%;height:100%;border:0}' +
    '.hiw-poster{position:absolute;inset:0;width:100%;height:100%;border:0;padding:0;background:#000;cursor:pointer;color:#fff;font:inherit}' +
    '.hiw-poster .ikv-still{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}' +
    '.hiw-poster .hiw-cta{position:absolute;left:50%;bottom:8%;transform:translateX(-50%);display:inline-flex;align-items:center;gap:10px;white-space:nowrap;background:#FFCC00;color:#000;font-weight:700;font-size:17px;padding:14px 22px;border-radius:999px}' +
    '.hiw-poster .hiw-soon{position:absolute;top:14px;left:14px;background:#fff;color:#000;font-weight:700;font-size:13px;padding:5px 12px;border-radius:999px}' +
    '.hiw-hint{margin:12px 0 0;font-size:14px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}' +
    '.hiw .steps.hiw-steps{grid-template-columns:1fr;gap:10px}' +
    '.hiw .hiw-steps li{padding:0;background:none;border-radius:20px;display:block}' +
    '.hiw .hiw-steps li::before{display:none}' +
    '.hiw-step{width:100%;display:flex;align-items:center;gap:14px;text-align:left;border:2px solid transparent;background:var(--paper,#F5F5F3);color:#000;border-radius:20px;padding:14px 16px;font:inherit}' +
    'button.hiw-step{cursor:pointer}button.hiw-step:hover{border-color:#000}' +
    '.hiw-step.on{background:#FFCC00;border-color:#000}' +
    '.hiw-n{flex:none;width:36px;height:36px;border-radius:50%;background:var(--gold,#FFCC00);display:flex;align-items:center;justify-content:center;font:700 18px/1 "Archivo Narrow","Arial Narrow",sans-serif}' +
    '.hiw-step.on .hiw-n{background:#000;color:#FFCC00}' +
    '.hiw-txt{flex:1;font-family:"Archivo Narrow","Arial Narrow",sans-serif;font-size:21px;font-weight:700;line-height:1.15}' +
    '.hiw-t{flex:none;font-size:13px;font-weight:700;display:inline-flex;align-items:center;gap:4px;opacity:.75}' +
    '@media (max-width:860px){.hiw{grid-template-columns:1fr;gap:18px}.hiw-txt{font-size:19px}}';
  var style = document.createElement('style'); style.textContent = css; document.head.appendChild(style);

  /* ── YouTube without the API script: talk to the player by postMessage ── */
  function ytFrame(id, start, title) {
    var f = document.createElement('iframe');
    f.src = YT + id + '?autoplay=1&rel=0&playsinline=1&enablejsapi=1' + (start ? '&start=' + Math.floor(start) : '');
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true; f.title = title;
    f.addEventListener('load', function () { try { f.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 1, channel: 'widget' }), '*'); } catch (e) {} });
    return f;
  }
  function ytCmd(f, func, args) { try { f.contentWindow.postMessage(JSON.stringify({ event: 'command', func: func, args: args || [] }), '*'); } catch (e) {} }
  var listeners = [];
  window.addEventListener('message', function (e) {
    if (!/youtube(-nocookie)?\.com$/.test((e.origin || '').replace(/^https?:\/\//, ''))) return;
    var d; try { d = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch (x) { return; }
    if (!d || !d.info) return;
    listeners.forEach(function (l) { if (l.frame && l.frame.contentWindow === e.source) l.fn(d.info); });
  });

  /* The videos the picker offers: the two defaults, or a page's own list (opts.videos). */
  function defaults(l) {
    var t = TXT[l];
    return [
      { key: 'app', id: idFor('app', l), title: t.app, sub: t.appSub, short: t.appShort, art: ART_APP, min: t.min },
      { key: 'what', id: idFor('what', l), title: t.what, sub: t.whatSub, short: t.whatShort, art: ART_WHAT, min: t.min },
    ];
  }
  function custom(list, l) {
    return list.map(function (v, i) {
      function pick(x) { return x && typeof x === 'object' ? (x[l] || x.en || '') : (x || ''); }
      var still = v.still === 'app' ? ART_APP : v.still === 'what' ? ART_WHAT : v.still ? '<img class="ikv-still" src="' + v.still + '" alt="" loading="lazy">' : '';
      var id = v.id ? pick(v.id) : idFor(v.kind, l);
      var d = v.kind ? defaults(l).filter(function (x) { return x.key === v.kind; })[0] : null;
      return { key: 'v' + i, id: id, title: pick(v.title) || (d && d.title), sub: pick(v.sub) || (d && d.sub) || '', short: pick(v.short) || pick(v.title) || (d && d.short),
        art: still || (d && d.art) || '', min: v.min === undefined ? (d ? d.min : '') : pick(v.min) };
    });
  }
  function find(key) { return state.list.filter(function (v) { return v.key === key; })[0]; }

  /* ── The picker ── */
  var M, state = {};
  function el(tag, cls, html) { var x = document.createElement(tag); if (cls) x.className = cls; if (html != null) x.innerHTML = html; return x; }
  function build() {
    M = el('div', 'ikv'); M.setAttribute('role', 'dialog'); M.setAttribute('aria-modal', 'true');
    M.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    document.body.appendChild(M);
  }
  function close() {
    if (!M) return; M.classList.remove('on'); M.innerHTML = ''; listeners = listeners.filter(function (l) { return l.owner !== 'ikv'; });
    document.documentElement.style.overflow = state.overflow || '';
    if (state.back && state.back.focus) state.back.focus();
  }
  function bar(t, active) {
    var b = el('div', 'ikv-bar');
    var left = el('div');
    if (active) {
      var sw = el('div', 'ikv-sw'); sw.setAttribute('role', 'group');
      state.list.forEach(function (v) {
        var x = el('button'); x.type = 'button'; x.textContent = v.short; x.setAttribute('aria-pressed', String(active === v.key));
        x.onclick = function () { play(v.key); }; sw.appendChild(x);
      });
      left.appendChild(sw);
    }
    var cx = el('button', 'ikv-x', '×'); cx.type = 'button'; cx.setAttribute('aria-label', t.close); cx.onclick = close;
    b.appendChild(left); b.appendChild(cx); return b;
  }
  function picker() {
    var t = TXT[state.l]; M.innerHTML = ''; M.setAttribute('aria-label', t.choose);
    M.appendChild(bar(t, null));
    var body = el('div', 'ikv-body'), p = el('div', 'ikv-pick');
    var h = el('h2'); h.textContent = t.choose; p.appendChild(h);
    var cards = el('div', 'ikv-cards');
    state.list.forEach(function (v) {
      var has = !!v.id;
      var b = el('button', 'ikv-card', v.art + '<div><b></b><span></span></div>' + (has ? '<i class="ikv-play">▶' + (v.min ? ' ' + v.min : '') + '</i>' : '<i class="ikv-chip">' + t.soon + '</i>'));
      b.type = 'button'; b.querySelector('b').textContent = v.title; b.querySelector('span').textContent = v.sub;
      b.onclick = function () { play(v.key); }; cards.appendChild(b);
    });
    p.appendChild(cards); body.appendChild(p); M.appendChild(body);
    M.querySelector('.ikv-card').focus();
  }
  function play(kind) {
    var t = TXT[state.l], v = find(kind), id = v.id, idx = state.list.indexOf(v), ov = state.list[(idx + 1) % state.list.length], other = ov.key;
    M.innerHTML = ''; M.setAttribute('aria-label', v.title);
    listeners = listeners.filter(function (l) { return l.owner !== 'ikv'; });
    M.appendChild(bar(t, kind));
    var body = el('div', 'ikv-body'), fr = el('div', 'ikv-frame'); body.appendChild(fr); M.appendChild(body);
    if (!id) {
      var msg = el('div', 'ikv-msg', '<p></p><div class="ikv-acts"></div>'); msg.querySelector('p').textContent = t.soonBody;
      var ob = el('button', 'ikv-btn y'); ob.type = 'button'; ob.textContent = t.soonOther; ob.onclick = function () { play(other); };
      if (ov !== v && ov.id && kind === 'app') msg.querySelector('.ikv-acts').appendChild(ob);
      fr.appendChild(msg); (msg.querySelector('button') || M.querySelector('.ikv-x')).focus(); return;
    }
    var f = ytFrame(id, 0, v.title); fr.appendChild(f);
    if (state.youtube !== false) { var yt = el('a', 'ikv-yt'); yt.href = 'https://youtu.be/' + id; yt.target = '_blank'; yt.rel = 'noopener'; yt.textContent = t.yt + ' ↗'; M.appendChild(yt); }
    listeners.push({ owner: 'ikv', frame: f, fn: function (info) {
      if (info.playerState !== 0 || fr.querySelector('.ikv-msg')) return;
      var end = el('div', 'ikv-msg', '<div class="ikv-acts"></div>'), acts = end.querySelector('.ikv-acts');
      var nx = el('button', 'ikv-btn'); nx.type = 'button'; nx.textContent = t.next + ': ' + ov.title; nx.onclick = function () { play(other); };
      var ag = el('button', 'ikv-btn'); ag.type = 'button'; ag.textContent = t.again; ag.onclick = function () { play(kind); };
      if (state.cta && state.cta.href) {
        var c = el('a', 'ikv-btn y'); c.href = state.cta.href; c.textContent = state.cta[state.l] || state.cta.en;
        c.onclick = function () { if (c.getAttribute('href').charAt(0) === '#') close(); }; acts.appendChild(c);
      }
      if (ov !== v && ov.id) acts.appendChild(nx); acts.appendChild(ag);
      fr.appendChild(end); acts.firstChild.focus();
    } });
    M.querySelector('.ikv-sw [aria-pressed=true]').focus();
  }

  /* Open the picker. opts: { cta: {href, en, fr}, back: element to refocus,
   *   videos: optional list replacing the two defaults, each { id | kind: 'app'|'what', title, sub, short, still, min }
   *   (title/sub/short/min may be strings or {en, fr}; still is an image URL, or 'app'/'what' for the shared stills) } */
  window.IkigaiVideo = {
    open: function (opts) {
      opts = opts || {}; if (!M) build();
      state = { l: opts.lang === 'fr' || opts.lang === 'en' ? opts.lang : lang(), cta: opts.cta, youtube: opts.youtube, back: opts.back || document.activeElement, overflow: document.documentElement.style.overflow };
      state.list = opts.videos && opts.videos.length ? custom(opts.videos, state.l) : defaults(state.l);
      document.documentElement.style.overflow = 'hidden';
      M.classList.add('on'); picker();
    },
  };

  /* ── How it works: the app video with the page's steps as chapters ── */
  function fmt(s) { return Math.floor(s / 60) + ':' + ('0' + Math.floor(s % 60)).slice(-2); }
  function initHow(root) {
    var l = lang(), t = TXT[l], key = root.getAttribute('data-hiw'), times = (window.IKIGAI_CHAPTERS || {})[key] || [];
    var id = idFor('app', l), player = root.querySelector('.hiw-player'), steps = [].slice.call(root.querySelectorAll('.hiw-steps li'));
    var frame = null, btns = [];
    var hint = root.querySelector('.hiw-hint'); if (hint) hint.textContent = root.getAttribute('data-voice') === 'tu' ? t.jumpTu : t.jump;
    var poster = el(id ? 'button' : 'div', 'hiw-poster', ART_APP + '<span class="hiw-cta">' + (id ? '<svg viewBox="0 0 18 18" width="16" height="16" aria-hidden="true" style="position:static;width:16px;height:16px"><path d="M4 2.5v13l11-6.5z" fill="currentColor"/></svg>' : '') + '</span>');
    if (id) { poster.type = 'button'; poster.setAttribute('aria-label', t.app + ' · ' + t.watch); } else poster.style.cursor = 'default';
    poster.querySelector('.hiw-cta').appendChild(document.createTextNode(id ? t.watch : t.app + ' · ' + t.soon));
    player.appendChild(poster);
    function mark(i) { btns.forEach(function (b, k) { if (b) { b.classList.toggle('on', k === i); b.setAttribute('aria-current', k === i ? 'step' : 'false'); } }); }
    function go(sec, i) {
      if (i != null) mark(i);
      if (!id) return;
      if (!frame) {
        frame = ytFrame(id, sec, t.app); player.appendChild(frame); poster.hidden = true;
        listeners.push({ owner: 'hiw', frame: frame, fn: function (info) {
          if (typeof info.currentTime !== 'number') return;
          var cur = -1; times.forEach(function (s, k) { if (s != null && info.currentTime + 0.3 >= s) cur = k; }); if (cur >= 0) mark(cur);
        } });
      } else { ytCmd(frame, 'seekTo', [sec, true]); ytCmd(frame, 'playVideo'); }
    }
    poster.onclick = function () { var first = times.filter(function (s) { return s != null; })[0] || 0; go(first, times.indexOf(first)); };
    steps.forEach(function (li, i) {
      var label = li.textContent.trim(), sec = times[i];
      var b = el(sec != null ? 'button' : 'div', 'hiw-step', '<span class="hiw-n"></span><span class="hiw-txt"></span>' + (sec != null && id ? '<span class="hiw-t">▶ ' + fmt(sec) + '</span>' : ''));
      b.querySelector('.hiw-n').textContent = i + 1; b.querySelector('.hiw-txt').textContent = label;
      if (sec != null) { b.type = 'button'; b.onclick = function () { go(sec, i); }; }
      li.innerHTML = ''; li.appendChild(b); btns.push(sec != null ? b : null);
    });
  }
  function ready(fn) { if (document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn); }
  ready(function () { [].forEach.call(document.querySelectorAll('[data-hiw]'), initHow); });
})();
