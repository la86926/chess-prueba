/* Chess de L · las mascotas: la lista, cuál está elegida y si se ve.
   Lo usan el menú (c17/mascota-menu.js), que es donde se elige, y las secciones con tablero (pc-mascota.js y aa-app.js).
   La elegida viaja con Mi ID (prefijo pc_); quitarla es de cada dispositivo: solo esta vez (vuelve al abrir
   de nuevo la app, sessionStorage) o siempre (localStorage). */
window.PCMascotas=(function(){
  'use strict';
  /* 4 poses cada una (tocando · subiendo · casi arriba · guitarra en alto), mismo lienzo 596×640 */
  function serie(id,nombre){return {id:id,nombre:nombre,cara:'mascotas/'+id+'-cara.webp',poses:[0,1,2,3].map(function(k){return 'mascotas/'+id+'-'+k+'.webp';})};}
  var LISTA=[
    {id:'pajaro',nombre:'Pajarito',cara:'mascota-cara.png',poses:['mascota.png','mascota-sube1.png','mascota-sube2.png','mascota-rock.png']},
    serie('gato','Gatito'),serie('zorro','Zorrito'),serie('pinguino','Pingüino'),serie('conejita','Conejita'),serie('panda','Panda'),
    serie('buho','Búho'),serie('dino','Dino'),serie('rana','Ranita'),serie('koala','Koala'),serie('corgi','Corgi')
  ];
  var ELEGIDA='pc_mascota_elegida',ANTIGUA='mascotaPC_elegida',OCULTA='mascotaPC_oculta_v2';
  function lee(k){try{return localStorage.getItem(k)||'';}catch(e){return '';}}
  function actual(){var id=lee(ELEGIDA)||lee(ANTIGUA);for(var i=0;i<LISTA.length;i++)if(LISTA[i].id===id)return LISTA[i];return LISTA[0];}
  /* '' si se ve; 'vez' o 'siempre' si está quitada */
  function oculta(){
    if(lee(OCULTA)==='siempre')return 'siempre';
    try{return sessionStorage.getItem(OCULTA)==='sesion'?'vez':'';}catch(e){return '';}
  }
  function quitar(cuanto){
    try{if(cuanto==='siempre')localStorage.setItem(OCULTA,'siempre');else localStorage.removeItem(OCULTA);}catch(e){}
    try{if(cuanto==='vez')sessionStorage.setItem(OCULTA,'sesion');else sessionStorage.removeItem(OCULTA);}catch(e){}
  }
  function elegir(id){try{localStorage.setItem(ELEGIDA,id);}catch(e){}quitar('');}
  return {lista:LISTA,actual:actual,oculta:oculta,elegir:elegir,quitar:quitar,ELEGIDA:ELEGIDA,OCULTA:OCULTA};
})();
