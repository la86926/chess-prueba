/* ==================================================================
   Chess de L · la mascota, en el menú lateral
   Se elige entre las once o ninguna, y cambia al instante en la sección que
   se ve. Al quitarla se dice por cuánto: solo esta vez o siempre. Tocar otra
   vez «Sin mascota» trae de vuelta la que había. La mascota sobre el tablero está en pc-mascota.js y la lista, en
   pc-mascotas.js. El doble toque sobre ella abre el menú aquí (C17Mascota.abrir).
   ================================================================== */
(function(){
  'use strict';
  var M=window.PCMascotas,fila=document.getElementById('c-mascotas'),nombre=document.getElementById('c-mascota-nombre'),menu=document.getElementById('drawer-backdrop'),cuanto=document.getElementById('c-mascota-cuanto');
  if(!M||!fila)return;
  var pintada=false;
  function pintar(){
    if(pintada)return;pintada=true;
    fila.innerHTML='<button type="button" class="masc sin" role="radio" data-m="" aria-label="Sin mascota" title="Sin mascota"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7.5"/><path d="M6.8 17.2L17.2 6.8"/></svg></button>'
      +M.lista.map(function(m){return '<button type="button" class="masc" role="radio" data-m="'+m.id+'" aria-label="'+m.nombre+'" title="'+m.nombre+'"><img src="'+m.cara+'" alt="" draggable="false"></button>';}).join('');
  }
  function marcar(){
    var id=M.oculta()?'':M.actual().id,b=fila.children;
    for(var i=0;i<b.length;i++){var on=b[i].dataset.m===id;b[i].setAttribute('aria-checked',String(on));b[i].tabIndex=on?0:-1;}
    nombre.textContent=id?M.actual().nombre:'Sin mascota';
    cuanto.hidden=!!id;b=cuanto.children;for(i=0;i<b.length;i++)b[i].setAttribute('aria-pressed',String(b[i].dataset.c===M.oculta()));
  }
  function ver(){var b=fila.querySelector('[aria-checked="true"]');if(b)fila.scrollLeft=b.offsetLeft-fila.offsetLeft-(fila.clientWidth-b.offsetWidth)/2;}
  function elegir(id,otra){
    if(id)M.elegir(id);else M.quitar(otra&&M.oculta()?'':'vez');
    avisar();
  }
  function avisar(){
    marcar();
    var f=document.querySelectorAll('iframe.app-frame');
    for(var i=0;i<f.length;i++)try{f[i].contentWindow.pcMascota.aplicar(f[i].classList.contains('active'));}catch(e){}
  }
  fila.addEventListener('click',function(e){var b=e.target.closest('.masc');if(b)elegir(b.dataset.m,true);});
  cuanto.addEventListener('click',function(e){var b=e.target.closest('button');if(b){M.quitar(b.dataset.c);avisar();}});
  fila.addEventListener('keydown',function(e){
    var d=/^Arrow(Right|Down)$/.test(e.key)?1:/^Arrow(Left|Up)$/.test(e.key)?-1:0;if(!d)return;
    e.preventDefault();e.stopPropagation();
    var b=[].slice.call(fila.children),n=b[(b.indexOf(document.activeElement)+d+b.length)%b.length];
    elegir(n.dataset.m);n.focus();n.scrollIntoView({block:'nearest',inline:'nearest'});
  });
  var abierto=false;
  new MutationObserver(function(){
    var ya=menu.classList.contains('open');if(ya===abierto)return;abierto=ya;
    if(ya){pintar();marcar();ver();}
  }).observe(menu,{attributes:true,attributeFilter:['class']});
  window.C17Mascota={abrir:function(){
    if(!menu.classList.contains('open'))document.getElementById('menu-button').click();
    setTimeout(function(){fila.parentNode.scrollIntoView({block:'center',behavior:'smooth'});},180);
  }};
})();
