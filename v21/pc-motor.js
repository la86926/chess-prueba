/* Chess de L · arranque de Stockfish, común a PC1, PC2, Aprende y Partidas.
   El análisis (analizarPosicion, leerMotor, flecha) está en pc-tablero.js. */
var motor=null, motorOn=false, motorPausado=false, fenAnalizado='';
/* motorVivo: ya contestó «uciok» · motorBuscando: tiene una búsqueda sin terminar ·
   motorListo: esa búsqueda es la de la posición que se ve */
var motorVivo=false, motorBuscando=false, motorListo=false;

function configurarWorkerStockfish(w){
  motor=w;motorVivo=motorBuscando=motorListo=false;
  var recibioUci=false;
  motor.onmessage=function(e){
    var txt=String(e.data);
    if(txt.indexOf('uciok')!==-1){
      recibioUci=motorVivo=true;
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
