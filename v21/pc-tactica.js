/* Chess de L · lógica de PC1 y de Aprende Ajedrez (tablero, plan, explicación táctica, Stockfish).
   Las funciones comunes con PC2 están en pc-tablero.js.
   Aprende no tiene sonido y lleva su propio avance (aa-app.js). */
const PC_ES_APRENDE=window.PC_SECCION==='3';
const PUZZLES = window.PC_EJERCICIOS;

const $=id=>document.getElementById(id);
const boardEl=$('board');

let state={ filter:'all', list:[], i:0, game:null, fen:'', uci:[], san:[], step:0, orient:'w', sel:null, busy:false, freemode:false, premove:null, lastMove:null, };

let solved=loadSolved();

  let solvedAt=loadSolvedAt();
let histLog=loadHistLog();

let lastStreak=0;

/* Resueltos: nunca se pierde uno. Se leen los guardados y, además, todo ejercicio que aparezca
   en el historial (fechas, registro y sus copias), porque solo se anota ahí al resolverlo. */
function leerResueltosGuardados(){
  const out=new Set(),max=PUZZLES.length;
  const poner=x=>{const n=Number(x);if(Number.isInteger(n)&&n>=1&&n<=max)out.add(n);};
  const leer=k=>{try{const r=localStorage.getItem(k);return r?JSON.parse(r):null;}catch(e){return null;}};
  const lista=leer(PC_CLAVE+'solved');
  if(Array.isArray(lista))lista.forEach(poner);else if(lista&&typeof lista==='object')Object.keys(lista).forEach(poner);
  [PC_CLAVE+'solved_at',PC_CLAVE+'solved_at_backup'].forEach(k=>{const o=leer(k);if(o&&typeof o==='object'&&!Array.isArray(o))Object.keys(o).forEach(poner);});
  [PC_CLAVE+'hist_log',PC_CLAVE+'hist_log_backup'].forEach(k=>{const a=leer(k);if(Array.isArray(a))a.forEach(e=>{if(e&&typeof e==='object')poner(e.n);});});
  return out;
}
function loadSolved(){
  if(PC_ES_APRENDE){try{const r=localStorage.getItem(PC_CLAVE+'solved');return r?new Set(JSON.parse(r)):new Set();}catch(e){return new Set();}}
  const s=leerResueltosGuardados();
  try{const r=localStorage.getItem(PC_CLAVE+'solved'),a=r?JSON.parse(r):[];if(!Array.isArray(a)||a.length!==s.size)localStorage.setItem(PC_CLAVE+'solved',JSON.stringify([...s]));}catch(e){}
  return s;
}

function saveSolved(){
  /* lo que ya estaba guardado (por ejemplo, lo que trajo la nube de otro dispositivo) se conserva */
  if(!PC_ES_APRENDE)try{leerResueltosGuardados().forEach(n=>solved.add(n));}catch(e){}
  try{localStorage.setItem(PC_CLAVE+'solved',JSON.stringify([...solved]));}catch(e){}
}

boardEl.addEventListener('pointerdown',e=>{
  const cell=e.target.closest('.sq'); if(!cell)return;
  const sq=cell.dataset.sq;

  if(state.busy && !state.freemode){
    const pc=state.game.get(sq);

    if(!state.sel){
      if(pc && pc.color===state.orient){
        state.premove=null;
        renderBoard();

        state.sel=sq;
        const c=cellOf(sq);
        if(c)c.classList.add('sel');

        setStatus('ok','Elijo el destino de mi premove.');
      }
      return;
    }

    if(sq===state.sel){
      state.sel=null;
      state.premove=null;
      renderBoard();
      setStatus('ok','Premove cancelado.');
      return;
    }

    guardarPremove(state.sel,sq);
    return;
  }

  if(!myTurn() && !state.freemode){return;}

  if(state.destPend){
    var destino=state.destPend;
    state.destPend=null;
    if(sq===destino){ clearMarks(); paintLast(); return; }
    var alcanza=state.game.moves({square:sq,verbose:true}).some(function(m){return m.to===destino;});
    if(alcanza){ state.sel=null; clearMarks(); tryMove(sq,destino); return; }
    clearMarks(); paintLast();
  }
  if(state.sel){

    if(sq===state.sel){state.sel=null;clearMarks();paintLast();return;}
    const legal=state.game.moves({square:state.sel,verbose:true}).some(m=>m.to===sq);
    if(legal){ tryMove(state.sel,sq); state.sel=null; return; }
  }

  if(canSelect(sq)){
    var movimientosPieza=state.game.moves({square:sq,verbose:true});
    var escritorio=window.innerWidth>=769 && e.isPrimary!==false;

    if(escritorio){
      state.sel=sq; showDests(sq);
      startDrag(e,sq,movimientosPieza);
      return;
    }

    if(window.PC_JUGADA_UNICA && !state.busy && movimientosPieza.length===1){
      state.sel=null; clearMarks();
      tryMove(sq,movimientosPieza[0].to);
      return;
    }
    state.sel=sq; showDests(sq);
  }
  else {
    if(window.PC_JUGADA_UNICA && !state.busy && !state.sel){
      var hacia=state.game.moves({verbose:true}), origenes=[];
      for(var z=0;z<hacia.length;z++){
        if(hacia[z].to===sq && origenes.indexOf(hacia[z].from)<0) origenes.push(hacia[z].from);
      }
      if(origenes.length===1){
        clearMarks();
        tryMove(origenes[0],sq);
        return;
      }
      if(origenes.length>1){
        state.destPend=sq;
        clearMarks();
        var cd=cellOf(sq); if(cd) cd.classList.add('sel');
        for(var w=0;w<origenes.length;w++){
          var co=cellOf(origenes[w]);
          if(co){ var anillo=document.createElement('span'); anillo.className='cap'; co.appendChild(anillo); }
        }
        return;
      }
    }
    state.sel=null; clearMarks(); paintLast();
  }

});

function renderRef(p){
  $('ref-vs').textContent = p.w + ' vs ' + p.b;
  $('ref-ev').textContent = p.ev + ' (' + p.lv + ')';

  $('ref-full').textContent = (p.full || '').trim() || '(sin texto de explicación)';

  if(p.note){ $('ref-note').textContent = p.note; $('ref-note').style.display='block'; }
  else { $('ref-note').style.display='none'; }
  $('expl').open=PC_ES_APRENDE; /* en PC1 mostraría la jugada: se abre al resolver o al pedir la solución */
}

function jumpToNumber(n){
  n=parseInt(n,10); if(!n||n<1||n>1128)return;
  detenerSolucion();
  detenerMotor();

  let idx=state.list.findIndex(p=>p.n===n);
  if(idx<0){ setFilter('all'); idx=state.list.findIndex(p=>p.n===n); }
  if(idx>=0){ state.i=idx; load(curr()); }
}

$('b-go').onclick=()=>jumpToNumber($('jump').value);
$('jump').addEventListener('keydown',e=>{if(e.key==='Enter')jumpToNumber(e.target.value);});
document.querySelectorAll('.fbtn').forEach(b=>b.onclick=()=>setFilter(b.dataset.f));

$('b-flip').onclick=()=>{state.orient=state.orient==='w'?'b':'w';state.sinAnimacion=true;renderBoard();state.sinAnimacion=false;renderMoves();};

$('b-reset').onclick=()=>{const p=curr();const o=state.orient;load(p);state.orient=o;renderBoard();renderMoves();};

  
$('b-edit').onclick=()=>{
  stockfishPedido=true;

  if(motorOn){
    motorOn=false;

    clearTimeout(analizarPosicion.espera);

    if(motor) motor.postMessage('stop');

    const flecha=boardEl.querySelector('.eng-arrow');
    if(flecha) flecha.remove();

    actualizarBotonEditar(false);
    $('eng-line').textContent='Análisis pausado.';

    return;
  }

  if(!state.freemode){
    state.freemode=true;
    state.busy=false;
    state.premove=null;
    state.sel=null;
    state.anaMoves=state.game.history({verbose:true});
    state.anaPtr=state.anaMoves.length;
  }

  mostrarBarraAnalisis(true);
  renderBoard();

  if(!motorOn){
  if(!motor && !iniciarMotor()){
    $('eng-line').textContent='No se pudo iniciar Stockfish.';
    return;
  }

  motorOn=true;
actualizarBotonEditar(true);
}

actualizarBotonMotor(true);
$('eng-line').textContent='Analizando posición…';
analizarPosicion();

};

$('movelist').addEventListener('click',e=>{
  const p=e.target.closest('.ply[data-k]'); if(!p)return;
  const ptr=Number(p.dataset.k)+1;
  if(state.freemode){ irAJugada(ptr); return; }
  verJugadaLive(ptr);
});

$('b-ana-prev').onclick=()=>irAJugada(state.anaPtr-1);
$('b-ana-next').onclick=()=>irAJugada(state.anaPtr+1);

$('b-hint').onclick=()=>{
  if(state.freemode||state.step>=state.uci.length)return;
  if(!state.attemptUsedHint){
    state.attemptUsedHint=true;
    registrarIncidenciaEntrenamiento('hint');
  }
  const from=state.uci[state.step].slice(0,2);
  const c=cellOf(from); if(c){c.classList.add('sel');setStatus('idle','Pista: mueve la pieza de '+from+'.');}
};

let temporizadorSolucion=null;
let reproduciendoSolucion=false;

$('b-sol').onclick=()=>{
  $('expl').open=true;
  if(reproduciendoSolucion){
    detenerSolucion();
    setStatus('idle','Solución pausada. Puedes continuarla con Solución.');
    return;
  }

  if(!state.attemptUsedSolution){
    state.attemptUsedSolution=true;
    registrarIncidenciaEntrenamiento('solution');
  }
  playSolution();
};

$('b-prev-top').onclick = ()=>go(-1);
$('b-next-top').onclick = ()=>go(1);
$('b-home').onclick=()=>{ document.querySelector('.tab[data-v="train"]').click(); };

$('b-share').onclick=compartirTablero;

function compartirLogro(){
  try{
    const W=1080,H=1080;
    const cv=document.createElement('canvas'); cv.width=W; cv.height=H;
    const ctx=cv.getContext('2d');
    const gr=ctx.createLinearGradient(0,0,W,H);
    gr.addColorStop(0,'#33271C'); gr.addColorStop(1,'#121714');
    ctx.fillStyle=gr; ctx.fillRect(0,0,W,H);
    ctx.strokeStyle='#d9a441'; ctx.lineWidth=6; ctx.strokeRect(40,40,W-80,H-80);
    ctx.textAlign='center';
    ctx.font='120px serif'; ctx.fillText('🏆',W/2,260);
    ctx.fillStyle='#ece6d8'; ctx.font='600 64px Georgia'; ctx.fillText('El Método PC1',W/2,390);
    ctx.fillStyle='#d9a441'; ctx.font='700 150px Georgia'; ctx.fillText(solved.size,W/2,590);
    ctx.fillStyle='#ece6d8'; ctx.font='500 52px Georgia'; ctx.fillText('ejercicios tácticos resueltos',W/2,670);
    ctx.fillStyle='#A9B2A7'; ctx.font='40px Georgia';
    ctx.fillText(Math.round(solved.size/PUZZLES.length*100)+'% del libro · racha actual: '+lastStreak,W/2,760);
    ctx.fillStyle='#cf4d2e'; ctx.font='italic 42px Georgia';
    ctx.fillText('«Un error enseña más que cien victorias.»',W/2,900);
    if(window.PuenteAndroid && (PuenteAndroid.compartirImagen || PuenteAndroid.guardarImagen)){
      const b64=cv.toDataURL('image/png').split(',')[1];
      if(PuenteAndroid.compartirImagen)PuenteAndroid.compartirImagen(b64,'logro-woodpecker.png');
      else PuenteAndroid.guardarImagen(b64,'logro-woodpecker.png');
      return Promise.resolve();
    }
    return new Promise(function(res,rej){
      cv.toBlob(function(b){ b ? res(b) : rej(new Error('sin blob')); },'image/png');
    }).then(function(blob){
      const archivo=new File([blob],'logro-woodpecker.png',{type:'image/png'});
      if(navigator.share && (!navigator.canShare || navigator.canShare({files:[archivo]}))){
        return navigator.share({files:[archivo],title:'Mi progreso',text:'Mi progreso en El Método PC1 ♟️'});
      }
      descargarBlob(blob,'logro-woodpecker.png');
      setStatus('ok','Tarjeta descargada, lista para compartir.');
    }).catch(function(err){
      if(err && err.name==='AbortError') return;
      console.error(err); setStatus('no','No pude generar la tarjeta.');
    });
  }catch(err){
    console.error(err); setStatus('no','No pude generar la tarjeta.');
    return Promise.resolve();
  }
}

var ES_APK_ANDROID=(location.protocol==='file:' && location.href.indexOf('/android_asset/')!==-1);
var pcIoModal=null;

window.pcAndroidResultadoBase64=function(tipo64,mensaje64){
  var tipo=pcDecodificarBase64Utf8(tipo64);
  var mensaje=pcDecodificarBase64Utf8(mensaje64);
  setStatus(tipo==='error'?'no':'ok',mensaje||'Operación completada.');
};

window.pcRecibirPortapapelesBase64=function(contenido64){
  var contenido=pcDecodificarBase64Utf8(contenido64);
  var area=document.getElementById('pc-io-area');
  if(!area){setStatus('no','No encontré el cuadro donde pegar el contenido.');return;}
  area.value=contenido;
  area.focus();
  try{area.setSelectionRange(area.value.length,area.value.length);}catch(e){}
  setStatus('ok',contenido?'Contenido pegado desde el portapapeles.':'El portapapeles está vacío.');
};

window.pcRecibirArchivoAndroidBase64=function(nombre64,contenido64){
  var nombre=pcDecodificarBase64Utf8(nombre64)||'archivo';
  var contenido=pcDecodificarBase64Utf8(contenido64);
  try{
    importarTextoAjedrez(contenido);
    var m=document.getElementById('pc-io-modal');
    if(m)m.classList.remove('open');
    setStatus('ok','Importé correctamente '+nombre+'.');
  }catch(error){
    console.error(error);
    setStatus('no','No pude importar '+nombre+': revisa que sea un PGN o FEN válido.');
  }
};

function asegurarModalIntercambio(){
  if(pcIoModal)return pcIoModal;
  var fondo=document.createElement('div');
  fondo.className='pc-io-bg';
  fondo.id='pc-io-modal';
  fondo.innerHTML=''
    +'<div class="pc-io-box" role="dialog" aria-modal="true">'
    +'<div class="pc-io-head"><div><h3 id="pc-io-title">Intercambiar partida</h3><p id="pc-io-sub"></p></div>'
    +'<button type="button" class="pc-io-close" id="pc-io-x" aria-label="Cerrar">✕</button></div>'
    +'<div class="pc-io-name" id="pc-io-name"></div>'
    +'<textarea class="pc-io-area" id="pc-io-area" spellcheck="false"></textarea>'
    +'<div class="pc-io-actions" id="pc-io-actions"></div>'
    +'<p class="pc-io-help" id="pc-io-help"></p>'
    +'</div>';
  document.body.appendChild(fondo);
  fondo.querySelector('#pc-io-x').onclick=function(){fondo.classList.remove('open');};
  fondo.addEventListener('click',function(e){if(e.target===fondo)fondo.classList.remove('open');});
  pcIoModal=fondo;
  return fondo;
}

function copiarTextoSeguro(texto,area){
  if(window.PuenteAndroid && PuenteAndroid.copiarPortapapeles){
    try{
      PuenteAndroid.copiarPortapapeles(String(texto||''));
      return true;
    }catch(e){console.error(e);}
  }
  try{
    if(navigator.clipboard&&navigator.clipboard.writeText){
      navigator.clipboard.writeText(String(texto||'')).then(function(){
        setStatus('ok','Contenido copiado. Ya puedes pegarlo donde desees.');
      }).catch(function(){
        try{
          area.focus();area.select();area.setSelectionRange(0,area.value.length);
          var ok=document.execCommand('copy');
          setStatus(ok?'ok':'free',ok?'Contenido copiado. Ya puedes pegarlo donde desees.':'Mantén pulsado el texto y elige Copiar.');
        }catch(e2){setStatus('free','Mantén pulsado el texto y elige Copiar.');}
      });
      return true;
    }
    area.focus();area.select();area.setSelectionRange(0,area.value.length);
    var ok=document.execCommand('copy');
    if(ok){setStatus('ok','Contenido copiado. Ya puedes pegarlo donde desees.');return true;}
  }catch(e){}
  setStatus('free','Mantén pulsado el texto y elige Copiar.');
  return false;
}

function mostrarExportacionTexto(texto,nombre){
  var m=asegurarModalIntercambio();
  var area=m.querySelector('#pc-io-area');
  var esPgn=nombre.toLowerCase().endsWith('.pgn');
  m.querySelector('#pc-io-title').textContent='Exportar '+(esPgn?'PGN':'FEN');
  m.querySelector('#pc-io-sub').textContent='Guarda un archivo real en tu teléfono, compártelo con otra aplicación o copia su contenido.';
  m.querySelector('#pc-io-name').textContent='Nombre del archivo: '+nombre;
  area.readOnly=true;area.value=texto;
  m.querySelector('#pc-io-help').textContent='«Guardar archivo» te permite elegir la carpeta del teléfono. «Compartir archivo» envía el archivo .'+(esPgn?'pgn':'fen')+' completo, no solo el texto.';
  var acts=m.querySelector('#pc-io-actions');acts.innerHTML='';

  var guardar=document.createElement('button');
  guardar.className='btn primary';guardar.type='button';guardar.textContent='Guardar archivo';
  guardar.onclick=function(){
    if(window.PuenteAndroid && PuenteAndroid.guardarArchivo){
      PuenteAndroid.guardarArchivo(nombre,texto);
    }else{
      var blob=new Blob([texto],{type:esPgn?'application/x-chess-pgn':'text/plain'});
      descargarBlob(blob,nombre);
    }
  };
  acts.appendChild(guardar);

  var compartir=document.createElement('button');
  compartir.className='btn';compartir.type='button';compartir.textContent='Compartir archivo';
  compartir.onclick=function(){
    if(window.PuenteAndroid && PuenteAndroid.compartirArchivo){
      PuenteAndroid.compartirArchivo(nombre,texto);
      return;
    }
    if(navigator.share){
      try{
        var tipo=esPgn?'application/x-chess-pgn':'text/plain';
        var archivo=new File([texto],nombre,{type:tipo});
        if(!navigator.canShare || navigator.canShare({files:[archivo]})){
          navigator.share({title:nombre,files:[archivo]}).catch(function(err){if(!err||err.name!=='AbortError')copiarTextoSeguro(texto,area);});
          return;
        }
      }catch(e){}
    }
    copiarTextoSeguro(texto,area);
  };
  acts.appendChild(compartir);

  var copiar=document.createElement('button');
  copiar.className='btn';copiar.type='button';copiar.textContent='Copiar contenido';
  copiar.onclick=function(){copiarTextoSeguro(texto,area);};
  acts.appendChild(copiar);

  m.classList.add('open');
  setTimeout(function(){area.scrollTop=0;},30);
}

function mostrarImportacionTexto(){
  var m=asegurarModalIntercambio();
  var area=m.querySelector('#pc-io-area');
  m.querySelector('#pc-io-title').textContent='Importar PGN o FEN';
  m.querySelector('#pc-io-sub').textContent='Elige un archivo de tu teléfono o pega aquí la partida completa o la posición FEN.';
  m.querySelector('#pc-io-name').textContent='Admite archivos PGN, FEN y el JSON antiguo de progreso';
  area.readOnly=false;area.value='';area.placeholder='También puedes pegar aquí el contenido…';
  m.querySelector('#pc-io-help').textContent='La importación de archivo abre el selector nativo de Android. La importación de texto continúa disponible.';
  var acts=m.querySelector('#pc-io-actions');acts.innerHTML='';

  var archivo=document.createElement('button');
  archivo.className='btn primary';archivo.type='button';archivo.textContent='Importar archivo';
  archivo.onclick=function(){
    if(window.PuenteAndroid && PuenteAndroid.seleccionarArchivo){
      PuenteAndroid.seleccionarArchivo();
    }else{
      $('filein').value='';$('filein').click();
    }
  };
  acts.appendChild(archivo);

  var imp=document.createElement('button');imp.className='btn';imp.type='button';imp.textContent='Importar texto';
  imp.onclick=function(){
    try{importarTextoAjedrez(area.value);m.classList.remove('open');}
    catch(error){console.error(error);setStatus('no','No pude importar: revisa que sea un PGN o FEN válido.');}
  };
  acts.appendChild(imp);

  var pegar=document.createElement('button');pegar.className='btn';pegar.type='button';pegar.textContent='Pegar contenido';
  pegar.onclick=function(){
    if(window.PuenteAndroid && PuenteAndroid.pegarPortapapeles){
      try{PuenteAndroid.pegarPortapapeles();return;}catch(e){console.error(e);}
    }
    if(navigator.clipboard&&navigator.clipboard.readText){
      navigator.clipboard.readText().then(function(t){area.value=t;area.focus();setStatus('ok',t?'Contenido pegado desde el portapapeles.':'El portapapeles está vacío.');}).catch(function(){area.focus();setStatus('free','Mantén pulsado dentro del cuadro y elige Pegar.');});
    }else{area.focus();setStatus('free','Mantén pulsado dentro del cuadro y elige Pegar.');}
  };
  acts.appendChild(pegar);
  m.classList.add('open');setTimeout(function(){area.focus();},80);
}

function descargarArchivo(texto, nombre){
  if(ES_APK_ANDROID){
    mostrarExportacionTexto(texto,nombre);
    return;
  }
  var blob=new Blob([texto],{type:'text/plain;charset=utf-8'});
  var url=URL.createObjectURL(blob);
  var enlace=document.createElement('a');
  enlace.href=url;enlace.download=nombre;
  document.body.appendChild(enlace);enlace.click();enlace.remove();
  setTimeout(function(){URL.revokeObjectURL(url);},0);
}

function crearBlobTableroCompartible(){
  try{
    const estilos=getComputedStyle(document.documentElement);
    const bg=estilos.getPropertyValue('--bg').trim() || '#1b211e';
    const ink=estilos.getPropertyValue('--ink').trim() || '#ece6d8';
    const muted=estilos.getPropertyValue('--muted').trim() || '#98a39a';
    const light=estilos.getPropertyValue('--light').trim() || '#eeeed2';
    const dark=estilos.getPropertyValue('--dark').trim() || '#769656';
    const panel=estilos.getPropertyValue('--panel').trim() || '#252e29';
    const frame='#2c352f', highlight='rgba(255,235,59,.42)';
    const W=1200,H=1400,boardSize=960,sq=boardSize/8,boardX=(W-boardSize)/2,boardY=250;
    const canvas=document.createElement('canvas'); canvas.width=W; canvas.height=H;
    const ctx=canvas.getContext('2d');
    ctx.fillStyle=bg; ctx.fillRect(0,0,W,H);
    ctx.fillStyle=ink; ctx.font='600 54px Georgia'; ctx.fillText(window.aaTituloCompartir?aaTituloCompartir():('Ejercicio '+curr().n),80,90);
    ctx.fillStyle=muted; ctx.font='500 28px system-ui, sans-serif'; ctx.fillText($('toplay').textContent.trim(),80,132);
    const chipTxt=$('chip').textContent.trim(); ctx.font='600 24px system-ui, sans-serif';
    const chipW=ctx.measureText(chipTxt).width+30; ctx.fillStyle=panel; ctx.fillRect(80,155,chipW,42);
    ctx.fillStyle=ink; ctx.fillText(chipTxt,95,183);
    ctx.fillStyle=frame; ctx.fillRect(boardX-18,boardY-18,boardSize+36,boardSize+36);
    for(let y=0;y<8;y++) for(let x=0;x<8;x++){
      ctx.fillStyle=((x+y)%2===0)?light:dark; ctx.fillRect(boardX+x*sq,boardY+y*sq,sq,sq);
    }
    const ult=state.lastMove || ultimoMovimientoDe(state.game);
    if(ult){ [ult.from,ult.to].forEach(function(casilla){
      const p=casillaAPosicionCanvas(casilla,state.orient); ctx.fillStyle=highlight;
      ctx.fillRect(boardX+p.x*sq,boardY+p.y*sq,sq,sq);
    }); }
    const matriz=state.game.board();
    const ranks=state.orient==='w'?[0,1,2,3,4,5,6,7]:[7,6,5,4,3,2,1,0];
    const files=state.orient==='w'?[0,1,2,3,4,5,6,7]:[7,6,5,4,3,2,1,0];
    const trabajos=[];
    for(let y=0;y<8;y++) for(let x=0;x<8;x++){
      const pieza=matriz[ranks[y]][files[x]]; if(!pieza) continue;
      const clave=(pieza.color==='w'?'w':'b')+pieza.type.toUpperCase();
      (function(px,py,k){trabajos.push(svgAImagen(PIECES[k]).then(function(img){return {img:img,x:px,y:py};}));})(x,y,clave);
    }
    return Promise.all(trabajos).then(function(items){
      items.forEach(function(it){ctx.drawImage(it.img,boardX+it.x*sq+sq*.07,boardY+it.y*sq+sq*.07,sq*.86,sq*.86);});
      return new Promise(function(resolve,reject){
        canvas.toBlob(function(blob){blob?resolve(blob):reject(new Error('No se pudo generar la imagen.'));},'image/png');
      });
    });
  }catch(err){ return Promise.reject(err); }
}

var compartirCache=null;
function compartirTablero(){
  const n=curr().n;
  const enlace=pcEnlaceEjercicio(1,n);
  const texto='Ejercicio '+n+' · El Método PC1\n\n'+enlace;
  const nombre='woodpecker-ejercicio-'+n+'.png';
  const clave=n+'|'+(state.game?state.game.fen():'')+'|'+state.orient;

  function enviar(blob){
    if(window.PuenteAndroid && (PuenteAndroid.compartirImagen || PuenteAndroid.guardarImagen)){
      return new Promise(function(resolve,reject){
        const lector=new FileReader();
        lector.onload=function(){
          try{
            const b64=String(lector.result).split(',')[1];
            if(PuenteAndroid.compartirImagen)PuenteAndroid.compartirImagen(b64,nombre);
            else PuenteAndroid.guardarImagen(b64,nombre);
            resolve();
          }catch(e){reject(e);}
        };
        lector.onerror=reject; lector.readAsDataURL(blob);
      });
    }
    const archivo=new File([blob],nombre,{type:'image/png'});
    if(navigator.share && (!navigator.canShare || navigator.canShare({files:[archivo]}))){
      // imagen + texto con el enlace al ejercicio
      return navigator.share({files:[archivo],title:'Ejercicio '+n,text:texto});
    }
    if(navigator.share){
      // el navegador no comparte imágenes: descarga la imagen y comparte el enlace
      descargarBlob(blob,nombre);
      return navigator.share({title:'Ejercicio '+n,text:texto,url:enlace});
    }
    descargarBlob(blob,nombre);
    return pcCopiarTexto(enlace).then(function(ok){
      pcAviso(ok?'Imagen descargada · enlace del ejercicio copiado':'Imagen descargada');
    });
  }
  function fallo(err){
    if(err && err.name==='AbortError') return;          // la persona cerró el menú
    if(err && err.name==='NotAllowedError'){
      // Safari pide que el menú se abra en el mismo toque: el segundo toque ya es inmediato
      pcAviso('Toca Compartir otra vez para enviarlo');
      return;
    }
    console.error(err);
    pcAviso('No se pudo compartir. Inténtalo de nuevo.');
  }

  // imagen ya preparada (por ejemplo, en el segundo toque): se comparte en el mismo toque
  if(compartirCache && compartirCache.clave===clave){
    try{ return Promise.resolve(enviar(compartirCache.blob)).catch(fallo); }catch(e){ fallo(e); return Promise.resolve(); }
  }
  return crearBlobTableroCompartible().then(function(blob){
    compartirCache={clave:clave,blob:blob};
    return enviar(blob);
  }).catch(fallo);
}

$('b-export').onclick=()=>{
  if(!state.game)return;

  let pgn=state.game.pgn({
    newline_char:'\n',
    max_width:0
  }).trimEnd();

  if(!state.game.history().length && pgn){
    pgn+='\n\n*';
  }

  if(!pgn){
    pgn='*';
  }

  descargarArchivo(pgn+'\n', 'LA-Ejercicio-'+curr().n+'.pgn');

  setStatus('ok','Exporté la partida en formato PGN.');
};

$('b-export-fen').onclick=()=>{
  if(!state.game)return;

 descargarArchivo(state.game.fen()+'\n', 'LA-Ejercicio-'+curr().n+'.fen');

  setStatus('ok','Exporté la posición actual en formato FEN.');
};

$('b-import').onclick=function(){
  if(ES_APK_ANDROID){mostrarImportacionTexto();return;}
  $('filein').value='';
  $('filein').click();
};

$('filein').onchange=e=>{
  const archivo=e.target.files[0];

  if(!archivo)return;

  const lector=new FileReader();

  lector.onload=()=>{
    try{
      importarTextoAjedrez(lector.result);
    }catch(error){
      console.error(error);

      alert(
        'No pude importar el archivo. Verifico que sea un PGN, FEN o JSON de progreso válido.'
      );
    }finally{
      $('filein').value='';
    }
  };

  lector.onerror=()=>{
    alert('No pude leer el archivo seleccionado.');
    $('filein').value='';
  };

  lector.readAsText(archivo,'UTF-8');
};

$('aviso-modal').addEventListener('click', e=>{
  if(e.target.id==='aviso-modal' || e.target.id==='aviso-ok'){
    $('aviso-modal').classList.remove('open');
  }
});

$('hist-modal').addEventListener('click', e=>{
  if(e.target.id==='hist-modal'){ $('hist-modal').classList.remove('open'); return; }

  const b=e.target.closest('button');
  if(!b) return;

if(b.id==='b-hist-close'){
    $('hist-modal').classList.remove('open');
    state.histTodo=false;
  }
  else if(b.id==='b-hist-todo'){
    state.histTodo=true;
    renderHistorial();
  }

  else if(b.id==='b-hist-reset'){
    pedirConfirmacion('¿Resetear el historial de fechas? Tu conteo de resueltos se mantiene.', ()=>{
      try{ localStorage.setItem(PC_CLAVE+'solved_at_backup', JSON.stringify(solvedAt)); }catch(err){}
      try{ localStorage.setItem(PC_CLAVE+'hist_log_backup', JSON.stringify(histLog)); }catch(err){}
      marcarCorteHistorial(Date.now()); solvedAt={}; saveSolvedAt(); histLog=[]; saveHistLog(); renderHistorial();

    });
  }
  else if(b.id==='b-hist-recover'){
    let backup=null;
    try{ const r=localStorage.getItem(PC_CLAVE+'hist_log_backup'); backup=r?JSON.parse(r):null; }catch(err){}
    if(!backup || !Object.keys(backup).length){ setStatus('no','No hay ninguna copia de historial para recuperar.'); return; }
    pedirConfirmacion('¿Recuperar el historial desde la última copia guardada?', ()=>{
      marcarCorteHistorial(0); histLog=backup; saveHistLog(); renderHistorial();
    });
  }
});

let graficaModo='sem';
$('g-sem').onclick=()=>{graficaModo='sem';$('g-sem').classList.add('active');$('g-dia').classList.remove('active');renderGrafica();};
$('g-dia').onclick=()=>{graficaModo='dia';$('g-dia').classList.add('active');$('g-sem').classList.remove('active');renderGrafica();};

$('b-hist-open').onclick=()=>{ renderHistorial(); renderGrafica(); $('hist-modal').classList.add('open'); };

/* ---- Plan de entrenamiento (traído del Método PC2) ---- */
let trainingGoal=(function(){var n=parseInt(localStorage.getItem(PC_CLAVE+'daily_goal'),10);return n>=5&&n<=50?n:10;})();
let errorBook=loadErrorBook();

function dos(n){return (n<10?'0':'')+n;}
function fechaClave(ts){
  const d=new Date(ts);return d.getFullYear()+'-'+dos(d.getMonth()+1)+'-'+dos(d.getDate());
}
function resueltosHoy(){
  const hoy=fechaClave(Date.now()),vistos={};let total=0;
  histLog.forEach(function(e){if(fechaClave(e.t)===hoy&&!vistos[e.n]){vistos[e.n]=1;total++;}});
  return total;
}
function rachaDeDias(){
  const dias={};histLog.forEach(function(e){dias[fechaClave(e.t)]=1;});
  let cursor=new Date();cursor.setHours(0,0,0,0);
  if(!dias[fechaClave(cursor.getTime())])cursor.setDate(cursor.getDate()-1);
  let racha=0;
  while(dias[fechaClave(cursor.getTime())]){racha++;cursor.setDate(cursor.getDate()-1);}
  return racha;
}
function erroresPendientes(){
  return Object.keys(errorBook).map(function(k){return errorBook[k];}).filter(function(e){return e&&!e.mastered;}).sort(function(a,b){return (b.last||0)-(a.last||0);});
}
function numeroRecomendado(){
  const pendientes=erroresPendientes();
  if(pendientes.length)return pendientes[0].n;
  if(!PUZZLES.length)return null;
  const actual=curr()?curr().n:1,total=PUZZLES.length;
  const orden=PUZZLES.slice().sort(function(a,b){
    return ((a.n-actual+total)%total)-((b.n-actual+total)%total);
  });
  let libre=null;
  for(let i=0;i<orden.length;i++){if(!solved.has(orden[i].n)){libre=orden[i];break;}}
  return (libre||orden[0]).n;
}
function renderPlanEntrenamiento(){
  const hoy=resueltosHoy(),pendientes=erroresPendientes(),pct=Math.min(1,hoy/trainingGoal);
  $('plan-today').textContent=hoy;$('plan-goal').textContent=trainingGoal;$('plan-goal-label').textContent='de '+trainingGoal+' hoy';
  $('goal-ring').style.setProperty('--goal',(pct*360)+'deg');
  $('plan-day-streak').textContent=rachaDeDias();
  $('plan-unresolved').textContent=Math.max(0,PUZZLES.length-solved.size);
  $('plan-errors').textContent=pendientes.length;
  const recomendado=numeroRecomendado();
  $('plan-next-title').textContent=pendientes.length?'Repasa el ejercicio '+recomendado:'Continúa construyendo patrones';
  $('plan-next-text').textContent=pendientes.length
    ?'Esta posición está en tu cuaderno porque tuvo un error, una pista o la solución vista. Dos resoluciones limpias la marcarán como dominada.'
    :'No tienes errores pendientes. El sistema te propondrá el siguiente ejercicio aún no resuelto.';
  $('plan-message').textContent=hoy>=trainingGoal?'Meta diaria completada':'Llevas '+hoy+' de '+trainingGoal+' ejercicios únicos hoy';
  const list=$('error-list');
  if(!pendientes.length){list.innerHTML='<div class="error-empty">Tu cuaderno está limpio. Los ejercicios difíciles aparecerán aquí automáticamente.</div>';return;}
  list.innerHTML=pendientes.slice(0,12).map(function(e){
    const causa=[];if(e.errors)causa.push(e.errors+' error'+(e.errors===1?'':'es'));if(e.hints)causa.push(e.hints+' pista'+(e.hints===1?'':'s'));if(e.solutions)causa.push(e.solutions+' solución'+(e.solutions===1?'':'es'));
    return '<button class="error-item" type="button" data-error-n="'+e.n+'"><span class="error-number">'+e.n+'</span><span class="error-copy"><strong>Ejercicio '+e.n+'</strong><span>'+causa.join(' · ')+'</span></span><span class="error-score">'+(e.clean||0)+'/2 limpias</span></button>';
  }).join('');
}

/* Frase del día: reemplaza la dedicatoria anterior */
const FRASES_AJEDREZ=[
  'Golpe tras golpe sobre el mismo punto: así se graban los patrones.',
  'Primero mira, luego calcula y, al final, mueve.',
  'Cada ejercicio repetido es una jugada que ya no tendrás que pensar.',
  'Busca jaques, capturas y amenazas: ahí se esconden las combinaciones.',
  'La paciencia también es una jugada.',
  'Una pieza mal ubicada juega a favor de tu rival.',
  'Antes de atacar, pregúntate qué quiere hacer tu oponente.',
  'Los peones no retroceden: piensa dos veces antes de empujarlos.',
  'Calcular rápido empieza por reconocer lo que ya viste.',
  'Un error repasado es una lección; un error ignorado es una costumbre.',
  'A veces la mejor defensa es una amenaza más fuerte.',
  'Torres en columnas abiertas, caballos en casillas fuertes, alfiles en diagonales libres.',
  'Cuando todo parezca tranquilo, busca la jugada que lo cambie todo.',
  'El tablero tiene 64 casillas y en cada una cabe una idea.',
  'Pocos ejercicios cada día valen más que muchos de vez en cuando.',
  'En el final, el rey deja de esconderse y sale a pelear.',
  'Un caballo en el centro mira ocho casillas; en la esquina, solo dos.',
  'Si encuentras una buena jugada, busca otra mejor.',
  'La táctica gana partidas; la repetición te enseña a verla.',
  'No muevas para tantear: la pieza tocada ya no vuelve.'
];
let fraseIndice=Math.floor((Date.now()-new Date().getTimezoneOffset()*60000)/86400000)%FRASES_AJEDREZ.length;
function pintarFrase(animar){
  const t=$('frase-texto');if(!t)return;
  const poner=function(){t.textContent=FRASES_AJEDREZ[fraseIndice];t.classList.remove('cambiando');};
  if(animar){t.classList.add('cambiando');setTimeout(poner,220);}else poner();
}
function prepararCaballoFrase(){
  const c=$('frase-caballo');
  if(c&&!c.firstChild&&typeof PIECES!=='undefined'&&PIECES.wN)c.innerHTML=PIECES.wN;
}

function planAbrir(){
  const fondo=$('gift-modal');if(!fondo)return;
  fondo.classList.add('open');fondo.setAttribute('aria-hidden','false');document.body.classList.add('workspace-open');
  fondo.scrollTop=0;
  const panel=fondo.querySelector('.workspace-shell');if(panel)panel.scrollTop=0;
  requestAnimationFrame(function(){fondo.scrollTop=0;if(panel)panel.scrollTop=0;});
}
function planCerrar(){
  const fondo=$('gift-modal');if(!fondo)return;
  fondo.classList.remove('open');fondo.setAttribute('aria-hidden','true');
  if(!document.querySelector('.workspace-bg.open'))document.body.classList.remove('workspace-open');
}
function irDesdePlan(n){if(!n)return;planCerrar();const tab=document.querySelector('.tab[data-v="train"]');if(tab)tab.click();jumpToNumber(n);}

$('b-gift').onclick=()=>{renderPlanEntrenamiento();prepararCaballoFrase();pintarFrase(false);planAbrir();};
$('b-gift-close').onclick=()=>planCerrar();
$('gift-modal').addEventListener('click',e=>{if(e.target.id==='gift-modal')planCerrar();});
$('frase-otra').onclick=()=>{fraseIndice=(fraseIndice+1)%FRASES_AJEDREZ.length;pintarFrase(true);};
$('plan-continue').onclick=()=>irDesdePlan(parseInt(localStorage.getItem(PC_CLAVE+'ultimo'),10)||(curr()&&curr().n));
$('plan-recommended').onclick=()=>irDesdePlan(numeroRecomendado());
$('plan-errors-start').onclick=()=>{const e=erroresPendientes()[0];if(e)irDesdePlan(e.n);};
$('error-list').onclick=e=>{const b=e.target.closest('[data-error-n]');if(b)irDesdePlan(Number(b.getAttribute('data-error-n')));};
$('b-goal-minus').onclick=()=>{trainingGoal=Math.max(5,trainingGoal-5);try{localStorage.setItem(PC_CLAVE+'daily_goal',trainingGoal);}catch(e){}renderPlanEntrenamiento();};
$('b-goal-plus').onclick=()=>{trainingGoal=Math.min(50,trainingGoal+5);try{localStorage.setItem(PC_CLAVE+'daily_goal',trainingGoal);}catch(e){}renderPlanEntrenamiento();};

$('hist-list').onclick=e=>{
  const x=e.target.closest('.hist-x');
  if(x){
    const t=Number(x.dataset.del);
    anotarBorradoHistorial(t);
    histLog=histLog.filter(en=>en.t!==t);
    saveHistLog(); renderHistorial();
    return;
  }
  const fila=e.target.closest('.hist-row');
  if(fila){ $('hist-modal').classList.remove('open'); document.querySelector('.tab[data-v="train"]').click(); jumpToNumber(fila.dataset.n); }
};

document.querySelectorAll('#tabs .tab').forEach(t=>t.onclick=()=>{

  document.querySelectorAll('.tab').forEach(x=>x.classList.remove('active'));
  document.querySelectorAll('.view').forEach(x=>x.classList.remove('active'));
  t.classList.add('active');
  $('v-'+t.dataset.v).classList.add('active');
  window.scrollTo({top:0,behavior:'smooth'});
});

document.addEventListener('keydown',e=>{
  if(e.target.tagName==='INPUT') return;
  if(!$('v-train').classList.contains('active')) return;

  const k=e.key.toLowerCase();

  if(e.key==='ArrowRight'){
    if(state.freemode){
      e.preventDefault();
      if(state.anaMoves) irAJugada(state.anaPtr+1);
    }else{
      go(1);
    }
  }

  else if(e.key==='ArrowLeft'){
    if(state.freemode){
      e.preventDefault();
      if(state.anaMoves) irAJugada(state.anaPtr-1);
    }else{
      go(-1);
    }
  }

  else if(k==='h'){$('b-hint').click();}
  else if(k==='s'){$('b-sol').click();}
  else if(k==='r'){$('b-reset').click();}
  else if(k==='f'){$('b-flip').click();}
  else if(k==='e'){$('b-explain').click();}
});

let soundOn = !PC_ES_APRENDE && localStorage.getItem(PC_CLAVE+'sound')!=='0';
let audioCtx=null;

const AUDIOS=PC_ES_APRENDE?{}:{
  move:    new Audio('Move.mp3'),
  capture: new Audio('Capture.mp3'),
  error:   new Audio('Error.mp3')
};

$('b-sound').onclick=()=>{
  soundOn=!soundOn;
  localStorage.setItem(PC_CLAVE+'sound', soundOn?'1':'0');
  $('ico-sound-on').style.display = soundOn?'block':'none';
  $('ico-sound-off').style.display = soundOn?'none':'block';
  $('txt-sound').textContent = soundOn?'Sonido':'Silencio'; $('b-sound').setAttribute('aria-label',soundOn?'Sonido':'Silencio'); $('b-sound').title=soundOn?'Sonido':'Silencio';
};
$('ico-sound-on').style.display = soundOn?'block':'none';
$('ico-sound-off').style.display = soundOn?'none':'block';
$('txt-sound').textContent = soundOn?'Sonido':'Silencio'; $('b-sound').setAttribute('aria-label',soundOn?'Sonido':'Silencio'); $('b-sound').title=soundOn?'Sonido':'Silencio';

$('b-random').onclick=()=>{ $('random-modal').classList.add('open'); };
$('random-modal').addEventListener('click',e=>{
  if(e.target.id==='random-modal' || e.target.id==='b-random-close'){
    $('random-modal').classList.remove('open'); return;
  }
  const b=e.target.closest('button[data-rl]');
  if(!b) return;
  const nivel=b.dataset.rl;
  $('random-modal').classList.remove('open');
  const grupo = nivel==='all' ? PUZZLES : PUZZLES.filter(p=>p.lv===nivel);
  const elegido = grupo[Math.floor(Math.random()*grupo.length)];
  jumpToNumber(elegido.n);
});

buildList();
if(navigator.storage && navigator.storage.persist){ navigator.storage.persist(); }
document.addEventListener('gesturestart', e=>e.preventDefault());
document.addEventListener('dblclick', e=>e.preventDefault());
$('c-all').textContent = PUZZLES.length;
let ultimoPestana=NaN;try{ultimoPestana=parseInt(sessionStorage.getItem(PC_CLAVE_PESTANA),10);}catch(e){}
const ultimo=ultimoPestana>0?ultimoPestana:parseInt(localStorage.getItem(PC_CLAVE+'ultimo'),10);
const idxU=ultimo?state.list.findIndex(p=>p.n===ultimo):-1;
if(idxU>=0){ state.i=idxU; }
load(curr());

renderProgress();

if (typeof window !== 'undefined') { window.Chess = Chess; }

var stockfishPedido=false;

var motor=null, motorOn=false, motorPausado=false, fenAnalizado='';
var motorFallbackUsado=false, motorJsBlobUrl='', motorWasmBlobUrl='';

function configurarWorkerStockfish(w){
  motor=w;
  var recibioUci=false;
  motor.onmessage=function(e){
    var txt=String(e.data);
    if(txt.indexOf('uciok')!==-1){
      recibioUci=true;
      if(motorOn){$('eng-line').textContent='Analizando posición…';analizarPosicion();}
    }
    leerMotor(txt);
  };
  motor.onerror=function(ev){
    if(!recibioUci && !motorFallbackUsado){
      motorFallbackUsado=true;
      try{motor.terminate();}catch(e){}
      motor=null;
      $('eng-line').textContent='Preparando Stockfish para Android…';
      iniciarMotorDesdeBlob();
      return;
    }
    motorOn=false;motor=null;
    actualizarBotonEditar(false);actualizarBotonMotor(false);
    $('eng-eval').textContent='—';
    $('eng-line').textContent='No se pudo cargar Stockfish. Revisa que Android System WebView esté actualizado.';
  };
  motor.postMessage('uci');
  return true;
}

function cargarRecursoMotor(url,tipo){
  return new Promise(function(resolve,reject){
    try{
      var x=new XMLHttpRequest();x.open('GET',url,true);x.responseType=tipo;
      x.onload=function(){
        if(x.status===0||(x.status>=200&&x.status<300))resolve(x.response);
        else reject(new Error('HTTP '+x.status));
      };
      x.onerror=function(){reject(new Error('No se pudo leer '+url));};
      x.send(null);
    }catch(e){reject(e);}
  });
}

function iniciarMotorDesdeBlob(){
  var base=baseRecursoLocal();
  Promise.all([
    cargarRecursoMotor(base+'stockfish-18-lite-single.js','text'),
    cargarRecursoMotor(base+'stockfish-18-lite-single.wasm','arraybuffer')
  ]).then(function(rec){
    motorWasmBlobUrl=URL.createObjectURL(new Blob([rec[1]],{type:'application/wasm'}));
    motorJsBlobUrl=URL.createObjectURL(new Blob([rec[0]],{type:'text/javascript'}));
    var w=new Worker(motorJsBlobUrl+'#'+encodeURIComponent(motorWasmBlobUrl));
    configurarWorkerStockfish(w);
  }).catch(function(err){
    console.error(err);motorOn=false;motor=null;
    actualizarBotonEditar(false);actualizarBotonMotor(false);
    $('eng-eval').textContent='—';
    $('eng-line').textContent='No se pudo cargar Stockfish en este WebView.';
  });
}

function iniciarMotor(){
  try{
    var base=baseRecursoLocal();
    var js=base+'stockfish-18-lite-single.js';
    var wasm=base+'stockfish-18-lite-single.wasm';
    var w=new Worker(js+'#'+encodeURIComponent(wasm));
    return configurarWorkerStockfish(w);
  }catch(err){
    console.error(err);
    if(!motorFallbackUsado){motorFallbackUsado=true;iniciarMotorDesdeBlob();return true;}
    motor=null;return false;
  }
}

var ANOT_LAPIZ='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>';
var ANOT_LISTO='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>';
(function(){
  document.addEventListener('pointerdown',function(e){
    var A=anot();
    if(!A.modo) return;
    if(!boardEl.contains(e.target)) return;
    e.preventDefault(); e.stopPropagation();
    var sq=anotCasilla(e.clientX,e.clientY);
    if(!sq) return;
    A.tirando={desde:sq,hasta:sq,id:e.pointerId};
    try{ boardEl.setPointerCapture(e.pointerId); }catch(err){}
  },true);
  document.addEventListener('pointermove',function(e){
    var A=anot();
    if(!A.modo||!A.tirando||e.pointerId!==A.tirando.id) return;
    e.preventDefault();
    var sq=anotCasilla(e.clientX,e.clientY);
    if(sq&&sq!==A.tirando.hasta){ A.tirando.hasta=sq; pintarFlechas(); }
  },true);
  function soltar(e){
    var A=anot();
    if(!A.modo||!A.tirando||e.pointerId!==A.tirando.id) return;
    e.preventDefault(); e.stopPropagation();
    var d=A.tirando.desde, h=A.tirando.hasta;
    A.tirando=null;
    try{ boardEl.releasePointerCapture(e.pointerId); }catch(err){}
    if(d===h){ A.lista=[]; }
    else{
      var i=anotIndice(d,h);
      if(i>=0) A.lista.splice(i,1); else A.lista.push({d:d,h:h});
    }
    pintarFlechas();
  }
  document.addEventListener('pointerup',soltar,true);
  document.addEventListener('pointercancel',function(e){
    var A=anot();
    if(!A.tirando) return;
    A.tirando=null; pintarFlechas();
  },true);
  boardEl.addEventListener('contextmenu',function(e){ if(anot().modo) e.preventDefault(); });
  var bt=document.getElementById('b-anotar');
  if(bt) bt.onclick=function(){
    var A=anot();
    A.modo=!A.modo;
    A.tirando=null;
    actualizarBotonAnotar();
    pintarFlechas();
  };
  actualizarBotonAnotar();
})();

actualizarBotonMotor(false);

$('b-engine').onclick=()=>{

  if(!motorOn){
    if(!motor && !iniciarMotor()){
      $('eng-line').textContent='El motor no está disponible en este entorno.';
      return;
    }

    motorOn=true;
    actualizarBotonMotor(true);
    $('eng-line').textContent='Analizando posición…';
    analizarPosicion();
    return;
  }

  motorOn=false;

  clearTimeout(analizarPosicion.espera);

  if(motor) motor.postMessage('stop');

  const flecha=boardEl.querySelector('.eng-arrow');
  if(flecha) flecha.remove();

  actualizarBotonMotor(false);
  $('eng-line').textContent='Análisis pausado.';
};

const EX_NOMBRE_PIEZA={p:'peón',n:'caballo',b:'alfil',r:'torre',q:'dama',k:'rey'};
/* Nombre de la pieza con su artículo: «el alfil», «la torre»; «un alfil», «una torre» */
function conArticulo(t){return (t==='r'||t==='q'?'la ':'el ')+EX_NOMBRE_PIEZA[t];}
function conUn(t){return (t==='r'||t==='q'?'una ':'un ')+EX_NOMBRE_PIEZA[t];}
const EX_VALOR_PIEZA={p:1,n:3,b:3,r:5,q:9,k:0};
function exSanEs(s){const M={K:'R',Q:'D',R:'T',B:'A',N:'C'};return String(s||'').replace(/^[KQRBN]/,c=>M[c]).replace(/=([QRBN])/,(t,c)=>'='+M[c]);}
function exLado(c){return c==='w'?'blancas':'negras';}
function exPiezas(game){const r=[];const b=game.board();for(let y=0;y<8;y++)for(let x=0;x<8;x++){const p=b[y][x];if(p)r.push({type:p.type,color:p.color,sq:FILES[x]+(8-y)});}return r;}
function exMaterial(game,color){return exPiezas(game).filter(p=>p.color===color).reduce((a,p)=>a+EX_VALOR_PIEZA[p.type],0);}
function exBalance(game,color){const e=color==='w'?'b':'w';return exMaterial(game,color)-exMaterial(game,e);}
function exLimpiarFuente(t){return String(t||'').replace(/[�]/g,'').replace(/\s+/g,' ').trim()||'(sin variantes adicionales en el ejercicio)';}
function exReconstruir(p){const game=new Chess(p.fen),moves=[];for(const u of (p.u||[])){const m=game.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]||'q'});if(!m)break;moves.push(m);}return {game,moves};}
function exAtaquesDesde(game,sq){
  const pc=game.get(sq);if(!pc)return [];
  const files='abcdefgh',x=files.indexOf(sq[0]),y=Number(sq[1]),out=[];
  const add=(nx,ny)=>{if(nx>=0&&nx<8&&ny>=1&&ny<=8)out.push(files[nx]+ny);};
  if(pc.type==='p'){
    const dy=pc.color==='w'?1:-1;add(x-1,y+dy);add(x+1,y+dy);return out;
  }
  if(pc.type==='n'){
    [[1,2],[2,1],[2,-1],[1,-2],[-1,-2],[-2,-1],[-2,1],[-1,2]].forEach(([dx,dy])=>add(x+dx,y+dy));return out;
  }
  if(pc.type==='k'){
    [[1,1],[1,0],[1,-1],[0,1],[0,-1],[-1,1],[-1,0],[-1,-1]].forEach(([dx,dy])=>add(x+dx,y+dy));return out;
  }
  const diag=[[1,1],[1,-1],[-1,1],[-1,-1]],rect=[[1,0],[-1,0],[0,1],[0,-1]];
  const dirs=pc.type==='b'?diag:pc.type==='r'?rect:diag.concat(rect);
  for(const [dx,dy] of dirs){let nx=x+dx,ny=y+dy;while(nx>=0&&nx<8&&ny>=1&&ny<=8){const d=files[nx]+ny;out.push(d);if(game.get(d))break;nx+=dx;ny+=dy;}}
  return out;
}
function exObjetivos(game,sq){const pc=game.get(sq);if(!pc)return [];return exAtaquesDesde(game,sq).filter(d=>game.get(d)&&game.get(d).color!==pc.color);}
function exListaObjetivos(game,squares){const a=squares.map(s=>{const p=game.get(s);return p?conArticulo(p.type)+' de '+s:null;}).filter(Boolean);return a.length?a.join(', '):'ninguna pieza rival directa';}
function exLineaNueva(before,after,color,from,to){
  const facts=[];
  for(const p of exPiezas(after).filter(q=>q.color===color&&['b','r','q'].includes(q.type)&&q.sq!==to)){
    const old=before.get(p.sq)?exObjetivos(before,p.sq):[];
    const now=exObjetivos(after,p.sq);
    const gained=now.filter(s=>!old.includes(s));
    if(gained.length)facts.push(inicialMayuscula(conArticulo(p.type))+' de '+p.sq+' descubre presión sobre '+exListaObjetivos(after,gained));
  }
  return facts;
}
function exAnalizar(p){
  const u=p&&p.u&&p.u[0];
  if(!p||!u)return {move:'—',objective:'Lectura de la posición',summary:'Este ejercicio no contiene una primera jugada registrada.',cards:[],chips:[],line:[],source:exLimpiarFuente(p&&p.full)};
  const from=u.slice(0,2),to=u.slice(2,4),promotion=u[4]||'q';
  const before=new Chess(p.fen),after=new Chess(p.fen),moving=after.get(from),color=moving?moving.color:p.o,enemy=color==='w'?'b':'w';
  const move=after.move({from,to,promotion});
  if(!move)return {move:(p.ln&&p.ln[0])||from+'–'+to,objective:'Jugada principal',summary:'La jugada registrada no pudo reconstruirse como legal desde el FEN.',cards:[],chips:[],line:p.ln||[],source:exLimpiarFuente(p.full)};
  const line=exReconstruir(p),moves=line.moves,final=line.game;
  const check=move.san.includes('+')||move.san.includes('#');
  const mateNow=move.san.includes('#');
  const capture=!!move.captured;
  const targets=exObjetivos(after,to);
  const valuable=targets.filter(s=>{const q=after.get(s);return q&&EX_VALOR_PIEZA[q.type]>=3;});
  const fork=valuable.length>=2;
  const discovered=exLineaNueva(before,after,color,from,to);
  const beforeBal=exBalance(before,color),afterBal=exBalance(final,color);
  const firstValue=EX_VALOR_PIEZA[move.piece]||0;
  const attackedAfter=after.moves({verbose:true}).some(m=>m.to===to&&m.color===enemy);
  const sacrifice=attackedAfter&&firstValue>=3&&afterBal<=beforeBal;
  const promotes=move.promotion||moves.some(m=>m.promotion);
  const finalMate=final.in_checkmate();

  let objective='Crear una amenaza táctica concreta';
  if(mateNow)objective='Dar jaque mate inmediatamente';
  else if(finalMate)objective='Forzar una secuencia que termina en jaque mate';
  else if(promotes)objective='Forzar la promoción de un peón';
  else if(fork)objective='Crear un ataque doble desde '+to;
  else if(discovered.length)objective='Abrir una línea de ataque al mover la pieza de '+from;
  else if(capture&&check)objective='Capturar con jaque y obligar al rey a responder';
  else if(check)objective='Ganar un tiempo mediante jaque';
  else if(capture)objective='Eliminar una pieza clave en '+to;
  else if(sacrifice)objective='Entregar material para obtener una ganancia forzada';

  const summary=[];
  summary.push((color==='w'?'Las blancas':'Las negras')+' juegan '+exSanEs(move.san)+': '+conArticulo(move.piece)+' va de '+from+' a '+to+'.');
  if(capture)summary.push('En '+to+' captura '+conUn(move.captured)+'.');
  if(check)summary.push('La jugada da jaque, de modo que el rival no puede ignorar la amenaza.');
  if(fork)summary.push('Desde '+to+' ataca simultáneamente '+exListaObjetivos(after,valuable)+'.');
  if(discovered.length)summary.push(discovered[0]+'.');

  const immediate=[];
  immediate.push('La primera jugada exacta es '+exSanEs(move.san)+' ('+from+'–'+to+').');
  if(capture)immediate.push('Retira del tablero '+conArticulo(move.captured)+' de '+to+'.');
  if(check)immediate.push('Obliga al rival a responder al jaque antes de desarrollar cualquier otra idea.');
  if(targets.length)immediate.push('Después de moverse, la pieza ataca '+exListaObjetivos(after,targets)+'.');
  if(!capture&&!check&&!targets.length)immediate.push('La fuerza de la jugada aparece en la continuación registrada y no en una ganancia inmediata.');

  const motif=[];
  if(mateNow)motif.push('Mate directo: la primera jugada termina la partida.');
  else if(finalMate)motif.push('Red de mate: la línea principal concluye con el rey sin defensa.');
  if(fork)motif.push('Ataque doble: una sola pieza crea dos o más amenazas materiales al mismo tiempo.');
  if(discovered.length)motif.push(...discovered.slice(0,2).map(x=>x+'.'));
  if(sacrifice)motif.push('La pieza que entra en '+to+' puede ser capturada; el ejercicio demuestra que aceptar la entrega permite la continuación forzada.');
  if(promotes)motif.push('La combinación incluye una coronación, por lo que el peón avanzado es el objetivo táctico central.');
  if(!motif.length)motif.push('La táctica se basa en el orden exacto de jugadas: cambiar el orden permite al rival defenderse o escapar.');

  const response=[];
  if(moves[1]){
    const r=moves[1];response.push('La respuesta principal es '+exSanEs(r.san)+': '+conArticulo(r.piece)+' va de '+r.from+' a '+r.to+'.');
    if(r.captured)response.push('Con esa respuesta se captura '+conUn(r.captured)+'.');
    if(moves[2])response.push('Entonces continúa '+exSanEs(moves[2].san)+', que es la réplica que justifica la primera jugada.');
  }else response.push('El ejercicio solo registra la jugada inicial y no fija una respuesta obligatoria.');

  const result=[];
  const captures=moves.filter(m=>m.captured);
  if(finalMate)result.push('La línea termina en jaque mate.');
  else if(final.in_check())result.push('La posición final registrada deja al rey bajo jaque.');
  if(captures.length)result.push('Capturas de la variante: '+captures.slice(0,6).map(m=>exSanEs(m.san)+' elimina '+conUn(m.captured)).join('; ')+'.');
  if(afterBal>beforeBal)result.push('El balance material mejora en '+(afterBal-beforeBal)+' punto'+(afterBal-beforeBal===1?'':'s')+' para las '+exLado(color)+'.');
  else if(afterBal<beforeBal)result.push('La línea entrega '+(beforeBal-afterBal)+' punto'+(beforeBal-afterBal===1?'':'s')+' de material, compensados por la iniciativa o el resultado forzado.');
  else result.push('El balance material termina igual; la ganancia principal es el mate, la iniciativa o la posición obtenida.');

  const chips=[LV[p.lv]||p.lv,color==='w'?'Blancas':'Negras',exSanEs(move.san)];
  if(check)chips.push('jaque');if(capture)chips.push('captura');if(fork)chips.push('ataque doble');if(sacrifice)chips.push('sacrificio');if(finalMate||mateNow)chips.push('mate');if(promotes)chips.push('promoción');
  return {
    move:exSanEs(move.san),objective,summary:summary.join(' '),chips:[...new Set(chips)],
    cards:[
      {icon:'⚡',title:'Efecto inmediato',facts:immediate},
      {icon:'◎',title:'Motivo táctico',facts:motif},
      {icon:'↩',title:'Respuesta principal',facts:response},
      {icon:'◇',title:'Resultado de la variante',facts:result}
    ],
    line:p.ln||moves.map(m=>exSanEs(m.san)),source:exLimpiarFuente(p.full)
  };
}
function exRenderBoard(p){
  const el=$('explain-board');if(!el)return;
  const game=new Chess(p.fen),board=game.board(),orient=p.o||'w';
  const ranks=orient==='w'?[0,1,2,3,4,5,6,7]:[7,6,5,4,3,2,1,0];
  const files=orient==='w'?[0,1,2,3,4,5,6,7]:[7,6,5,4,3,2,1,0];
  let html='';
  for(const r of ranks)for(const f of files){
    const pc=board[r][f],light=(r+f)%2===0,edgeBottom=orient==='w'?r===7:r===0,edgeLeft=orient==='w'?f===0:f===7;
    html+='<div class="ex-sq '+(light?'l':'d')+'" data-sq="'+(FILES[f]+(8-r))+'">';
    if(pc)html+='<span class="ex-pc">'+PIECES[(pc.color==='w'?'w':'b')+pc.type.toUpperCase()]+'</span>';
    if(edgeBottom)html+='<span class="ex-coord f">'+FILES[f]+'</span>';
    if(edgeLeft)html+='<span class="ex-coord r">'+(8-r)+'</span>';
    html+='</div>';
  }
  el.innerHTML=html;
  el.setAttribute('aria-label','Posición inicial del ejercicio '+p.n+', juegan '+exLado(p.o));
  $('explain-board-meta').innerHTML='<span>Juegan '+exLado(p.o)+'</span><span>Orientación '+exLado(state.orient||p.o)+'</span><span>Ejercicio '+p.n+'</span>';
  $('explain-fen').textContent='FEN: '+p.fen;
}
function exRender(){
  const p=curr();if(!p)return;const x=exAnalizar(p);
  $('explain-kicker').textContent='EJERCICIO '+p.n+' · '+(LV[p.lv]||p.lv);
  $('explain-subtitle').textContent=(p.w||'—')+' · '+(p.b||'—')+(p.ev?' · '+p.ev:'');
  $('explain-move').textContent=x.move;$('explain-objective').textContent=x.objective;$('explain-summary').textContent=x.summary;
  $('explain-chips').innerHTML=x.chips.map(c=>'<span class="explain-chip">'+c+'</span>').join('');
  $('explain-grid').innerHTML=x.cards.map(c=>'<article class="explain-card"><span class="card-icon">'+c.icon+'</span><h4>'+c.title+'</h4><ul class="explain-fact-list">'+c.facts.map(f=>'<li>'+f+'</li>').join('')+'</ul></article>').join('');
  $('explain-line').innerHTML=x.line.length?x.line.map((m,i)=>'<span class="line-token '+(i===0?'key':'')+'">'+(i%2===0?Math.floor(i/2)+1+'. ':'')+m+'</span>').join(''):'<span>Sin línea registrada.</span>';
  $('explain-source').textContent=x.source;
  exRenderBoard(p);
}
function exAbrirWorkspace(id){const fondo=$(id);if(!fondo)return;fondo.classList.add('open');fondo.setAttribute('aria-hidden','false');document.body.classList.add('workspace-open');fondo.scrollTop=0;const panel=fondo.querySelector('.workspace-shell');if(panel)panel.scrollTop=0;requestAnimationFrame(()=>{fondo.scrollTop=0;if(panel)panel.scrollTop=0;});}
function exCerrarWorkspace(id){const fondo=$(id);if(!fondo)return;fondo.classList.remove('open');fondo.setAttribute('aria-hidden','true');if(!document.querySelector('.workspace-bg.open'))document.body.classList.remove('workspace-open');}

let exThemeMode=localStorage.getItem(PC_CLAVE+'explain_theme')||'system';
const exMedia=window.matchMedia?window.matchMedia('(prefers-color-scheme: dark)'):null;
function exAplicarTema(mode=exThemeMode){exThemeMode=['light','dark','system'].includes(mode)?mode:'system';const resolved=exThemeMode==='system'?(exMedia&&exMedia.matches?'dark':'light'):exThemeMode;const modal=$('explain-modal');if(!modal)return;modal.dataset.themeMode=exThemeMode;modal.dataset.resolvedTheme=resolved;modal.querySelectorAll('[data-explain-theme]').forEach(b=>{const active=b.dataset.explainTheme===exThemeMode;b.classList.toggle('active',active);b.setAttribute('aria-pressed',active?'true':'false');});}
$('explain-theme-switch').onclick=e=>{const b=e.target.closest('[data-explain-theme]');if(!b)return;exThemeMode=b.dataset.explainTheme;localStorage.setItem(PC_CLAVE+'explain_theme',exThemeMode);exAplicarTema();};
if(exMedia){const f=()=>{if(exThemeMode==='system')exAplicarTema();};if(exMedia.addEventListener)exMedia.addEventListener('change',f);else if(exMedia.addListener)exMedia.addListener(f);}
exAplicarTema();

let exHistoryActive=false;
function exAbrirExplicacion(){exRender();exAplicarTema();exAbrirWorkspace('explain-modal');if(!exHistoryActive){history.pushState(Object.assign({},history.state||{},{wpExplainOpen:true}),'',location.href);exHistoryActive=true;}}
function exCerrarExplicacion(desdeAtras=false){const modal=$('explain-modal');if(!modal||!modal.classList.contains('open'))return;exCerrarWorkspace('explain-modal');if(exHistoryActive){exHistoryActive=false;if(!desdeAtras)history.back();}}
$('b-explain').onclick=exAbrirExplicacion;
$('b-explain-close').onclick=()=>exCerrarExplicacion(false);
$('explain-modal').addEventListener('click',e=>{if(e.target.id==='explain-modal')exCerrarExplicacion(false);});
window.addEventListener('popstate',()=>{if($('explain-modal').classList.contains('open')){exHistoryActive=false;exCerrarExplicacion(true);}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('explain-modal').classList.contains('open')){e.preventDefault();exCerrarExplicacion(false);}});

let bannerAnim=null;
let bannerOculto=localStorage.getItem(PC_CLAVE+'banner')!=='0'; /* oculta por defecto: «Mostrar» queda listo */
aplicarBanner(bannerOculto);
/* misma elección en las otras secciones abiertas de este dispositivo (sin animar: no están a la vista) */
window.addEventListener('storage',e=>{if(e&&e.key===(PC_CLAVE+'banner')){const o=e.newValue!=='0';if(o!==bannerOculto){bannerOculto=o;aplicarBanner(o,false);}}});
$('b-banner').onclick=()=>{bannerOculto=!bannerOculto;localStorage.setItem(PC_CLAVE+'banner',bannerOculto?'1':'0');aplicarBanner(bannerOculto,true);};

(function(){
  function squareElements(){
    var els=document.querySelectorAll('.board,.explain-board,.move-orb');
    for(var i=0;i<els.length;i++){
      var e=els[i];
      if(!window.CSS || !CSS.supports || !CSS.supports('aspect-ratio','1 / 1')){
        var w=e.getBoundingClientRect().width;
        if(w>0)e.style.height=Math.round(w)+'px';
      }
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',squareElements); else squareElements();
  window.addEventListener('resize',squareElements);
  setInterval(squareElements,1200);
  if(typeof WebAssembly==='undefined'){
    window.addEventListener('load',function(){
      var line=document.getElementById('eng-line');
      if(line)line.textContent='Para usar Stockfish, actualiza Android System WebView desde Google Play.';
    });
  }
})();
