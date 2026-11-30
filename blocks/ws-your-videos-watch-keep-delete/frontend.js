// ── EsaSim block ──────────────────────────────────────────────────────
// Your videos · watch, keep, delete (ws-your-videos-watch-keep-delete) · version 5 · view, JavaScript: function render(ctx)
// Every video made while the page is open, newest first: each arrives whole as soon as it is made and stays across runs; play under the pointer, watch large, download, details, trash with Undo
// Workspace: Gianluca De Novi's workspace · Author: Gianluca De Novi
// Saved: 2026-11-30
//
// Inputs   ctx.input("id") gives { files, stream }; ctx.rows("id"), ctx.json("id"), ctx.text("id")
//   videos      Files (mp4, jpg, json)    Videos · several · optional
//   table       Table (csv)               Videos table · several · optional
//   live        Stream                    Live · several · optional · The Live telemetry of Text to video: the whole videos as they are made
// Settings ctx.params.key
//   size        select    Card size = "medium" of small | medium | large
//   volume      number    Volume = 80
// EsaSim rewrites these lines from the block's definition each time it is saved: change the definition, not them.
// ── end of EsaSim block header ────────────────────────────────────────

/* Your videos: every video made while this page is open, newest first, as cards on the same sunrise sky as the Studio.
 * A video arrives whole on the live stream of Text to video as soon as it is made (or from the run's files), and is kept
 * here in the browser across runs (keepAcrossRuns): starting a new run adds to the list, it does not wipe it.
 * A card plays under the pointer; click it to watch it large. Download the MP4, see what made it, or trash it (with Undo).
 * While a video with sound plays, its levels go to the Studio's rings (peer topic ttm-level).
 * Only ASCII in this file: special characters are HTML entities or String.fromCharCode. */
function render(ctx) {
  var el = ctx.el, p = ctx.params;
  var U = function (n) { return String.fromCharCode(n); }, DOT = U(183), ELL = U(8230), TIMES = U(215);
  try { if (ctx.keepAcrossRuns) ctx.keepAcrossRuns(); } catch (e) {}
  try { if (window.__videoGallery) window.__videoGallery.dispose(); } catch (e) {}
  var timers = [], alive = true;
  var DL = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
    INFO = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><circle cx="12" cy="7.6" r=".6" fill="currentColor"/></svg>',
    TRASH = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',
    PLAY = '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>';
  var FONT = 'system-ui,-apple-system,"Segoe UI",Roboto,sans-serif';
  var SKY = 'radial-gradient(34% 180% at 52% 30%,rgba(255,236,250,.55) 0%,rgba(255,236,250,0) 70%),radial-gradient(30% 160% at 100% 50%,#ffd9c6 0%,rgba(255,217,198,0) 70%),linear-gradient(90deg,#3a5fd8 0%,#7f7ae8 25%,#d79ad2 55%,#9d74cc 78%,#6f68b8 100%)';
  el.innerHTML = '<style>'
    + '.vg{position:relative;display:flex;flex-direction:column;height:100%;min-height:0;font:13px/1.4 ' + FONT + ';color:#1d1940;background:#f8f7fd;border-radius:14px;overflow:hidden}.vg *{box-sizing:border-box}'
    + '.vg-head{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:12px 14px;color:#fff;background:' + SKY + '}'
    + '.vg-title{font-weight:800;font-size:15px;text-shadow:0 1px 10px rgba(35,25,90,.35)}.vg-sum{font-size:12px;margin-right:auto;text-shadow:0 1px 10px rgba(35,25,90,.35)}'
    + '.vg-hb{border:1px solid rgba(255,255,255,.75);background:rgba(255,255,255,.24);color:#fff;border-radius:999px;padding:5px 12px;font:600 12px ' + FONT + ';cursor:pointer;display:inline-flex;gap:5px;align-items:center;text-shadow:0 1px 6px rgba(35,25,90,.3)}'
    + '.vg-hb:hover{background:rgba(255,255,255,.38)}.vg-hb:disabled{opacity:.45;cursor:default}'
    + '.vg-grid{flex:1;overflow:auto;padding:12px;display:grid;grid-template-columns:repeat(auto-fill,minmax(' + ({ small: 190, medium: 260, large: 360 }[p.size] || 260) + 'px,1fr));gap:12px;align-content:start;align-items:start}'
    + '.vg-c{position:relative;border-radius:14px;overflow:hidden;background:#fff;border:1px solid #e4e1f3;box-shadow:0 6px 20px rgba(40,30,110,.14),0 1px 3px rgba(40,30,110,.1);outline:none;display:flex;flex-direction:column;transition:box-shadow .2s,transform .2s}'
    + '.vg-c:hover,.vg-c:focus-visible{box-shadow:0 8px 24px rgba(70,60,170,.18);transform:translateY(-1px)}'
    + '.vg-m{position:relative;aspect-ratio:16/9;background:#0e1d20;cursor:pointer;overflow:hidden}'
    + '.vg-m video{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}'
    + '.vg-m .pl{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:46px;height:46px;border-radius:50%;display:grid;place-items:center;color:#fff;background:rgba(15,40,45,.45);backdrop-filter:blur(4px);transition:opacity .2s;pointer-events:none}'
    + '.vg-m.playing .pl{opacity:0}'
    + '.vg-tag{position:absolute;left:8px;top:8px;font:700 11px ' + FONT + ';color:#fff;background:rgba(15,40,45,.6);padding:2px 8px;border-radius:999px;backdrop-filter:blur(4px)}'
    + '.vg-new{position:absolute;right:8px;top:8px;font:800 10px ' + FONT + ';letter-spacing:.06em;color:#fff;background:linear-gradient(135deg,#5b6cf0,#d070b8);padding:2px 8px;border-radius:999px}'
    + '.vg-recv{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;color:#fff;font-size:12px;background:' + SKY + '}'
    + '.vg-recv .bar{width:60%;height:6px;border-radius:6px;background:rgba(255,255,255,.35);overflow:hidden}.vg-recv .bar i{display:block;height:100%;width:0;background:#fff;transition:width .3s}'
    + '.vg-recv .sp{width:26px;height:26px;border-radius:50%;border:3px solid rgba(255,255,255,.4);border-top-color:#fff;animation:vgspin .9s linear infinite}@keyframes vgspin{to{transform:rotate(360deg)}}'
    + '.vg-recv b{font-size:13px;text-shadow:0 1px 8px rgba(35,25,90,.4)}.vg-recv span{text-shadow:0 1px 8px rgba(35,25,90,.4)}'
    + '.vg-make{animation:vgsky 6s ease-in-out infinite alternate;background-size:200% 200%}@keyframes vgsky{from{background-position:0% 50%}to{background-position:100% 50%}}'
    + '.vg-b{padding:9px 11px 10px;display:flex;flex-direction:column;gap:6px;flex:1}'
    + '.vg-p{font-size:12.5px;line-height:1.38;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:2.76em;color:#221d45}'
    + '.vg-row{display:flex;align-items:center;gap:6px}.vg-meta{font-size:11.5px;color:#6e6890;margin-right:auto;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    + '.vg-ic{width:30px;height:30px;border:0;border-radius:8px;background:transparent;color:#7d78a3;cursor:pointer;display:grid;place-items:center;padding:0;flex-shrink:0}.vg-ic:hover,.vg-ic.on{background:#eeeefd;color:#4a3fb8}'
    + '.vg-ic.del:hover{background:#ffe8ec;color:#d0304f}.vg-ic:disabled{opacity:.35;cursor:default}'
    + '.vg-det{display:none;border-top:1px dashed #e1def3;padding-top:7px;font-size:11.5px;color:#4a4570}.vg-c.open .vg-det{display:block}'
    + '.vg-det dl{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px 12px;margin:0}.vg-det dt{font-size:10px;text-transform:uppercase;letter-spacing:.05em;color:#8f89ad;font-weight:700}.vg-det dd{margin:0;word-break:break-word}'
    + '.vg-det .pp{grid-column:1/-1}'
    + '.vg-empty{grid-column:1/-1;padding:44px 20px;text-align:center;color:#6e6890}'
    + '.vg-undo{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);display:none;align-items:center;gap:12px;padding:8px 8px 8px 16px;border-radius:999px;background:#221d45;color:#fff;font-size:12.5px;box-shadow:0 8px 24px rgba(10,40,50,.35);z-index:6;white-space:nowrap}'
    + '.vg-undo.on{display:flex}.vg-undo button{border:0;border-radius:999px;padding:4px 12px;font:700 12px ' + FONT + ';cursor:pointer;background:#fff;color:#221d45}'
    // the large player
    + '.vg-lb{position:absolute;inset:0;z-index:5;display:none;flex-direction:column;background:rgba(8,20,22,.96);color:#e6f2f2}.vg-lb.on{display:flex}'
    + '.vg-lb video{flex:1;min-height:0;width:100%;object-fit:contain;background:#000}'
    + '.vg-lbar{display:flex;gap:10px;align-items:center;padding:10px 14px}.vg-lt{flex:1;min-width:0}.vg-lt .pp{font-size:13px;line-height:1.4;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}'
    + '.vg-lt .mm{font-size:11.5px;color:#93b1b4;margin-top:2px}'
    + '.vg-lb .vg-ic{color:#bfe0e1}.vg-lb .vg-ic:hover{background:rgba(255,255,255,.1);color:#fff}.vg-lb .vg-ic.del:hover{background:rgba(240,80,110,.25);color:#ff9fb0}'
    + '.vg-x,.vg-pv,.vg-nx{position:absolute;border:0;border-radius:50%;background:rgba(255,255,255,.14);color:#fff;cursor:pointer;display:grid;place-items:center;padding:0;line-height:1;z-index:2}'
    + '.vg-x{top:10px;right:10px;width:34px;height:34px;font-size:20px}.vg-pv,.vg-nx{top:calc(50% - 50px);width:42px;height:42px;font-size:26px}.vg-pv{left:10px}.vg-nx{right:10px}'
    + '.vg-k{position:absolute;left:14px;top:14px;font-size:12px;color:#93b1b4;z-index:2;font-variant-numeric:tabular-nums}'
    // dark mode
    + '.vg.dk{background:var(--bg,var(--panel,#15161c));color:var(--ink,#e7e5ef)}'
    + '.vg.dk .vg-head{background:radial-gradient(40% 180% at 62% 30%,rgba(150,110,170,.6) 0%,rgba(150,110,170,0) 70%),linear-gradient(90deg,#1f3274 0%,#3e3a7a 25%,#6a4a72 55%,#523c70 78%,#3c3966 100%)}'
    + '.vg.dk .vg-c{background:var(--panel,#1d1e26);border-color:rgba(170,160,255,.24);box-shadow:0 0 0 1px rgba(170,160,255,.08),0 0 26px rgba(150,130,255,.2),0 10px 30px rgba(0,0,0,.45)}.vg.dk .vg-p{color:var(--ink,#e7e5ef)}'
    + '.vg.dk .vg-meta,.vg.dk .vg-empty,.vg.dk .vg-det dt{color:var(--ink-3,#8d8a9e)}.vg.dk .vg-det{color:var(--ink-2,#b9b6c8);border-top-color:var(--line,#2e2f3a)}'
    + '.vg.dk .vg-ic{color:var(--ink-3,#8d8a9e)}.vg.dk .vg-ic:hover,.vg.dk .vg-ic.on{background:var(--panel-2,#252632);color:#c4b8ff}.vg.dk .vg-ic.del:hover{background:rgba(208,48,79,.2);color:#ff8fa3}'
    + '.vg.dk .vg-undo{background:#5b6cf0}'
    + '</style><div class="vg"><div class="vg-head"><span class="vg-title">Your videos</span><span class="vg-sum"></span>'
    + '<button class="vg-hb vg-all" type="button" title="Every video in the list, with a table of what made each: into a dataset, or as one zip">' + DL + 'Save all</button></div>'
    + '<div class="vg-grid"></div>'
    + '<div class="vg-lb" role="dialog" aria-label="Video"><video controls playsinline loop></video><div class="vg-k"></div>'
    + '<button class="vg-x" type="button" title="Back to the list (Esc)">&times;</button><button class="vg-pv" type="button" title="Previous (left arrow)">&#8249;</button><button class="vg-nx" type="button" title="Next (right arrow)">&#8250;</button>'
    + '<div class="vg-lbar"><div class="vg-lt"><div class="pp"></div><div class="mm"></div></div>'
    + '<button class="vg-ic ldl" type="button" title="Download the MP4">' + DL + '</button><button class="vg-ic del ldel" type="button" title="Delete this video (Del)">' + TRASH + '</button></div></div>'
    + '<div class="vg-undo"><span></span><button type="button">Undo</button></div></div>';
  var $ = function (s) { return el.querySelector(s); };
  var root = $('.vg'), grid = $('.vg-grid'), lb = $('.vg-lb'), lbv = lb.querySelector('video');

  // ---------------------------------------------------------------- state kept with the view: deleted videos, the counter
  var st0 = ctx.state || {}, hidden = st0.hidden || {}, counter = +st0.counter || 0, names = st0.names || {};
  function keep() {
    var keys = Object.keys(hidden); while (keys.length > 300) delete hidden[keys.shift()];
    var nk = Object.keys(names); while (nk.length > 300) delete names[nk.shift()];
    if (ctx.saveState) ctx.saveState({ hidden: hidden, counter: counter, names: names }, true);
  }

  // ---------------------------------------------------------------- the videos
  var items = {}, order = [], cards = {}, rowsBy = {}, csvRead = {}, fed = { run: null, n: 0, id: null }, gen = { made: 0, of: 0, dl: null };
  function runId() { return String((ctx.run && ctx.run.id) || 'files'); }
  function base(n) { return String(n || '').split('/').pop(); }
  // When a run starts, the view keeps the previous run's data until the new run sends some: that data is not the new run's.
  var stale = { run: null, sig: null, files: {} };
  function sigOf(stream) { var s = stream && stream[0]; return s ? String(s.id) + '|' + s.channel + '|' + JSON.stringify(s.data || '').slice(0, 160) : ''; }
  function checkStale() {
    var run = runId(), stream = ((ctx.input('live') || {}).stream || []);
    if (stale.run === null) { stale.run = run; return; }
    if (run !== stale.run) {
      stale.run = run; stale.sig = sigOf(stream) || null; stale.files = {};
      ['videos', 'table'].forEach(function (k) { ((ctx.input(k) || {}).files || []).forEach(function (f) { stale.files[f.id || f.name] = 1; }); });
    }
    if (stale.sig && sigOf(stream) !== stale.sig) stale.sig = null;
  }
  function freshStream() { return stale.sig ? [] : ((ctx.input('live') || {}).stream || []); }
  function freshFiles(port) { return ((ctx.input(port) || {}).files || []).filter(function (f) { return !stale.files[f.id || f.name]; }); }
  function item(run, file) {
    var k = run + '|' + file;
    if (!items[k]) {
      if (!names[k]) { counter += 1; names[k] = counter; keep(); }
      items[k] = { key: k, run: run, file: file, n: names[k], pieces: null, got: 0, parts: 0, blob: null, url: null, prompt: '', seed: null, row: null, fresh: true };
      order.push(items[k]);
    }
    return items[k];
  }
  function readStream() {
    var run = runId(), stream = freshStream();
    if (fed.run !== run) { fed = { run: run, n: 0, id: null }; gen = { made: 0, of: 0, dl: null }; }
    var from = fed.n && stream.length >= fed.n && stream[fed.n - 1] && stream[fed.n - 1].id === fed.id && fed.id != null ? fed.n : 0;
    if (!from) gen = { made: 0, of: 0, dl: null };
    for (var k = from; k < stream.length; k++) {
      var s = stream[k], d = s.data || {};
      if (s.channel === 'generate') { gen.made = Math.max(gen.made, +d.n || 0); gen.of = Math.max(gen.of, +d.of || 0); }
      else if (s.channel === 'download') gen.dl = d;
      else if (s.channel === 'step') gen.step = d;
      else if (s.channel === 'clip' && d.file && typeof d.b64 === 'string') {
        var it = item(run, base(d.file));
        gen.of = Math.max(gen.of, +d.of || 0);
        if (it.blob) continue;
        if (d.part === 0) { it.i = d.i; it.seed = d.seed != null ? d.seed : it.seed; it.prompt = d.prompt || it.prompt; it.bytes = d.bytes; it.label = d.label; }
        if (!it.pieces || it.parts !== d.parts) { it.pieces = new Array(d.parts); it.parts = d.parts; it.got = 0; }
        if (!it.pieces[d.part]) { it.pieces[d.part] = d.b64; it.got++; }
        if (it.got === it.parts) assemble(it);
      }
    }
    fed.n = stream.length; fed.id = stream.length ? stream[stream.length - 1].id : null;
  }
  function assemble(it) {
    try {
      var bins = it.pieces.map(function (b) { var s = atob(b), u = new Uint8Array(s.length); for (var j = 0; j < s.length; j++) u[j] = s.charCodeAt(j); return u; });
      setBlob(it, new Blob(bins, { type: 'video/mp4' }));
    } catch (e) { it.pieces = null; it.got = 0; }
  }
  function setBlob(it, blob) { it.blob = blob; it.pieces = null; it.url = URL.createObjectURL(blob); it.bytes = it.bytes || blob.size; }
  function readFiles() {
    var run = runId();
    freshFiles('videos').forEach(function (f) {
      if (!/\.(mp4|webm|mov|m4v)$/i.test(f.name)) return;
      var it = item(run, base(f.name));
      it.size = f.size;
      if (it.blob || it.fetching) return;
      it.fetching = true;                                           // a copy in the browser, so it stays after this run
      ctx.files.buffer(f).then(function (buf) { if (!it.blob) setBlob(it, new Blob([buf], { type: 'video/mp4' })); it.fetching = false; layout(); }, function () { it.fetching = false; it.failed = true; layout(); });
    });
    freshFiles('table').forEach(function (f) {
      if (!/\.csv$/i.test(f.name)) return;
      var k = f.id || f.name; if (csvRead[k]) return; csvRead[k] = 1;
      ctx.files.text(f).then(function (t) { ctx.parseCsv(t).forEach(function (r) { if (r.file) rowsBy[run + '|' + base(r.file)] = r; }); layout(); }, function () {});
    });
    order.forEach(function (it) { var r = rowsBy[it.key]; if (r) { it.row = r; if (!it.prompt) it.prompt = r.prompt || ''; if (it.seed == null) it.seed = r.seed; } });
  }

  // ---------------------------------------------------------------- cards
  function shown() { return order.filter(function (it) { return !hidden[it.key]; }).sort(function (a, b) { return b.n - a.n; }); }
  function fmtS(x) { x = +x; return x ? (x < 10 ? x.toFixed(1) : Math.round(x)) + ' s' : ''; }
  function modelName(r) { return r && r.model ? String(r.model).split('/').pop().replace(/-Diffusers$/, '') : ''; }
  function meta(it) {
    var r = it.row || {};
    return [it.seed != null && it.seed !== '' ? 'seed ' + it.seed : '', fmtS(r.seconds), modelName(r)].filter(Boolean).join(' ' + DOT + ' ');
  }
  function fileName(it) { return 'Video_' + it.n + (it.seed != null && it.seed !== '' ? '_seed' + it.seed : '') + '.mp4'; }
  function card(it) {
    if (cards[it.key]) return cards[it.key];
    var c = document.createElement('div'); c.className = 'vg-c'; c.tabIndex = 0;
    c.innerHTML = '<div class="vg-m"><video muted loop playsinline preload="metadata"></video><span class="pl">' + PLAY + '</span><span class="vg-tag"></span><span class="vg-new">NEW</span></div>'
      + '<div class="vg-b"><div class="vg-p"></div><div class="vg-row"><span class="vg-meta"></span>'
      + '<button class="vg-ic info" type="button" title="What made it">' + INFO + '</button>'
      + '<button class="vg-ic dl" type="button" title="Download the MP4">' + DL + '</button>'
      + '<button class="vg-ic del" type="button" title="Delete this video (Del)">' + TRASH + '</button></div><div class="vg-det"></div></div>';
    var m = c.querySelector('.vg-m'), v = m.querySelector('video');
    m.addEventListener('mouseenter', function () { if (!it.url) return; v.play().then(function () { m.classList.add('playing'); }).catch(function () {}); });
    m.addEventListener('mouseleave', function () { v.pause(); m.classList.remove('playing'); });
    m.addEventListener('click', function () { if (it.url) open(it); });
    c.querySelector('.info').onclick = function () { var on = c.classList.toggle('open'); this.classList.toggle('on', on); details(it); };
    c.querySelector('.dl').onclick = function () { download(it); };
    c.querySelector('.del').onclick = function () { remove(it); };
    c.addEventListener('keydown', function (e) {
      if (e.target !== c) return;
      if (e.key === 'Enter' || e.key === ' ') { if (it.url) open(it); e.preventDefault(); }
      else if (e.key === 'Delete' || e.key === 'Backspace') { remove(it); e.preventDefault(); }
    });
    c.addEventListener('mouseenter', function () { if (it.fresh) { it.fresh = false; paint(it); } });
    cards[it.key] = c; return c;
  }
  function paint(it) {
    var c = card(it), m = c.querySelector('.vg-m'), v = m.querySelector('video');
    if (it.url && v.getAttribute('src') !== it.url + '#t=0.5') v.src = it.url + '#t=0.5';
    var recv = m.querySelector('.vg-recv');
    if (!it.url) {
      if (!recv) { recv = document.createElement('div'); recv.className = 'vg-recv'; recv.innerHTML = '<div class="sp"></div><b></b><span></span><div class="bar"><i></i></div>'; m.appendChild(recv); }
      recv.querySelector('b').textContent = it.failed ? 'Could not load this video' : 'Video ' + it.n + ' is arriving' + ELL;
      recv.querySelector('span').textContent = it.parts ? Math.round(100 * it.got / it.parts) + '%' : '';
      recv.querySelector('.bar i').style.width = it.parts ? (100 * it.got / it.parts) + '%' : '15%';
      recv.querySelector('.sp').style.display = it.failed ? 'none' : '';
    } else if (recv) recv.remove();
    m.querySelector('.vg-tag').textContent = 'Video ' + it.n + (it.row && it.row.seconds ? ' ' + DOT + ' ' + fmtS(it.row.seconds) : '');
    m.querySelector('.vg-new').style.display = it.fresh && it.url ? '' : 'none';
    c.querySelector('.vg-p').textContent = it.prompt || it.file;
    c.querySelector('.vg-p').title = it.prompt || '';
    c.querySelector('.vg-meta').textContent = meta(it);
    c.querySelector('.dl').disabled = !it.blob;
    if (c.classList.contains('open')) details(it);
  }
  function details(it) {
    var r = it.row || {}, d = cards[it.key].querySelector('.vg-det');
    var kv = [['Model', modelName(r)], ['Seed', it.seed], ['Length', fmtS(r.seconds)], ['Size', r.width ? r.width + TIMES + r.height + ', ' + r.fps + ' fps' : ''], ['Steps', r.steps],
      ['Guidance', r.guidance], ['Sound', r.sound], ['Made in', r.made_in_s ? Math.round(+r.made_in_s) + ' s' : ''], ['File', it.bytes ? (it.bytes / 1048576).toFixed(1) + ' MB' : ''],
      ['Ran on', r.device], ['Licence', r.licence], ['Run', it.run !== 'files' ? '#' + it.run : '']].filter(function (x) { return x[1] !== undefined && x[1] !== null && x[1] !== ''; });
    d.innerHTML = '<dl><div class="pp"><dt>Prompt</dt><dd></dd></div>' + kv.map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + String(x[1]).replace(/[&<>"]/g, function (ch) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]; }) + '</dd></div>'; }).join('') + '</dl>';
    d.querySelector('.pp dd').textContent = it.prompt || '';
  }
  var phEl = null;
  function placeholder() {                                          // the video being made now (one card, reused)
    var active = ctx.run && ctx.run.active;
    if (!active) return null;
    var cur = order.filter(function (it) { return it.run === runId(); }).length, of = gen.of;
    if (of && cur >= of) return null;
    var c = phEl || (phEl = document.createElement('div')); c.className = 'vg-c';
    var title = gen.dl && !gen.made && gen.dl.of_gb && gen.dl.gb < gen.dl.of_gb ? 'Downloading the model' + ELL : 'Filming video ' + (cur + 1) + (of ? ' of ' + of : '') + ELL;
    var sub = gen.dl && !gen.made && gen.dl.of_gb && gen.dl.gb < gen.dl.of_gb ? gen.dl.gb + ' of ' + gen.dl.of_gb + ' GB' : (gen.step ? 'step ' + gen.step.step + ' of ' + gen.step.steps + (gen.step.left ? ', about ' + gen.step.left + ' left' : '') : ctx.run.note ? String(ctx.run.note) : 'it appears here as soon as it is made');
    if (!c.firstChild) c.innerHTML = '<div class="vg-m"><div class="vg-recv vg-make"><div class="sp"></div><b></b><span></span></div></div><div class="vg-b"><div class="vg-p"></div><div class="vg-row"><span class="vg-meta"></span></div></div>';
    c.querySelector('.vg-meta').textContent = 'Run #' + ctx.run.id;
    c.querySelector('b').textContent = title; c.querySelector('.vg-recv span').textContent = sub;
    var any = order.filter(function (it) { return it.run === runId(); })[0];
    c.querySelector('.vg-p').textContent = any ? any.prompt : '';
    return c;
  }
  function layout() {
    var vis = shown(), ph = placeholder();
    var kids = (ph ? [ph] : []).concat(vis.map(card));
    var now = Array.prototype.slice.call(grid.children);         // touch the grid only when its cards change: moving a playing video stops it
    if (now.length !== kids.length || kids.some(function (k, i) { return now[i] !== k; })) grid.replaceChildren.apply(grid, kids);
    vis.forEach(paint);
    if (!kids.length) { var e = document.createElement('div'); e.className = 'vg-empty'; e.textContent = order.length ? 'You deleted every video. Make new ones in the Video Studio.' : 'No videos yet: describe a scene in the Video Studio and press Make the videos. Each one appears here as soon as it is made.'; grid.appendChild(e); }
    var ready = vis.filter(function (it) { return it.blob; }).length;
    $('.vg-sum').textContent = vis.length ? vis.length + ' video' + (vis.length > 1 ? 's' : '') + (ready < vis.length ? ' ' + DOT + ' ' + (vis.length - ready) + ' arriving' : '') + ' ' + DOT + ' kept while this page is open' : '';
    $('.vg-all').disabled = !ready;
    if (lbList.length && cur >= 0) lbInfo();
  }
  function load() { theme(); checkStale(); readStream(); readFiles(); layout(); }

  // ---------------------------------------------------------------- delete, download, save all
  var undoT = 0;
  function remove(it) {
    if (cur >= 0 && lbList[cur] === it) { var nx = lbList.length > 1 ? cur : -1; hidden[it.key] = 1; keep(); lbList = shown().filter(function (x) { return x.url; }); if (nx >= 0 && lbList.length) show(Math.min(nx, lbList.length - 1)); else close(); }
    else { hidden[it.key] = 1; keep(); }
    var v = cards[it.key] && cards[it.key].querySelector('video'); if (v) v.pause();
    layout();
    var u = $('.vg-undo');
    u.querySelector('span').textContent = 'Video ' + it.n + ' deleted';
    u.querySelector('button').onclick = function () { delete hidden[it.key]; keep(); layout(); u.classList.remove('on'); };
    u.classList.add('on'); clearTimeout(undoT); undoT = setTimeout(function () { u.classList.remove('on'); }, 7000);
  }
  function download(it) { if (it.blob) ctx.save(fileName(it), it.blob); }
  function csvCell(v) { v = v == null ? '' : String(v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }
  $('.vg-all').onclick = function () {
    var vis = shown().filter(function (it) { return it.blob; }); if (!vis.length) return;
    var files = vis.map(function (it) { return { name: fileName(it), blob: it.blob }; });
    var lines = ['file,video,seed,seconds,prompt,model,made_in_s,run'];
    vis.forEach(function (it) { var r = it.row || {}; lines.push([fileName(it), it.n, it.seed, r.seconds || '', it.prompt || '', r.model || '', r.made_in_s || '', it.run].map(csvCell).join(',')); });
    files.push({ name: 'videos.csv', blob: new Blob([lines.join('\n') + '\n'], { type: 'text/csv' }) });
    var b = this, t = b.innerHTML; b.disabled = true; b.textContent = 'Gathering' + ELL;
    var done = function () { b.innerHTML = t; b.disabled = false; };
    (ctx.saveFiles ? ctx.saveFiles(files, vis.length + ' video' + (vis.length > 1 ? 's' : '')) : Promise.reject(new Error('this EsaSim version cannot save several files at once'))).then(done).catch(function (e) { done(); ctx.status && ctx.status('Could not gather the videos: ' + e.message); });
  };

  // ---------------------------------------------------------------- the large player
  var lbList = [], cur = -1;
  function open(it) { lbList = shown().filter(function (x) { return x.url; }); show(lbList.indexOf(it)); }
  function show(k) {
    if (!lbList.length || k < 0) return close();
    cur = (k + lbList.length) % lbList.length;
    var it = lbList[cur]; it.fresh = false;
    lb.classList.add('on');
    if (lbv.getAttribute('src') !== it.url) lbv.src = it.url;
    lbv.muted = false; lbv.volume = (p.volume == null ? 80 : +p.volume) / 100;
    lbv.play().catch(function () {});
    lbInfo(); meter();
  }
  function lbInfo() {
    var it = lbList[cur]; if (!it) return;
    lb.querySelector('.vg-k').textContent = (cur + 1) + ' / ' + lbList.length;
    lb.querySelector('.pp').textContent = 'Video ' + it.n + ': ' + (it.prompt || it.file);
    var r = it.row || {};
    lb.querySelector('.mm').textContent = [meta(it), r.width ? r.width + TIMES + r.height : '', r.made_in_s ? 'made in ' + Math.round(+r.made_in_s) + ' s' : ''].filter(Boolean).join(' ' + DOT + ' ');
    var one = lbList.length > 1; lb.querySelector('.vg-pv').style.visibility = one ? '' : 'hidden'; lb.querySelector('.vg-nx').style.visibility = one ? '' : 'hidden';
  }
  function close() { lb.classList.remove('on'); lbv.pause(); var it = lbList[cur]; cur = -1; layout(); if (it && cards[it.key]) try { cards[it.key].focus(); } catch (e) {} }
  lb.querySelector('.vg-x').onclick = close;
  lb.querySelector('.vg-pv').onclick = function () { show(cur - 1); };
  lb.querySelector('.vg-nx').onclick = function () { show(cur + 1); };
  lb.querySelector('.ldl').onclick = function () { if (lbList[cur]) download(lbList[cur]); };
  lb.querySelector('.ldel').onclick = function () { if (lbList[cur]) remove(lbList[cur]); };
  function onKey(e) {
    if (cur < 0 || !lb.classList.contains('on')) return;
    var k = e.key;
    if (k === 'ArrowRight') show(cur + 1);
    else if (k === 'ArrowLeft') show(cur - 1);
    else if (k === 'Escape') close();
    else if (k === 'Delete' || k === 'Backspace') remove(lbList[cur]);
    else if (k === ' ') { if (lbv.paused) lbv.play().catch(function () {}); else lbv.pause(); }
    else return;
    e.preventDefault();
  }
  document.addEventListener('keydown', onKey);

  // ---------------------------------------------------------------- levels of the large player for the Studio's rings
  var actx = null, an = null, src = null, fbuf = null, meterT = 0;
  function meter() {
    if (!ctx.peer) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      if (!an) { an = actx.createAnalyser(); an.fftSize = 1024; an.smoothingTimeConstant = 0.55; an.connect(actx.destination); fbuf = new Uint8Array(an.frequencyBinCount); }
      if (!src) { src = actx.createMediaElementSource(lbv); src.connect(an); }
      if (actx.state === 'suspended') actx.resume();
    } catch (e) { return; }
    if (meterT) return;
    meterT = setInterval(function () {
      if (!alive || cur < 0 || lbv.paused) { clearInterval(meterT); meterT = 0; try { ctx.peer('ttm-level', { stop: true }); } catch (e) {} return; }
      an.getByteFrequencyData(fbuf);
      var n = fbuf.length, hz = actx.sampleRate / 2 / n;
      var band = function (lo, hi) { var a = Math.max(1, Math.floor(lo / hz)), b = Math.min(n - 1, Math.ceil(hi / hz)), s = 0; for (var i = a; i <= b; i++) s += fbuf[i]; return s / Math.max(1, b - a + 1) / 255; };
      var bs = [band(40, 250), band(250, 2500), band(2500, 9000)], l = bs[0] * 0.45 + bs[1] * 0.4 + bs[2] * 0.15;
      if (l < 0.01) { var t = performance.now() / 1000; bs = [0.12 + 0.06 * Math.sin(t * 2.1), 0.1 + 0.05 * Math.sin(t * 3.3), 0.08]; l = 0.12; }   // a silent video: a gentle breath
      try { ctx.peer('ttm-level', { b: bs, l: l }); } catch (e) {}
    }, 50);
  }
  lbv.addEventListener('play', meter);

  function theme() { root.classList.toggle('dk', ctx.theme === 'dark'); }
  ctx.on('update', load);
  ctx.on('run', load);
  try { ctx.on('theme', theme); } catch (e) {}
  timers.push(setInterval(theme, 1500));
  timers.push(setInterval(function () { if (ctx.run && ctx.run.active) layout(); }, 3000));
  window.__videoGallery = { dispose: function () {
    alive = false; timers.forEach(clearInterval); if (meterT) clearInterval(meterT); document.removeEventListener('keydown', onKey);
    try { lbv.pause(); } catch (e) {}
    try { if (root && root.parentNode) root.parentNode.removeChild(root); } catch (e) {}
  } };
  load();
}
