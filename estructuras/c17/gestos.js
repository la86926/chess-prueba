/* Chess de L · menú lateral con el dedo: deslizar desde el lado izquierdo lo abre y deslizarlo hacia la izquierda lo oculta.
   El panel sigue al dedo; al soltar decide por el recorrido o por la rapidez. Funciona dentro de cada sección (iframe). */
(function(){
  'use strict';
  var fondo=document.getElementById('drawer-backdrop'),panel=fondo&&fondo.querySelector('.drawer'),menu=window.C17_MENU;
  if(!panel||!menu)return;
  /* lo que ya usa el movimiento horizontal, o está por encima de la sección */
  var EXCLUIR='input[type=range],input:focus,textarea:focus,[contenteditable],.pc-slider,.pc-float-board,.pc-float-bubble,.board.modo-anot,.tuto,.modal-bg,.confirm-bg,[role="dialog"]:not(.drawer)';
  function abierto(){return fondo.classList.contains('open');}
  function zona(){return Math.min(90,Math.max(56,innerWidth*.14));}
  /* ¿hay bajo el dedo algo que todavía puede desplazarse de lado? dir 1: hacia la derecha, -1: hacia la izquierda */
  function seDesplaza(el,win,dir){
    for(;el&&el.nodeType===1&&el!==el.ownerDocument.body;el=el.parentElement){
      if(el.scrollWidth<=el.clientWidth+2)continue;
      var o=win.getComputedStyle(el).overflowX;if(o!=='auto'&&o!=='scroll')continue;
      if(dir>0?el.scrollLeft>1:el.scrollLeft+el.clientWidth<el.scrollWidth-1)return true;
    }
    return false;
  }
  /* una pieza que se puede arrastrar manda; en Partidas y Aperturas solo se mueven con Stockfish encendido */
  function pieza(t,doc){
    if(!t.closest('.pc'))return false;
    var m=doc.getElementById('b-motor'),caja=doc.getElementById('engine-box');
    return !m||!caja||!caja.hidden;
  }
  function escuchar(doc,win){
    var g=null;
    function poner(p){
      p=Math.max(0,Math.min(1,p));g.p=p;fondo.style.setProperty('--p',p);
      panel.style.transform='translateX(calc((-100% - 24px)*'+(1-p).toFixed(4)+'))';
    }
    function soltar(cancelado){
      var h=g;g=null;if(!h||!h.va)return;
      var v=h.v,abre=cancelado?h.era:v>.35?true:v<-.35?false:h.p>.5;
      menu(abre);void panel.offsetWidth;
      fondo.classList.remove('arrastra');fondo.style.removeProperty('--p');panel.style.transform='';
    }
    doc.addEventListener('touchstart',function(e){
      if(g&&g.va)soltar(true);g=null;
      if(e.touches.length!==1)return;
      var t=e.touches[0],el=e.target,era=abierto();
      if(!el||!el.closest||el.closest(EXCLUIR))return;
      if(era?doc!==document:(t.clientX>zona()||pieza(el,doc)))return;
      if(seDesplaza(el,win,era?-1:1))return;
      g={x:t.clientX,y:t.clientY,era:era,va:false,p:era?1:0,v:0,ux:t.clientX,ut:e.timeStamp};
    },{passive:true,capture:true});
    doc.addEventListener('touchmove',function(e){
      if(!g)return;
      if(e.touches.length!==1){if(g.va)soltar(true);g=null;return;}
      var t=e.touches[0],dx=t.clientX-g.x,dy=t.clientY-g.y;
      if(!g.va){
        if(Math.abs(dx)<10&&Math.abs(dy)<10)return;
        if(Math.abs(dx)<Math.abs(dy)*1.3||(g.era?dx>0:dx<0)){g=null;return;}
        g.va=true;g.x=t.clientX;dx=0;fondo.classList.add('arrastra');
      }
      var dt=e.timeStamp-g.ut;if(dt>0){g.v=g.v*.4+(t.clientX-g.ux)/dt*.6;g.ux=t.clientX;g.ut=e.timeStamp;}
      poner((g.era?1:0)+dx/(panel.offsetWidth+24));
    },{passive:true,capture:true});
    /* al soltar, la sección no debe tomarlo como un toque ni como «jugada anterior» */
    doc.addEventListener('pointerup',function(e){if(g&&g.va)e.stopPropagation();},true);
    doc.addEventListener('touchend',function(){soltar(false);},{passive:true,capture:true});
    doc.addEventListener('touchcancel',function(){soltar(true);},{passive:true,capture:true});
  }
  function enSeccion(fr){
    try{
      var d=fr.contentDocument,w=fr.contentWindow;
      if(!d||!d.documentElement||d.location.href==='about:blank'||d.documentElement.dataset.gestoMenu)return;
      d.documentElement.dataset.gestoMenu='1';escuchar(d,w);
    }catch(e){}
  }
  escuchar(document,window);
  [].forEach.call(document.querySelectorAll('.app-frame'),function(fr){fr.addEventListener('load',function(){enSeccion(fr);});enSeccion(fr);});
})();
