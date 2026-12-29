/* Chess de L · arranque común de PC1, PC2 y Aprende Ajedrez.
   Se carga en la cabecera, antes del primer pintado. Cada página define antes:
     PC_SECCION  '1' Método PC1 · '2' Método PC2 · '3' Aprende Ajedrez
     PC_CLAVE    prefijo con el que guarda sus datos: 'wp_' · 'wp2_' · 'aa_' */

/* 1. Copia de seguridad pendiente de restaurar */
(function(){
'use strict';
const MAGIC='PC-de-LuisA3-backup';
const FORMAT_VERSION=2;
const PENDING='__pc_backup_pending_v3';
const RESTORE_UI='__pc_backup_restore_ui_v3';
const NOTICE='__pc_backup_restore_notice_v3';
const ERROR='__pc_backup_restore_error_v3';
const PAGE_PREFIX='pc_backup_page_state_v2:';
function appKey(k){return typeof k==='string'&&(k.startsWith('wp_')||k.startsWith('wp2_')||k.startsWith('pc_')||k.startsWith('aa_'));}
function fileName(){
  var p=location.pathname.split('/').pop()||'index1.html';
  try{return decodeURIComponent(p).toLowerCase();}catch(e){return p.toLowerCase();}
}
function appDirectory(){var p=location.pathname;return p.slice(0,p.lastIndexOf('/')+1)||'/';}
function fnv1a(text){
  var h=0x811c9dc5;
  for(var i=0;i<text.length;i++){h^=text.charCodeAt(i);h=Math.imul(h,0x01000193);}
  return ('00000000'+(h>>>0).toString(16)).slice(-8);
}
function plain(v){return !!v&&typeof v==='object'&&!Array.isArray(v);}
function validate(env){
  if(!plain(env)||env.magic!==MAGIC||env.formatVersion!==FORMAT_VERSION||!plain(env.payload))throw new Error('Copia incompatible');
  if(env.checksum!==fnv1a(JSON.stringify(env.payload)))throw new Error('Copia dañada');
  var p=env.payload;
  if(!plain(p.storage)||!plain(p.storage.local)||!plain(p.storage.session)||!plain(p.cookies)||!plain(p.page))throw new Error('Estructura inválida');
  if(p.page.file!=='index1.html'&&p.page.file!=='index2.html'&&p.page.file!=='index3.html')throw new Error('Index inválido');
  [p.storage.local,p.storage.session,p.cookies].forEach(function(group){
    Object.keys(group).forEach(function(k){if(!appKey(k))throw new Error('Clave inválida: '+k);});
  });
  return p;
}
function capture(storage){
  var out={};
  try{for(var i=0;i<storage.length;i++){var k=storage.key(i);if(appKey(k))out[k]=storage.getItem(k);}}catch(e){}
  return out;
}
function clear(storage,nuevo){
  var ks=[];
  /* Una copia sin datos de Aprende Ajedrez (aa_) no borra ese avance. */
  var conAa=!nuevo||Object.keys(nuevo).some(function(k){return k.indexOf('aa_')===0;});
  try{for(var i=0;i<storage.length;i++){var k=storage.key(i);if(appKey(k)&&(conAa||k.indexOf('aa_')!==0))ks.push(k);}}catch(e){}
  ks.forEach(function(k){storage.removeItem(k);});
}
function write(storage,data){Object.keys(data||{}).forEach(function(k){if(!appKey(k))throw new Error('Clave inválida: '+k);storage.setItem(k,String(data[k]));});}
function dec(v){try{return decodeURIComponent(v);}catch(e){return v;}}
function cookies(){
  var out={};
  try{(document.cookie||'').split(/;\s*/).forEach(function(part){if(!part)return;var i=part.indexOf('=');var n=dec(i>=0?part.slice(0,i):part);var v=dec(i>=0?part.slice(i+1):'');if(appKey(n))out[n]=v;});}catch(e){}
  return out;
}
function setCookie(k,v,age,path){document.cookie=encodeURIComponent(k)+'='+encodeURIComponent(v)+'; path='+path+'; max-age='+age+'; SameSite=Lax';}
function restoreCookies(data){
  var now=cookies(), dir=appDirectory();
  Object.keys(now).forEach(function(k){if(!Object.prototype.hasOwnProperty.call(data,k)){setCookie(k,'',0,dir);setCookie(k,'',0,'/');}});
  Object.keys(data||{}).forEach(function(k){if(!appKey(k))throw new Error('Cookie inválida: '+k);setCookie(k,String(data[k]),31536000,dir);});
}
function rollback(s){
  try{clear(localStorage);write(localStorage,s.local);}catch(e){}
  try{clear(sessionStorage);write(sessionStorage,s.session);}catch(e){}
  try{restoreCookies(s.cookies);}catch(e){}
}
try{
  var raw=sessionStorage.getItem(PENDING);
  if(raw){
    var env=JSON.parse(raw), payload=validate(env);
    var old={local:capture(localStorage),session:capture(sessionStorage),cookies:cookies()};
    try{
      clear(localStorage,payload.storage.local);clear(sessionStorage,payload.storage.session);
      write(localStorage,payload.storage.local);write(sessionStorage,payload.storage.session);
      restoreCookies(payload.cookies);
      sessionStorage.setItem(RESTORE_UI,JSON.stringify({file:String(payload.page.file).toLowerCase(),ui:payload.ui||null}));
      sessionStorage.setItem(NOTICE,'Copia importada correctamente.');
      sessionStorage.removeItem(ERROR);
      sessionStorage.removeItem(PENDING);
    }catch(e){
      rollback(old);
      sessionStorage.removeItem(PENDING);
      sessionStorage.setItem(ERROR,'No se pudo aplicar la copia: '+(e&&e.message?e.message:'error desconocido'));
    }
  }
}catch(e){
  try{sessionStorage.removeItem(PENDING);sessionStorage.setItem(ERROR,'No se pudo preparar la copia: '+(e&&e.message?e.message:'error desconocido'));}catch(x){}
}
try{
  var f=fileName();
  if(f==='index1.html'||f==='index2.html'){
    var snapRaw=localStorage.getItem(PAGE_PREFIX+f);
    if(snapRaw){
      var snap=JSON.parse(snapRaw);
      if(snap&&Number.isFinite(Number(snap.lastExercise))&&Number(snap.lastExercise)>0){
        var kU=f==='index2.html'?'wp2_ultimo':'wp_ultimo';
        if(!(Number(localStorage.getItem(kU))>0)) localStorage.setItem(kU,String(Number(snap.lastExercise)));
      }
    }
  }
}catch(e){}
})();

/* 2. Detección de Android */
/* Android, también cuando el navegador de una tableta pide la versión de escritorio (entonces no dice «Android» y se presenta como Linux) */window.__esAndroid=(function(){try{var u=navigator.userAgent||"",d=navigator.userAgentData;if(/Android/i.test(u))return true;if(d&&/Android/i.test(d.platform||""))return true;return /Linux/i.test(navigator.platform||"")&&!/CrOS|iPhone|iPad|Macintosh/i.test(u)&&(navigator.maxTouchPoints||0)>0;}catch(e){return false}})();try{if(window.__esAndroid)document.documentElement.setAttribute("data-android","si");}catch(e){}

/* 3. Modo claro u oscuro y tema del tablero */
(function(){
  function g(k){
    try{var v=localStorage.getItem(k); if(v)return v;}catch(e){}
    try{var m=document.cookie.match('(?:^|; )'+k+'=([^;]*)'); if(m)return decodeURIComponent(m[1]);}catch(e){}
    return null;
  }
  var r=document.documentElement;
  try{
    var m=g('pc_modo')||'sistema';
    var osc = g('c17_fondo_oscuro')==='1' || m==='oscuro' || (m==='sistema' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    r.setAttribute('data-modo', osc?'oscuro':'claro');
    r.setAttribute('data-tablero', g('pc_tablero_'+window.PC_SECCION)||'cielo');
    if(g('pc_coords')==='si') r.setAttribute('data-coords','si');
    var tb=g('pc_tablero_'+window.PC_SECCION)||'cielo';
    var TX={"maderaveta":"madera","lino":"lino","pizarraveta":"pizarra","cuadricula":"cuadricula","tejido":"tejido","puntos":"puntos","robleclaro":"madera","nogaloscuro":"madera","cerezo":"madera","arcedorado":"madera","wengue":"madera","tecarojiza":"madera","fresnogris":"madera","maderaebano":"madera","linoazul":"lino","linoverde":"lino","linorosa":"lino","linogris":"lino","linoarena":"lino","linocarbon":"lino","linovioleta":"lino","pizarraazul":"pizarra","pizarraverde":"pizarra","pizarramorada":"pizarra","pizarraparda":"pizarra","pizarraroja":"pizarra","pizarrapalida":"pizarra","pizarranegra":"pizarra","cuadriculaverde":"cuadricula","cuadriculasepia":"cuadricula","cuadricularosa":"cuadricula","cuadriculagris":"cuadricula","cuadriculaambar":"cuadricula","cuadriculamenta":"cuadricula","cuadriculalila":"cuadricula","tejidorojo":"tejido","tejidoazul":"tejido","tejidoverde":"tejido","tejidomostaza":"tejido","tejidogris":"tejido","tejidomorado":"tejido","tejidonegro":"tejido","tejidoarena":"tejido","puntosazul":"puntos","puntosrosa":"puntos","puntosverde":"puntos","puntosnaranja":"puntos","puntosmorado":"puntos","puntosgris":"puntos","puntosocre":"puntos","puntoscrema":"puntos","periodico":"periodico","periodicoazul":"periodico","periodicoverde":"periodico","periodicorosa":"periodico","periodicoocre":"periodico","periodicogris":"periodico","anillo":"anillo","rombo":"rombo","esquinas":"esquinas","cruces":"cruces","puntomedio":"puntomedio","marco":"marco","estrella":"estrella","vertice":"vertice","halo":"halo","degrade":"degrade","hojas":"hojas","granocafe":"granocafe","olivo":"olivo","fronda":"fronda","trebol":"trebol","ginkgo":"ginkgo","espiga":"espiga","ramapino":"ramapino","semillas":"semillas","loto":"loto","hojagrande":"hojagrande","pelota":"pelota","bicicleta":"bicicleta","patineta":"patineta","montanas":"montanas","ola":"ola","palmera":"palmera","avion":"avion","corona":"corona","torre":"torre"};
    if(TX[tb]) r.setAttribute('data-trama',TX[tb]);
    if(tb==='personalizado'){
      var pp=(g('pc_perso')||'').split('|');
      if(pp.length>=5){
        var vv=['--light','--dark','--coord-l','--coord-d','--hl'];
        for(var q=0;q<5;q++) r.style.setProperty(vv[q],pp[q]);
        if(pp[5]) r.setAttribute('data-trama',pp[5]);
        if(pp[6]) r.style.setProperty('--acento-tema',pp[6]);
        if(pp[7]) r.style.setProperty('--acento-ink',pp[7]);
        if(pp[8]) r.style.setProperty('--halo',pp[8]);
        if(pp[9]) r.style.setProperty('--acento-txt-cla',pp[9]);
        if(pp[10]) r.style.setProperty('--acento-txt-osc',pp[10]);
        if(pp[11]) r.style.setProperty('--marco-tema',pp[11]);
      }
    }
  }catch(e){
    r.setAttribute('data-modo','oscuro'); r.setAttribute('data-tablero','cielo');
  }
})();
