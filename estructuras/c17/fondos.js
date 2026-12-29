/* ==================================================================
   Chess de L · fondos
   Lo usan el contenedor y las secciones. El fondo elegido, su desenfoque
   y las fotos propias se guardan solo en este dispositivo y se aplican en vivo.
   Un fondo de la lista sin desenfocar es su archivo (SVG, nítido en cualquier pantalla); una foto, o un fondo desenfocado,
   llega ya hecho desde la base de datos del navegador (lo prepara c17/fondos-menu.js),
   así desenfocar no le cuesta nada al teléfono mientras se juega.
   ================================================================== */
(function(){
  'use strict';
  /* l: luz media de la imagen */
  var LISTA=[
    {id:'f12',n:'Nácar',l:.80},
    {id:'f05',n:'Niebla',l:.83},
    {id:'f13',n:'Menta',l:.89},
    {id:'f15',n:'Lavanda',l:.79},
    {id:'f06',n:'Duna',l:.76},
    {id:'f14',n:'Miel',l:.78},
    {id:'f07',n:'Glaciar',l:.64},
    {id:'f16',n:'Peonía',l:.72},
    {id:'f08',n:'Atardecer',l:.60},
    {id:'f21',n:'Desierto',l:.68},
    {id:'f22',n:'Oleaje',l:.62},
    {id:'f23',n:'Bosque',l:.62},
    {id:'f03',n:'Laguna',l:.63},
    {id:'f04',n:'Coral',l:.57},
    {id:'f09',n:'Aurora',l:.54},
    {id:'f01',n:'Crepúsculo',l:.42},
    {id:'f19',n:'Zafiro',l:.33},
    {id:'f20',n:'Granada',l:.32},
    {id:'f11',n:'Orquídea',l:.35},
    {id:'f18',n:'Esmeralda',l:.32},
    {id:'f02',n:'Abismo',l:.28},
    {id:'f17',n:'Grafito',l:.25},
    {id:'f24',n:'Luna',l:.20},
    {id:'f10',n:'Cordillera',l:.09}
  ];
  var CLAVE='c17_fondo',FOTOS='c17_fondos_fotos',NIVEL='c17_fondos_nivel',PREVIA='c17_fondo_previa',PREDETERMINADO='ninguno'; /* sin fondo hasta que la persona elija uno */
  var pedido='',hecho={k:'',u:''},buscado='';
  function json(k,d){try{return JSON.parse(localStorage.getItem(k))||d;}catch(e){return d;}}
  function poner(k,v){try{localStorage.setItem(k,typeof v==='string'?v:JSON.stringify(v));return true;}catch(e){return false;}}
  function leer(){var v=null;try{v=localStorage.getItem(CLAVE);}catch(e){}return v||PREDETERMINADO;}
  function fotos(){var v=json(FOTOS,[]);return Array.isArray(v)?v:[];} /* {id, l: luz, m: miniatura} */
  function datos(id){
    var i,v;for(i=0;i<LISTA.length;i++)if(LISTA[i].id===id)return LISTA[i];
    for(v=fotos(),i=0;i<v.length;i++)if(v[i].id===id)return {id:id,n:'Tu foto',l:v[i].l,m:v[i].m,mia:true};
    return null;
  }
  function nivel(id){var v=json(NIVEL,{})[id],f=datos(id);return typeof v==='number'?v:f&&f.mia?35:0;}
  function archivo(id){try{return new URL('c17/fondos/'+id+'.svg',document.baseURI).href;}catch(e){return 'c17/fondos/'+id+'.svg';}}
  function clave(id){return id+':'+nivel(id);}
  /* base de datos: «listo» es el fondo en uso; «foto:ID», cada foto original */
  function bd(modo,hacer){
    return new Promise(function(si,no){
      var a=indexedDB.open('c17_fondos',1);
      a.onupgradeneeded=function(){a.result.createObjectStore('f');};
      a.onerror=function(){no(a.error);};
      a.onsuccess=function(){
        var d=a.result,t=d.transaction('f',modo),r=hacer(t.objectStore('f'));
        t.oncomplete=function(){d.close();si(r&&r.result);};
        t.onerror=t.onabort=function(){d.close();no(t.error);};
      };
    });
  }
  function madre(){try{return parent!==window&&parent.C17Fondos||null;}catch(e){return null;}}
  function direccion(f){
    if(!f.mia&&!nivel(f.id))return archivo(f.id);
    var k=clave(f.id),M=madre(),p=M?M.hecho():hecho;
    if(p.k===k)return p.u;
    if(!M&&buscado!==k&&window.indexedDB){
      buscado=k;bd('readonly',function(s){return s.get('listo');}).then(function(r){if(r&&r.k===k&&hecho.k!==k)usar(k,new Blob([r.b],{type:'image/jpeg'}));}).catch(function(){});
    }
    /* mientras llega: la misma con el desenfoque de antes, o una copia pequeña que se lee al instante */
    if(p.k&&p.k.indexOf(f.id+':')===0)return p.u;
    p=json(PREVIA,{});return p.k&&p.k.indexOf(f.id+':')===0?p.u:f.mia?f.m:archivo(f.id);
  }
  function usar(k,blob){
    var u=URL.createObjectURL(blob),im=new Image(),viejo=hecho.u;im.src=u;
    return (im.decode?im.decode():Promise.resolve()).catch(function(){}).then(function(){
      hecho={k:k,u:u};todos();if(viejo)setTimeout(function(){URL.revokeObjectURL(viejo);},4000);
    });
  }
  function aplicar(){
    var r=document.documentElement,id=leer(),f=datos(id);
    if(!f){r.removeAttribute('data-fondo');r.removeAttribute('data-fondo-tono');r.style.removeProperty('--c-fondo');return;}
    r.setAttribute('data-fondo',id);
    /* tono: solo para el pase de Mi ID y el cambio de sección, que se dibujan con la imagen */
    r.setAttribute('data-fondo-tono',f.l<.5?'oscuro':'claro');
    var abs=direccion(f);
    /* se pide ya, antes de que el estilo lo descubra, para que el fondo llegue con el primer pintado */
    if(pedido!==abs){pedido=abs;try{var im=new Image();im.decoding='async';im.src=abs;}catch(e){}}
    r.style.setProperty('--c-fondo','url("'+abs+'")');
  }
  /* aquí y en las secciones abiertas, al instante */
  function todos(){
    aplicar();var fr=document.querySelectorAll('iframe.app-frame');
    for(var k=0;k<fr.length;k++){try{var w=fr[k].contentWindow;if(w&&w.C17Fondos)w.C17Fondos.aplicar();}catch(e){}}
  }
  /* ---------- un fondo oscuro lleva la app a modo oscuro, para que los títulos se lean ----------
     Se recuerda aparte ('1' o '0'): la apariencia que la persona tenía elegida no se toca y vuelve al poner un fondo claro.
     Si después elige una apariencia a mano, esa manda hasta que cambie de fondo. */
  var OSCURO='c17_fondo_oscuro';
  function pideOscuro(){try{return localStorage.getItem(OSCURO)==='1';}catch(e){return false;}}
  function esOscuro(id){var f=datos(id);return !!f&&f.l<.5;}
  function acompanar(){ /* al elegir un fondo */
    poner(OSCURO,esOscuro(leer())?'1':'0');
    var fr=document.querySelectorAll('iframe.app-frame'),w=[window];
    for(var i=0;i<fr.length;i++)if(fr[i].contentWindow)w.push(fr[i].contentWindow);
    w.forEach(function(v){try{v.dispatchEvent(new v.StorageEvent('storage',{key:'pc_modo'}));}catch(e){}});
  }
  /* quien ya tenía un fondo oscuro de antes */
  try{if(localStorage.getItem(OSCURO)===null&&esOscuro(leer())){poner(OSCURO,'1');document.documentElement.setAttribute('data-modo','oscuro');}}catch(e){}
  function guardar(id){poner(CLAVE,id);todos();}
  aplicar();
  window.addEventListener('storage',function(e){if(!e||!e.key||e.key===CLAVE||e.key===NIVEL)aplicar();});
  window.C17Fondos={lista:LISTA,leer:leer,datos:datos,guardar:guardar,aplicar:aplicar,pideOscuro:pideOscuro,acompanar:acompanar,soltarModo:function(){poner(OSCURO,'0');},fotos:fotos,nivel:nivel,archivo:archivo,clave:clave,bd:bd,usar:usar,
    hecho:function(){return hecho;},
    ponerFotos:function(v){return poner(FOTOS,v);},
    ponerNivel:function(id,b){var v=json(NIVEL,{});if(b===null)delete v[id];else v[id]=b;poner(NIVEL,v);},
    ponerPrevia:function(k,u){poner(PREVIA,{k:k,u:u});}};
})();
