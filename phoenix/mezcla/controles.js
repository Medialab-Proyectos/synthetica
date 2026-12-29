/* Los controles del prototipo: un botón en el borde que abre una hoja con interruptores y listas. */
(function () {
  'use strict';
  var b = document.body, hoja = document.querySelector('.barra-wf'); if (!b || !hoja || window.__barraPrototipo) return; window.__barraPrototipo = true;
  document.querySelectorAll('style[data-barra-plegable], .wf-pestana').forEach(function (x) { x.remove(); });
  var quieto = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, k = 'wf-plegada', H = 'html body .barra-wf.wf-hoja:not(#_):not(#_):not(#_)';
  var css = document.createElement('style'); css.setAttribute('data-barra-controles', ''); css.textContent =
    H + '{position:fixed!important;z-index:2147483000!important;inset:auto 16px 16px auto!important;box-sizing:border-box!important;width:360px!important;max-width:calc(100vw - 32px)!important;max-height:min(620px,calc(100vh - 32px))!important;margin:0!important;padding:0 20px 20px!important;overflow:auto!important;overscroll-behavior:contain;border:1px solid #DDD8E7!important;border-radius:16px!important;background:#fff!important;color:#242327!important;box-shadow:0 18px 50px rgba(27,22,64,.26)!important;font:400 15px/1.45 system-ui,"Segoe UI",Arial,sans-serif!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}' +
    'body.' + k + ' .barra-wf.wf-hoja:not(#_):not(#_):not(#_):not(#_),body.medicion .barra-wf.wf-hoja:not(#_):not(#_):not(#_):not(#_),html body.medicion .wf-pestana.wf-boton:not(#_):not(#_):not(#_){display:none!important}' +
    H + ' *{box-sizing:border-box!important;font-family:inherit!important;letter-spacing:normal!important;text-transform:none!important}' +
    H + ' .wf-cab{position:sticky!important;top:0!important;z-index:1;display:flex!important;align-items:center!important;gap:12px!important;margin:0 -20px!important;padding:14px 12px 8px 20px!important;background:#fff!important}' +
    H + ' .wf-cab b{flex:1!important;font-size:17px!important;font-weight:650!important;color:#242327!important}' +
    H + ' .wf-cerrar{display:grid!important;place-items:center!important;width:44px!important;height:44px!important;min-height:0!important;margin:0!important;padding:0!important;border:0!important;border-radius:10px!important;background:transparent!important;color:#66616F!important;cursor:pointer!important}' +
    H + ' .wf-cerrar:hover{background:#F0ECFF!important}' + H + ' svg{width:20px!important;height:20px!important;fill:none!important;stroke:currentColor!important;stroke-width:2!important;stroke-linecap:round!important}' +
    H + ' .wf-ayuda{margin:0 0 6px!important;font-size:14px!important;color:#66616F!important}' +
    H + ' .fila{display:flex!important;flex-direction:column!important;flex-wrap:nowrap!important;align-items:stretch!important;gap:14px!important;max-width:none!important;margin:0!important;padding:0!important}' +
    H + ' .fila>strong{order:-1!important;font-size:13px!important;font-weight:500!important;line-height:1.4!important;color:#66616F!important}' +
    H + ' label{display:block!important;max-width:none!important;margin:0!important;padding:0!important;font-size:14px!important;font-weight:600!important;color:#242327!important}' +
    H + ' select{display:block!important;width:100%!important;max-width:none!important;min-height:48px!important;margin:4px 0 0!important;padding:0 12px!important;border:1px solid #8C8598!important;border-radius:10px!important;background:#fff!important;color:#242327!important;font-size:16px!important;font-weight:400!important}' + H + ' select option{color:#242327!important;background:#fff!important}' +
    H + ' button[aria-pressed]{order:-1!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;width:100%!important;min-height:48px!important;margin:0!important;padding:0!important;border:0!important;background:transparent!important;color:#242327!important;font-size:15px!important;font-weight:600!important;text-align:left!important;cursor:pointer!important}' +
    H + ' button[aria-pressed]::after{content:""!important;flex:none!important;width:52px!important;height:32px!important;border-radius:16px!important;background:radial-gradient(circle 12px at 16px 16px,#fff 97%,transparent) no-repeat,#8C8598!important;transition:background-position .2s,background-color .2s!important}' +
    H + ' button[aria-pressed="true"]::after{background:radial-gradient(circle 12px at 16px 16px,#fff 97%,transparent) 20px 0 no-repeat,#7156D9!important}' +
    H + ' button:not([aria-pressed]):not(.wf-cerrar){min-height:48px!important;padding:0 14px!important;border:1px solid #8C8598!important;border-radius:10px!important;background:#fff!important;color:#242327!important;font-size:15px!important;cursor:pointer!important}' +
    H + ' .wf-info{display:block!important;max-width:none!important;margin:16px 0 0!important;padding:14px 0 0!important;border-top:1px solid #DDD8E7!important;font-size:14px!important;color:#242327!important}' +
    H + ' :is(button,select):focus-visible,html body .wf-pestana.wf-boton:focus-visible{outline:3px solid #7156D9!important;outline-offset:2px!important}' +
    'html body .wf-pestana.wf-boton:not(#_):not(#_){position:fixed!important;z-index:2147482999!important;inset:auto 0 88px auto!important;display:flex!important;align-items:center!important;gap:8px!important;width:auto!important;min-width:44px!important;height:44px!important;min-height:0!important;margin:0!important;padding:0 12px!important;border:1px solid #DDD8E7!important;border-right:0!important;border-radius:12px 0 0 12px!important;background:#fff!important;color:#4B34A8!important;box-shadow:0 6px 20px rgba(27,22,64,.2)!important;font:600 14px/1 system-ui,"Segoe UI",Arial,sans-serif!important;cursor:pointer!important;opacity:1!important;transform:none!important}' +
    'html body .wf-pestana.wf-boton svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}body:not(.' + k + ') .wf-pestana.wf-boton:not(#_):not(#_):not(#_){display:none!important}' +
    '@media(max-width:640px){' + H + '{inset:auto 0 0 0!important;width:100%!important;max-width:none!important;max-height:78vh!important;border-width:1px 0 0!important;border-radius:20px 20px 0 0!important;padding-bottom:calc(24px + env(safe-area-inset-bottom))!important}html body .wf-pestana.wf-boton:not(#_):not(#_) span{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip-path:inset(50%)!important}}' +
    '@media(prefers-reduced-motion:no-preference){' + H + '{animation:wf-sube .26s cubic-bezier(.2,.7,.2,1) both}@keyframes wf-sube{from{transform:translateY(28px);opacity:0}}}' +
    '@media print{.barra-wf,.wf-pestana{display:none!important}}';
  document.head.appendChild(css);
  hoja.classList.add('wf-hoja'); hoja.id = hoja.id || 'wf-hoja'; hoja.setAttribute('role', 'dialog'); hoja.setAttribute('aria-label', 'Controles del prototipo');
  var cab = document.createElement('div'); cab.className = 'wf-cab';
  cab.innerHTML = '<b>Controles del prototipo</b><button type="button" class="wf-cerrar" aria-label="Cerrar los controles"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>';
  var ayuda = document.createElement('p'); ayuda.className = 'wf-ayuda'; ayuda.textContent = 'No son parte del producto: sirven para probarlo.';
  hoja.insertBefore(ayuda, hoja.firstChild); hoja.insertBefore(cab, ayuda);
  var bt = document.createElement('button'); bt.type = 'button'; bt.className = 'wf-pestana wf-boton'; bt.setAttribute('aria-controls', hoja.id); bt.title = 'Controles del prototipo';
  bt.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="3"/><circle cx="8" cy="17" r="3"/></svg><span>Controles</span>'; b.appendChild(bt);
  // La hoja ya dice que son de prueba: no se repite en cada control. El interruptor ya dice sí o no.
  function limpiar() {
    hoja.querySelectorAll('label').forEach(function (l) { l.childNodes.forEach(function (n) { if (n.nodeType === 3 && /\(solo demostraci/i.test(n.data)) n.data = n.data.replace(/\s*\(solo demostraci[oó]n\)/i, ''); }); });
    hoja.querySelectorAll('button[aria-pressed]').forEach(function (x) { if (/:\s*(sí|si|no)\s*$/i.test(x.textContent)) x.textContent = x.textContent.replace(/:\s*(sí|si|no)\s*$/i, ''); });
  }
  function poner(abre, foco) { b.classList.toggle(k, !abre); bt.setAttribute('aria-expanded', String(abre)); if (abre) limpiar(); if (foco) (abre ? cab.querySelector('button') : bt).focus({ preventScroll: true }); }
  bt.addEventListener('click', function () { poner(true, true); }); cab.querySelector('button').addEventListener('click', function () { poner(false, true); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !b.classList.contains(k)) poner(false, true); });
  document.addEventListener('pointerdown', function (e) { if (!b.classList.contains(k) && !hoja.contains(e.target) && !bt.contains(e.target)) poner(false); });
  hoja.addEventListener('click', function (e) { if (e.target.closest('button[aria-pressed]')) limpiar(); });
  hoja.addEventListener('change', function (e) { if (e.target.id === 'wf-ir') poner(false); });
  poner(false);   // arranca cerrada: la página se ve como es
})();
