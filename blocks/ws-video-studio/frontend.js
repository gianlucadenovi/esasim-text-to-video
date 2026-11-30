// ── EsaSim block ──────────────────────────────────────────────────────
// Video Studio (ws-video-studio) · version 8 · view, JavaScript: function render(ctx)
// Three steps to short videos: what happens, the look (style, camera, light), the cut (length, format, how many); a gear for the model and GPU; Make starts a run and follows it with wavy rings
// Workspace: Gianluca De Novi's workspace · Author: Gianluca De Novi
// Saved: 2026-11-30
//
// Inputs   ctx.input("id") gives { files, stream }; ctx.rows("id"), ctx.json("id"), ctx.text("id")
//   status      Live telemetry            Live progress · several · optional
// Settings ctx.params.key
//   gen_node    text      Text to video node id = "gen"
// EsaSim rewrites these lines from the block's definition each time it is saved: change the definition, not them.
// ── end of EsaSim block header ────────────────────────────────────────

/* Video Studio: three steps to a set of short videos, on a sunrise sky (coral, gold, teal, mist). A gear opens the model and
 * where it runs; 1 what happens, 2 the look (style, camera, light), 3 the cut (length, format, how many), then Make:
 * a run with those settings for that run only, followed on a run screen with wavy rings around the logo.
 * The view stays as it is when a run starts (keepAcrossRuns). Only ASCII in this file: special characters are HTML
 * entities or String.fromCharCode. */
function render(ctx) {
  var GEN = ctx.params.gen_node || 'gen';
  var U = function (n) { return String.fromCharCode(n); }, DOT = U(183), ELL = U(8230), TIMES = U(215);
  try { if (ctx.keepAcrossRuns) ctx.keepAcrossRuns(); } catch (e) {}
  try { if (window.__videoStudio) window.__videoStudio.dispose(); } catch (e) {}
  var timers = [], alive = true;

  // ---------- catalogues
  function opt(a, b, c, d) { return [a, b, c, d].filter(function (x) { return x; }).join(' ' + DOT + ' '); }
  var MODELS = [
    { id: opt('Wan 2.1', '1.3B', '480p (small, GPU 8 GB)'), name: 'Wan 2.1', size: '1.3B', tag: 'Small and quick', note: 'Runs whole on an 8 GB GPU: the quickest way to try an idea.', hw: 'GPU 8 GB', lic: 'Apache-2.0', w: 832, h: 480, fps: 16, parts: [[1.42, 0.97], [5.68, 0.98]], rest: 0.13 },
    { id: opt('Kandinsky 5.0 Video Lite', '2B', '16 steps, 5 or 10 s (GPU 12 GB)'), name: 'Kandinsky 5.0 Lite', size: '2B', tag: 'Fast, 16 steps', note: 'Distilled: few steps, 5 or 10 seconds.', hw: 'GPU 12 GB (8 GB slowly)', lic: 'MIT', w: 768, h: 512, fps: 24, parts: [[2.0, 0.97], [8.3, 0.97], [0.123, 0.97]], rest: 0.25 },
    { id: opt('Wan 2.2 TI2V', '5B', '720p (default, GPU 24 GB)'), name: 'Wan 2.2 TI2V', size: '5B', tag: 'Sharp 720p', note: 'Detailed 720p video; on an 8 GB GPU a video takes the best part of an hour.', hw: 'GPU 24 GB (8 GB very slowly)', lic: 'Apache-2.0', w: 1280, h: 704, fps: 24, parts: [[5.0, 0.97], [5.68, 0.98]], rest: 0.7 },
    { id: opt('HunyuanVideo 1.5', '8.3B', '480p (GPU 14 GB, licence)'), name: 'HunyuanVideo 1.5', size: '8.3B', tag: 'Rich motion', note: 'Tencent Hunyuan Community licence: not for the EU, the UK or South Korea.', hw: 'GPU 14 GB and more', lic: 'Tencent Hunyuan Community', w: 848, h: 480, fps: 24, parts: [[8.3, 0.97], [8.3, 0.97], [0.22, 0.97]], rest: 0.3 },
    { id: opt('LTX-2.3', '19B', 'with sound', '768x512 (GPU 80 GB, licence)'), name: 'LTX-2.3', size: '19B', tag: 'With sound', note: 'Makes the sound too. A cloud GPU with 80 GB.', hw: 'GPU 80 GB', lic: 'LTX-2 Community', w: 768, h: 512, fps: 24, sound: true, parts: [[19, 0.98], [12.2, 0.97]], rest: 1.0 },
    { id: opt('Wan 2.2 T2V', 'A14B', '720p (GPU 80 GB)'), name: 'Wan 2.2 A14B', size: '27B', tag: 'Best Wan', note: 'The best open Wan model, for a cloud GPU with 80 GB.', hw: 'GPU 80 GB', lic: 'Apache-2.0', w: 1280, h: 720, fps: 16, parts: [[14, 0.98], [14, 0.98], [5.68, 0.98]], rest: 0.13 },
    { id: opt('LTX-2.5', '19B', 'with sound', '960x544 (best, GPU 80 GB, token, licence)'), name: 'LTX-2.5', size: '19B', tag: 'The best, with sound', note: 'Gated: needs a Hugging Face token in your profile. A cloud GPU with 80 GB.', hw: 'GPU 80 GB', lic: 'LTX-2 Community', w: 960, h: 544, fps: 24, sound: true, parts: [[19, 0.98], [12.2, 0.97]], rest: 1.0 },
    { id: 'MiniMaxAI/MiniMax-H3', other: true, name: 'MiniMax-H3', size: '33B', tag: 'With stereo sound, cloud only', note: 'MiniMax\'s open model: video with stereo sound at 768p. Needs a cloud GPU with 80 GB and about 100 GB of memory. Read its licence first: it may not cover your country.', hw: 'GPU 80 GB, 96 GB RAM', lic: 'MiniMax H3 Community', w: 1344, h: 768, fps: 24, sound: true, parts: [[30, 0.98], [3, 0.97]], rest: 1.0 }
  ];
  var BY = {}; MODELS.forEach(function (m) { BY[m.id] = m; });
  var STYLES = [['Cinematic', 'cinematic, film look, shallow depth of field'], ['Photoreal', 'photorealistic, natural detail'], ['Documentary', 'documentary footage, natural light'],
    ['Anime', 'anime style, hand-drawn animation'], ['3D animation', '3D animated film style, soft shading'], ['Claymation', 'claymation, stop-motion clay figures'],
    ['Watercolor', 'watercolor painting in motion'], ['Black and white film', 'black and white 1940s film, film grain'], ['Vintage VHS', '1990s VHS home video, scan lines'],
    ['Slow motion', 'slow motion'], ['Timelapse', 'timelapse'], ['Macro', 'macro close-up']];
  var CAMERA = [['Any', ''], ['Static', 'static camera'], ['Push in', 'slow push-in toward the subject'], ['Tracking', 'the camera tracking alongside the subject'],
    ['Orbit', 'the camera slowly orbiting the subject'], ['Drone', 'aerial drone shot from above'], ['Handheld', 'handheld camera, slight shake'], ['Low angle', 'low-angle shot']];
  var LIGHT = [['Any', ''], ['Golden hour', 'warm golden-hour light'], ['Blue hour', 'soft blue-hour twilight'], ['Neon night', 'neon-lit night, reflections on wet streets'],
    ['Overcast', 'soft overcast light'], ['Studio', 'clean studio lighting'], ['Candlelight', 'warm candlelight']];
  var IDEAS = [
    ['Fox in the snow', 'A red fox trots through fresh snow in a birch forest at dawn, its breath steaming in the cold air'],
    ['City in the rain', 'A busy city street at night in the rain, people with umbrellas crossing, car lights streaking past'],
    ['Astronaut on Mars', 'An astronaut walks slowly across red Martian dunes towards a lander, dust drifting in the thin wind'],
    ['Ocean waves', 'Turquoise waves roll onto a white sand beach and wash back, foam sparkling in the sun'],
    ['Robot chef', 'A friendly robot chef flips pancakes in a cozy kitchen, flour floating in the air'],
    ['Paper boat', 'A paper boat sails down a rain-filled gutter past fallen autumn leaves'],
    ['Hot-air balloons', 'Dozens of colourful hot-air balloons rise over a valley of vineyards at sunrise'],
    ['Dragon and castle', 'A dragon glides over a medieval castle on a cliff, its wings catching the evening sun'],
    ['Coffee pour', 'Hot coffee pours into a white cup, cream swirling into slow spirals']
  ];
  var LENGTHS = [[0, 'Model\'s own'], [2, '2 s'], [3, '3 s'], [5, '5 s'], [8, '8 s'], [10, '10 s']];
  var FORMATS = [['Landscape', 'Wide, as the model was trained'], ['Portrait', 'Vertical, for phones'], ['Square', 'For posts and tiles']];
  var COUNTS = [1, 2, 3, 4, 6, 8];
  var ACCS = [['auto', 'Auto'], ['NVIDIA GPU', 'NVIDIA GPU'], ['CPU (hours per video)', 'CPU']];
  var QUALS = [['small (opens in the dashboard)', 'Small files'], ['high (larger files)', 'High quality']];
  // quantization: the values the Text to video block takes, and the size of the model at each (estimates: the run's log
  // gives the measured sizes). A model part: [billions of parameters, share of them in Linear layers (what is quantized)].
  var QV = { original: "Original (the model's own precision)", dyn8: '8-bit dynamic (weights and activations)', w8: '8-bit weights', w4: '4-bit weights (NVIDIA GPU)' };
  var QUANTS = [['original', 'Original'], ['dyn8', '8-bit dynamic'], ['w8', '8-bit weights'], ['w4', '4-bit weights']];
  function qsize(m, mode, bytes) {
    var gb = (m.rest || 0) * bytes;
    (m.parts || []).forEach(function (p) {
      var lin = p[0] * p[1];
      gb += mode === 'original' ? p[0] * bytes : (mode === 'w4' ? lin * 0.56 : lin * 1.03) + (p[0] - lin) * bytes;
    });
    return gb;
  }
  function gbs(x) { return (x < 1 ? Math.round(x * 100) / 100 : Math.round(x * 10) / 10) + ' GB'; }

  // ---------- state
  var defaults = { text: '', model: MODELS[0].id, styles: ['Cinematic'], camera: 'Any', light: 'Any', seconds: 0, format: 'Landscape', count: 2,
    seed: 1, steps: 0, guidance: 0, negative: '', accelerator: 'auto', quality: QUALS[0][0], quant: 'original' };
  var saved = (ctx.state && ctx.state.settings) || {};
  var st = Object.assign({}, defaults, saved);
  if (!BY[st.model]) st.model = MODELS[0].id;
  if (!Array.isArray(st.styles)) st.styles = [];
  if (!QV[st.quant]) st.quant = 'original';
  var page = (ctx.state && ctx.state.page) || 1, gear = false, busy = false, lastRun = (ctx.state && ctx.state.lastRun) || null;
  function persist(sync) { if (ctx.saveState) ctx.saveState({ settings: st, page: page, lastRun: lastRun }, !!sync); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function pick(list, k) { for (var i = 0; i < list.length; i++) if (list[i][0] === k) return list[i]; return list[0]; }

  // ---------- look
  var FONT = 'system-ui,-apple-system,"Segoe UI",Roboto,sans-serif';
  var GEAR = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>';
  var ARROW = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var BACK = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';
  var FILM = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M7 5v14M17 5v14M3 9.5h4M3 14.5h4M17 9.5h4M17 14.5h4"/></svg>';
  var SHADOW = 'text-shadow:0 1px 14px rgba(35,25,90,.38)';
  var css = '<style>'
    + '.vs{position:relative;display:flex;flex-direction:column;height:100%;min-height:560px;overflow:hidden;color:#fff;border-radius:14px;'
    + 'font:14px/1.45 ' + FONT + ';box-sizing:border-box;'
    + 'background:radial-gradient(38% 26% at 64% 24%,rgba(255,236,250,.95) 0%,rgba(255,236,250,0) 72%),'
    + 'radial-gradient(30% 22% at 98% 36%,#ffd9c6 0%,rgba(255,217,198,0) 72%),'
    + 'radial-gradient(42% 30% at 4% 70%,#17183c 0%,rgba(23,24,60,0) 75%),'
    + 'radial-gradient(48% 30% at 26% 96%,#1d6aa3 0%,rgba(29,106,163,0) 75%),'
    + 'radial-gradient(46% 34% at 88% 88%,#c4a6da 0%,rgba(196,166,218,0) 75%),'
    + 'radial-gradient(44% 26% at 70% 52%,#d68fcf 0%,rgba(214,143,207,0) 75%),'
    + 'linear-gradient(180deg,#4b73ec 0%,#8f86ef 17%,#e2a3d8 34%,#b47fd2 50%,#5a4ea6 66%,#3a64a4 84%,#8c85c4 100%)}'
    + '.vs *{box-sizing:border-box}'
    + '.vs-logo{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);height:min(34vh,180px);width:auto;opacity:.14;pointer-events:none;z-index:0;display:none}'
    + '.vs-ring{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0}'
    + '.vs-top{position:relative;z-index:2;display:flex;align-items:center;gap:10px;padding:14px 16px 0;min-height:58px}'
    + '.vs-gear{width:40px;height:40px;border-radius:12px;border:1px solid rgba(255,255,255,.55);background:rgba(255,255,255,.22);color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(8px);transition:transform .25s,background .2s}'
    + '.vs-gear:hover{background:rgba(255,255,255,.36)}.vs-gear.on{transform:rotate(60deg)}'
    + '.vs-model{display:flex;flex-direction:column;min-width:0;cursor:pointer;' + SHADOW + '}.vs-model b{font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    + '.vs-model span{font-size:11.5px;opacity:.95;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    + '.vs-dots{margin-left:auto;display:flex;gap:6px;align-items:center}.vs-dot{width:8px;height:8px;border-radius:50%;background:rgba(255,255,255,.5);transition:all .3s}.vs-dot.on{width:22px;border-radius:4px;background:#fff}'
    + '.vs-badge{font-size:11.5px;background:rgba(35,25,90,.3);border-radius:999px;padding:3px 10px;cursor:pointer;white-space:nowrap}'
    + '.vs-page{position:relative;z-index:1;flex:1;display:none;flex-direction:column;padding:0 22px 22px;min-height:0;overflow:auto;animation:vs-in .35s ease}.vs-page.on{display:flex}'
    + '@keyframes vs-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}'
    + '.vs-hero{display:flex;flex-direction:column;justify-content:center;align-items:flex-start;padding:22px 4px 14px}.vs-hero.grow{flex:1;min-height:140px}'
    + '.vs-kicker{font-size:12px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.95);' + SHADOW + '}'
    + '.vs-q{font-size:clamp(26px,4.2vw,40px);font-weight:800;letter-spacing:-.03em;line-height:1.1;margin:6px 0 0;text-shadow:0 2px 26px rgba(35,25,90,.4)}'
    + '.vs-qs{color:#fff;margin-top:8px;font-size:14px;max-width:620px;' + SHADOW + '}'
    + '.vs-bottom{display:flex;flex-direction:column;gap:12px}'
    + '.vs-glass{background:rgba(255,255,255,.82);border:1px solid rgba(255,255,255,.95);border-radius:18px;box-shadow:0 16px 46px rgba(40,30,110,.3),0 2px 8px rgba(40,30,110,.14);backdrop-filter:blur(14px);color:#221d45}'
    + '.vs-box{display:flex;align-items:flex-end;gap:10px;padding:10px 10px 10px 16px}'
    + '.vs-box textarea{flex:1;border:0;outline:0;background:transparent;resize:none;font:16px/1.5 ' + FONT + ';color:#1d1940;min-height:52px;max-height:200px;padding:6px 0}'
    + '.vs-box textarea::placeholder{color:#7d78a3}'
    + '.vs-count{font-size:11.5px;color:#7d78a3;align-self:center;white-space:nowrap}'
    + '.vs-send{width:46px;height:46px;border-radius:50%;border:0;cursor:pointer;color:#fff;flex-shrink:0;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#5b6cf0,#d070b8);box-shadow:0 6px 18px rgba(91,108,240,.35);transition:transform .15s,opacity .2s}'
    + '.vs-send:hover{transform:translateX(2px)}.vs-send:disabled{opacity:.4;cursor:default;transform:none}'
    + '.vs-chips{display:flex;flex-wrap:wrap;gap:7px}'
    + '.vs-chip{font:600 12.5px ' + FONT + ';border:1px solid rgba(255,255,255,.92);background:rgba(255,255,255,.58);color:#221d45;border-radius:999px;padding:6px 13px;cursor:pointer;transition:background .15s,transform .15s}'
    + '.vs-chip:hover{background:#fff;transform:translateY(-1px)}.vs-chip.on{background:#221d45;color:#fff;border-color:#221d45}'
    + '.vs-glass .vs-chip{background:#fff;border-color:#e1def3}.vs-glass .vs-chip:hover{border-color:#a9a3ec}.vs-glass .vs-chip.on{background:linear-gradient(135deg,#5b6cf0,#d070b8);border-color:transparent;color:#fff}'
    + '.vs-card{padding:14px 16px;display:flex;flex-direction:column;gap:10px}'
    + '.vs-lab{font-size:11.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#5d5885;display:flex;justify-content:space-between;gap:8px;align-items:center}'
    + '.vs-seg{display:inline-flex;flex-wrap:wrap;background:#eeedf9;border-radius:12px;padding:3px;gap:3px}.vs-seg button{border:0;background:transparent;border-radius:9px;padding:7px 13px;font:600 12.5px ' + FONT + ';color:#4a4570;cursor:pointer}'
    + '.vs-seg button.on{background:#fff;color:#1d1940;box-shadow:0 1px 4px rgba(20,60,70,.16)}.vs-seg button small{display:block;font-weight:500;font-size:10.5px;color:#7d78a3}'
    + '.vs-row{display:flex;flex-wrap:wrap;gap:16px 22px;align-items:flex-start}'
    + '.vs-f{display:flex;flex-direction:column;gap:6px}.vs-f>span{font-size:11.5px;font-weight:700;color:#5d5885}'
    + '.vs input[type=number],.vs input[type=text],.vs select{padding:8px 10px;border-radius:10px;border:1px solid #dcd8f0;background:#fff;color:#1d1940;font:inherit}'
    + '.vs-hint{font-size:12px;color:#5d5885}'
    + '.vs-qseg{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));width:100%}.vs-qseg button{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:7px 6px}.vs-qseg button small{display:block;font-size:10px;font-weight:500;opacity:.8;margin-top:1px}'
    + '.vs-read{font-size:12.5px;color:#3a3566;background:#f3f1fc;border-radius:10px;padding:8px 12px;line-height:1.45}.vs-read b{color:#4a3fb8}'
    + '.vs-hint-w{font-size:12.5px;color:#221d45;background:rgba(255,255,255,.78);border:1px solid rgba(255,255,255,.95);border-radius:999px;padding:6px 14px;align-self:flex-start}'
    + '.vs-nav{display:flex;align-items:center;gap:10px;margin-top:4px;flex-wrap:wrap}'
    + '.vs-back{display:flex;align-items:center;gap:6px;border:1px solid rgba(255,255,255,.95);background:rgba(255,255,255,.65);color:#221d45;font:600 13px ' + FONT + ';padding:9px 14px;border-radius:999px;cursor:pointer}.vs-back:hover{background:#fff}'
    + '.vs-next{margin-left:auto;display:flex;align-items:center;gap:8px;border:0;cursor:pointer;color:#fff;font:700 15px ' + FONT + ';padding:12px 18px 12px 22px;border-radius:999px;background:linear-gradient(135deg,#5b6cf0,#d070b8);box-shadow:0 8px 22px rgba(80,70,200,.35)}'
    + '.vs-next:disabled{opacity:.45;cursor:default}'
    + '.vs-msg{padding:10px 14px;border-radius:12px;background:rgba(255,255,255,.94);color:#a02238;font-weight:600;font-size:13px}'
    + '.vs-prog{height:8px;background:rgba(18,41,45,.12);border-radius:8px;overflow:hidden;flex:1}.vs-prog>div{height:100%;width:0;border-radius:8px;background:linear-gradient(90deg,#5b6cf0,#a886e6,#d070b8);transition:width .4s}'
    + '.vs-pulse{width:14px;height:14px;border-radius:50%;background:#d070b8;animation:vs-pulse 1.6s infinite;flex-shrink:0}'
    + '@keyframes vs-pulse{0%{box-shadow:0 0 0 0 rgba(208,112,184,.6)}70%{box-shadow:0 0 0 12px rgba(208,112,184,0)}100%{box-shadow:0 0 0 0 rgba(208,112,184,0)}}'
    + '.vs-tags{display:flex;flex-wrap:wrap;gap:6px}.vs-tag{font-size:12px;padding:3px 10px;border-radius:999px;background:#ecebfb;color:#3d3488;font-weight:600}'
    + '.vs-ev{display:flex;flex-direction:column;gap:3px;max-height:120px;overflow:auto;font-size:12px;color:#4a4570}'
    + '.vs-veil{position:absolute;inset:0;background:rgba(15,40,45,.3);opacity:0;pointer-events:none;transition:opacity .25s;z-index:4}.vs-veil.on{opacity:1;pointer-events:auto}'
    + '.vs-drawer{position:absolute;top:0;left:0;bottom:0;width:min(460px,100%);z-index:5;transform:translateX(-104%);transition:transform .3s ease;background:rgba(255,255,255,.96);backdrop-filter:blur(18px);box-shadow:10px 0 40px rgba(10,40,50,.25);display:flex;flex-direction:column;color:#221d45}'
    + '.vs-drawer.on{transform:none}.vs-dh{display:flex;align-items:center;gap:10px;padding:16px 18px;border-bottom:1px solid #e4e1f3;font-weight:800;font-size:16px}'
    + '.vs-db{flex:1;overflow:auto;padding:16px 18px;display:flex;flex-direction:column;gap:16px}'
    + '.vs-m{display:flex;flex-direction:column;gap:2px;text-align:left;border:1.5px solid #e1def3;background:#fff;border-radius:12px;padding:10px 12px;cursor:pointer;font:inherit;color:#221d45}'
    + '.vs-m b{font-size:14px}.vs-m span{font-size:12px;color:#5d5885}.vs-m.on{border-color:#5b6cf0;background:linear-gradient(135deg,#eef0ff,#fbeefa)}'
    + '.vs-done{margin:12px 18px 18px;border:0;border-radius:12px;padding:12px;font:700 14px ' + FONT + ';color:#fff;cursor:pointer;background:linear-gradient(135deg,#5b6cf0,#d070b8)}'
    // dark mode: EsaSim's dark tones in the cards, a dusk version of the sky
    + '.vs.dk{background:radial-gradient(38% 26% at 64% 24%,rgba(150,110,170,.7) 0%,rgba(150,110,170,0) 72%),radial-gradient(30% 22% at 98% 36%,#7a5248 0%,rgba(122,82,72,0) 72%),radial-gradient(42% 30% at 4% 70%,#0b0c1f 0%,rgba(11,12,31,0) 75%),radial-gradient(48% 30% at 26% 96%,#0f3a5c 0%,rgba(15,58,92,0) 75%),radial-gradient(46% 34% at 88% 88%,#5a4a70 0%,rgba(90,74,112,0) 75%),linear-gradient(180deg,#1f3274 0%,#3e3a7a 17%,#6a4a72 34%,#523c70 50%,#272456 66%,#1b3256 84%,#3c3966 100%)}'
    + '.vs.dk .vs-glass,.vs.dk .vs-drawer{background:color-mix(in srgb,var(--panel,#1d1e26) 92%,transparent);border-color:rgba(170,160,255,.28);color:var(--ink,#e7e5ef);box-shadow:0 0 0 1px rgba(170,160,255,.12),0 0 34px rgba(150,130,255,.28),0 14px 44px rgba(0,0,0,.5)}'
    + '.vs.dk .vs-box textarea{color:var(--ink,#e7e5ef)}.vs.dk .vs-box textarea::placeholder,.vs.dk .vs-count,.vs.dk .vs-lab,.vs.dk .vs-hint,.vs.dk .vs-f>span,.vs.dk .vs-seg button small{color:var(--ink-3,#8d8a9e)}'
    + '.vs.dk .vs-chip,.vs.dk .vs-back,.vs.dk .vs-hint-w{background:color-mix(in srgb,var(--panel,#1d1e26) 80%,transparent);border-color:var(--line,#2e2f3a);color:var(--ink,#e7e5ef)}'
    + '.vs.dk .vs-glass .vs-chip{background:var(--panel-2,#252632)}.vs.dk .vs-chip:hover,.vs.dk .vs-back:hover{background:var(--panel-2,#252632)}.vs.dk .vs-chip.on,.vs.dk .vs-glass .vs-chip.on{background:linear-gradient(135deg,#5b6cf0,#d070b8);border-color:transparent;color:#fff}'
    + '.vs.dk .vs-m,.vs.dk input[type=number],.vs.dk input[type=text],.vs.dk select{background:var(--panel-2,#252632);border-color:var(--line,#2e2f3a);color:var(--ink,#e7e5ef)}'
    + '.vs.dk .vs-m span{color:var(--ink-3,#8d8a9e)}.vs.dk .vs-m.on{background:rgba(91,108,240,.22);border-color:#8090f5}'
    + '.vs.dk .vs-seg{background:var(--panel-2,#252632)}.vs.dk .vs-seg button{color:var(--ink-2,#b9b6c8)}.vs.dk .vs-seg button.on{background:linear-gradient(135deg,#5b6cf0,#d070b8);color:#fff;box-shadow:0 2px 10px rgba(0,0,0,.4)}.vs.dk .vs-seg button.on small{color:rgba(255,255,255,.85)}'
    + '.vs.dk .vs-tag{background:rgba(140,120,240,.22);color:#cdc4ff}.vs.dk .vs-ev{color:var(--ink-2,#b9b6c8)}.vs.dk .vs-read{background:var(--panel-2,#252632);color:var(--ink-2,#b9b6c8)}.vs.dk .vs-read b{color:#c4b8ff}'
    + '.vs.dk .vs-dh{border-bottom-color:var(--line,#2e2f3a)}.vs.dk .vs-msg{background:var(--panel,#1d1e26);color:#ff9fb0}.vs.dk .vs-prog{background:rgba(255,255,255,.12)}'
    + '.vs.dk [data-o="pct"]{color:var(--ink,#e7e5ef)!important}'
    + '</style>';

  ctx.el.innerHTML = css + '<div class="vs"><img class="vs-logo" data-o="logo" alt="">'
    + '<div class="vs-top"><button class="vs-gear" data-o="gear" title="Settings: model and where it runs">' + GEAR + '</button>'
    + '<div class="vs-model" data-o="mname" title="Change the model"><b></b><span></span></div>'
    + '<div class="vs-dots"><span class="vs-badge" data-o="badge" style="display:none"></span><i class="vs-dot" data-d="1"></i><i class="vs-dot" data-d="2"></i><i class="vs-dot" data-d="3"></i></div></div>'
    // step 1
    + '<section class="vs-page" data-p="1"><div class="vs-hero grow"><div class="vs-kicker">Step 1 &middot; the scene</div><h1 class="vs-q">What should happen?</h1>'
    + '<div class="vs-qs">Describe the subject and what it does, where it is. The look and the camera come next.</div></div>'
    + '<div class="vs-bottom"><div class="vs-glass vs-box"><textarea data-o="text" rows="2" placeholder="e.g. A paper boat sails down a rain-filled gutter past fallen leaves"></textarea><span class="vs-count" data-o="count"></span>'
    + '<button class="vs-send" data-o="go1" title="Next (Enter)">' + ARROW + '</button></div>'
    + '<div class="vs-chips" data-o="ideas"></div></div></section>'
    // step 2
    + '<section class="vs-page" data-p="2"><div class="vs-hero"><div class="vs-kicker">Step 2 &middot; the look</div><h1 class="vs-q">How should it look?</h1>'
    + '<div class="vs-qs">Pick any styles, a camera move and a light. They are added to your words.</div></div>'
    + '<div class="vs-bottom"><div class="vs-glass vs-card"><div class="vs-lab"><span>Style</span><span data-o="nstyles"></span></div><div class="vs-chips" data-o="styles"></div>'
    + '<div class="vs-lab"><span>Camera</span></div><div class="vs-chips" data-o="camera"></div>'
    + '<div class="vs-lab"><span>Light</span></div><div class="vs-chips" data-o="light"></div>'
    + '<div class="vs-read" data-o="reads"></div></div>'
    + '<div class="vs-nav"><button class="vs-back" data-back="1">' + BACK + 'Back</button><button class="vs-next" data-o="go2">Next' + ARROW + '</button></div></div></section>'
    // step 3
    + '<section class="vs-page" data-p="3"><div class="vs-hero"><div class="vs-kicker">Step 3 &middot; the cut</div><h1 class="vs-q">How long, how many?</h1>'
    + '<div class="vs-qs">Each video starts from its own seed: more videos, more versions of the same idea to choose from.</div></div>'
    + '<div class="vs-bottom"><div class="vs-glass vs-card"><div class="vs-row">'
    + '<div class="vs-f"><span>Length</span><div class="vs-seg" data-o="len"></div></div>'
    + '<div class="vs-f"><span>Videos</span><div class="vs-seg" data-o="cnt"></div></div></div>'
    + '<div class="vs-f"><span>Format</span><div class="vs-seg" data-o="fmt"></div></div>'
    + '<div class="vs-hint" data-o="cuthint"></div></div>'
    + '<div class="vs-msg" data-o="msg" style="display:none"></div>'
    + '<div class="vs-nav"><button class="vs-back" data-back="2">' + BACK + 'Back</button><span class="vs-hint-w" data-o="sum"></span>'
    + '<button class="vs-next" data-o="go3">' + FILM + 'Make the videos</button></div></div></section>'
    // run
    + '<section class="vs-page" data-p="run"><div class="vs-hero"><div class="vs-kicker" data-o="rkick">Starting</div><h1 class="vs-q" data-o="rphase">Filming' + ELL + '</h1>'
    + '<div class="vs-qs" data-o="rdetail"></div></div>'
    + '<div class="vs-bottom" style="flex:1;justify-content:flex-end">'
    + '<div class="vs-glass vs-card"><div style="display:flex;align-items:center;gap:10px"><div class="vs-pulse" data-o="pulse"></div><div class="vs-prog"><div data-o="bar"></div></div>'
    + '<b data-o="pct" style="font-variant-numeric:tabular-nums;color:#221d45">0%</b></div><div class="vs-tags" data-o="rsum"></div><div class="vs-ev" data-o="events"></div></div>'
    + '<div class="vs-nav" data-o="after"><button class="vs-back" data-o="relook" title="The same scene with another style, camera or light">Change the look</button>'
    + '<button class="vs-back" data-o="more" title="The same settings with the next seeds: new, different videos">New takes</button>'
    + '<button class="vs-next" data-o="newtext" title="Clear the scene and describe a new one; the look and the cut stay">Something else' + ARROW + '</button></div>'
    + '<span class="vs-hint-w">Watch, keep and download the videos in <b>2 &middot; Your videos</b>.</span></div></section>'
    // settings drawer
    + '<div class="vs-veil" data-o="veil"></div><aside class="vs-drawer" data-o="drawer"><div class="vs-dh">' + GEAR + 'Settings</div><div class="vs-db">'
    + '<div class="vs-f"><span>Model</span><div style="display:flex;flex-direction:column;gap:8px" data-o="models"></div></div>'
    + '<div class="vs-f"><span>Run on</span><div class="vs-seg" data-o="acc"></div><div class="vs-hint">Auto and NVIDIA GPU wait for a worker with an NVIDIA GPU. CPU only for a test: a video takes hours.</div></div>'
    + '<div class="vs-f"><span>Quantization</span><div class="vs-seg vs-qseg" data-o="quant"></div><div class="vs-read" data-o="qinfo"></div></div>'
    + '<div class="vs-f"><span>Files</span><div class="vs-seg" data-o="qual"></div><div class="vs-hint">Small files open in the dashboard; high quality files stay on the worker and are fetched when opened.</div></div>'
    + '<div class="vs-row"><div class="vs-f"><span>First seed (0 = random)</span><input type="number" min="0" max="2147483647" step="1" data-o="seed" style="width:150px"></div>'
    + '<div class="vs-f"><span>Steps (0 = model\'s)</span><input type="number" min="0" max="100" step="1" data-o="steps" style="width:110px"></div>'
    + '<div class="vs-f"><span>Guidance (0 = model\'s)</span><input type="number" min="0" max="20" step="0.5" data-o="guid" style="width:110px"></div></div>'
    + '<div class="vs-f"><span>Avoid (negative prompt)</span><input type="text" data-o="neg" placeholder="empty: the model\'s own (blurred, static, deformed' + ELL + ')"></div>'
    + '</div><button class="vs-done" data-o="done">Done</button></aside>'
    + '</div>';
  function o(key) { return ctx.el.querySelector('[data-o="' + key + '"]'); }
  function all(sel) { return Array.prototype.slice.call(ctx.el.querySelectorAll(sel)); }
  var root = ctx.el.querySelector('.vs');

  // ---------- pages, gear
  function show(p) {
    page = p; persist();
    all('.vs-page').forEach(function (s) { s.classList.toggle('on', String(s.getAttribute('data-p')) === String(p)); });
    all('.vs-dot').forEach(function (d) { d.classList.toggle('on', +d.getAttribute('data-d') === +p); d.style.display = p === 'run' ? 'none' : ''; });
    if (p === 1) setTimeout(function () { try { o('text').focus(); } catch (e) {} }, 30);
    if (p === 2) drawLook();
    if (p === 3) drawCut();
    refresh();
  }
  all('[data-back]').forEach(function (b) { b.onclick = function () { show(+b.getAttribute('data-back')); }; });
  function setGear(on) { gear = on; o('drawer').classList.toggle('on', on); o('veil').classList.toggle('on', on); o('gear').classList.toggle('on', on); if (on) drawGear(); }
  o('gear').onclick = function () { setGear(!gear); };
  o('mname').onclick = function () { setGear(true); };
  o('veil').onclick = o('done').onclick = function () { setGear(false); };
  function header() {
    var m = BY[st.model];
    o('mname').querySelector('b').textContent = m.name + ' ' + DOT + ' ' + m.size;
    o('mname').querySelector('span').textContent = [m.tag, pick(ACCS, st.accelerator)[1] === 'Auto' ? 'GPU' : pick(ACCS, st.accelerator)[1]].concat(st.quant !== 'original' ? [pick(QUANTS, st.quant)[1]] : []).concat([m.lic]).join(' ' + DOT + ' ');
  }
  function seg(host, list, val, onpick) {
    host.innerHTML = list.map(function (x, i) { return '<button type="button" data-i="' + i + '" class="' + (String(x[0]) === String(val) ? 'on' : '') + '">' + esc(x[1]) + (x[2] ? '<small>' + esc(x[2]) + '</small>' : '') + '</button>'; }).join('');
    Array.prototype.forEach.call(host.querySelectorAll('button'), function (b) { b.onclick = function () { onpick(list[+b.getAttribute('data-i')][0]); }; });
  }
  function drawQuant() {                             // the stored format, the size at each setting, and whether it is worth it
    var m = BY[st.model], cpu = st.accelerator.indexOf('CPU') === 0, b = cpu ? 4 : 2;
    seg(o('quant'), QUANTS.map(function (q) {
      return [q[0], q[1], q[0] === 'w4' && cpu ? 'GPU only' : (q[0] === 'original' ? '' : U(8776) + ' ') + gbs(qsize(m, q[0], b))];
    }), st.quant, function (v) { st.quant = v; persist(); drawGear(); header(); });
    var fit = function (mode) { return Math.ceil(qsize(m, mode, 2) + 3); };   // whole on a GPU: the weights and about 3 GB to make the video
    var t = '<b>' + esc(m.name) + '</b> runs in <b>BF16</b>: ' + gbs(qsize(m, 'original', 2)) + ' of weights, most of them in the transformer and the text encoder. ';
    t += cpu ? 'On a CPU it runs in FP32: ' + gbs(qsize(m, 'original', 4)) + ' of memory, about ' + gbs(qsize(m, 'w8', 4)) + ' with 8-bit. '
      : 'Whole on the GPU it needs about <b>' + fit('original') + ' GB</b>: about ' + fit('w8') + ' GB with 8-bit, ' + fit('w4') + ' GB with 4-bit. ';
    if (!cpu) t += fit('original') <= 8 ? 'It fits an 8 GB GPU such as the RTX 3070 as it is: keep Original.'
      : fit('w4') <= 8 ? 'On an 8 GB GPU such as the RTX 3070 it is offloaded to the computer\'s memory as it is; with ' + (fit('w8') <= 8 ? '8-bit' : '4-bit') + ' it stays whole on the GPU, usually faster: worth trying.'
      : 'On an 8 GB GPU it is offloaded in any case; quantizing keeps it whole on GPUs of ' + fit('w4') + ' to ' + (fit('original') - 1) + ' GB.';
    t += ' The video decoder stays as it is; quality drops a little with 8-bit, more with 4-bit.';
    o('qinfo').innerHTML = t;
  }
  function drawGear() {
    o('models').innerHTML = MODELS.map(function (m, i) { return '<button type="button" class="vs-m' + (m.id === st.model ? ' on' : '') + '" data-m="' + i + '"><b>' + esc(m.name + ' ' + DOT + ' ' + m.size + ' ' + DOT + ' ' + m.tag) + '</b><span>' + esc(m.note) + '</span><span>' + esc(m.w + TIMES + m.h + ', ' + m.fps + ' fps ' + DOT + ' BF16 ' + gbs(qsize(m, 'original', 2)) + ' ' + DOT + ' ' + m.hw + ' ' + DOT + ' ' + m.lic) + '</span></button>'; }).join('');
    all('[data-m]').forEach(function (b) { b.onclick = function () { st.model = MODELS[+b.getAttribute('data-m')].id; persist(); drawGear(); header(); drawCut(); }; });
    seg(o('acc'), ACCS, st.accelerator, function (v) { st.accelerator = v; if (v.indexOf('CPU') === 0 && st.quant === 'w4') st.quant = 'w8'; persist(); drawGear(); header(); });
    seg(o('qual'), QUALS, st.quality, function (v) { st.quality = v; persist(); drawGear(); });
    drawQuant();
    o('seed').value = st.seed; o('steps').value = st.steps; o('guid').value = st.guidance; o('neg').value = st.negative;
  }
  o('seed').addEventListener('input', function () { st.seed = Math.max(0, Math.floor(+o('seed').value || 0)); persist(); });
  o('steps').addEventListener('input', function () { st.steps = Math.max(0, Math.min(100, Math.floor(+o('steps').value || 0))); persist(); });
  o('guid').addEventListener('input', function () { st.guidance = Math.max(0, Math.min(20, +o('guid').value || 0)); persist(); });
  o('neg').addEventListener('input', function () { st.negative = o('neg').value; persist(); });

  // ---------- step 1
  var tx = o('text');
  tx.value = st.text;
  function grow() { tx.style.height = 'auto'; tx.style.height = Math.min(200, tx.scrollHeight) + 'px'; }
  function syncText() {
    var n = String(st.text || '').trim().length;
    o('count').textContent = n ? n + ' character' + (n === 1 ? '' : 's') : '';
    o('go1').disabled = !n;
    all('[data-o="ideas"] .vs-chip').forEach(function (b, i) { b.classList.toggle('on', IDEAS[i][1] === st.text); });
  }
  tx.addEventListener('input', function () { st.text = tx.value; grow(); syncText(); persist(); });
  tx.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); start(); }
    else if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); if (String(st.text).trim()) show(2); }
  });
  o('go1').onclick = function () { if (String(st.text).trim()) show(2); };
  IDEAS.forEach(function (it) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'vs-chip'; b.textContent = it[0]; b.title = it[1];
    b.onclick = function () { st.text = it[1]; tx.value = it[1]; grow(); syncText(); persist(); };
    o('ideas').appendChild(b);
  });

  // ---------- step 2: the look
  function chips(host, list, isOn, onclick) {
    host.innerHTML = list.map(function (x, i) { return '<button type="button" class="vs-chip' + (isOn(x[0]) ? ' on' : '') + '" data-i="' + i + '" title="' + esc(x[1] || 'Leave it to the model') + '">' + esc(x[0]) + '</button>'; }).join('');
    Array.prototype.forEach.call(host.querySelectorAll('button'), function (b) { b.onclick = function () { onclick(list[+b.getAttribute('data-i')][0]); }; });
  }
  function prompt() {
    var bits = [String(st.text || '').replace(/\s*[\r\n]+\s*/g, ' ').trim().replace(/[.,;\s]+$/, '')];
    st.styles.forEach(function (s) { var x = pick(STYLES, s); if (x[0] === s) bits.push(x[1]); });
    var c = pick(CAMERA, st.camera)[1], l = pick(LIGHT, st.light)[1];
    if (c) bits.push(c); if (l) bits.push(l);
    return bits.filter(function (x) { return x; }).join(', ');
  }
  function drawLook() {
    chips(o('styles'), STYLES, function (k) { return st.styles.indexOf(k) >= 0; }, function (k) { var i = st.styles.indexOf(k); if (i >= 0) st.styles.splice(i, 1); else st.styles.push(k); persist(); drawLook(); });
    chips(o('camera'), CAMERA, function (k) { return k === st.camera; }, function (k) { st.camera = k; persist(); drawLook(); });
    chips(o('light'), LIGHT, function (k) { return k === st.light; }, function (k) { st.light = k; persist(); drawLook(); });
    o('nstyles').textContent = st.styles.length ? st.styles.length + ' picked' : 'none: the model decides';
    var p = prompt();
    o('reads').innerHTML = '<b>The model reads:</b> ' + esc(p || ELL);
  }
  o('go2').onclick = function () { show(3); };

  // ---------- step 3: the cut
  function dims() {
    var m = BY[st.model];
    if (st.format === 'Portrait') return [m.h, m.w];
    if (st.format === 'Square') return [m.h, m.h];
    return [0, 0];
  }
  function drawCut() {
    var m = BY[st.model];
    seg(o('len'), LENGTHS.map(function (x) { return [x[0], x[1]]; }), st.seconds, function (v) { st.seconds = v; persist(); drawCut(); });
    seg(o('cnt'), COUNTS.map(function (k) { return [k, String(k)]; }), st.count, function (v) { st.count = v; persist(); drawCut(); });
    seg(o('fmt'), FORMATS.map(function (f) {
      var d = f[0] === 'Portrait' ? [m.h, m.w] : f[0] === 'Square' ? [m.h, m.h] : [m.w, m.h];
      return [f[0], f[0], d[0] + TIMES + d[1] + ' ' + DOT + ' ' + f[1]];
    }), st.format, function (v) { st.format = v; persist(); drawCut(); });
    var secs = st.seconds || 5;
    o('cuthint').textContent = st.count + ' video' + (st.count > 1 ? 's' : '') + ' of ' + secs + ' s at ' + m.fps + ' fps' + (m.sound ? ', with sound' : '') + '. '
      + (secs > 5 && /^Wan/.test(m.name) ? 'Wan was trained on 5 s: longer videos may move less well. ' : '')
      + (/RTX|8 GB/.test(m.hw) || m.size === '1.3B' ? '' : 'On an 8 GB GPU this model is slow: a video can take most of an hour.');
    summary();
  }
  function summary() {
    var m = BY[st.model];
    o('sum').textContent = st.count + ' ' + TIMES + ' ' + (st.seconds || 5) + ' s ' + DOT + ' ' + st.format.toLowerCase() + ' ' + DOT + ' ' + m.name;
  }

  // ---------- run
  function params(seedFrom) {
    var d = dims();
    var gen = { prompt: prompt(), count: Math.max(1, Math.floor(+st.count || 1)), seconds: +st.seconds || 0,
      model: BY[st.model].other ? 'Other (Hugging Face id or folder below)' : st.model, model_id: BY[st.model].other ? st.model : '', seed: seedFrom != null ? seedFrom : Math.max(0, Math.floor(+st.seed || 0)),
      steps: +st.steps || 0, guidance: +st.guidance || 0, width: d[0], height: d[1], negative: String(st.negative || ''), quality: st.quality, stream: 'whole videos', accelerator: st.accelerator, quant: QV[st.quant] };
    var out = {}; out[GEN] = gen; return out;
  }
  function say(t) { o('msg').textContent = t; o('msg').style.display = t ? '' : 'none'; }
  function start(seedFrom) {
    if (busy) return;
    if (ctx.run && ctx.run.active) { say('Run #' + ctx.run.id + ' is still going: the next one can start when it ends.'); show('run'); return; }
    if (!String(st.text || '').trim()) { show(1); return; }
    say(''); busy = true;
    var p = params(seedFrom);
    lastRun = { model: BY[st.model].name + (st.quant !== 'original' ? ' ' + DOT + ' ' + pick(QUANTS, st.quant)[1] : ''), count: p[GEN].count, seconds: st.seconds || 5, format: st.format, seed: p[GEN].seed };
    persist(true); show('run'); events = []; seen = {};
    ctx.run({ params: p }).then(function () { busy = false; refresh(); }, function (e) { busy = false; say(e && e.message ? e.message : 'Could not start the run.'); show(3); });
  }
  o('go3').onclick = function () { start(); };
  o('more').onclick = function () {                 // the next seeds: new videos of the same idea
    var base = lastRun && lastRun.seed ? lastRun.seed : Math.max(1, +st.seed || 1);
    st.seed = base + (lastRun ? lastRun.count : st.count); persist(); start(st.seed);
  };
  o('relook').onclick = function () { show(2); };
  o('newtext').onclick = function () { st.text = ''; tx.value = ''; grow(); syncText(); persist(); show(1); };
  o('badge').onclick = function () { show('run'); };
  ctx.el.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && gear) setGear(false);
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey) && e.target !== tx) { e.preventDefault(); start(); }
  });

  // live state of the run, from the Text to video block's telemetry: download, generate, clip
  var events = [], seen = {}, runShown = null;
  // When a run starts, the view keeps the previous run's data until the new run sends some: that data is not the new run's.
  var stale = { run: null, sig: null };
  function sigOf(stream) { var s = stream && stream[0]; return s ? String(s.id) + '|' + s.channel + '|' + JSON.stringify(s.data || '').slice(0, 160) : ''; }
  function freshStatus() {
    var run = String((ctx.run && ctx.run.id) || ''), stream = ((ctx.input('status') || {}).stream || []);
    if (stale.run === null) stale.run = run;
    else if (run !== stale.run) { stale.run = run; stale.sig = sigOf(stream) || null; }
    if (stale.sig && sigOf(stream) !== stale.sig) stale.sig = null;
    return stale.sig ? [] : stream;
  }
  function live() {
    var s = { dl: null, made: 0, of: 0, recv: null, last: null };
    freshStatus().forEach(function (it) {
      var d = it.data || {};
      if (it.channel === 'download') { s.dl = d; s.last = 'download'; }
      else if (it.channel === 'generate') { s.made = Math.max(s.made, +d.n || 0); s.of = Math.max(s.of, +d.of || 0); s.lastSecs = d.seconds; s.last = 'generate'; }
      else if (it.channel === 'clip') { if (d.part === 0) s.recv = { i: d.i, of: d.of, parts: d.parts, got: 0 }; if (s.recv) s.recv.got = (+d.part || 0) + 1; s.of = Math.max(s.of, +d.of || 0); s.last = 'clip'; }
      else if (it.channel === 'step') { s.step = d; s.last = 'step'; }
      else if (it.channel === 'studio_status' && d.message) { s.msg = d.message; }
    });
    return s;
  }
  function note(t) { if (t && !seen[t]) { seen[t] = 1; events.push(t); } }
  var active = false;
  function refresh() {
    active = !!(busy || (ctx.run && ctx.run.active));
    if (ctx.run && ctx.run.id !== runShown) { runShown = ctx.run.id; events = []; seen = {}; }
    var s = live(), r = ctx.run || {};
    var failed = !active && ['failed', 'canceled', 'lost'].indexOf(r.status) >= 0;
    var done = !active && r.status === 'succeeded';
    var of = s.of || (lastRun && lastRun.count) || 0;
    var pct = s.step && +s.step.percent ? +s.step.percent : typeof r.progress === 'number' && r.progress > 0 ? r.progress
      : s.made ? 5 + 95 * s.made / Math.max(1, of) : s.dl && s.dl.of_gb ? 5 * Math.min(1, s.dl.gb / s.dl.of_gb) : 0;
    if (done) pct = 100;
    var phase, detail;
    if (failed) { phase = 'Run ' + r.status; detail = r.note || 'Open the run log for the details.'; }
    else if (done) { phase = 'Done'; detail = (s.made || of) + ' video' + ((s.made || of) === 1 ? '' : 's') + ' ready: watch them, keep the best, trash the rest.'; }
    else if (!active) { phase = 'Ready'; detail = ''; }
    else if (s.recv && s.recv.got < s.recv.parts) { phase = 'Sending video ' + s.recv.i + ELL; detail = 'Video ' + s.recv.i + ' of ' + of + ' is made: it is on its way to your videos (' + Math.round(100 * s.recv.got / s.recv.parts) + '%).'; }
    else if (s.made && of && s.made >= of) { phase = 'Finishing' + ELL; detail = 'All ' + of + ' video' + (of > 1 ? 's are' : ' is') + ' made: saving the files.'; }
    else if (s.step && s.last === 'step') { phase = 'Filming video ' + s.step.video + ' of ' + s.step.of + ELL; detail = 'Step ' + s.step.step + ' of ' + s.step.steps + (s.step.left ? ', about ' + s.step.left + ' left' : '') + (s.made ? '. Watch the finished ones while you wait.' : '.'); }
    else if (s.made && s.made < of) { phase = 'Filming video ' + (s.made + 1) + ' of ' + of + ELL; detail = r.note || ('The last one took ' + Math.round(s.lastSecs || 0) + ' s. Watch the finished ones while you wait.'); }
    else if (s.dl && s.last === 'download') { phase = 'Downloading the model' + ELL; detail = s.dl.gb + ' of ' + s.dl.of_gb + ' GB: only the first time on this worker.'; }
    else if (r.status === 'queued' || r.status === 'waiting' || !r.id) { phase = 'Waiting for a GPU' + ELL; detail = r.note || 'The run starts as soon as a worker with an NVIDIA GPU is free.'; }
    else { phase = 'Filming' + (of ? ' video ' + (s.made + 1) + ' of ' + of : '') + ELL; detail = r.note || 'Loading the model and warming up: the first video takes the longest.'; }
    if (s.dl && s.dl.of_gb) note('Model download: ' + s.dl.of_gb + ' GB');
    for (var k = 1; k <= s.made; k++) note('Video ' + k + ' of ' + of + ' made');
    if (r.note && active) note(String(r.note).replace(/, about .*$/, ''));
    o('badge').style.display = active && page !== 'run' ? '' : 'none';
    o('badge').textContent = 'Run #' + (r.id || '') + ' ' + DOT + ' ' + Math.round(pct) + '%';
    o('go3').disabled = active;
    o('after').style.display = active ? 'none' : '';
    o('pulse').style.display = active ? '' : 'none';
    o('rkick').textContent = r.id ? 'Run #' + r.id + (r.status ? ' ' + DOT + ' ' + r.status : '') : 'Starting';
    o('rphase').textContent = phase; o('rdetail').textContent = detail;
    o('bar').style.width = Math.round(pct) + '%'; o('pct').textContent = Math.round(pct) + '%';
    var tags = lastRun ? [lastRun.model, lastRun.count + ' ' + TIMES + ' ' + lastRun.seconds + ' s', lastRun.format, 'seeds ' + lastRun.seed + (lastRun.count > 1 ? U(8211) + (lastRun.seed + lastRun.count - 1) : '')] : [];
    o('rsum').innerHTML = tags.map(function (t) { return '<span class="vs-tag">' + esc(t) + '</span>'; }).join('');
    o('events').innerHTML = '';
    events.slice(-6).reverse().forEach(function (t) { var x = document.createElement('div'); x.textContent = DOT + ' ' + t; o('events').appendChild(x); });
    if (active) kick();
  }
  function theme() { root.classList.toggle('dk', ctx.theme === 'dark'); }
  ctx.on('update', function () { theme(); refresh(); });
  ctx.on('run', function () { if (ctx.run && ctx.run.active && page !== 'run') show('run'); else refresh(); });
  try { ctx.on('theme', theme); } catch (e) {}
  timers.push(setInterval(theme, 1500));
  timers.push(setInterval(function () { if (active) refresh(); }, 2000));

  // ---------- wavy rings around the logo: fast while filming, with the sound while a video plays in the gallery
  var lg = o('logo'), cv = document.createElement('canvas'); cv.className = 'vs-ring'; root.insertBefore(cv, lg.nextSibling);
  var g2 = cv.getContext('2d'), raf = 0, lastF = 0, lastT = performance.now(), energy = 0, ph = [0, 0, 0], sm = [0, 0, 0], lvl = { at: 0, b: [0, 0, 0], l: 0 };
  try { ctx.on('peer', function (topic, d) { if (topic !== 'ttm-level' || !d) return; lvl.at = d.stop ? 0 : performance.now(); lvl.b = d.b || [0, 0, 0]; lvl.l = +d.l || 0; kick(); }); } catch (e) {}
  function drawRing(mus) {
    var b = root.getBoundingClientRect(), dpr = window.devicePixelRatio || 1, W = Math.round(b.width * dpr), H = Math.round(b.height * dpr);
    if (!W || !H) return;
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    g2.clearRect(0, 0, W, H);
    var lb = lg.style.display === 'block' ? lg.getBoundingClientRect() : null; if (lb && (!lb.width || !lb.height)) lb = null;
    var cx = (lb ? lb.left + lb.width / 2 - b.left : b.width / 2) * dpr, cy = (lb ? lb.top + lb.height / 2 - b.top : b.height / 2) * dpr;
    var R = (lb ? Math.max(lb.width, lb.height) / 2 * 1.08 + 16 : Math.min(b.width, b.height) * 0.24) * dpr, e = energy;
    var cols = ['255,255,255', '255,205,240', '190,205,255'];
    for (var k = 2; k >= 0; k--) {
      var amp = (mus ? 3 + 46 * sm[k] : 4 + 18 * e) * dpr, rk = R + k * 11 * dpr + (mus ? 14 * sm[0] * dpr : 0), p = ph[k];
      g2.beginPath();
      for (var i = 0; i <= 200; i++) {
        var a = i / 200 * Math.PI * 2;
        var w = Math.sin(a * (5 + k) + p) * 0.55 + Math.sin(a * (9 + 2 * k) - p * 1.4) * 0.3 + Math.sin(a * 3 + p * 0.45 + k * 2) * 0.15;
        var r = rk + w * amp, x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
        if (i) g2.lineTo(x, y); else g2.moveTo(x, y);
      }
      g2.closePath();
      g2.strokeStyle = 'rgba(' + cols[k] + ',' + ((k ? 0.5 : 0.9) * e).toFixed(3) + ')';
      g2.lineWidth = (k ? 1.6 : 2.6) * dpr; g2.shadowColor = 'rgba(255,255,255,.55)'; g2.shadowBlur = (k ? 6 : 16) * dpr * e;
      g2.stroke();
    }
  }
  function frame(now) {
    raf = 0; if (!alive || !cv.isConnected) return;
    var dt = Math.min(0.1, (now - lastT) / 1000); lastT = now;
    var gen = active && page === 'run', mus = !gen && now - lvl.at < 400;
    for (var k = 0; k < 3; k++) { var tg = mus ? (+lvl.b[k] || 0) : 0; sm[k] += (tg - sm[k]) * (tg > sm[k] ? 0.55 : 0.15); }
    var want = gen ? 1 : mus ? 0.45 + 0.55 * Math.min(1, lvl.l * 2.5) : 0;
    energy += (want - energy) * (want > energy ? 0.08 : 0.05);
    var speed = gen ? 3.4 : mus ? 1 + 6 * lvl.l : 1.5;
    for (k = 0; k < 3; k++) ph[k] += dt * speed * (1 + k * 0.3);
    if (energy > 0.01) { if (now - lastF > 30) { lastF = now; drawRing(mus); } } else { energy = 0; g2.clearRect(0, 0, cv.width, cv.height); }
    if (gen || mus || energy > 0) raf = requestAnimationFrame(frame);
  }
  function kick() { if (alive && !raf) { lastT = performance.now(); raf = requestAnimationFrame(frame); } }
  function oneLogo() {                              // only this logo: hide any other copy drawn in this frame
    try {
      Array.prototype.forEach.call(document.querySelectorAll('img'), function (im) {
        if (im === lg || root.contains(im) && !im.classList.contains('vs-logo')) return;
        if (im.classList.contains('vs-logo') || im.classList.contains('sp-logo') || /esacode-logo/i.test(im.currentSrc || im.src || '') || (lg.src && im.src === lg.src)) im.style.display = 'none';
      });
    } catch (e) {}
  }
  timers.push(setInterval(function () { kick(); oneLogo(); }, 400));
  window.__videoStudio = { dispose: function () {
    alive = false; timers.forEach(clearInterval); if (raf) cancelAnimationFrame(raf); raf = 0;
    try { if (root && root.parentNode) root.parentNode.removeChild(root); } catch (e) {}
  } };

  try {
    var lgA = ctx.assets && ctx.assets.find(['textures/esacode-logo.png', 'esacode-logo.png']);
    if (lgA) Promise.resolve(ctx.assets.url(lgA)).then(function (u) { if (u) { lg.src = u; lg.style.display = 'block'; } }).catch(function () {});
  } catch (e) {}

  header(); syncText(); grow(); theme();
  if (ctx.run && ctx.run.active) page = 'run';
  if (page === 'run' && !(ctx.run && ctx.run.id)) page = 1;
  show(page);
}
