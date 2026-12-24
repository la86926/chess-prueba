/* ==================================================================
   Chess de L · actualizaciones
   - Web: al abrir, si la copia guardada es antigua, se recarga sola una vez.
   - Mientras se usa: se busca cada 5 minutos. Si hay una versión nueva, el botón
     del menú brilla y en el menú aparece «Actualizar»; nunca interrumpe.
   - App Android: el puente ChessAndroid busca, descarga y cambia el contenido.
   - «Cambios de la versión»: lista de c17/cambios.js.
   ================================================================== */
(function(){
  'use strict';
  var VERSION=window.C17_VERSION,APP=window.ChessAndroid||null,EN_APP=location.hostname==='appassets.androidplatform.net';
  var fila=document.getElementById('c-act').parentNode,texto=document.getElementById('c-act-txt'),boton=document.getElementById('c-act-btn');
  var lista=document.getElementById('c-act-nov'),menu=document.getElementById('menu-button'),ver=document.getElementById('c-cambios');
  /* un retoque sin nada que contar sube la versión, pero deja aquí la última que sí se anunció */
  var ANUNCIADA=window.C17_ANUNCIADA||VERSION;
  var nueva=null,ocupado=false,alDia=false,K_VISTA='c17_cambios_vistos',sinRed=navigator.onLine===false;
  function mayor(a,b){a=String(a).split('.');b=String(b).split('.');for(var i=0;i<3;i++){var d=(+a[i]||0)-(+b[i]||0);if(d)return d>0;}return false;}
  function poner(k,v){try{localStorage.setItem(k,v);}catch(e){}}
  function leer(k){try{return localStorage.getItem(k);}catch(e){return null;}}

  function pintar(msj){
    var hay=!!nueva;
    fila.classList.toggle('hay',hay);menu.classList.toggle('hay',hay);
    menu.setAttribute('aria-label',hay?'Abrir menú: hay una actualización':'Abrir menú');
    boton.hidden=!hay;boton.disabled=ocupado;
    texto.querySelector('b').textContent=hay?'Tienes una nueva actualización':'Versión '+VERSION;
    texto.querySelector('small').textContent=msj||(sinRed?'Sin internet: tu avance se guarda aquí':hay?'Versión '+nueva.v:alDia?'Tienes la última versión':'');
    lista.textContent='';lista.hidden=!hay||!(nueva.novedades||[]).length;
    if(hay)(nueva.novedades||[]).slice(0,4).forEach(function(t){var li=document.createElement('li');li.textContent=t;lista.appendChild(li);});
  }

  function recargar(v){
    window.__c17SinAviso=true;
    var q=new URLSearchParams(location.search);q.set('v',v);
    if(q.get('v')===new URLSearchParams(location.search).get('v'))q.set('t',Date.now());
    location.replace(location.pathname+'?'+q.toString()+location.hash);
  }
  function hallada(j){alDia=false;if(ocupado)return;nueva=j;pintar();}
  function buscar(alAbrir){
    if(ocupado||(navigator.onLine===false))return;
    if(EN_APP){if(APP)APP.buscar();return;}
    if(!window.fetch)return;
    fetch('version.json?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.ok?r.json():null;}).then(function(j){
      if(!j||!j.v)return;
      if(!mayor(j.v,VERSION)){alDia=true;nueva=null;pintar();return;}
      if(alAbrir){
        /* recién abierta: todavía no hay nada que perder */
        var clave='c17_recarga_'+j.v,ya=true;
        try{ya=!!sessionStorage.getItem(clave);if(!ya)sessionStorage.setItem(clave,'1');}catch(e){}
        if(!ya){recargar(j.v);return;}
      }
      hallada(j);
    }).catch(function(){});
  }
  /* respuestas de la app Android */
  window.pcActualizacion=function(estado,dato){
    if(estado==='hay'){try{hallada(JSON.parse(dato));}catch(e){}}
    else if(estado==='aldia'){alDia=true;nueva=null;pintar();}
    else if(estado==='baja'){ocupado=true;pintar('Descargando… '+dato+' %');}
    else if(estado==='error'){ocupado=false;pintar('No se pudo descargar. Revisa tu conexión.');}
  };
  boton.onclick=function(){
    if(!nueva||ocupado)return;
    ocupado=true;pintar(EN_APP?'Descargando…':'Actualizando…');
    if(EN_APP)APP.actualizar();else recargar(nueva.v);
  };

  /* ---------- cambios de la versión ---------- */
  var hoja=null,foco=null;
  function cerrar(){
    if(!hoja||!hoja.classList.contains('open'))return false;
    hoja.classList.remove('open');hoja.setAttribute('aria-hidden','true');if(foco)try{foco.focus();}catch(e){}
    return true;
  }
  function crear(){
    hoja=document.createElement('div');hoja.className='c-hoja';hoja.setAttribute('aria-hidden','true');
    hoja.innerHTML='<section role="dialog" aria-modal="true" aria-labelledby="c-hoja-t"><header><h2 id="c-hoja-t">Cambios de la versión</h2><button type="button" aria-label="Cerrar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg></button></header><div class="c-hoja-lista"></div></section>';
    var cont=hoja.querySelector('.c-hoja-lista');
    (window.C17_CAMBIOS||[]).forEach(function(x){
      var a=document.createElement('article'),h=document.createElement('h3'),f=document.createElement('time'),u=document.createElement('ul');
      h.textContent=x.v;f.textContent=x.f;
      if(x.v===ANUNCIADA){var e=document.createElement('span');e.textContent='La que tienes';h.appendChild(e);}
      x.c.forEach(function(t){var li=document.createElement('li');li.textContent=t;u.appendChild(li);});
      a.appendChild(h);a.appendChild(f);a.appendChild(u);cont.appendChild(a);
    });
    hoja.querySelector('button').onclick=cerrar;
    hoja.addEventListener('click',function(e){if(e.target===hoja)cerrar();});
    document.body.appendChild(hoja);
  }
  function abrir(){
    if(!hoja)crear();
    foco=ver;hoja.getBoundingClientRect();hoja.classList.add('open');hoja.setAttribute('aria-hidden','false');
    hoja.querySelector('.c-hoja-lista').scrollTop=0;hoja.querySelector('button').focus({preventScroll:true});
    poner(K_VISTA,ANUNCIADA);ver.classList.remove('nuevo');
  }
  ver.onclick=function(){
    if(window.C17_CAMBIOS){abrir();return;}
    var s=document.createElement('script');s.src='c17/cambios.js?v='+VERSION;s.onload=abrir;s.onerror=function(){s.remove();};document.head.appendChild(s);
  };
  /* «Nuevo» solo para quien ya usaba la app y recibe una versión distinta */
  var vista=leer(K_VISTA);
  if(vista===null&&!leer('pc_tutorial_visto_v1'))poner(K_VISTA,ANUNCIADA);
  else if(vista!==ANUNCIADA)ver.classList.add('nuevo');

  window.addEventListener('keydown',function(e){if(e.key==='Escape'&&cerrar()){e.stopImmediatePropagation();e.preventDefault();}},true);
  var atras=window.PC_ANDROID_BACK;
  window.PC_ANDROID_BACK=function(){return cerrar()||(typeof atras==='function'?atras():false);};

  /* ---------- sin internet ----------
     Se guarda la web completa en segundo plano, cuando la página ya está quieta. La app Android la trae dentro. */
  function red(){sinRed=navigator.onLine===false;pintar();if(!sinRed)buscar(false);}
  window.addEventListener('online',red);window.addEventListener('offline',red);
  if('serviceWorker' in navigator&&!EN_APP&&(location.protocol==='https:'||window.C17_PROBAR_SW)){
    var datos=navigator.connection&&navigator.connection.saveData;
    if(!datos||navigator.serviceWorker.controller)window.addEventListener('load',function(){setTimeout(function(){
      navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).catch(function(){});
      try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();}catch(e){}
    },4000);});
  }

  pintar();buscar(true);
  setInterval(function(){if(document.visibilityState==='visible')buscar(false);},300000);
  document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible')buscar(false);});
  window.addEventListener('pageshow',function(e){if(e.persisted)buscar(false);});
  if(APP&&APP.listo)window.addEventListener('load',function(){APP.listo();});
})();
