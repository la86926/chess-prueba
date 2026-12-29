/* Chess de L · funciones del tablero, comunes a PC1, PC2 y Aprende Ajedrez.
   Aquí solo hay funciones y datos fijos: lo que se ejecuta al cargar está en
   pc-tactica.js (PC1 y Aprende) y en index2.html (PC2). Un arreglo aquí vale para las tres. */
const LV={F:'Fácil',I:'Intermedio',A:'Avanzado'};
const PIECES={"bB":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 45 45\"><g fill=\"none\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><g fill=\"#000\" stroke-linecap=\"butt\"><path d=\"M9 36c3.4-1 10.1.4 13.5-2 3.4 2.4 10.1 1 13.5 2 0 0 1.6.5 3 2-.7 1-1.6 1-3 .5-3.4-1-10.1.5-13.5-1-3.4 1.5-10.1 0-13.5 1-1.4.5-2.3.5-3-.5 1.4-2 3-2 3-2z\"/><path d=\"M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z\"/><path d=\"M25 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0z\"/></g><path stroke=\"#ececec\" stroke-linejoin=\"miter\" d=\"M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5\"/></g></svg>","bK":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 45 45\"><g fill=\"none\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path stroke-linejoin=\"miter\" d=\"M22.5 11.6V6\"/><path fill=\"#000\" stroke-linecap=\"butt\" stroke-linejoin=\"miter\" d=\"M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5\"/><path fill=\"#000\" d=\"M11.5 37a22.3 22.3 0 0 0 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10z\"/><path stroke-linejoin=\"miter\" d=\"M20 8h5\"/><path stroke=\"#ececec\" d=\"M32 29.5s8.5-4 6-9.7C34.1 14 25 18 22.5 24.6v2.1-2.1C20 18 9.9 14 7 19.9c-2.5 5.6 4.8 9 4.8 9\"/><path stroke=\"#ececec\" d=\"M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0\"/></g></svg>","bN":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 45 45\"><g fill=\"none\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path fill=\"#000\" d=\"M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21\"/><path fill=\"#000\" d=\"M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.04-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-1-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-2 2.5-3c1 0 1 3 1 3\"/><path fill=\"#ececec\" stroke=\"#ececec\" d=\"M9.5 25.5a.5.5 0 1 1-1 0 .5.5 0 1 1 1 0m5.43-9.75a.5 1.5 30 1 1-.86-.5.5 1.5 30 1 1 .86.5\"/><path fill=\"#ececec\" stroke=\"none\" d=\"m24.55 10.4-.45 1.45.5.15c3.15 1 5.65 2.49 7.9 6.75S35.75 29.06 35.25 39l-.05.5h2.25l.05-.5c.5-10.06-.88-16.85-3.25-21.34s-5.79-6.64-9.19-7.16z\"/></g></svg>","bP":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 45 45\"><path stroke=\"#000\" stroke-linecap=\"round\" stroke-width=\"1.5\" d=\"M22.5 9a4 4 0 0 0-3.22 6.38 6.48 6.48 0 0 0-.87 10.65c-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47a6.46 6.46 0 0 0-.87-10.65A4.01 4.01 0 0 0 22.5 9z\"/></svg>","bQ":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 45 45\"><g fill-rule=\"evenodd\" stroke=\"#000\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><g stroke=\"none\"><circle cx=\"6\" cy=\"12\" r=\"2.75\"/><circle cx=\"14\" cy=\"9\" r=\"2.75\"/><circle cx=\"22.5\" cy=\"8\" r=\"2.75\"/><circle cx=\"31\" cy=\"9\" r=\"2.75\"/><circle cx=\"39\" cy=\"12\" r=\"2.75\"/></g><path stroke-linecap=\"butt\" d=\"M9 26c8.5-1.5 21-1.5 27 0l2.5-12.5L31 25l-.3-14.1-5.2 13.6-3-14.5-3 14.5-5.2-13.6L14 25 6.5 13.5z\"/><path stroke-linecap=\"butt\" d=\"M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z\"/><path fill=\"none\" stroke-linecap=\"butt\" d=\"M11 38.5a35 35 1 0 0 23 0\"/><path fill=\"none\" stroke=\"#ececec\" d=\"M11 29a35 35 1 0 1 23 0m-21.5 2.5h20m-21 3a35 35 1 0 0 22 0m-23 3a35 35 1 0 0 24 0\"/></g></svg>","bR":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 45 45\"><g fill-rule=\"evenodd\" stroke=\"#000\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path stroke-linecap=\"butt\" d=\"M9 39h27v-3H9zm3.5-7 1.5-2.5h17l1.5 2.5zm-.5 4v-4h21v4z\"/><path stroke-linecap=\"butt\" stroke-linejoin=\"miter\" d=\"M14 29.5v-13h17v13z\"/><path stroke-linecap=\"butt\" d=\"M14 16.5 11 14h23l-3 2.5zM11 14V9h4v2h5V9h5v2h5V9h4v5z\"/><path fill=\"none\" stroke=\"#ececec\" stroke-linejoin=\"miter\" stroke-width=\"1\" d=\"M12 35.5h21m-20-4h19m-18-2h17m-17-13h17M11 14h23\"/></g></svg>","wB":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 45 45\"><g fill=\"none\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><g fill=\"#fff\" stroke-linecap=\"butt\"><path d=\"M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.35.49-2.32.47-3-.5 1.35-1.94 3-2 3-2z\"/><path d=\"M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z\"/><path d=\"M25 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0z\"/></g><path stroke-linejoin=\"miter\" d=\"M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5\"/></g></svg>","wK":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 45 45\"><g fill=\"none\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path stroke-linejoin=\"miter\" d=\"M22.5 11.63V6M20 8h5\"/><path fill=\"#fff\" stroke-linecap=\"butt\" stroke-linejoin=\"miter\" d=\"M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5\"/><path fill=\"#fff\" d=\"M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10z\"/><path d=\"M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0\"/></g></svg>","wN":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 45 45\"><g fill=\"none\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path fill=\"#fff\" d=\"M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21\"/><path fill=\"#fff\" d=\"M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3\"/><path fill=\"#000\" d=\"M9.5 25.5a.5.5 0 1 1-1 0 .5.5 0 1 1 1 0m5.433-9.75a.5 1.5 30 1 1-.866-.5.5 1.5 30 1 1 .866.5\"/></g></svg>","wP":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 45 45\"><path fill=\"#fff\" stroke=\"#000\" stroke-linecap=\"round\" stroke-width=\"1.5\" d=\"M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z\"/></svg>","wQ":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 45 45\"><g fill=\"#fff\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path d=\"M8 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0m16.5-4.5a2 2 0 1 1-4 0 2 2 0 1 1 4 0M41 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0M16 8.5a2 2 0 1 1-4 0 2 2 0 1 1 4 0M33 9a2 2 0 1 1-4 0 2 2 0 1 1 4 0\"/><path stroke-linecap=\"butt\" d=\"M9 26c8.5-1.5 21-1.5 27 0l2-12-7 11V11l-5.5 13.5-3-15-3 15-5.5-14V25L7 14z\"/><path stroke-linecap=\"butt\" d=\"M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z\"/><path fill=\"none\" d=\"M11.5 30c3.5-1 18.5-1 22 0M12 33.5c6-1 15-1 21 0\"/></g></svg>","wR":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 45 45\"><g fill=\"#fff\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path stroke-linecap=\"butt\" d=\"M9 39h27v-3H9zm3-3v-4h21v4zm-1-22V9h4v2h5V9h5v2h5V9h4v5\"/><path d=\"m34 14-3 3H14l-3-3\"/><path stroke-linecap=\"butt\" stroke-linejoin=\"miter\" d=\"M31 17v12.5H14V17\"/><path d=\"m31 29.5 1.5 2.5h-20l1.5-2.5\"/><path fill=\"none\" stroke-linejoin=\"miter\" d=\"M11 14h23\"/></g></svg>"};
/* cada figura sabe su color (pz-w, pz-b) para poder darle contraste desde la hoja de estilos */
for(const k in PIECES)PIECES[k]=PIECES[k].replace('<svg ','<svg class="pz-'+k[0]+'" ');
/* si las casillas del tema son tan oscuras que las negras se pierden, llevan un borde claro */
(function(){
  const r=document.documentElement;
  function luz(c){const m=/^#([0-9a-f]{6})$/i.exec(c.trim());if(!m)return 1;const v=[0,2,4].map(i=>parseInt(m[1].substr(i,2),16)/255).map(x=>x<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4));return .2126*v[0]+.7152*v[1]+.0722*v[2];}
  function ver(){const s=getComputedStyle(r),l=Math.min(luz(s.getPropertyValue('--light')),luz(s.getPropertyValue('--dark'))),si=(l+.05)/.05<3;if(si!==r.hasAttribute('data-borde-negras'))r.toggleAttribute('data-borde-negras',si);}
  ver();new MutationObserver(ver).observe(r,{attributes:true,attributeFilter:['data-tablero','data-trama','style']});
})();
const FILES=['a','b','c','d','e','f','g','h'];
/* Persiana del encabezado (Ocultar / Mostrar).
   FLIP: el diseño cambia una sola vez y lo que está debajo se desliza, con transform, desde donde se
   veía hasta su sitio nuevo. Así va fluido en iPhone, iPad y computadora sin recalcular la página en
   cada fotograma. Si se pulsa a mitad de camino, parte desde donde va (sin saltos ni barras fantasma).
   Con «reducir movimiento» no hay desplazamiento: solo un fundido breve. */
function aplicarBanner(oculto,animar){
  const encabezado=document.querySelector('header.topbar'),boton=$('b-banner');
  if(!encabezado||!boton)return;
  boton.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 9.5l5.5 5.5 5.5-5.5"/></svg>';boton.setAttribute('aria-label',oculto?'Mostrar encabezado superior':'Ocultar encabezado superior');
  boton.setAttribute('aria-pressed',oculto?'true':'false');
  /* Android: persiana sin transform ni desenfoque de fondo. El encabezado conserva su tamaño y su diseño
     (nada se reacomoda por dentro); solo su margen inferior se recoge, así el contenido sube o baja de verdad,
     y la parte que el contenido ya cubrió se recorta: se enrolla como una persiana */
  if(animar&&encabezado.animate&&window.__esAndroid&&!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)){
    const raizA=document.documentElement;
    const visible=getComputedStyle(encabezado).display!=='none';
    const mbAhora=visible?parseFloat(getComputedStyle(encabezado).marginBottom)||0:0;
    const habia=!!bannerAnim;
    if(bannerAnim){const a=bannerAnim;bannerAnim=null;a.forEach(x=>{try{x.cancel();}catch(e){}});}
    const limpiarA=()=>{['overflow','minHeight','height','boxSizing','backdropFilter','webkitBackdropFilter'].forEach(k=>encabezado.style[k]='');raizA.removeAttribute('data-barra-anim');raizA.style.overflowAnchor='';};
    limpiarA();
    encabezado.style.display='';
    const H=encabezado.getBoundingClientRect().height||1;
    const mb0=parseFloat(getComputedStyle(encabezado).marginBottom)||0;
    /* cuánto está enrollada ahora (0 = a la vista, 1 = oculta) */
    const t0=!visible?1:(habia?Math.max(0,Math.min(1,(mb0-mbAhora)/H)):0);
    const t1=oculto?1:0;
    raizA.style.overflowAnchor='none';
    raizA.setAttribute('data-barra-anim',oculto?'cierra':'abre');
    raizA.setAttribute('data-barra',oculto?'oculta':'visible');
    encabezado.style.backdropFilter='none';encabezado.style.webkitBackdropFilter='none';
    const cuadro=t=>({marginBottom:(mb0-H*t).toFixed(2)+'px',clipPath:'inset(0px 0px '+(t*100).toFixed(2)+'% 0px)'});
    const D=Math.max(260,Math.round((oculto?640:720)*Math.abs(t1-t0)));
    const an=encabezado.animate([cuadro(t0),cuadro(t1)],{duration:D,easing:'cubic-bezier(.45,0,.2,1)',fill:'both'});
    bannerAnim=[an];
    an.onfinish=()=>{
      if(bannerAnim===null||bannerAnim[0]!==an)return;bannerAnim=null;
      if(oculto)encabezado.style.display='none';
      try{an.cancel();}catch(e){}
      limpiarA();
    };
    return;
  }
  const raizB=document.documentElement;
  const mover=[];
  for(let e=encabezado.nextElementSibling;e;e=e.nextElementSibling){
    if(e.tagName==='SCRIPT'||e.tagName==='STYLE')continue;
    const c=getComputedStyle(e);if(c.display==='none'||c.position==='fixed'||c.position==='absolute')continue;
    mover.push(e);
  }
  const ancla=mover[0]||null;
  // el título de la fila del ejercicio también se aparta del botón de menú: se mide para deslizarlo
  const izq=document.querySelector('.boardhead-left');
  const xIzq=izq?izq.getBoundingClientRect().left:0;
  // dónde se ve todo AHORA (con lo que esté animándose), antes de tocar nada
  const encVisible=getComputedStyle(encabezado).display!=='none';
  const rEnc=encVisible?encabezado.getBoundingClientRect():null;
  const opIni=encVisible?(parseFloat(getComputedStyle(encabezado).opacity)||0):0;
  const yIni=ancla?ancla.getBoundingClientRect().top:0;
  const habiaAnim=!!bannerAnim;
  if(bannerAnim){const a=bannerAnim;bannerAnim=null;a.forEach(x=>{try{x.cancel();}catch(e){}});}
  const limpiar=()=>{encabezado.classList.remove('topbar-anim');['position','top','left','width','boxSizing','zIndex','pointerEvents','overflow','minHeight','backdropFilter','webkitBackdropFilter'].forEach(k=>encabezado.style[k]='');raizB.removeAttribute('data-barra-anim');raizB.style.overflowAnchor='';};
  limpiar();
  const yaEsta=!habiaAnim&&encVisible===!oculto;
  const reducir=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!animar||!encabezado.animate||yaEsta){encabezado.style.display=oculto?'none':'';raizB.setAttribute('data-barra',oculto?'oculta':'visible');return;}
  // el navegador no debe mover el desplazamiento por su cuenta mientras cambia el diseño
  raizB.style.overflowAnchor='none';
  if(!reducir)raizB.setAttribute('data-barra-anim',oculto?'cierra':'abre');
  if(oculto){
    // el encabezado sale del flujo, pero sigue dibujado justo donde se veía mientras se desvanece
    encabezado.style.display='';
    const r=rEnc||encabezado.getBoundingClientRect();
    Object.assign(encabezado.style,{position:'absolute',top:(r.top+window.scrollY)+'px',left:(r.left+window.scrollX)+'px',width:r.width+'px',boxSizing:'border-box',zIndex:'1',pointerEvents:'none'});
    {const r2=encabezado.getBoundingClientRect();encabezado.style.top=(parseFloat(encabezado.style.top)+r.top-r2.top)+'px';encabezado.style.left=(parseFloat(encabezado.style.left)+r.left-r2.left)+'px';}
    raizB.setAttribute('data-barra','oculta');
  }else{
    encabezado.style.display='';
    raizB.setAttribute('data-barra','visible');
  }
  encabezado.classList.add('topbar-anim');
  const dy=ancla?yIni-ancla.getBoundingClientRect().top:0;
  // cuánto del encabezado tapaba ya el contenido al empezar (0 = nada; 1 = todo, como cuando estaba oculto)
  const fracIni=rEnc&&rEnc.height?Math.max(0,Math.min(1,(rEnc.bottom-yIni)/rEnc.height)):1;
  // tras interrumpir, si falta poco recorrido, la vuelta dura en proporción (nunca menos de 260 ms)
  const Hcompleto=rEnc&&rEnc.height?rEnc.height:(ancla?Math.abs(dy):0);
  const fraccion=habiaAnim&&Hcompleto?Math.min(1,Math.abs(dy)/Hcompleto):1;
  const D=Math.max(260,Math.round((oculto?640:720)*fraccion)),curva='cubic-bezier(.45,0,.2,1)',anims=[];
  if(reducir){
    anims.push(encabezado.animate([{opacity:opIni},{opacity:oculto?0:1}],{duration:oculto?120:220,easing:'ease-out',fill:'both'}));
    mover.forEach(e=>anims.push(e.animate([{opacity:.55},{opacity:1}],{duration:260,easing:'ease-out',fill:'backwards'})));
  }else{
    // persiana de verdad: el borde del contenido «enrolla» el encabezado. Lo que queda debajo del borde
    // se recorta (clip-path con la misma curva), así el contenido nunca pasa sobre texto visible
    const recorte=p=>'inset(0px 0px '+(Math.max(0,Math.min(1,p))*100).toFixed(2)+'% 0px)';
    const cuadrosEnc=oculto
      ?[{opacity:opIni,clipPath:recorte(fracIni)},{offset:.5,opacity:.25,clipPath:recorte(fracIni+(1-fracIni)*.5)},{opacity:0,clipPath:recorte(1)}]
      :[{opacity:opIni,clipPath:recorte(fracIni)},{offset:.35,opacity:Math.max(opIni,.35),clipPath:recorte(fracIni*.65)},{opacity:1,clipPath:recorte(0)}];
    anims.push(encabezado.animate(cuadrosEnc,{duration:D,easing:curva,fill:'both'}));
    if(Math.abs(dy)>.5)mover.forEach(e=>anims.push(e.animate([{transform:'translateY('+dy+'px)'},{transform:'translateY(0px)'}],{duration:D,easing:curva,fill:'backwards'})));
  }
  if(izq&&!reducir){
    const dx=xIzq-izq.getBoundingClientRect().left;
    if(Math.abs(dx)>.5)anims.push(izq.animate([{transform:'translateX('+dx+'px)'},{transform:'translateX(0px)'}],{duration:Math.min(D,420),delay:oculto?0:Math.min(200,D/3),easing:'cubic-bezier(.3,0,.2,1)',fill:'backwards'}));
  }
  bannerAnim=anims;
  anims[0].onfinish=()=>{
    if(bannerAnim!==anims)return;bannerAnim=null;
    if(oculto)encabezado.style.display='none';
    anims.forEach(x=>{try{x.cancel();}catch(e){}});
    limpiar();
  };
}
function loadHistLog(){
  try{const r=localStorage.getItem(PC_CLAVE+'hist_log');return r?JSON.parse(r):[];}
  catch(e){return [];}
}
function saveHistLog(){
  try{localStorage.setItem(PC_CLAVE+'hist_log',JSON.stringify(histLog));}catch(e){}
}
/* Para sincronizar: hasta cuándo se vació el historial y qué fechas se borraron una por una.
   Sin esto, otro dispositivo con la lista antigua las devolvería. */
function marcarCorteHistorial(t){
  try{localStorage.setItem(PC_CLAVE+'hist_corte',String(t));if(!t)localStorage.setItem(PC_CLAVE+'hist_quitados','[]');}catch(e){}
}
function anotarBorradoHistorial(t){
  let l=[];try{l=JSON.parse(localStorage.getItem(PC_CLAVE+'hist_quitados')||'[]');}catch(e){}
  if(!Array.isArray(l))l=[];
  l.push(t);try{localStorage.setItem(PC_CLAVE+'hist_quitados',JSON.stringify(l.slice(-600)));}catch(e){}
}
function loadSolvedAt(){
  try{const r=localStorage.getItem(PC_CLAVE+'solved_at');return r?JSON.parse(r):{};}
  catch(e){return {};}
}
function saveSolvedAt(){
  try{localStorage.setItem(PC_CLAVE+'solved_at',JSON.stringify(solvedAt));}catch(e){}
}
function buildList(){
  state.list = state.filter==='all' ? PUZZLES : PUZZLES.filter(p=>p.lv===state.filter);
}
function curr(){return state.list[state.i];}
function load(p){
  if(window.PCCine)PCCine.limpiar(); /* el cierre del ejercicio anterior no estorba al siguiente */
  state.game=new Chess(p.fen);
  state.fen=p.fen; state.uci=p.u.slice(); state.san=notacion(p);

  state.step=0; state.sel=null; state.busy=false; state.orient = p.o; state.freemode = (p.v===0); state.premove = null; state.lastMove = null;
  state.attemptHadError=false; state.attemptUsedHint=false; state.attemptUsedSolution=false;
  state.anaMoves=null; state.anaPtr=0;
  state.viewBack=false; state.liveMoves=null; state.solPausada=false;

stockfishPedido=false;
mostrarBarraAnalisis(false);
  /* un repaso o el reto no cambian «donde quedé» */
  if(!(window.pcPlan&&pcPlan.enSesion())){
    try{ localStorage.setItem(PC_CLAVE+'ultimo', p.n); }catch(e){}
    try{ sessionStorage.setItem(PC_CLAVE_PESTANA, p.n); }catch(e){}
  }
  anot().lista=[];
  renderHead(p); renderBoard(); renderMoves(); renderRef(p);

  setStatus(state.freemode?'free':'idle');
  if(window.pcPlan)pcPlan.alCargar(p);
}
function renderHead(p){
  $('exno').textContent=p.n;
  const chip=$('chip'); chip.textContent=LV[p.lv]; chip.className='chip '+p.lv;
  const side = p.o==='w'?'Blancas':'Negras';
  $('toplay').innerHTML='Juegan: <b>'+side+'</b>';
}
function renderBoard(){
  state.destPend=null;
  const b=state.game.board();
  boardEl.innerHTML='';
  const ranks = state.orient==='w'?[0,1,2,3,4,5,6,7]:[7,6,5,4,3,2,1,0];
  const files = state.orient==='w'?[0,1,2,3,4,5,6,7]:[7,6,5,4,3,2,1,0];
  for(const r of ranks){
    for(const f of files){
      const sq=FILES[f]+(8-r);
      const cell=document.createElement('div');
      const lightSquare = (r+f)%2===0;
      cell.className='sq '+(lightSquare?'l':'d');
      cell.dataset.sq=sq;
      const pc=b[r][f];
      if(pc){
        const s=document.createElement('span');
        s.className='pc';
        s.innerHTML=PIECES[(pc.color==='w'?'w':'b')+pc.type.toUpperCase()];
        s.dataset.sq=sq;
        cell.appendChild(s);
      }
      const edgeBottom = state.orient==='w'? r===7 : r===0;
      const edgeLeft   = state.orient==='w'? f===0 : f===7;
      if(edgeBottom){const c=document.createElement('span');c.className='coord f';c.textContent=FILES[f];cell.appendChild(c);}

 if(edgeLeft){const c=document.createElement('span');c.className='coord r';c.textContent=(8-r);cell.appendChild(c);}
      boardEl.appendChild(cell);
    }
  }

 paintLast();
  animarUltimaJugada();

  if (state.premove) {
    dibujarPremoveVisual(state.premove.from, state.premove.to);
  }
  pintarFlechas();
  marcarReyMate();
  if(state.freemode) analizarPosicion();
  ensenarLados();
}
function cellOf(sq){return boardEl.querySelector('.sq[data-sq="'+sq+'"]');}
function clearMarks(){boardEl.querySelectorAll('.mk,.cap').forEach(e=>e.remove());
  boardEl.querySelectorAll('.sq.sel').forEach(e=>e.classList.remove('sel'));}
function paintLast(){
  boardEl.querySelectorAll('.sq.last').forEach(e=>e.classList.remove('last'));
  const h=state.game.history({verbose:true});
  if(h.length){const m=h[h.length-1];[m.from,m.to].forEach(s=>{const c=cellOf(s);if(c)c.classList.add('last');});}
}
function showDests(sq){
  clearMarks();
  const c=cellOf(sq); if(c)c.classList.add('sel');
  const ms=state.game.moves({square:sq,verbose:true});
  for(const m of ms){
    const t=cellOf(m.to); if(!t)continue;
    if(m.flags.includes('c')||m.flags.includes('e')){
      const cap=document.createElement('span');cap.className='cap';t.appendChild(cap);
    }else{
      const mk=document.createElement('span');mk.className='mk';
      const d=document.createElement('span');d.className='dot';mk.appendChild(d);t.appendChild(mk);
    }
  }
}
function myTurn(){return !state.busy && !state.viewBack && state.step%2===0;}
function canSelect(sq){
  const pc=state.game.get(sq);
  return pc && pc.color===state.game.turn();
}
function startDrag(e,sq,movimientos){
  if(!e || window.innerWidth<769) return;
  const celdaOrigen=cellOf(sq);
  const pcEl=celdaOrigen ? celdaOrigen.querySelector('.pc') : null;
  if(!pcEl) return;

  const inicioX=e.clientX, inicioY=e.clientY, pointerId=e.pointerId;
  const umbral=3;
  let activo=true, arrastrando=false, ghost=null, rect=null;

  function moverFantasma(ev){
    if(!ghost || !rect) return;
    ghost.style.left=(ev.clientX-rect.width/2)+'px';
    ghost.style.top=(ev.clientY-rect.height/2)+'px';
  }

  function levantar(ev){
    if(!activo || arrastrando) return;
    arrastrando=true;
    rect=pcEl.getBoundingClientRect();
    ghost=pcEl.cloneNode(true);
    ghost.style.position='fixed';
    ghost.style.zIndex='999';
    ghost.style.pointerEvents='none';
    ghost.style.opacity='.92';
    ghost.style.width=rect.width+'px';
    ghost.style.height=rect.height+'px';
    ghost.classList.add('drag');
    document.body.appendChild(ghost);
    pcEl.style.opacity='.25';
    moverFantasma(ev || e);
  }

  const temporizador=setTimeout(function(){ levantar(e); },110);

  function esMismoPuntero(ev){
    return pointerId==null || ev.pointerId==null || ev.pointerId===pointerId;
  }

  function move(ev){
    if(!activo || !esMismoPuntero(ev)) return;
    const dx=ev.clientX-inicioX, dy=ev.clientY-inicioY;
    if(!arrastrando && Math.hypot(dx,dy)>=umbral) levantar(ev);
    if(arrastrando){ ev.preventDefault(); moverFantasma(ev); }
  }

  function limpiar(){
    activo=false;
    clearTimeout(temporizador);
    document.removeEventListener('pointermove',move,true);
    document.removeEventListener('pointerup',up,true);
    document.removeEventListener('pointercancel',cancelar,true);
    try{ if(pointerId!=null && celdaOrigen.hasPointerCapture(pointerId)) celdaOrigen.releasePointerCapture(pointerId); }catch(err){}
    if(ghost){ ghost.remove(); ghost=null; }
    pcEl.style.opacity='';
  }

  function up(ev){
    if(!activo || !esMismoPuntero(ev)) return;
    const fueArrastre=arrastrando;
    limpiar();

    if(!fueArrastre){
      if(window.PC_JUGADA_UNICA && !state.busy && movimientos && movimientos.length===1){
        state.sel=null; clearMarks();
        tryMove(sq,movimientos[0].to);
      }
      return;
    }

    const el=document.elementFromPoint(ev.clientX,ev.clientY);
    const cell=el && el.closest('.sq');
    const to=cell ? cell.dataset.sq : null;
    const legal=to && to!==sq && (movimientos||[]).some(function(m){ return m.to===to; });

    if(legal){
      state.sel=null;
      state.sinAnimacion=state.soltada=true;
      try{
        tryMove(sq,to);
      }finally{
        state.sinAnimacion=state.soltada=false;
      }
      return;
    }

    state.sel=sq;
    showDests(sq);
  }

  function cancelar(ev){
    if(!activo || !esMismoPuntero(ev)) return;
    limpiar();
    state.sel=sq;
    showDests(sq);
  }

  e.preventDefault();
  try{ celdaOrigen.setPointerCapture(e.pointerId); }catch(err){}
  document.addEventListener('pointermove',move,true);
  document.addEventListener('pointerup',up,true);
  document.addEventListener('pointercancel',cancelar,true);
}
/* ---------- tocar los lados del tablero (en todas las secciones) ----------
   Cuando solo se miran jugadas, la mitad derecha avanza una y la izquierda retrocede; deslizar hace lo mismo.
   Al resolver un ejercicio o con Stockfish encendido, el tablero queda para mover las piezas.
   LADOS: vale() ¿se está mirando? · paso(±1) mueve y devuelve si se movió · hay() ¿hay algo que recorrer? Aprende lo cambia. */
const LADOS={
  vale:()=>state.freemode?!motorOn&&!!state.anaMoves&&state.anaMoves.length>0:state.viewBack||reproduciendoSolucion||!!state.solPausada,
  paso:d=>pasoVista(d)
};
function anotando(){return typeof anot==='function'&&!!anot().modo;}
/* la línea completa de la solución se vuelve recorrible desde donde iba */
function solucionALaVista(){
  detenerSolucion();state.solPausada=false;
  const g=new Chess(state.fen);state.uci.forEach(u=>g.move({from:u.slice(0,2),to:u.slice(2,4),promotion:promoOf(u)||'q'}));
  state.anaMoves=g.history({verbose:true});state.anaPtr=state.step;state.freemode=true;state.sel=null;state.premove=null;
  mostrarBarraAnalisis(true);
}
function pasoVista(d){
  if(!state.freemode&&(reproduciendoSolucion||state.solPausada))solucionALaVista();
  let m=null;
  if(state.freemode){
    const n=state.anaPtr+d;if(!state.anaMoves||n<0||n>state.anaMoves.length)return false;
    m=state.anaMoves[n-1];irAJugada(n);
  }else{
    if(state.busy)return false;
    const n=state.game.history().length+d,l=state.liveMoves||state.game.history({verbose:true});if(n<0||n>l.length)return false;
    m=l[n-1];verJugadaLive(n);renderMoves();
  }
  if(d>0&&m)try{if(m.captured)sndCapture();else sndMove();}catch(e){}
  return true;
}
/* flechas del teclado en PC1 y PC2: recorren las jugadas, como los botones; nunca cambian de ejercicio */
function flechaVista(d){
  if((state.freemode||LADOS.vale()||state.step>0)&&(!state.busy||reproduciendoSolucion))pasoVista(d);
}
/* pone los toques en un tablero · o: vale() y paso(±1), como LADOS */
function ladosTablero(caja,o){
  let t0=null;
  caja.addEventListener('pointerdown',e=>{
    t0=null;if(e.isPrimary===false||e.button>0||anotando()||!o.vale())return;
    e.stopImmediatePropagation();t0={x:e.clientX,y:e.clientY};
  },true);
  caja.addEventListener('pointerup',e=>{
    if(!t0)return;const x=e.clientX-t0.x,y=e.clientY-t0.y;t0=null;
    let d=0;
    if(Math.hypot(x,y)<10){const r=caja.getBoundingClientRect();d=e.clientX>r.left+r.width/2?1:-1;}
    else if(Math.abs(x)>36&&Math.abs(x)>Math.abs(y))d=x<0?1:-1;
    if(!d||o.paso(d)===false)return;
    ladoVisto();const c=document.createElement('i');c.className='pc-lado '+(d>0?'der':'izq');c.innerHTML=FLECHA_LADO;caja.appendChild(c);setTimeout(()=>c.remove(),420);
  },true);
  caja.addEventListener('pointercancel',()=>{t0=null;},true);
}
const FLECHA_LADO='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
/* la primera vez que se puede, una mano enseña los dos lados; se va sola o al tocar */
const LADO_VISTO='pc_lados_visto_v1';
let ladoEspera=0;
function ladoVisto(){try{localStorage.setItem(LADO_VISTO,'1');}catch(e){}const p=document.querySelector('.pc-lados');if(p)p.remove();}
function ensenarLados(){
  clearTimeout(ladoEspera);
  try{if(localStorage.getItem(LADO_VISTO))return;}catch(e){return;}
  ladoEspera=setTimeout(()=>{
    if(document.querySelector('.aa-tour.open,.cine-marco')){clearTimeout(ladoEspera);ladoEspera=setTimeout(ensenarLados,1500);return;} /* espera a que termine el recorrido o el rótulo */
    if(!LADOS.vale()||!boardEl.offsetWidth||document.hidden||document.querySelector('.pc-lados,.modal-bg.open,.pc-panel.open,.ap-mano'))return;
    try{const P=window.parent;if(P!==window&&P.PCTutorial&&P.PCTutorial.abierto())return;}catch(e){}
    const c=document.createElement('div'),f=boardEl.offsetParent||document.body;c.className='pc-lados';c.setAttribute('aria-hidden','true');
    c.style.cssText='left:'+boardEl.offsetLeft+'px;top:'+boardEl.offsetTop+'px;width:'+boardEl.offsetWidth+'px;height:'+boardEl.offsetHeight+'px';
    c.innerHTML='<div class="izq">'+FLECHA_LADO+'<b>Atrás</b></div><div class="der">'+FLECHA_LADO+'<b>Adelante</b></div>'
      +'<svg class="mano" viewBox="0 0 24 24"><path d="M9 12V4.6a1.6 1.6 0 0 1 3.2 0v5.200l4.900 1.100a2.600 2.600 0 0 1 2.100 2.800l-.4 4a4 4 0 0 1-4 3.600h-2.600a4 4 0 0 1-3.200-1.600L5.300 14.800a1.500 1.500 0 0 1 2.200-2z"/></svg>';
    f.appendChild(c);setTimeout(ladoVisto,5200);
  },900);
}
function promoOf(uci){return uci.length>4?uci[4]:undefined;}
function tryMove(from,to){
  clearMarks();

 if(state.freemode){
    const esCorona=state.game.moves({square:from,verbose:true}).some(m=>m.to===to && m.promotion);
    if(esCorona){ pedirCoronacion(from,to); return; }
    const mv=moverYRegistrar({from,to,promotion:'q'});
    if(mv){
      if(mv.captured) sndCapture(); else sndMove();

      if(state.anaMoves){
        state.anaMoves=state.anaMoves.slice(0,state.anaPtr);
        state.anaMoves.push(mv);
        state.anaPtr=state.anaMoves.length;
      }
      renderBoard();
      renderMoves();
      avisarSiMate();
    }
    return;
  }

  const exp=state.uci[state.step];
  const expFrom=exp.slice(0,2), expTo=exp.slice(2,4), expProm=promoOf(exp);
  const ok = (from===expFrom && to===expTo);

  if(ok){
    const mvOk=state.game.move({from,to,promotion:expProm||'q'});
    if(mvOk && mvOk.captured) sndCapture(); else sndMove();
    flash(to,'good'); state.step++; renderBoard(); renderMoves();

    if(state.step>=state.uci.length){ onSolved(); return; }

            state.busy=true; setStatus('ok','¡Correcto! El rival responde…');
            setTimeout(()=>{
             const r=state.uci[state.step];
              const mvR=state.game.move({from:r.slice(0,2),to:r.slice(2,4),promotion:promoOf(r)||'q'});
              if(mvR && mvR.captured) sndCapture(); else sndMove();
              flash(r.slice(2,4),'last'); state.step++; 
              state.busy=false;

              renderBoard(); 
              renderMoves();

                            if(state.step>=state.uci.length){
                onSolved();
              }else if(!ejecutarPremove()){
                setStatus('idle','Bien. Sigue la línea.');
              }

            },420);

  }else if(otraSolucion(from,to)){
    /* otra jugada que resuelve igual de bien (o ya es mate): el ejercicio queda resuelto */
    const mvAlt=state.game.move({from,to,promotion:otraSolucion(from,to)});
    if(mvAlt && mvAlt.captured) sndCapture(); else sndMove();
    flash(to,'good'); state.step=state.uci.length; renderBoard();
    onSolved(); renderMoves();
    setStatus('done','¡Resuelto! Esa jugada también vale. La del libro es otra: puedes verla en la solución.');
  }else{
    state.attemptHadError=true;
    registrarIncidenciaEntrenamiento('error');
    sndError();
    flash(to,'bad'); const cf=cellOf(from); if(cf)cf.classList.add('bad');
    setTimeout(()=>{cf&&cf.classList.remove('bad');},420);
    setStatus('no','Esa no es la jugada principal. Inténtalo de nuevo.');
    paintLast();
  }
}
/* ¿resuelve también esa jugada? Las que ya son mate, las que da por buenas el libro y las de pcN-otras.js (las busca tools/soluciones.py con
   Stockfish: llevan al mate o dejan la misma ventaja). Devuelve la pieza con la que corona (o «q»); vacío si no resuelve */
function otraSolucion(from,to){
  const p=curr(),m=daMate(from,to);if(m||!p)return m;
  if(state.step===0&&(p.alt||[]).indexOf(from+to)>=0)return 'q';
  const u=(((window.PC_OTRAS||{})[p.n]||{})[state.step]||[]).find(x=>x.slice(0,4)===from+to);return u?u[4]||'q':'';
}
/* si esa jugada ya es jaque mate, la pieza con la que corona (o «q») */
function daMate(from,to){for(const p of ['q','n','r','b']){const g=new Chess(state.game.fen());if(g.move({from,to,promotion:p})&&g.in_checkmate())return p;}return '';}
function flash(sq,cls){const c=cellOf(sq);if(!c)return;c.classList.add(cls);
  if(cls!=='last')setTimeout(()=>c.classList.remove(cls),420);}
function onSolved(){
  $('expl').open=true;
  marcarReyMate();
  /* se acabó el ejercicio: si es mate, lo dice el remate (pc-cine.js); si no, el golpe final sobre la pieza que resolvió */
  sndSolved();
  if(window.PCCine&&!(state.game.in_checkmate()&&PCCine.vivo())){
    const h=state.game.history({verbose:true}),va=boardEl.querySelector('.pc-animada')?230:0;
    PCCine.victoria(h[h.length-1],{t:va,racha:lastStreak+1,texto:state.game.in_checkmate()?'¡JAQUE MATE!':'',limpio:!state.attemptHadError&&!state.attemptUsedHint&&!state.attemptUsedSolution});
  }

  const p=curr();
  actualizarDominioDelError(p.n);
  if(!solved.has(p.n)){solved.add(p.n);saveSolved();}
  if(!solvedAt[p.n]){ solvedAt[p.n]=Date.now(); saveSolvedAt(); }
  histLog.unshift({n:p.n, t:Date.now()}); saveHistLog();
  if(window.pcPlan)pcPlan.alResolver(p);
  lastStreak++;

state.freemode=true;
  state.sel=null;
  state.anaMoves=state.game.history({verbose:true});
  state.anaPtr=state.anaMoves.length;
  mostrarBarraAnalisis(true);

  setStatus('done','¡Resuelto! Ahora puedes mover libremente para analizar. Pulsa Reiniciar para volver al ejercicio.');
  renderProgress();
}
function setStatus(kind,msg){
  const s=$('status'),t=$('statustext');
  s.className='status'+(kind==='ok'?' ok':kind==='no'?' no':kind==='done'?' done':kind==='free'?' free':'');
  const icons={idle:'♟',ok:'◔',no:'✕',done:'✓',free:'⌕'};
  s.querySelector('.ico').textContent=icons[kind]||'♟';
  if(msg){t.textContent=msg;}
  else if(kind==='free'){t.textContent='Solución no verificada en el libro: explora la posición con libertad.';}
  else{t.textContent='Encuentra la mejor jugada para las '+(state.orient==='w'?'blancas':'negras')+'.';}
}
/* la solución en notación inglesa, la que espera figurina(): p.ln está en español y ahí la R es el rey, no la torre */
function notacion(p){
  const g=new Chess(p.fen);p.u.every(u=>g.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]||'q'}));
  const h=g.history();return h.length===p.u.length?h:p.ln.slice();
}
function figurina(san){
  return san.replace(/[KQRBN]/g,m=>'<span class="fig">'+PIECES['w'+m]+'</span>');
}
function renderMoves(){
  const ml=$('movelist');
  if(state.freemode && state.anaMoves && state.anaMoves.length){
    let html='',num=1;
    for(let k=0;k<state.anaMoves.length;k++){
      const m=state.anaMoves[k];
      if(m.color==='w'){ html+='<span class="num">'+num+'.</span>'; num++; }
      else if(k===0){ html+='<span class="num">1...</span>'; num=2; }
      html+='<span class="ply u'+(k===state.anaPtr-1?' now':'')+'" data-k="'+k+'">'+figurina(m.san)+'</span> ';
    }
    ml.innerHTML=html; return;
  }
  if(!state.san.length){ml.innerHTML='<span style="color:var(--muted2)">'+(state.freemode?'Modo de exploración libre.':'Sin línea registrada.')+'</span>';return;}

  let html='', startWhite=(state.orient==='w');
  for(let k=0;k<state.san.length;k++){
    const shown = k<state.step;
    const isUser = k%2===0;
    const cls='ply '+(isUser?'u':'o')+(k===state.step?' now':'')+(shown?'':' hidden');
    if(isUser){
      const moveNo = Math.floor(k/2)+1;
      html+='<span class="num">'+moveNo+'.</span>';
    }

   const txt = shown? figurina(state.san[k]) : '···';
    html+='<span class="'+cls+'"'+(shown?' data-k="'+k+'"':'')+'>'+txt+'</span> ';
  }
  ml.innerHTML=html;
}
function renderHistorial(){
  const cont=$('hist-list'); if(!cont)return;
  const ns=histLog;
  if(!ns.length){ cont.innerHTML='<span class="hist-empty">Aún no has resuelto ejercicios.</span>'; return; }
  const visibles = state.histTodo ? ns : ns.slice(0,20);
  let html='';
  for(const e of visibles){
    const n=e.n;
    const f=new Date(e.t);

    const fecha=f.toLocaleDateString('es-PE',{day:'2-digit',month:'short',year:'numeric'})
              +' · '+f.toLocaleTimeString('es-PE',{hour:'2-digit',minute:'2-digit'});
    html+='<div class="hist-row" data-n="'+n+'" data-t="'+e.t+'"><span class="hist-n">N.º '+n+'</span><span class="hist-d">'+fecha+'</span><button class="hist-x" data-del="'+e.t+'" title="Borrar del historial">✕</button></div>';
  }
  if(!state.histTodo && ns.length>20){
    html+='<button class="btn" id="b-hist-todo" style="justify-content:center;margin-top:.3rem">Mostrar todas ('+ns.length+')</button>';
    html+='<span class="hist-empty" style="text-align:center;padding:.2rem 0">Se muestran las 20 más recientes para mantener la ventana ágil. Tu historial completo está guardado.</span>';
  }
  cont.innerHTML=html;
}
function renderProgress(){

  const n=solved.size, pct=Math.round(n/PUZZLES.length*100);
  $('p-num').textContent=n;
  $('p-pct').textContent=pct+'%';
  $('p-streak').textContent=lastStreak;

  $('p-bar').style.width=pct+'%';
  renderHistorial();
}
function go(delta){
  detenerSolucion();
  detenerMotor();
  state.i=(state.i+delta+state.list.length)%state.list.length;
  load(curr());
}
function detenerMotor(){
  if(!motorOn) return;
  motorOn=false;
  motorPausado=false;
  clearTimeout(analizarPosicion.espera);
  if(motor) motor.postMessage('stop');
  const flecha=boardEl.querySelector('.eng-arrow');
  if(flecha) flecha.remove();
  actualizarBotonEditar(false);
  actualizarBotonMotor(false);
  $('eng-eval').textContent='—';
  $('eng-line').textContent='Stockfish apagado.';
}
function setFilter(f){
  state.filter=f; buildList();
  document.querySelectorAll('.fbtn').forEach(b=>b.classList.toggle('active',b.dataset.f===f));
  state.i=0; load(curr());
}
function holdRepeat(btn, fn){
  if(!btn) return;
  let espera=null, repite=null;
  const parar=()=>{ clearTimeout(espera); clearInterval(repite); espera=repite=null; };
  btn.addEventListener('pointerdown', e=>{
    e.preventDefault();
    fn();
    espera=setTimeout(()=>{ repite=setInterval(fn,150); }, 450);
  });
  ['pointerup','pointerleave','pointercancel'].forEach(ev=>btn.addEventListener(ev,parar));
}
/* las cuatro piezas para coronar, sobre casillas claras del tablero elegido: así se ven igual en claro y en oscuro */
function piezasCoronacion(color){
  const n={q:'Dama',r:'Torre',b:'Alfil',n:'Caballo'};
  document.querySelectorAll('#promo-opts button').forEach(b=>{b.innerHTML=PIECES[color+b.dataset.promo.toUpperCase()];b.setAttribute('aria-label',n[b.dataset.promo]);});
}
function pedirCoronacion(from,to){
  const color=state.game.turn();

  piezasCoronacion(color);

  $('promo-modal').classList.add('open');
  $('promo-opts').onclick=e=>{
    const b=e.target.closest('button[data-promo]');
    if(!b) return;
    $('promo-modal').classList.remove('open');
    $('promo-opts').onclick=null;
    const mv=moverYRegistrar({from,to,promotion:b.dataset.promo});
    if(mv){
      if(mv.captured) sndCapture(); else sndMove();
      if(state.anaMoves){
        state.anaMoves=state.anaMoves.slice(0,state.anaPtr);
        state.anaMoves.push(mv);
        state.anaPtr=state.anaMoves.length;
      }
      renderBoard();
      avisarSiMate();
    }
  };
}
/* ---------- jaque mate: el rey cae (en todas las secciones) ----------
   renderBoard llama a marcarReyMate en cada dibujo. La caída se ve una sola vez al llegar al mate; si el tablero
   se vuelve a dibujar (girar, Stockfish…), sigue por donde iba o el rey se queda tumbado. */
const REY_CAE=430,REY_QUIETO=window.matchMedia?matchMedia('(prefers-reduced-motion: reduce)'):{matches:false};
/* como una pieza de verdad: arranca lenta, golpea a los 280 ms y rebota apenas
   e: la pieza · espera: ms antes de caer (negativa: se salta el arranque, que casi no se nota) · llevaba: ms que ya pasaron */
function tumbarRey(e,espera,llevaba){
  e.style.transform='rotate(80deg)';
  if(e.getAnimations)e.getAnimations().forEach(a=>{if(a.id==='rey-cae')a.cancel();});
  if(!e.animate||REY_QUIETO.matches||llevaba>=espera+REY_CAE)return;
  const a=e.animate([{transform:'rotate(0deg)',easing:'cubic-bezier(.32,0,.67,0)'},{transform:'rotate(82deg)',offset:.65,easing:'ease-out'},{transform:'rotate(76deg)',offset:.81,easing:'ease-in'},{transform:'rotate(80deg)'}],{id:'rey-cae',delay:espera,duration:REY_CAE,fill:'backwards'});
  if(llevaba>0)a.currentTime=llevaba;
}
/* el rey empieza a caer justo cuando llega la pieza que da mate; si la soltó el dedo o no hubo deslizamiento, enseguida.
   con «espera» la caída empieza de nuevo: la usa el «!!», que tiene su propio vuelo */
function caerRey(espera){
  const cine=window.PCCine;
  if(!state.game.in_checkmate()){if(state.remate&&cine)cine.limpiar();state.remate=0;state.caida=null;return;}
  const fen=state.game.fen(),ya=performance.now(),turno=state.game.turn();
  /* el remate (pc-cine.js): al llegar al mate, y sigue por donde iba si el tablero se vuelve a dibujar a la mitad. Aprende lo pide por su cuenta */
  let jugada=null,lleva=0;
  if(cine&&espera===undefined&&!state.remateAparte&&cine.puede()){
    const nueva=!state.caida||state.caida.fen!==fen;
    if(!nueva&&state.remate&&cine.vivo())return;
    if(nueva||(state.remate&&ya-state.remate<cine.RM.fin-200)){const h=state.game.history({verbose:true});jugada=h[h.length-1]||null;if(jugada&&/[kq]/.test(jugada.flags))jugada=null;}
    if(jugada){if(nueva){state.remate=ya;state.remateSuelto=!!state.soltada;state.caida={fen:fen,t:ya,espera:cine.RM.suelo-REY_CAE};}lleva=ya-state.remate;}else if(nueva)state.remate=0;
  }
  if(espera!==undefined||!state.caida||state.caida.fen!==fen)state.caida={fen:fen,t:ya,espera:espera===undefined?(boardEl.querySelector('.pc-animada')?(state.mover?260:75):-45):espera};
  boardEl.querySelectorAll('.sq').forEach(c=>{
    const p=state.game.get(c.dataset.sq),e=c.querySelector('.pc');
    if(e&&p&&p.type==='k'&&p.color===turno){e.style.transition='none';tumbarRey(e,state.caida.espera,ya-state.caida.t);}
  });
  if(jugada){
    boardEl.querySelectorAll('.pc-animada,.pc-capturada').forEach(e=>e.remove());
    const c=cellOf(jugada.to),e=c&&c.querySelector('.pc');if(e)e.style.visibility='';
    cine.remate(jugada,{suelta:state.remateSuelto,lleva:lleva});
  }else if(cine)cine.quedar();
}
function marcarReyMate(){
  caerRey();
  if(!state.game.in_checkmate()) return;
  const color=state.game.turn();
  const b=state.game.board();
  for(let r=0;r<8;r++)for(let f=0;f<8;f++){
    const pc=b[r][f];
    if(pc && pc.type==='k' && pc.color===color){
      const celda=cellOf(FILES[f]+(8-r));
      if(celda && !celda.querySelector('.mate-badge')){
        const ins=document.createElement('span');
        ins.className='mate-badge';
        ins.innerHTML='<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>';
        celda.appendChild(ins);
      }
    }
  }
}
function avisarSiMate(){
  if(state.game.in_checkmate()){
    marcarReyMate();
    const perdedor=state.game.turn()==='w'?'blancas':'negras';
    const ganador=state.game.turn()==='w'?'negras':'blancas';
    setStatus('done','¡Jaque mate! Ganan las '+ganador+' (el rey de las '+perdedor+' no tiene escape).');

  }else if(state.game.in_stalemate()){
    setStatus('free','Rey ahogado: la partida es tablas.');
  }else if(state.game.in_draw()){
    setStatus('free','Posición de tablas (material insuficiente o repetición).');
  }
}
function actualizarBotonEditar(analizando){
  const boton=$('b-edit');
  boton.innerHTML=analizando
    ? '|| Pausar'
    : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4.5" y="4.5" width="15" height="15" rx="2.6"/><rect x="8.4" y="8.4" width="7.2" height="7.2" rx="1.2"/><path d="M6.5 1.5v3M9.3 1.5v3M12 1.5v3M14.7 1.5v3M17.5 1.5v3M6.5 19.5v3M9.3 19.5v3M12 19.5v3M14.7 19.5v3M17.5 19.5v3M1.5 6.5h3M1.5 9.3h3M1.5 12h3M1.5 14.7h3M1.5 17.5h3M19.5 6.5h3M19.5 9.3h3M19.5 12h3M19.5 14.7h3M19.5 17.5h3"/></svg>Stockfish';
}
function irAJugada(ptr){
  if(!state.anaMoves)return;
  ptr=Math.max(0,Math.min(ptr,state.anaMoves.length));
  state.anaPtr=ptr;
  state.game=new Chess(state.fen);
  for(let k=0;k<ptr;k++){
    const m=state.anaMoves[k];
    state.game.move({from:m.from,to:m.to,promotion:m.promotion||'q'});
  }
  state.lastMove = ptr>0 ? {from:state.anaMoves[ptr-1].from,to:state.anaMoves[ptr-1].to} : null;
  state.sel=null;
  renderBoard();
  renderMoves();
  marcarReyMate();
}
function verJugadaLive(ptr){
  if(state.busy)return;
  if(!state.liveMoves) state.liveMoves=state.game.history({verbose:true});
  const total=state.liveMoves.length;
  ptr=Math.max(0,Math.min(ptr,total));
  state.game=new Chess(state.fen);
  for(let i=0;i<ptr;i++){const m=state.liveMoves[i];state.game.move({from:m.from,to:m.to,promotion:m.promotion||'q'});}
  state.viewBack=(ptr<total);
  state.sel=null;
  renderBoard();
  if(state.viewBack){ setStatus('idle','Viendo una jugada anterior. Toca la última jugada de la lista para continuar el ejercicio.'); }
  else { state.liveMoves=null; setStatus('idle','De vuelta en la posición actual. Continúa la línea.'); }
}
function actualizarBotonSolucion(reproduciendo){
  const boton=$('b-sol');

  boton.innerHTML=reproduciendo
    ? '|| Pausar'
    : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 3l14 9-14 9V3z"/></svg>Solución';
}
function detenerSolucion(){
  if(temporizadorSolucion){
    clearTimeout(temporizadorSolucion);
    temporizadorSolucion=null;
  }

  reproduciendoSolucion=false;
  state.busy=false;
  actualizarBotonSolucion(false);
}
function playSolution(){
  if(state.busy) return;

  if(state.freemode){
    detenerSolucion();

    state.game=new Chess(state.fen);
    state.step=0;
    state.freemode=false;
    state.anaMoves=[];
    state.anaPtr=0;

    renderBoard();
    renderMoves();
  }

  state.busy=true;state.solPausada=false;
  reproduciendoSolucion=true;
  actualizarBotonSolucion(true);
  clearMarks();

  const stepThru=()=>{
    if(!reproduciendoSolucion) return;

    if(state.step>=state.uci.length){
      detenerSolucion();

      state.freemode=true;
      state.anaMoves=state.game.history({verbose:true});
      state.anaPtr=state.anaMoves.length;
      mostrarBarraAnalisis(true);

      setStatus(
        'done',
        'Línea completa. Ahora puedes mover libremente para analizar.'
      );

      return;
    }

    const u=state.uci[state.step];

    const jugada=state.game.move({
      from:u.slice(0,2),
      to:u.slice(2,4),
      promotion:'q'
    });

    if(jugada && jugada.captured){
      sndCapture();
    }else{
      sndMove();
    }

    flash(u.slice(2,4),state.step%2===0?'good':'last');

    state.step++;
    renderBoard();
    renderMoves();

    temporizadorSolucion=setTimeout(stepThru,900);
  };

  stepThru();
}
function pcDecodificarBase64Utf8(valor){
  try{
    var binario=atob(String(valor||''));
    var codificado='';
    for(var i=0;i<binario.length;i++)codificado+='%'+('00'+binario.charCodeAt(i).toString(16)).slice(-2);
    return decodeURIComponent(codificado);
  }catch(e){
    try{return atob(String(valor||''));}catch(e2){return '';}
  }
}
function mostrarPartidaImportada(partida,tipo){
  state.game=partida;
  state.fen=(partida.header()||{}).FEN||(partida.history().length?new Chess().fen():partida.fen());
  state.uci=[];
  state.san=partida.history();
  state.step=state.san.length;
  state.sel=null;
  state.busy=false;
  state.freemode=true;
  state.premove=null;
 state.lastMove=ultimoMovimientoDe(partida);
  const jugadas=partida.history({verbose:true});
  state.orient = jugadas.length ? jugadas[0].color : partida.turn();

  $('exno').textContent=tipo;

  const chip=$('chip');
  chip.textContent='Importado';
  chip.className='chip';

  $('toplay').innerHTML=
    'Juegan: <b>'+(state.orient==='w'?'Blancas':'Negras')+'</b>';

  $('ref-vs').textContent='Partida importada';
  $('ref-ev').textContent='Modo de exploración libre';
  $('ref-tags').innerHTML='';
  $('ref-note').style.display='none';
  $('ref-full').textContent='Archivo '+tipo+' cargado correctamente.';
  $('expl').open=false;

  state.anaMoves=partida.history({verbose:true});
  state.anaPtr=state.anaMoves.length;
  mostrarBarraAnalisis(true);
  renderBoard();
  renderMoves();
  setStatus('free',tipo+' importado correctamente.');

}
function esFen(texto){
  return /^([prnbqkPRNBQK1-8]+\/){7}[prnbqkPRNBQK1-8]+\s+[wb]\s+\S+\s+\S+\s+\d+\s+\d+\s*$/.test(texto.trim());
}
function esPgn(texto){
  return /^\s*\[/.test(texto) || /^\s*\d+\.(?:\.\.)?\s*/.test(texto);
}
function descargarBlob(blob, nombre){
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');
  a.href=url;
  a.download=nombre;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),0);
}
function ultimoMovimientoDe(partida){
  try{
    const hist=partida.history({verbose:true});
    if(hist && hist.length){
      const u=hist[hist.length-1];
      return {from:u.from,to:u.to};
    }
  }catch(e){}
  return null;
}
function moverYRegistrar(jugada){
  const mv=state.game.move(jugada);
  if(mv){
    state.lastMove={from:mv.from,to:mv.to};
  }
  return mv;
}
function svgAImagen(svg){
  return new Promise((resolve,reject)=>{
    const img=new Image();
    img.onload=()=>resolve(img);
    img.onerror=reject;
    img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
  });
}
function casillaAPosicionCanvas(sq, orient){
  const file='abcdefgh'.indexOf(sq[0]);
  const rank=Number(sq[1]);
  return {
    x: orient==='w' ? file : 7-file,
    y: orient==='w' ? 8-rank : rank-1
  };
}
function importarTextoAjedrez(texto){
  const contenido=String(texto)
    .replace(/^\uFEFF/,'')
    .replace(/\r\n/g,'\n')
    .replace(/\r/g,'\n')
    .trim();

  if(!contenido){
    throw new Error('El archivo está vacío.');
  }

  let partida=new Chess();

  if(partida.load(contenido)){
    mostrarPartidaImportada(partida,'FEN');
    return;
  }

  let pgn=contenido;

  const tieneCabeceras=/^\s*\[[A-Za-z]+\s+"[^"]*"\]\s*$/m.test(pgn);
  const tieneSeparador=/\n\s*\n/.test(pgn);

  if(tieneCabeceras && !tieneSeparador){
    pgn+='\n\n*';
  }

  partida=new Chess();

  if(partida.load_pgn(pgn,{
    sloppy:true,
    newline_char:'\n'
  })){
    mostrarPartidaImportada(partida,'PGN');
    return;
  }

  const arr=JSON.parse(contenido);

  if(!Array.isArray(arr)){
    throw new Error('El archivo no es PGN, FEN ni JSON de progreso.');
  }

  arr.forEach(n=>solved.add(n));
  saveSolved();
  renderProgress();

  setStatus('ok','Progreso importado correctamente.');
}
function avisarVentana(mensaje){
  $('aviso-text').textContent = mensaje;
  $('aviso-modal').classList.add('open');
}
function pedirConfirmacion(mensaje, alAceptar){

  $('confirm-text').textContent = mensaje;
  $('confirm-modal').classList.add('open');
  const cerrar=()=>{ $('confirm-modal').classList.remove('open'); $('confirm-yes').onclick=null; $('confirm-no').onclick=null; };
  $('confirm-yes').onclick=()=>{ cerrar(); alAceptar(); };
  $('confirm-no').onclick=cerrar;
}
function renderGrafica(){
  const g=$('grafica'); if(!g)return;
  const DIA=86400000, hoy=new Date(); hoy.setHours(0,0,0,0);
  const barras=[];
  if(graficaModo==='sem'){
    for(let s=7;s>=0;s--){
      const fin=hoy.getTime()-((s*7)-1)*DIA+DIA, ini=fin-7*DIA;
      const n=histLog.filter(e=>e.t>=ini && e.t<fin).length;
      const d=new Date(ini);
      barras.push({n, lbl:(d.getDate())+'/'+(d.getMonth()+1)});
    }
  }else{
    const dias=['dom','lun','mar','mié','jue','vie','sáb'];
    for(let s=6;s>=0;s--){
      const ini=hoy.getTime()-s*DIA, fin=ini+DIA;
      const n=histLog.filter(e=>e.t>=ini && e.t<fin).length;
      barras.push({n, lbl:dias[new Date(ini).getDay()]});
    }
  }
  const max=Math.max(1,...barras.map(b=>b.n));
  g.innerHTML=barras.map(b=>
    '<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:2px">'
    +'<span style="font-size:.62rem;color:var(--muted)">'+(b.n||'')+'</span>'
    +'<div style="width:100%;border-radius:4px 4px 0 0;background:linear-gradient(180deg,var(--dark),var(--acento-tema));'
    +'height:'+Math.max(3,Math.round(b.n/max*58))+'px;opacity:'+(b.n?1:.18)+'"></div>'
    +'<span style="font-size:.58rem;color:var(--muted2)">'+b.lbl+'</span></div>'
  ).join('');
}
function loadErrorBook(){
  try{const raw=localStorage.getItem(PC_CLAVE+'error_book');return raw?JSON.parse(raw):{};}
  catch(e){return {};}
}
function saveErrorBook(){
  try{localStorage.setItem(PC_CLAVE+'error_book',JSON.stringify(errorBook));}catch(e){}
}
function registrarIncidenciaEntrenamiento(tipo){
  const p=curr(); if(!p)return;
  const e=errorBook[p.n]||{n:p.n,errors:0,hints:0,solutions:0,clean:0,mastered:false,last:0};
  if(tipo==='error')e.errors=(e.errors||0)+1;
  if(tipo==='hint')e.hints=(e.hints||0)+1;
  if(tipo==='solution')e.solutions=(e.solutions||0)+1;
  e.clean=0;e.mastered=false;e.last=Date.now();errorBook[p.n]=e;saveErrorBook();
  if(window.pcPlan)pcPlan.pintar();
}
function actualizarDominioDelError(n){
  const e=errorBook[n];if(!e)return;
  if(!state.attemptHadError&&!state.attemptUsedHint&&!state.attemptUsedSolution){
    /* solo cuenta el día que toca: repetirlo enseguida no demuestra que se recuerda */
    if(e.mastered||(window.pcPlan&&!pcPlan.toca(e)))return;
    e.clean=(e.clean||0)+1;
    if(e.clean>=3)e.mastered=true;
  }else{
    e.clean=0;e.mastered=false;
  }
  e.last=Date.now();saveErrorBook();
}
function beep(freq,dur,vol,tipo){
  if(!soundOn) return;
  try{
    if(!audioCtx) audioCtx=new (window.AudioContext||window.webkitAudioContext)();
    const o=audioCtx.createOscillator(), g=audioCtx.createGain();
    o.type=tipo||'sine'; o.frequency.value=freq;
    g.gain.setValueAtTime(vol,audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001,audioCtx.currentTime+dur);
    o.connect(g); g.connect(audioCtx.destination);
    o.start(); o.stop(audioCtx.currentTime+dur);
  }catch(e){}
}
function play(nombre){
  if(!soundOn) return;
  try{
    const a=AUDIOS[nombre];
    a.currentTime=0;
    const p=a.play();if(p&&p.catch)p.catch(()=>{}); /* sin un toque antes, el navegador no deja sonar */
  }catch(e){}
}
function sndMove(){ play('move'); }
function sndCapture(){ play('capture'); }
function sndError(){ play('error'); }
function sndSolved(){ play('move'); setTimeout(()=>play('capture'),140); }
function limpiarPremoveVisual() {
  boardEl.querySelectorAll('.sq').forEach(el => {
    el.style.outline = '';
    el.style.outlineOffset = '';
    el.style.boxShadow = '';
  });
}
function mostrarBarraAnalisis(visible){
  $('b-ana-prev').style.display = visible ? 'flex' : 'none';
  $('b-ana-next').style.display = visible ? 'flex' : 'none';
  if(visible)ensenarLados();
  // la sección de Stockfish solo aparece si la pediste con el botón Stockfish
  $('engine-box').style.display = (visible && stockfishPedido) ? 'block' : 'none';
}
function baseRecursoLocal(){
  return location.href.split('#')[0].split('?')[0].replace(/[^\/]*$/,'');
}
function analizarPosicion(){
  if(!motorOn || motorPausado || !motor) return;

  fenAnalizado=state.game.fen();
  motorListo=false;

  const flechaAnterior=boardEl.querySelector('.eng-arrow');
  if(flechaAnterior) flechaAnterior.remove();

  $('eng-line').textContent='Analizando nueva posición…';
  if(motorBuscando) motor.postMessage('stop');

  clearTimeout(analizarPosicion.espera);
  analizarPosicion.espera=setTimeout(pedirAnalisis,80);
}
/* Pide la búsqueda de la posición actual. Stockfish no admite una orden nueva a mitad de otra
   (se cae con «unreachable»): si aún busca o está arrancando, se pide al llegar «bestmove» o «uciok». */
function pedirAnalisis(){
  if(!motorOn || motorPausado || !motor || motorListo) return;
  const fen=state.game.fen();
  fenAnalizado=fen;
  if(state.game.game_over()){
    const mate=state.game.in_checkmate();
    $('eng-eval').textContent=mate?'#':'0.00';
    $('eng-line').textContent=mate?'Jaque mate: ganan las '+(state.game.turn()==='w'?'negras.':'blancas.'):'Tablas.';
    return;
  }
  if(!motorVivo || motorBuscando) return;
  motorBuscando=true;motorListo=true;
  motor.postMessage('position fen '+fen);
  motor.postMessage('go movetime '+(window.PC_MOTOR_MS||400));
}
function leerMotor(txt){
  if(txt.startsWith('bestmove ')){
    const vigente=motorOn && motorListo;
    motorBuscando=false;
    if(!vigente){ pedirAnalisis(); return; }

    const uci=txt.trim().split(/\s+/)[1];
    if(uci && uci!=='(none)') dibujarFlechaMotor(uci);
    return;
  }

  /* lo que todavía llegue de la posición anterior no se muestra */
  if(!motorOn || !motorListo) return;
  if(txt.indexOf('info')!==0 || txt.indexOf(' pv ')<0) return;

  const mS=txt.match(/score (cp|mate) (-?\d+)/);
  const mD=txt.match(/depth (\d+)/);
  const mP=txt.match(/ pv (.+)$/);
  if(!mS || !mP) return;
  const blancasMueven=fenAnalizado.split(' ')[1]==='w';
  let evalTxt='';
  if(mS[1]==='cp'){
    let v=parseInt(mS[2],10)/100; if(!blancasMueven) v=-v;
    evalTxt=(v>0?'+':'')+v.toFixed(2);
  }else{
    let n=parseInt(mS[2],10); if(!blancasMueven) n=-n;
    evalTxt=(n>0?'+M':'-M')+Math.abs(n);
  }
  $('eng-eval').textContent=evalTxt;
  const t=new Chess(fenAnalizado);
  const sans=[];
  for(const u of mP[1].split(' ').slice(0,6)){
    const mv=t.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]||'q'});
    if(!mv) break;
    sans.push(mv.san);
  }

  $('eng-line').innerHTML='Mejor línea: '+sans.map(s=>figurina(s)).join(' ');
  dibujarFlechaMotor(mP[1].split(' ')[0]);
}
function dibujarFlechaMotor(uci){
  const vieja=boardEl.querySelector('.eng-arrow');
  if(vieja) vieja.remove();
  if(!uci || !state.freemode || !motorOn) return;

  const pos=sq=>{
    const f='abcdefgh'.indexOf(sq[0]), r=Number(sq[1]);
    return state.orient==='w'
      ? {x:f+.5, y:8-r+.5}
      : {x:7-f+.5, y:r-1+.5};
  };

  const a=pos(uci.slice(0,2)), b=pos(uci.slice(2,4));
  const dx=b.x-a.x, dy=b.y-a.y, len=Math.hypot(dx,dy);

  if(!len) return;

  const x2=b.x-(dx/len)*0.26;
  const y2=b.y-(dy/len)*0.26;

  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 8 8');
  svg.setAttribute('class','eng-arrow');
  svg.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:6';

  svg.innerHTML=
  '<defs>'+
    '<marker id="engHead" viewBox="0 0 6 6" '+
      'markerWidth="5.2" markerHeight="5.2" '+
      'refX="5.7" refY="3" orient="auto" markerUnits="strokeWidth">'+
      '<path d="M0,0 L6,3 L0,6 Z" fill="#d9a441"/>'+
    '</marker>'+
  '</defs>'+
  '<line x1="'+a.x+'" y1="'+a.y+'" x2="'+x2+'" y2="'+y2+'" '+
    'stroke="#d9a441" stroke-width="0.120" stroke-linecap="round" '+
    'opacity="0.72" marker-end="url(#engHead)"/>';

  boardEl.appendChild(svg);
}
function anot(){
  if(!window.PC_ANOT) window.PC_ANOT={lista:[],modo:false,tirando:null};
  return window.PC_ANOT;
}
function anotCoord(sq){
  var f='abcdefgh'.indexOf(sq[0]), r=Number(sq[1]);
  return state.orient==='w' ? {x:f+0.5,y:8-r+0.5} : {x:7-f+0.5,y:r-1+0.5};
}
function anotTrazo(desde,hasta){
  var a=anotCoord(desde), b=anotCoord(hasta);
  var dx=Math.round(Math.abs(b.x-a.x)), dy=Math.round(Math.abs(b.y-a.y));
  if((dx===1&&dy===2)||(dx===2&&dy===1)){
    return dy===2 ? [a,{x:a.x,y:b.y},b] : [a,{x:b.x,y:a.y},b];
  }
  return [a,b];
}
function anotSVG(desde,hasta,fantasma){
  var COLA=0.30, LARGO=0.42, ANCHO=0.52, GRUESO=0.21;
  var p=anotTrazo(desde,hasta);
  var p0=p[0], p1=p[1];
  var ax=p1.x-p0.x, ay=p1.y-p0.y, la=Math.sqrt(ax*ax+ay*ay);
  if(!la) return '';
  var ini={x:p0.x+ax/la*COLA, y:p0.y+ay/la*COLA};
  var pn=p[p.length-1], pm=p[p.length-2];
  var bx=pn.x-pm.x, by=pn.y-pm.y, lb=Math.sqrt(bx*bx+by*by);
  if(!lb) return '';
  var ux=bx/lb, uy=by/lb;
  var base={x:pn.x-ux*LARGO, y:pn.y-uy*LARGO};
  var qx=-uy*(ANCHO/2), qy=ux*(ANCHO/2);
  var d='M '+ini.x+' '+ini.y;
  for(var i=1;i<p.length-1;i++) d+=' L '+p[i].x+' '+p[i].y;
  d+=' L '+base.x+' '+base.y;
  var oCuerpo=fantasma?0.40:0.63, oPunta=fantasma?0.55:0.86;
  return '<path d="'+d+'" fill="none" stroke="var(--flecha-anot)" stroke-width="'+GRUESO+
         '" stroke-linecap="butt" stroke-linejoin="miter" opacity="'+oCuerpo+'"/>'+
         '<polygon points="'+pn.x+','+pn.y+' '+(base.x+qx)+','+(base.y+qy)+' '+(base.x-qx)+','+(base.y-qy)+
         '" fill="var(--flecha-anot)" opacity="'+oPunta+'"/>';
}
function anotIndice(d,h){
  var A=anot();
  for(var i=0;i<A.lista.length;i++) if(A.lista[i].d===d && A.lista[i].h===h) return i;
  return -1;
}
function anotCasilla(x,y){
  var el=document.elementFromPoint(x,y);
  var celda=(el&&el.closest)?el.closest('.sq'):null;
  return celda?celda.dataset.sq:null;
}
function pintarFlechas(){
  var A=anot();
  var vieja=boardEl.querySelector('.capa-flechas');
  if(vieja) vieja.remove();
  var trozos='';
  for(var i=0;i<A.lista.length;i++) trozos+=anotSVG(A.lista[i].d,A.lista[i].h,false);
  if(A.tirando && A.tirando.desde!==A.tirando.hasta) trozos+=anotSVG(A.tirando.desde,A.tirando.hasta,true);
  if(!trozos) return;
  var svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 8 8');
  svg.setAttribute('class','capa-flechas');
  svg.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:7';
  svg.innerHTML=trozos;
  boardEl.appendChild(svg);
}
function actualizarBotonAnotar(){
  var A=anot(), b=document.getElementById('b-anotar');
  if(!b) return;
  b.innerHTML=A.modo?(ANOT_LISTO+'Listo'):(ANOT_LAPIZ+'Flechas');
  b.setAttribute('aria-pressed',A.modo?'true':'false');
  b.classList.toggle('btn-anot-on',A.modo);
  boardEl.classList.toggle('modo-anot',A.modo);
}
function actualizarBotonMotor(analizando){
  const boton=$('b-engine');
  if(!boton) return;
  boton.innerHTML=analizando
    ? '|| Pausar'
    : 'Analizar';
}
function animarUltimaJugada(){
  const fenAnterior=state.tableroVisual;
  const fenActual=state.game.fen();

  state.tableroVisual=fenActual;

  if(state.sinAnimacion || !fenAnterior || fenAnterior===fenActual) return;

  const antes=new Chess(fenAnterior);
  const ahora=new Chess(fenActual);
  const cambios=[];

  for(const f of FILES){
    for(let r=1;r<=8;r++){
      const sq=f+r;
      const piezaAntes=antes.get(sq);
      const piezaAhora=ahora.get(sq);

      const esIgual=
        piezaAntes &&
        piezaAhora &&
        piezaAntes.color===piezaAhora.color &&
        piezaAntes.type===piezaAhora.type;

      if(!esIgual && (piezaAntes || piezaAhora)){
        cambios.push({sq,antes:piezaAntes,ahora:piezaAhora});
      }
    }
  }

  if(cambios.length<2 || cambios.length>4) return;

  const salidas=cambios.filter(c=>
    c.antes &&
    (!c.ahora ||
      c.antes.color!==c.ahora.color ||
      c.antes.type!==c.ahora.type)
  );

  const llegadas=cambios.filter(c=>
    c.ahora &&
    (!c.antes ||
      c.antes.color!==c.ahora.color ||
      c.antes.type!==c.ahora.type)
  );

  const movimientos=[];

  for(const salida of salidas){
    let llegada=llegadas.find(c=>
      c.ahora.color===salida.antes.color &&
      c.ahora.type===salida.antes.type
    );

    if(!llegada && salida.antes.type==='p'){
      llegada=llegadas.find(c=>
        c.ahora.color===salida.antes.color &&
        (c.sq[1]==='1' || c.sq[1]==='8')
      );
    }

    if(llegada && !movimientos.some(m=>m.to===llegada.sq)){
      movimientos.push({from:salida.sq,to:llegada.sq});
    }
  }

  if(!movimientos.length) return;

  const tableroRect=boardEl.getBoundingClientRect();

  movimientos.forEach(({from,to})=>{
    const origen=cellOf(from);
    const destino=cellOf(to);
    const piezaFinal=destino ? destino.querySelector('.pc') : null;

    if(!origen || !destino || !piezaFinal) return;

    const ro=origen.getBoundingClientRect();
const rd=destino.getBoundingClientRect();
const rp=piezaFinal.getBoundingClientRect();

const piezaAnimada=piezaFinal.cloneNode(true);
piezaAnimada.classList.add('pc-animada');

const inicioX=ro.left-tableroRect.left+(ro.width-rp.width)/2;
const inicioY=ro.top-tableroRect.top+(ro.height-rp.height)/2;
const finalX=rp.left-tableroRect.left;
const finalY=rp.top-tableroRect.top;

piezaAnimada.style.cssText=
  'position:absolute;'+
  'left:'+inicioX+'px;'+
  'top:'+inicioY+'px;'+
  'width:'+rp.width+'px;'+
  'height:'+rp.height+'px;'+
  'margin:0;'+
  'z-index:20;'+
  'pointer-events:none;'+
  'transform:translate3d(0,0,0);'+
  'transition:transform '+(state.mover||'.15s linear')+';';

const svgAnimado=piezaAnimada.querySelector('svg');
if(svgAnimado){
  svgAnimado.style.width='100%';
  svgAnimado.style.height='100%';
  svgAnimado.style.display='block';
}

piezaFinal.style.visibility='hidden';

const capturada=antes.get(to);
const piezaQueLlega=ahora.get(to);
let piezaCapturada=null;

if(capturada && piezaQueLlega && capturada.color!==piezaQueLlega.color){
  piezaCapturada=document.createElement('span');
  piezaCapturada.className='pc pc-capturada';
  piezaCapturada.innerHTML=
    PIECES[(capturada.color==='w'?'w':'b')+capturada.type.toUpperCase()];

  piezaCapturada.style.cssText=
    'position:absolute;'+
    'left:'+finalX+'px;'+
    'top:'+finalY+'px;'+
    'width:'+rp.width+'px;'+
    'height:'+rp.height+'px;'+
    'margin:0;'+
    'z-index:19;'+
    'pointer-events:none;'+
    'opacity:1;'+
    'transition:opacity .14s ease-out '+(state.mover?'.3s':'.08s')+';';

  const svgCapturada=piezaCapturada.querySelector('svg');
  if(svgCapturada){
    svgCapturada.style.width='100%';
    svgCapturada.style.height='100%';
    svgCapturada.style.display='block';
  }

  boardEl.appendChild(piezaCapturada);
}

boardEl.appendChild(piezaAnimada);

requestAnimationFrame(()=>requestAnimationFrame(()=>{
  piezaAnimada.style.transform=
    'translate3d('+
    (finalX-inicioX)+'px,'+
    (finalY-inicioY)+'px,0)';

  if(piezaCapturada) piezaCapturada.style.opacity='0';
}));

let terminada=false;

const terminar=()=>{
  if(terminada) return;
  terminada=true;

  piezaAnimada.remove();
  if(piezaCapturada) piezaCapturada.remove();

  piezaFinal.style.visibility='';
};

    piezaAnimada.addEventListener('transitionend',terminar,{once:true});
    setTimeout(terminar,state.mover?760:380);
  });
}
function dibujarPremoveVisual(from, to) {
  limpiarPremoveVisual();
  const cFrom = cellOf(from);
  const cTo = cellOf(to);

  const pieza = cFrom ? cFrom.querySelector('.pc') : null;
  if(pieza && cTo){
    const piezaDestino = cTo.querySelector('.pc');
    if(piezaDestino) piezaDestino.remove();
    cTo.appendChild(pieza);
  }

  const tinte = 'inset 0 0 0 2000px rgba(207,77,46,.55)';
  if(cFrom){ cFrom.style.boxShadow = tinte; }
  if(cTo){ cTo.style.boxShadow = tinte; }
}
function guardarPremove(from, to){
  state.premove = { from: from, to: to };
  state.sel = null;
  renderBoard();
  setStatus('ok', 'Premove listo: ' + from + ' → ' + to + '. Se ejecutará al responder el rival.');
}
function ejecutarPremove(){
  if(!state.premove) return false;
  const from = state.premove.from;
  const to   = state.premove.to;
  state.premove = null;
  limpiarPremoveVisual();
  const legal = state.game.moves({ square: from, verbose: true }).some(m => m.to === to);

 if(legal){
    tryMove(from, to);
    return true;
  }
  renderBoard();
  return false;
}
function inicialMayuscula(s){return s.charAt(0).toUpperCase()+s.slice(1);}
