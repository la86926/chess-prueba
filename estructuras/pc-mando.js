/* ==================================================================
   Chess de L · botones de PC1 y PC2
   Bajo el tablero quedan dos filas: Pista, Solución y Explicación; y
   Ant ◀ ▶ Sig con «Más», que guarda lo demás. Los botones son los de
   siempre (mismos id): aquí solo se colocan. Una herramienta encendida
   (Stockfish analizando, Flechas) sale de «Más» para apagarla de un toque.
   ================================================================== */
(function(){
  'use strict';
  var $=function(i){return document.getElementById(i);},base=$('b-reset').parentElement;
  function caja(c,id){var d=document.createElement('div');d.className=c;if(id)d.id=id;return d;}
  function rotulo(b,t){if(!b.querySelector('span')){var s=document.createElement('span');s.textContent=t;b.appendChild(s);}}
  var mando=caja('mando','pc-mando'),f1=caja('mando-fila'),f2=caja('mando-fila mando-nav'),panel=caja('mas-panel','pc-mas');
  panel.setAttribute('role','group');panel.setAttribute('aria-label','Más herramientas');panel.hidden=true;
  var mas=document.createElement('button');mas.type='button';mas.id='b-mas';mas.className='btn';mas.setAttribute('aria-expanded','false');mas.setAttribute('aria-controls','pc-mas');
  mas.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="19" cy="12" r="1.9"/></svg><span>Más</span>';
  function pon(d,l){l.forEach(function(i){var b=$(i);if(!b)return;var v=/^b-ana/.test(i)?b.style.display:'';b.removeAttribute('style');b.style.display=v;b.classList.remove('btn-icono');d.appendChild(b);});}
  mando.appendChild(f1);mando.appendChild(f2);mando.appendChild(panel);base.insertAdjacentElement('beforebegin',mando);
  rotulo($('b-hint'),'Pista');rotulo($('b-explain'),'Explicación');rotulo($('b-share'),'Compartir');
  var viejos=[$('pc-fila-controles'),$('pc-backup-actions')],archivo=$('pc-backup-file');
  pon(f1,['b-hint','b-sol','b-explain']);pon(f2,['b-prev-top','b-ana-prev','b-ana-next','b-next-top']);f2.appendChild(mas);
  var LISTA=['b-edit','b-anotar','b-flip','b-reset','b-sound','b-share','b-backup-export','b-backup-import'];pon(panel,LISTA);
  $('b-prev-top').setAttribute('aria-label','Ejercicio anterior');$('b-next-top').setAttribute('aria-label','Ejercicio siguiente');
  $('b-ana-prev').setAttribute('aria-label','Jugada anterior');$('b-ana-next').setAttribute('aria-label','Jugada siguiente');
  base.remove();
  if(archivo)mando.appendChild(archivo);viejos.forEach(function(v){if(v)v.remove();});

  function abrir(si){panel.hidden=!si;mas.setAttribute('aria-expanded',String(si));mas.classList.toggle('on',si);}
  mas.onclick=function(){abrir(panel.hidden);};
  panel.addEventListener('click',function(e){/* al pulsarlo, el botón puede haber cambiado por dentro o de sitio */var b=e.composedPath().filter(function(x){return x.tagName==='BUTTON';})[0];if(b&&b.id!=='b-sound')setTimeout(function(){abrir(false);},b.id==='b-backup-import'?300:0);});
  document.addEventListener('pointerdown',function(e){if(!panel.hidden&&!e.target.closest('#pc-mas,#b-mas'))abrir(false);},true);
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!panel.hidden){e.stopPropagation();abrir(false);mas.focus();}},true);

  /* encendidas, a la vista; apagadas, a su sitio en «Más» */
  function acomodar(){
    ['b-edit','b-anotar'].forEach(function(i){
      var b=$(i),on=i==='b-edit'?/Pausar/.test(b.textContent):b.getAttribute('aria-pressed')==='true';
      if(on&&b.parentNode!==f1)f1.appendChild(b);
      else if(!on&&b.parentNode!==panel)panel.insertBefore(b,i==='b-edit'?panel.firstChild:$('b-flip'));
    });
    f1.classList.toggle('con-util',f1.children.length>3);
  }
  var mira=new MutationObserver(acomodar);
  mira.observe($('b-edit'),{childList:true,characterData:true,subtree:true});mira.observe($('b-anotar'),{attributes:true,attributeFilter:['aria-pressed']});
})();
