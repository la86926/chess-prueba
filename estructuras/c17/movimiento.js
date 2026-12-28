/* ==================================================================
   Chess de L · movimiento
   La app se ve igual en todos los equipos: las animaciones van siempre,
   aunque el equipo tenga activado «Reducir movimiento». Se quitan con
   «Animaciones», en el menú (clave c17_movimiento, en este dispositivo).
   Se carga antes que todo: el código sigue preguntando por
   prefers-reduced-motion y aquí se responde lo que eligió la persona,
   tanto a matchMedia como a los estilos.
   ================================================================== */
(function(){
  'use strict';
  var CLAVE='c17_movimiento',ES=/prefers-reduced-motion/,real=window.matchMedia?window.matchMedia.bind(window):null;
  function reducido(){try{return localStorage.getItem(CLAVE)==='reducido';}catch(e){return false;}}
  var oyen=[],mq={get matches(){return reducido();},media:'(prefers-reduced-motion: reduce)',onchange:null,
    addEventListener:function(t,f){if(oyen.indexOf(f)<0)oyen.push(f);},removeEventListener:function(t,f){oyen=oyen.filter(function(x){return x!==f;});},
    addListener:function(f){oyen.push(f);},removeListener:function(f){mq.removeEventListener('change',f);}};
  if(real)window.matchMedia=function(q){return ES.test(q)?mq:real(q);};
  function reglas(lista,v){
    for(var i=0;i<lista.length;i++){
      var r=lista[i];
      if(r.media){if(r.__mov||ES.test(r.media.mediaText)){r.__mov=true;if(r.media.mediaText!==v)r.media.mediaText=v;continue;}}
      if(r.cssRules&&r.cssRules.length&&!r.selectorText)reglas(r.cssRules,v);
    }
  }
  function hojas(){
    var v=reducido()?'all':'not all',s=document.styleSheets;
    for(var i=0;i<s.length;i++)try{reglas(s[i].cssRules,v);}catch(e){}
  }
  function aplicar(){hojas();oyen.slice().forEach(function(f){try{f.call(mq,{matches:reducido(),media:mq.media});}catch(e){}});}
  function guardar(si){try{if(si)localStorage.removeItem(CLAVE);else localStorage.setItem(CLAVE,'reducido');}catch(e){}aplicar();}
  /* las hojas de estilo llegan poco a poco, y algún archivo añade la suya */
  document.addEventListener('load',function(e){if(e.target&&e.target.tagName==='LINK')hojas();},true);
  document.addEventListener('DOMContentLoaded',hojas);window.addEventListener('load',hojas);
  if(window.MutationObserver)new MutationObserver(function(l){for(var i=0;i<l.length;i++)for(var j=0;j<l[i].addedNodes.length;j++)if(/^(STYLE|LINK)$/.test(l[i].addedNodes[j].nodeName)){hojas();return;}}).observe(document.documentElement,{childList:true,subtree:true});
  window.C17Movimiento={reducido:reducido,guardar:guardar,aplicar:aplicar};
})();
