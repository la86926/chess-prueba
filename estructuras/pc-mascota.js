/* PC · Mascota sentada sobre el borde superior del tablero (Aprende, PC1 y PC2)
   - Quieta respira suave; un toque (o pasar el ratón): levanta la guitarra un momento.
   - Al resolver un ejercicio festeja: baila, suben notas musicales y levanta la guitarra cada tanto.
     Al cargar otro ejercicio se calma.
   - Se elige o se quita en el menú lateral («Mascota», c17/mascota-menu.js); el doble toque lo abre ahí.
   La lista y lo guardado están en pc-mascotas.js. */
(function(){
  'use strict';
  if (window.__pcMascota) return;
  window.__pcMascota = true;
  var M = window.PCMascotas, actual = M.actual;
  var EN_APRENDE = !!document.getElementById('aa-tutor-cara');
  function precargar(m){ return m.poses.map(function(src){ var i = new Image(); i.src = src; return i; }); }
  var PROPORCION = 949 / 1016;           // ancho / alto de la caja del personaje
  var CUADRO_MS = 85;
  var DOBLE_MS = 320;
  var CLAVE_AVISO = 'pc_mascota_aviso_v2';
  var reducido = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);

  function nota(color, doble){
    return doble
      ? '<svg viewBox="0 0 40 40"><path d="M14 30V9l20-5v21" fill="none" stroke="' + color + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 13l20-5" stroke="' + color + '" stroke-width="5"/><ellipse cx="10" cy="30" rx="6" ry="5" fill="' + color + '"/><ellipse cx="30" cy="25" rx="6" ry="5" fill="' + color + '"/></svg>'
      : '<svg viewBox="0 0 40 40"><path d="M22 30V6q8 2 10 9" fill="none" stroke="' + color + '" stroke-width="4" stroke-linecap="round"/><ellipse cx="17" cy="30" rx="7" ry="5.5" fill="' + color + '"/></svg>';
  }
  var COLORES = ['#FF9FB0', '#B9A4F2', '#8CC4EC', '#F5C96A'];
  var NOTAS = '<div class="pcm-notas" aria-hidden="true">' +
    COLORES.map(function(c, i){ return '<i class="n' + (i + 1) + '">' + nota(c, i % 2 === 1) + '</i>'; }).join('') + '</div>';

  var CSS = '' +
  /* ---------- la mascota ---------- */
  '.pc-mascota{position:absolute;z-index:30;touch-action:manipulation;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;cursor:pointer;transform-origin:50% 100%}' +
  '.pc-mascota,.pc-mascota *{-webkit-tap-highlight-color:transparent;outline:none}' +
  '.pc-mascota .pcm-sombra{position:absolute;left:18%;right:18%;bottom:-3%;height:8%;border-radius:50%;background:rgba(0,0,0,.2);filter:blur(1.5px);transform-origin:50% 50%}' +
  '.pc-mascota .pcm-baile{position:absolute;inset:0;transform-origin:50% 100%;animation:pcmRespira 3.4s ease-in-out infinite}' +
  '.pc-mascota .pcm-presion{position:absolute;inset:0;transform-origin:50% 100%;transition:transform .5s cubic-bezier(.3,1.9,.5,1)}' +
  '.pc-mascota.presionada .pcm-presion{transform:scale(1.08,.86);transition:transform .1s ease-out}' +
  '.pc-mascota .pcm-salto{position:absolute;inset:0;transform-origin:50% 100%}' +
  '.pc-mascota .pcm-salto.salta{animation:pcmImpulso .5s ease-in-out}' +
  '.pc-mascota .pcm-pose{position:absolute;left:-12.223%;top:-14.567%;width:114.226%;height:114.567%;max-width:none;display:block;pointer-events:none;-webkit-user-drag:none;opacity:0}' +
  '.pc-mascota[data-pose="0"] .pcm-pose.p0,.pc-mascota[data-pose="1"] .pcm-pose.p1,.pc-mascota[data-pose="2"] .pcm-pose.p2,.pc-mascota[data-pose="3"] .pcm-pose.p3{opacity:1}' +
  '.pc-mascota .pcm-notas{position:absolute;inset:-35% -15% 35% -45%;pointer-events:none;display:none}' +
  '.pc-mascota .pcm-notas i{position:absolute;bottom:0;width:30%;max-width:22px;aspect-ratio:1;opacity:0;animation:pcmNota 2.6s ease-out infinite}' +
  '.pc-mascota .pcm-notas i svg{width:100%;height:100%;display:block;filter:drop-shadow(0 1px 1.5px rgba(0,0,0,.15))}' +
  '.pc-mascota .pcm-notas .n1{left:0;animation-delay:0s}.pc-mascota .pcm-notas .n2{right:0;animation-delay:-.65s}' +
  '.pc-mascota .pcm-notas .n3{left:22%;animation-delay:-1.3s}.pc-mascota .pcm-notas .n4{left:55%;animation-delay:-1.95s}' +
  '.pc-mascota.festeja .pcm-baile{animation:pcmBaile 1s ease-in-out infinite}' +
  '.pc-mascota.festeja .pcm-sombra{animation:pcmSombra 1s ease-in-out infinite}' +
  '.pc-mascota.festeja .pcm-notas{display:block}' +
  '.pc-mascota.aterriza .pcm-presion{animation:pcmAterriza .55s cubic-bezier(.3,1.5,.5,1)}' +
  /* destellos (al festejar y al volver) */
  '.pcm-chispas{position:absolute;left:50%;top:55%;width:0;height:0;pointer-events:none;z-index:31}' +
  '.pcm-chispas i{position:absolute;left:-3px;top:-3px;width:6px;height:6px;border-radius:50%;opacity:0;animation:pcmChispa .7s cubic-bezier(.2,.8,.3,1) forwards}' +
  /* aviso de la primera vez */
  '.pc-mascota .pcm-globo{position:absolute;right:-4px;top:calc(100% + 12px);transform:translateY(-6px) scale(.9);transform-origin:85% 0;opacity:0;pointer-events:none;white-space:nowrap;padding:7px 12px;border-radius:14px;background:#fff;color:#3a3a40;font:600 12.5px/1.25 -apple-system,BlinkMacSystemFont,"SF Pro Text","Segoe UI",Roboto,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.16),0 0 0 .5px rgba(0,0,0,.06);transition:opacity .28s ease,transform .32s cubic-bezier(.34,1.56,.64,1)}' +
  '.pc-mascota .pcm-globo:after{content:"";position:absolute;right:22px;bottom:100%;border:6px solid transparent;border-bottom-color:#fff}' +
  '.pc-mascota .pcm-globo.visible{opacity:1;transform:none}' +
  'html[data-modo="oscuro"] .pc-mascota .pcm-globo{background:#2c2c30;color:#f2f2f5;box-shadow:0 6px 18px rgba(0,0,0,.4),0 0 0 .5px rgba(255,255,255,.1)}' +
  'html[data-modo="oscuro"] .pc-mascota .pcm-globo:after{border-bottom-color:#2c2c30}' +

  /* ---------- movimientos ---------- */
  '@keyframes pcmRespira{0%,100%{transform:scale(1,1)}50%{transform:scale(1.018,.986) translateY(.5%)}}' +
  '@keyframes pcmBaile{0%{transform:translateY(0) rotate(0) scale(1,1)}25%{transform:translateY(-5%) rotate(-5deg) scale(.98,1.03)}50%{transform:translateY(0) rotate(0) scale(1.04,.96)}75%{transform:translateY(-5%) rotate(5deg) scale(.98,1.03)}100%{transform:translateY(0) rotate(0) scale(1,1)}}' +
  '@keyframes pcmSombra{0%,50%,100%{transform:scale(1);opacity:1}25%,75%{transform:scale(.82);opacity:.7}}' +
  '@keyframes pcmImpulso{0%{transform:translateY(0) scale(1,1)}22%{transform:translateY(0) scale(1.07,.9)}50%{transform:translateY(-8%) scale(.96,1.06)}78%{transform:translateY(0) scale(1.03,.97)}100%{transform:none}}' +
  '@keyframes pcmAterriza{0%{transform:scale(1.14,.82)}45%{transform:scale(.95,1.07)}75%{transform:scale(1.02,.98)}100%{transform:none}}' +
  '@keyframes pcmNota{0%{opacity:0;transform:translate(0,0) rotate(-10deg) scale(.6)}15%{opacity:1}50%{transform:translate(6px,-60%) rotate(10deg) scale(1)}80%{opacity:1}100%{opacity:0;transform:translate(-4px,-130%) rotate(-8deg) scale(.9)}}' +
  '@keyframes pcmChispa{0%{opacity:0;transform:translate(0,0) scale(.3)}20%{opacity:1}100%{opacity:0;transform:translate(var(--cx),var(--cy)) scale(1)}}' +
  '@media (prefers-reduced-motion:reduce){.pc-mascota .pcm-baile{animation:none}.pc-mascota.festeja .pcm-baile{animation-duration:2s}.pcm-chispas{display:none}}';

  var estilo = document.createElement('style');
  estilo.id = 'pc-mascota-css';
  estilo.textContent = CSS;
  (document.head || document.documentElement).appendChild(estilo);

  function animar(nodo, cuadros, opc){
    if (nodo && nodo.animate && !reducido) {
      try { return nodo.animate(cuadros, opc); } catch (e) {}
    }
    return null;
  }
  function alTerminar(a, fn, ms){
    var hecho = false;
    function f(){ if (!hecho) { hecho = true; fn(); } }
    if (a) { a.onfinish = f; a.oncancel = f; }
    setTimeout(f, a ? (ms || 1200) + 200 : 0);
  }

  /* ---------- ubicación: sentada sobre el borde superior del tablero ---------- */
  var el = null;

  function partes(){
    var b = document.getElementById('board');
    if (!b) return null;
    var marco = b.closest ? (b.closest('.frame') || b.parentElement) : b.parentElement;
    var col = marco && marco.parentElement;
    if (!col) return null;
    var rm = marco.getBoundingClientRect();
    if (!rm.width) return null;
    var cab = col.querySelector('.boardhead') || ((b.closest && b.closest('.boardcol')) || document).querySelector('.boardhead');
    return { marco: marco, col: col, rm: rm, cab: cab };
  }
  function visible(n){ if (!n) return null; var r = n.getBoundingClientRect(); return (r.width && r.height) ? r : null; }

  function colocar(){
    if (!el) return;
    var p = partes();
    if (!p) { el.style.visibility = 'hidden'; return; }
    el.style.visibility = '';
    if (getComputedStyle(p.col).position === 'static') p.col.style.position = 'relative';
    if (el.parentElement !== p.col) p.col.appendChild(el);
    var rc = p.col.getBoundingClientRect(), rm = p.rm;
    var alto = Math.round(Math.max(56, Math.min(78, rm.width * 0.15)));
    /* Aprende Ajedrez: no más alta que el hueco entre las pestañas y el tablero (se mide con la página arriba) */
    if (EN_APRENDE) {
      var bf = document.getElementById('aa-barra-fija');
      if (bf && (window.scrollY || 0) < 1) { var rbf = bf.getBoundingClientRect(); if (rbf.height) el._hueco = rm.top - rbf.bottom - 4; }
      if (el._hueco > 0) alto = Math.round(Math.max(44, Math.min(alto, el._hueco)));
    }
    var ancho = Math.round(alto * PROPORCION);
    /* a la derecha: las flechas de los métodos o el corazón de Aprende Ajedrez */
    var derecha = p.cab && (visible(p.cab.querySelector('.boardhead-right')) || visible(p.cab.querySelector('.aa-corazon')));
    var borde = derecha ? Math.min(derecha.left - 14, rm.right - 10) : rm.right - 12;
    var minimo = rm.left + 8;
    var x = Math.max(minimo, borde - ancho);
    el.style.width = ancho + 'px';
    el.style.height = alto + 'px';
    /* si cambia de sitio, se desliza con «translate»: sin recalcular la página
       en cada fotograma ni chocar con las animaciones propias de la mascota (que usan transform) */
    var nuevoLeft = Math.round(x - rc.left), viejoLeft = parseFloat(el.style.left);
    el.style.left = nuevoLeft + 'px';
    if (!isNaN(viejoLeft) && Math.abs(viejoLeft - nuevoLeft) > 2 && el.animate) {
      try { if (!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches))
        el.animate([{ translate: (viejoLeft - nuevoLeft) + 'px 0px' }, { translate: '0px 0px' }], { duration: 450, easing: 'cubic-bezier(.2,.8,.2,1)' });
      } catch (e) {}
    }
    el.style.top = Math.round(rm.top - rc.top - alto + alto * 0.05) + 'px';
    /* Aprende Ajedrez: el título de la lección termina antes de la mascota, nunca pasa por debajo */
    var tit = p.cab && p.cab.querySelector('.aa-titulo');
    if (tit) {
      tit.style.maxWidth = '';
      var rt = tit.getBoundingClientRect(), arriba = rm.top - alto + alto * 0.05;
      if (rt.width && rt.bottom > arriba && rt.right > x - 8 && rt.left < x) tit.style.maxWidth = Math.max(120, Math.round(x - rt.left - 8)) + 'px';
    }
  }
  function liberarTitulo(){ var t = document.querySelector('.aa-titulo'); if (t) t.style.maxWidth = ''; }

  /* ---------- crear / quitar la mascota ---------- */
  var festejo = { activo: false, t: [] };
  var gesto = null;

  function crear(){
    if (el) return el;
    el = document.createElement('div');
    el.className = 'pc-mascota';
    el.id = 'pc-mascota';
    el.setAttribute('data-pose', '0');
    el.setAttribute('role', 'button');
    el.setAttribute('tabindex', '0');
    el.setAttribute('aria-label', 'Mascota. Doble toque para cambiarla.');
    el.innerHTML = '<div class="pcm-sombra"></div>' + NOTAS +
      '<div class="pcm-baile"><div class="pcm-presion"><div class="pcm-salto">' +
      actual().poses.map(function(src, i){ return '<img class="pcm-pose p' + i + '" src="' + src + '" alt="" draggable="false">'; }).join('') +
      '</div></div></div>';
    activarGestos(el);
    colocar();
    return el;
  }
  function destruir(){
    calmar();
    if (gesto) gesto.limpiar();
    if (el && el.parentElement) el.parentElement.removeChild(el);
    el = null;
    liberarTitulo();
  }

  function posar(p){ if (el) el.setAttribute('data-pose', String(p)); }
  function impulso(){
    var s = el && el.querySelector('.pcm-salto');
    if (!s) return;
    s.classList.remove('salta'); void s.offsetWidth; s.classList.add('salta');
  }
  function chispas(cuantas, radio){
    if (!el || reducido) return;
    var c = document.createElement('div');
    c.className = 'pcm-chispas';
    for (var i = 0; i < cuantas; i++) {
      var a = (Math.PI * 2 * i / cuantas) - Math.PI / 2 + (Math.random() - .5) * .4;
      var r = radio * (0.8 + Math.random() * 0.4);
      var s = document.createElement('i');
      s.style.background = COLORES[i % COLORES.length];
      s.style.setProperty('--cx', Math.round(Math.cos(a) * r) + 'px');
      s.style.setProperty('--cy', Math.round(Math.sin(a) * r) + 'px');
      s.style.animationDelay = (i * 12) + 'ms';
      c.appendChild(s);
    }
    el.appendChild(c);
    setTimeout(function(){ if (c.parentElement) c.parentElement.removeChild(c); }, 1000);
  }

  /* Festejo como en Aprende Ajedrez: baila, notas y guitarra en alto cada tanto */
  function festejar(){
    if (!el) return;
    calmar();
    festejo.activo = true;
    el.classList.add('festeja');
    chispas(8, (el.offsetHeight || 60) * 0.85);
    (function ciclo(){
      if (!festejo.activo) return;
      var t = 0;
      festejo.t.push(setTimeout(impulso, 0));
      [1, 2, 3].forEach(function(p){ festejo.t.push(setTimeout(function(){ posar(p); }, t += CUADRO_MS)); });
      t += 1000;
      festejo.t.push(setTimeout(impulso, t));
      [2, 1, 0].forEach(function(p){ festejo.t.push(setTimeout(function(){ posar(p); }, t += CUADRO_MS)); });
      festejo.t.push(setTimeout(ciclo, t + 1600));
    })();
    avisoPrimeraVez();
  }
  function calmar(){
    festejo.activo = false;
    festejo.t.forEach(clearTimeout); festejo.t = [];
    if (el) el.classList.remove('festeja');
    posar(0);
  }

  function avisoPrimeraVez(){
    var visto = true;
    try { visto = localStorage.getItem(CLAVE_AVISO) === '1'; } catch (e) {}
    if (visto || !el) return;
    try { localStorage.setItem(CLAVE_AVISO, '1'); } catch (e) {}
    var g = document.createElement('div');
    g.className = 'pcm-globo';
    g.textContent = 'Doble toque para cambiarme';
    var nodo = el;
    nodo.appendChild(g);
    setTimeout(function(){ g.classList.add('visible'); }, 500);
    setTimeout(function(){ g.classList.remove('visible'); }, 3000);
    setTimeout(function(){ if (g.parentElement) g.parentElement.removeChild(g); }, 3400);
  }

  /* Un toque: levanta la guitarra un momento. Doble toque: abre el menú en «Mascota». */
  function activarGestos(nodo){
    var ultimo = 0, tUno = null, tLev = [];
    function levantar(){
      if (festejo.activo) { impulso(); return; }
      tLev.forEach(clearTimeout); tLev = [];
      var t = 0;
      impulso();
      [1, 2, 3].forEach(function(p){ tLev.push(setTimeout(function(){ posar(p); }, t += CUADRO_MS)); });
      t += 900;
      tLev.push(setTimeout(impulso, t));
      [2, 1, 0].forEach(function(p){ tLev.push(setTimeout(function(){ posar(p); }, t += CUADRO_MS)); });
    }
    function abajo(e){
      e.preventDefault(); e.stopPropagation();
      nodo.classList.add('presionada');
    }
    function arriba(e){
      e.preventDefault(); e.stopPropagation();
      nodo.classList.remove('presionada');
      var ahora = Date.now();
      if (ahora - ultimo < DOBLE_MS) {
        ultimo = 0; clearTimeout(tUno);
        abrirMenu();
        return;
      }
      ultimo = ahora;
      clearTimeout(tUno);
      tUno = setTimeout(levantar, DOBLE_MS - 40);
    }
    /* computadora (ratón): al pasar por encima, la mascota hace lo mismo que con un clic; no se repite
       mientras dura su animación */
    var ultimoPaso = 0;
    nodo.addEventListener('pointerenter', function(e){
      if (e.pointerType !== 'mouse') return;
      if (!(window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches)) return;
      var ahora = Date.now();
      if (ahora - ultimoPaso < 1800) return;
      ultimoPaso = ahora;
      levantar();
    });
    nodo.addEventListener('pointerdown', abajo);
    nodo.addEventListener('pointerup', arriba);
    nodo.addEventListener('pointercancel', function(){ nodo.classList.remove('presionada'); });
    nodo.addEventListener('pointerleave', function(){ nodo.classList.remove('presionada'); });
    nodo.addEventListener('keydown', function(e){
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abrirMenu(); }
    });
    ['mousedown','touchstart','click','dblclick','contextmenu'].forEach(function(t){
      nodo.addEventListener(t, function(e){ e.stopPropagation(); if (t !== 'mousedown' && t !== 'touchstart') e.preventDefault(); }, { passive: false });
    });
    gesto = { limpiar: function(){ clearTimeout(tUno); tLev.forEach(clearTimeout); } };
  }

  /* ---------- cambiar, poner y quitar ---------- */
  function abrirMenu(){ try { if (window.parent !== window && parent.C17Mascota) parent.C17Mascota.abrir(); } catch (e) {} }
  function cuandoCargue(m, fn){
    var imgs = precargar(m), n = 0, hecho = false;
    function fin(){ if (!hecho) { hecho = true; fn(); } }
    function uno(){ if (++n >= imgs.length) fin(); }
    imgs.forEach(function(i){ if (i.complete) uno(); else { i.onload = uno; i.onerror = uno; } });
    setTimeout(fin, 1500);
  }
  function cambiarPoses(m){
    var nodo = el;
    if (!nodo) return;
    var estabaFestejando = festejo.activo;
    calmar();
    var sale = animar(nodo, [
      { transform: 'scale(1) rotate(0)', opacity: 1, filter: 'blur(0)' },
      { transform: 'scale(1.08,.9) rotate(0)', opacity: 1, filter: 'blur(0)', offset: .3 },
      { transform: 'scale(.15) rotate(-25deg)', opacity: 0, filter: 'blur(4px)' }
    ], { duration: 260, easing: 'cubic-bezier(.5,0,.75,0)', fill: 'forwards' });
    var listos = 0;
    function intercambiar(){
      if (++listos < 2 || el !== nodo) return;
      m = actual(); /* si se tocaron varias seguidas, vale la última */
      Array.prototype.forEach.call(nodo.querySelectorAll('.pcm-pose'), function(img, i){ img.src = m.poses[i]; });
      posar(0);
      var entra = animar(nodo, [
        { transform: 'scale(.15) rotate(25deg)', opacity: 0, filter: 'blur(4px)' },
        { transform: 'scale(1.14) rotate(-4deg)', opacity: 1, filter: 'blur(0)', offset: .55 },
        { transform: 'scale(.95) rotate(1deg)', opacity: 1, filter: 'blur(0)', offset: .8 },
        { transform: 'scale(1) rotate(0)', opacity: 1, filter: 'blur(0)' }
      ], { duration: 520, easing: 'cubic-bezier(.2,.8,.3,1)' });
      if (sale) try { sale.cancel(); } catch (e) {}
      chispas(9, (nodo.offsetHeight || 60) * .85);
      alTerminar(entra, function(){ if (estabaFestejando && el === nodo) festejar(); else impulso(); }, 520);
    }
    alTerminar(sale, intercambiar, 260);
    cuandoCargue(m, intercambiar);
  }
  function entrar(){
    crear();
    var nodo = el;
    nodo.classList.add('aterriza');
    var a = animar(nodo, [
      { transform: 'translateY(-14px) scale(.4)', opacity: 0 },
      { transform: 'translateY(0) scale(1)', opacity: 1 }
    ], { duration: 320, easing: 'cubic-bezier(.3,1.3,.5,1)', fill: 'backwards' });
    alTerminar(a, function(){ if (el === nodo) chispas(7, (nodo.offsetHeight || 60) * .75); }, 320);
    setTimeout(function(){ nodo.classList.remove('aterriza'); }, 900);
  }
  function salir(){
    calmar();
    var nodo = el; el = null; liberarTitulo();
    nodo.style.pointerEvents = 'none';
    var a = animar(nodo, [
      { transform: 'scale(1)', opacity: 1 },
      { transform: 'scale(1.08,.9)', opacity: 1, offset: .3 },
      { transform: 'scale(.2) rotate(-20deg)', opacity: 0 }
    ], { duration: 280, easing: 'cubic-bezier(.5,0,.75,0)', fill: 'forwards' });
    alTerminar(a, function(){ if (gesto && !el) gesto.limpiar(); if (nodo.parentElement) nodo.parentElement.removeChild(nodo); }, 280);
  }
  /* deja la mascota como diga lo guardado (lo llaman el menú y los cambios que llegan con Mi ID) */
  function aplicarEstado(animado){
    if (M.oculta()) { if (el) { if (animado) salir(); else destruir(); } }
    else if (!el) { if (animado) cuandoCargue(actual(), function(){ if (!el && !M.oculta()) entrar(); }); else crear(); }
    else if (el.querySelector('.pcm-pose.p0').getAttribute('src') !== actual().poses[0]) cambiarPoses(actual());
    if (EN_APRENDE) try { window.dispatchEvent(new CustomEvent('pcmascota-cambio')); } catch (e) {}
  }
  window.addEventListener('storage', function(e){ if (e.key === null || e.key === M.OCULTA || e.key === M.ELEGIDA) aplicarEstado(true); });

  window.addEventListener('resize', colocar);
  window.addEventListener('orientationchange', function(){ setTimeout(colocar, 250); });
  setInterval(function(){ if (!document.hidden) colocar(); }, 1200);

  /* Enganche con la app: onSolved() festeja, load() (cambio de ejercicio) calma */
  function enganchar(){
    if (typeof window.onSolved !== 'function' || typeof window.load !== 'function') return false;
    var solvedOriginal = window.onSolved, loadOriginal = window.load;
    window.onSolved = function(){
      var r = solvedOriginal.apply(this, arguments);
      try { festejar(); } catch (e) {}
      return r;
    };
    window.load = function(){
      try { calmar(); } catch (e) {}
      var r = loadOriginal.apply(this, arguments);
      setTimeout(colocar, 60);
      return r;
    };
    return true;
  }
  function iniciar(){
    enganchar();
    aplicarEstado(false);
    setTimeout(colocar, 300);
    setTimeout(colocar, 1200);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar, { once: true });
  else iniciar();

  /* API: mostrar() festeja (lo usa el tutorial), quitar() la calma (al cambiar de sección) */
  window.pcMascota = {
    mostrar: function(){ if (el) festejar(); },
    quitar: calmar,
    festejar: festejar,
    calmar: calmar,
    aplicar: aplicarEstado
  };
})();
