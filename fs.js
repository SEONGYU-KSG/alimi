/* ===== 글씨 크기 버튼 [ − 字 + ] — 천곡중 모든 업무 사이트 공통 =====
 * - 80% ~ 140% (기본 100%). 고른 크기는 이 기기에 기억해요.
 * - 화면 안에 data-fs-slot 자리가 있으면 거기에, 없으면 오른쪽 위 구석에 떠 있어요.
 * - 스마트 교무실(window.CG_FS_HUB = true) 안에서 열린 사이트는 교무실 버튼 하나로 함께 바뀌어요.
 */
(function () {
  if (window.__cgfs) return; window.__cgfs = true;
  var STEPS = [80, 90, 100, 110, 125, 140], KEY = 'cg.fs', HUB = !!window.CG_FS_HUB;
  var pct = 100, embedded = false;
  try { var v = +localStorage.getItem(KEY); if (STEPS.indexOf(v) >= 0) pct = v; } catch (e) {}

  /* 화면 전체 크기: 사이트들은 rem 단위로 만들어져 있어서 뿌리 글씨 크기만 바꾸면 모두 비율대로 커져요 */
  var css = document.createElement('style');
  css.textContent = [
    'body{font-size:1rem}',
    '.cgfs{--fs-bg:rgba(255,255,255,.92);--fs-line:rgba(20,30,25,.16);--fs-ink:#1d2420;--fs-mute:#6b756f;--fs-hover:rgba(20,30,25,.07);--fs-acc:#c9a21a;--fs-acc-bg:#fbf0c4;',
    '  display:inline-flex;align-items:center;gap:2px;height:42px;padding:3px;box-sizing:border-box;border-radius:999px;background:var(--fs-bg);border:1px solid var(--fs-line);',
    '  box-shadow:0 1px 2px rgba(0,0,0,.06),0 6px 18px -8px rgba(0,0,0,.22);-webkit-backdrop-filter:saturate(1.4) blur(8px);backdrop-filter:saturate(1.4) blur(8px);',
    '  font:600 13px/1 system-ui,-apple-system,"Apple SD Gothic Neo","Malgun Gothic",sans-serif;color:var(--fs-ink);user-select:none;-webkit-user-select:none;flex:none;transition:opacity .25s}',
    '@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .cgfs{--fs-bg:rgba(28,33,30,.92);--fs-line:rgba(255,255,255,.14);--fs-ink:#eef2ef;--fs-mute:#9aa49e;--fs-hover:rgba(255,255,255,.08);--fs-acc:#f0cf4a;--fs-acc-bg:#3b3312}}',
    ':root[data-theme="dark"] .cgfs{--fs-bg:rgba(28,33,30,.92);--fs-line:rgba(255,255,255,.14);--fs-ink:#eef2ef;--fs-mute:#9aa49e;--fs-hover:rgba(255,255,255,.08);--fs-acc:#f0cf4a;--fs-acc-bg:#3b3312}',
    '.cgfs button{all:unset;box-sizing:border-box;display:grid;place-items:center;cursor:pointer;border-radius:999px;color:inherit;-webkit-tap-highlight-color:transparent;transition:background .15s,transform .1s}',
    '.cgfs button:hover{background:var(--fs-hover)}.cgfs button:active{transform:scale(.92)}',
    '.cgfs button:focus-visible{outline:2px solid var(--fs-acc);outline-offset:1px}',
    '.cgfs button[disabled]{opacity:.3;cursor:default;transform:none;background:none}',
    '.cgfs .pm{width:34px;height:34px}.cgfs .pm svg{width:16px;height:16px;display:block}',
    '.cgfs .ji{min-width:50px;height:34px;padding:0 8px;display:flex;flex-direction:column;justify-content:center;gap:2px}',
    '.cgfs .ji b{font:700 19px/1 "Noto Serif KR","Noto Serif CJK KR","AppleMyungjo","Batang","Batang",serif}',
    '.cgfs .ji small{font-size:9.5px;font-weight:700;color:var(--fs-mute);letter-spacing:.02em;font-variant-numeric:tabular-nums}',
    '.cgfs.on .ji{background:var(--fs-acc-bg)}.cgfs.on .ji small{color:var(--fs-ink)}',
    '.cgfs.float{position:fixed;top:max(10px,env(safe-area-inset-top));right:max(10px,env(safe-area-inset-right));z-index:2147483000}',
    '.cgfs.wait{opacity:0;pointer-events:none}.cgfs.gone{display:none!important}',
    '@media (max-width:480px){.cgfs{height:38px}.cgfs .pm{width:30px;height:30px}.cgfs .ji{min-width:44px;height:30px;padding:0 6px}.cgfs .ji b{font-size:17px}}',
    '@media print{.cgfs{display:none!important}}'
  ].join('\n');
  (document.head || document.documentElement).appendChild(css);

  var ico = function (plus) { return '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M3.5 8h9"/>' + (plus ? '<path d="M8 3.5v9"/>' : '') + '</svg>'; };
  var w = document.createElement('div');
  w.className = 'cgfs'; w.setAttribute('role', 'group'); w.setAttribute('aria-label', '글씨 크기');
  w.innerHTML = '<button type="button" class="pm" data-fs="-1" aria-label="글씨 작게" title="글씨 작게">' + ico(false) + '</button>'
    + '<button type="button" class="ji" data-fs="0" aria-label="글씨 크기 처음대로" title="처음 크기로"><b lang="zh-Hant">字</b><small aria-live="polite">100%</small></button>'
    + '<button type="button" class="pm" data-fs="1" aria-label="글씨 크게" title="글씨 크게">' + ico(true) + '</button>';

  function paint() {
    document.documentElement.style.fontSize = pct === 100 ? '' : pct + '%';
    var i = STEPS.indexOf(pct);
    w.querySelector('small').textContent = pct + '%';
    w.querySelector('[data-fs="-1"]').disabled = i <= 0;
    w.querySelector('[data-fs="1"]').disabled = i >= STEPS.length - 1;
    w.classList.toggle('on', pct !== 100);
  }
  function set(p, quiet) {
    if (STEPS.indexOf(p) < 0) return;
    pct = p; try { localStorage.setItem(KEY, String(p)); } catch (e) {}
    paint(); if (HUB && !quiet) tell();
  }
  w.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b || b.disabled) return;
    var d = +b.getAttribute('data-fs'), i = STEPS.indexOf(pct);
    set(d === 0 ? 100 : STEPS[Math.max(0, Math.min(STEPS.length - 1, i + d))]);
  });

  /* 창 안의 모든 창(구글 사이트는 창 안에 창이 겹쳐 있어요)에 알리기 */
  function each(win, fn, depth) {
    if (!win || depth > 4) return;
    try { fn(win); } catch (e) {}
    var n = 0; try { n = win.length; } catch (e) {}
    for (var i = 0; i < n; i++) { try { each(win[i], fn, depth + 1); } catch (e) {} }
  }
  function tell() {
    var msg = { type: 'cg-fs', pct: pct };
    var fr = document.querySelectorAll('iframe');
    for (var i = 0; i < fr.length; i++) each(fr[i].contentWindow, function (x) { x.postMessage(msg, '*'); }, 0);
  }
  window.addEventListener('message', function (e) {
    var d = e.data; if (!d || typeof d !== 'object') return;
    if (HUB && d.type === 'cg-fs-hello') { tell(); return; }
    if (!HUB && d.type === 'cg-fs' && STEPS.indexOf(+d.pct) >= 0 && e.source !== window) {
      embedded = true; w.classList.add('gone'); set(+d.pct, true);
    }
  });
  if (HUB) document.addEventListener('load', function (e) { if (e.target && e.target.tagName === 'IFRAME') setTimeout(tell, 300); }, true);

  /* 자리 찾기: data-fs-slot이 있으면 그 안에, 없으면 오른쪽 위에 */
  function place() {
    if (!document.body) return;
    var slot = document.querySelector('[data-fs-slot]');
    if (slot) { if (w.parentNode !== slot) { w.classList.remove('float'); slot.appendChild(w); } }
    else if (w.parentNode !== document.body || !w.classList.contains('float')) { w.classList.add('float'); document.body.appendChild(w); }
  }
  var queued = false;
  function watch() {
    place();
    new MutationObserver(function () { if (queued) return; queued = true; requestAnimationFrame(function () { queued = false; place(); }); })
      .observe(document.body, { childList: true, subtree: true });
    var inFrame = false; try { inFrame = window.top !== window; } catch (e) { inFrame = true; }
    if (!HUB && inFrame) {
      w.classList.add('wait');
      var top = null; try { top = window.top; } catch (e) {}
      each(top, function (x) { if (x !== window) x.postMessage({ type: 'cg-fs-hello' }, '*'); }, 0);
      setTimeout(function () { w.classList.remove('wait'); }, 700);
    }
  }
  paint();
  if (document.body) watch(); else document.addEventListener('DOMContentLoaded', watch);
})();
