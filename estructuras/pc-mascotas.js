/* Chess de L · las mascotas: la lista, cuál está elegida y si se ve.
   Lo usan el menú (c17/mascota-menu.js), que es donde se elige, y las secciones con tablero (pc-mascota.js y aa-app.js).
   La elegida viaja con Mi ID (prefijo pc_); quitarla es de cada dispositivo. */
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
  function oculta(){return lee(OCULTA)==='siempre';}
  /* id: la que se pone; vacío: ninguna */
  function elegir(id){try{if(id){localStorage.setItem(ELEGIDA,id);localStorage.removeItem(OCULTA);}else localStorage.setItem(OCULTA,'siempre');}catch(e){}}
  return {lista:LISTA,actual:actual,oculta:oculta,elegir:elegir,ELEGIDA:ELEGIDA,OCULTA:OCULTA};
})();
