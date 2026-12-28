/* Chess de L · común a Partidas y Aperturas: tablero, animación «!!», Stockfish con variantes propias,
   controles, video y lo que se guarda (vistas y favoritas, ver aa-datos.js).
   El tablero se dibuja con pc-tablero.js (renderBoard) sobre «state» y «boardEl». */
'use strict';
const $=id=>document.getElementById(id);
const boardEl=$('board');
const state={game:new Chess(),orient:'w',freemode:false,premove:null,sinAnimacion:true,tableroVisual:null};
const AUDIOS={move:new Audio('Move.mp3'),capture:new Audio('Capture.mp3')};
let soundOn=true,audioCtx=null;


const PT=(function(){
  const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const svg=d=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+d+'</svg>';
  /* «!!»: sello de la jugada brillante (tablero, botón y animación) */
  const BRILLANTE='<svg class="pt-bang" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11"/><path d="M6.700 5.600h3.600l-.62 7.700H7.320zM13.700 5.600h3.600l-.62 7.700h-2.360z"/><circle class="p" cx="8.500" cy="16.700" r="1.700"/><circle class="p" cx="15.500" cy="16.700" r="1.700"/></svg>';
  const IC={cora:'<path d="M12 20.300S3.600 15.400 3.600 9.400A4.700 4.700 0 0 1 12 6.500a4.700 4.700 0 0 1 8.400 2.900c0 6-8.400 10.900-8.400 10.900z"/>',bien:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',video:'<rect x="2.8" y="5.5" width="18.4" height="13" rx="4"/><path d="M10.4 9.3v5.4l4.6-2.7z" fill="currentColor"/>',corona:'<path d="M4 8.2l4 3.6L12 6l4 5.8 4-3.6-1.6 9.3H5.6z"/>',lupa:'<circle cx="10.8" cy="10.8" r="6.300"/><path d="M15.500 15.500L20 20"/>',play:'<path d="M8.500 5.500v13l10.500-6.500z" fill="currentColor"/>',fuera:'<path d="M9 6H6.5A1.5 1.5 0 0 0 5 7.5v10A1.5 1.5 0 0 0 6.5 19h10a1.5 1.5 0 0 0 1.5-1.5V15M13 5h6v6M19 5l-8.5 8.5"/>'};

  /* ---------- lo guardado: {items:{id:{s:1|0,t}}} ---------- */
  function guardado(clave){
    const tiene=id=>{const r=AADatos.leer(clave).items[id];return !!(r&&r.s);};
    return {clave:clave,tiene:tiene,poner(id,s){
      const d=AADatos.leer(clave);if(!!(d.items[id]&&d.items[id].s)===s)return false;
      d.items[id]={s:s?1:0,t:Date.now()};AADatos.guardar(clave,d);return true;
    }};
  }
  /* número de la jugada n; F = posición de partida si no es la inicial */
  function numero(F,n){const k=n-1+(F&&/ b( |$)/.test(F)?1:0);return (Math.floor(k/2)+1)+(k%2?'… ':'. ');}
  const llano=t=>String(t).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();

  /* ---------- animaciones sobre el tablero ---------- */
  const CALMA=window.matchMedia?matchMedia('(prefers-reduced-motion: reduce)'):{matches:false};
  let escena=null;
  const ultima=()=>{const h=state.game.history({verbose:true});return h[h.length-1];};
  /* esquina superior izquierda de una casilla, en % del tablero */
  function lugar(sq){const f=FILES.indexOf(sq[0]),n=+sq[1];return state.orient==='w'?[f*12.5,(8-n)*12.5]:[(7-f)*12.5,(n-1)*12.5];}
  const capa=(cl,x,y,html)=>{const e=document.createElement('i');e.className=cl;if(x!==undefined){e.style.left=x+'%';e.style.top=y+'%';}if(html)e.innerHTML=html;return e;};
  function marcarClave(si){
    if(!si)return null;const u=ultima();if(!u)return null;
    [u.from,u.to].forEach(q=>{const c=cellOf(q);if(c)c.classList.add('pt-casilla');});
    /* el sello pisa la esquina de la casilla, sin salirse del tablero */
    const l=lugar(u.to),e=capa('pt-clave',Math.min(l[0]+8.8,92.400),Math.max(l[1]-3,.4),BRILLANTE);
    boardEl.appendChild(e);return e;
  }
  function apagar(){
    if(!escena)return;const s=escena;escena=null;
    s.t.forEach(clearTimeout);s.a.forEach(x=>{try{x.cancel();}catch(e){}});s.capa.remove();if(s.pieza)s.pieza.style.visibility='';
  }
  function brillar(suena){
    const sello=marcarClave(true),u=ultima(),cel=cellOf(u.to),pieza=cel&&cel.querySelector('.pc');
    /* si la jugada brillante da mate, manda el remate y el «!!» llega al final */
    if(state.game.in_checkmate()&&window.PCCine&&PCCine.vivo()){sello.animate([{opacity:0,transform:'scale(0)'},{opacity:1,transform:'scale(1.4)',offset:.6},{opacity:1,transform:'none'}],{delay:PCCine.RM.suelo+350,duration:420,easing:'ease-out',fill:'backwards'});return;}
    if(CALMA.matches||!boardEl.animate||!pieza){suena();return;}
    const A=lugar(u.from),B=lugar(u.to),cx=B[0]+6.25,cy=B[1]+6.25,W=boardEl.clientWidth,px=v=>v*W/100;
    const s=escena={t:[],a:[],pieza:pieza,capa:capa('pt-escena')},an=(e,k,o)=>{const x=e.animate(k,Object.assign({fill:'both'},o));s.a.push(x);return x;};
    const VUELO=620,cuando=(ms,f)=>s.t.push(setTimeout(()=>{if(escena===s)f();},ms));
    pieza.style.visibility='hidden';
    /* 1 · se apaga el tablero y queda un foco sobre la casilla */
    const velo=capa('pt-velo');velo.style.background='radial-gradient(circle at '+cx+'% '+cy+'%,rgba(6,34,36,0) 0,rgba(6,34,36,.1) 15%,rgba(6,34,36,.74) 48%)';s.capa.appendChild(velo);
    an(velo,[{opacity:0},{opacity:1,offset:.16},{opacity:1,offset:.7},{opacity:0}],{duration:2350,easing:'linear'});
    /* 2 · rayos que giran detrás de la pieza */
    const rayos=capa('pt-rayos',cx,cy);s.capa.appendChild(rayos);
    an(rayos,[{opacity:0,transform:'translate(-50%,-50%) rotate(0deg) scale(.2)'},{opacity:1,transform:'translate(-50%,-50%) rotate(24deg) scale(1)',offset:.22},{opacity:.85,transform:'translate(-50%,-50%) rotate(62deg) scale(1.050)',offset:.65},{opacity:0,transform:'translate(-50%,-50%) rotate(95deg) scale(1.250)'}],{duration:1650,delay:VUELO,easing:'ease-out'});
    /* 3 · la pieza vuela con una estela; la capturada aguanta hasta el golpe */
    if(u.captured){const q=u.flags.includes('e')?lugar(u.to[0]+u.from[1]):B,v=capa('pt-vuela',q[0],q[1],PIECES[(u.color==='w'?'b':'w')+u.captured.toUpperCase()]);s.capa.appendChild(v);
      an(v,[{opacity:1,transform:'scale(1)'},{opacity:1,transform:'scale(1)',offset:.88},{opacity:0,transform:'scale(.3)'}],{duration:VUELO});}
    const dx=px(B[0]-A[0]),dy=px(B[1]-A[1]),alto=-px(5);
    for(let i=4;i>=0;i--){
      const f=capa('pt-vuela'+(i?' estela':''),A[0],A[1],pieza.innerHTML);s.capa.appendChild(f);
      const o=i?.42-i*.08:1;
      an(f,[{transform:'translate(0,0) scale(1)',opacity:i?0:1},{transform:'translate('+dx*.06+'px,'+(dy*.06+alto*.7)+'px) scale(1.300)',opacity:i?0:1,offset:.26},{transform:'translate('+dx*.6+'px,'+(dy*.6+alto)+'px) scale(1.620)',opacity:o,offset:.72},{transform:'translate('+dx+'px,'+dy+'px) scale(1)',opacity:i?0:1}],{duration:VUELO,delay:i*34,easing:'cubic-bezier(.5,.05,.45,1)'});
    }
    /* 4 · golpe: destello, ondas, chispas y sacudida */
    const destello=capa('pt-destello',cx,cy);s.capa.appendChild(destello);
    an(destello,[{opacity:0,transform:'translate(-50%,-50%) scale(.2)'},{opacity:1,transform:'translate(-50%,-50%) scale(1)',offset:.25},{opacity:0,transform:'translate(-50%,-50%) scale(1.700)'}],{duration:520,delay:VUELO-30,easing:'ease-out'});
    [0,130,280].forEach((d,i)=>{const o=capa('pt-onda',cx,cy);s.capa.appendChild(o);
      an(o,[{opacity:0,transform:'translate(-50%,-50%) scale(.1)'},{opacity:.95,offset:.08},{opacity:0,transform:'translate(-50%,-50%) scale('+(1-i*.16)+')'}],{duration:900,delay:VUELO+d,easing:'cubic-bezier(.12,.7,.3,1)'});});
    for(let i=0;i<30;i++){
      const g=i/30*Math.PI*2+Math.random()*.2,l=px(15+Math.random()*24),c=capa('pt-chispa'+(i%3===0?' b':i%3===1?' c':''),cx,cy),z=.6+Math.random()*.9;s.capa.appendChild(c);
      const x=Math.cos(g)*l,y=Math.sin(g)*l;
      an(c,[{opacity:0,transform:'translate(-50%,-50%) scale(0)'},{opacity:1,transform:'translate(calc(-50% + '+x*.55+'px),calc(-50% + '+y*.55+'px)) rotate(90deg) scale('+z+')',offset:.3},{opacity:0,transform:'translate(calc(-50% + '+x+'px),calc(-50% + '+(y+px(5))+'px)) rotate(240deg) scale(.2)'}],{duration:850+Math.random()*500,delay:VUELO,easing:'cubic-bezier(.15,.7,.4,1)'});
    }
    an(boardEl,[0,-7,6,-4,3,0].map((v,i)=>({transform:'translate('+v+'px,'+(i%2?3:-2)*(v?1:0)+'px)'})),{duration:340,delay:VUELO,fill:'none'});
    /* 5 · «!!» en grande que termina en la esquina de la casilla */
    const gx=Math.max(17,Math.min(83,cx)),gy=cy>34?cy-20:cy+20,gr=capa('pt-grande',gx,gy,BRILLANTE);s.capa.appendChild(gr);
    const fx=px(parseFloat(sello.style.left)+3.600-gx),fy=px(parseFloat(sello.style.top)+3.600-gy),fin=7.2/26,C='translate(-50%,-50%) ';
    an(gr,[{opacity:0,transform:C+'scale(0) rotate(-35deg)'},{opacity:1,transform:C+'scale(1.220) rotate(7deg)',offset:.17},{opacity:1,transform:C+'scale(.94) rotate(-3deg)',offset:.26},{opacity:1,transform:C+'scale(1) rotate(0deg)',offset:.34},{opacity:1,transform:C+'scale(1.050) rotate(0deg)',offset:.72},{opacity:1,transform:'translate(calc(-50% + '+fx+'px),calc(-50% + '+fy+'px)) scale('+fin+')'}],{duration:1500,delay:VUELO+60,easing:'cubic-bezier(.35,.1,.25,1)'});
    an(sello,[{opacity:0},{opacity:0,offset:.99},{opacity:1}],{duration:VUELO+1540});
    boardEl.appendChild(s.capa);
    if(state.game.in_checkmate())caerRey(VUELO-40); /* si es mate, el rey cae con el golpe */
    cuando(VUELO-20,()=>{suena();campanas();});
    cuando(VUELO+140,()=>{pieza.style.visibility='';s.capa.querySelectorAll('.pt-vuela').forEach(e=>e.remove());an(pieza,[{transform:'scale(1)'},{transform:'scale(1.180)',offset:.35},{transform:'scale(1)'}],{duration:420,easing:'ease-out',fill:'none'});});
    cuando(2420,apagar);
  }
  function campanas(){if(soundOn&&typeof beep==='function')[784,1047,1319,1568,2093].forEach((f,i)=>setTimeout(()=>{if(soundOn)beep(f,.5,.07,'sine');},i*75));}

  /* ---------- visor: lo que cada sección aporta va en «o» ----------
     sonido  clave donde se recuerda el silencio · abierto()  hay algo abierto · hechas()  jugadas que se ven · proxima()  la que sigue
     seguir(d)  avanza o retrocede · reponer()  vuelve a dibujar sin variante · pintar()  botones · tocar(), parar()  reproducción */
  function visor(o){
  /* ---------- Stockfish: analiza lo que se ve y deja mover las piezas ----------
     rama = variante propia que sale de la posición que se estaba viendo; n = cuántas de sus jugadas se ven */
  let rama=null,suelta=false;
  window.PC_MOTOR_MS=4000; /* aquí se estudia la posición con calma; al cambiar de jugada se corta */
  function prender(si){
    if(si===!!motorOn&&si===state.freemode)return;
    if(si){
      o.parar();apagar();state.freemode=true;$('engine-box').hidden=false;$('b-motor').setAttribute('aria-pressed','true');
      if(!motor&&!iniciarMotor()){$('eng-line').textContent='No se pudo iniciar Stockfish.';pintarRama();return;}
      motorOn=true;$('eng-eval').textContent='—';$('eng-line').textContent='Analizando posición…';pintarRama();analizarPosicion();
    }else{
      detenerMotor();state.freemode=false;state.sel=null;clearMarks();
      $('engine-box').hidden=true;$('b-motor').setAttribute('aria-pressed','false');
      if(rama)o.reponer();
    }
    boardEl.classList.toggle('pt-libre',si);
  }
  function pintarRama(){
    const v=$('pt-var');$('b-volver').hidden=!rama;
    if(!rama){v.textContent='Mueve las piezas para probar otra jugada.';return;}
    let h='';const q=o.hechas().length;rama.m.forEach((s,i)=>{const x=numero(o.F&&o.F(),q+i+1);h+=(x.includes('.')||!i?x:'')+'<span'+(i+1===rama.n?' class="now"':'')+'>'+figurina(s)+'</span> ';});
    v.innerHTML='<small>Tu variante</small> '+h;
  }
  /* pone en el tablero la posición de partida y las n primeras jugadas de la variante */
  function verRama(n){
    const sig=n>rama.n;state.sinAnimacion=suelta||Math.abs(n-rama.n)!==1;rama.n=n;
    if(!n&&!sig){o.reponer();return;}
    state.sel=null;state.game=o.nuevo?o.nuevo(o.F()):new Chess();o.hechas().forEach(s=>state.game.move(s));
    let u;for(let i=0;i<n;i++)u=state.game.move(rama.m[i]);
    renderBoard();if(sig){if(u.captured)sndCapture();else sndMove();}
    pintarRama();o.pintar();
  }
  function jugar(from,to,promotion){
    const g=new Chess(state.game.fen()),m=g.move({from:from,to:to,promotion:promotion||'q'});if(!m)return;
    /* si es la jugada que sigue, se avanza sin abrir variante */
    if(!rama&&o.proxima()===m.san){o.seguir(1);return;}
    if(!rama)rama={m:[],n:0};
    if(rama.m[rama.n]!==m.san)rama.m=rama.m.slice(0,rama.n).concat(m.san);
    verRama(rama.n+1);
  }
  function avanzar(d){
    o.parar();
    if(!rama){o.seguir(d);return;}
    const n=rama.n+d;if(n>=0&&n<=rama.m.length)verRama(n);
  }
  /* el tablero común llama a estas funciones; aquí se adaptan a esta sección */
  window.actualizarBotonEditar=function(){};
  window.tryMove=function(from,to){
    clearMarks();state.sel=null;suelta=!!state.sinAnimacion&&boardEl.dataset.arrastre==='1';
    const corona=state.game.moves({square:from,verbose:true}).some(m=>m.to===to&&m.promotion);
    if(!corona){jugar(from,to);suelta=false;return;}
    const c=state.game.turn(),caja=$('promo-modal'),t0=Date.now();suelta=false;
    piezasCoronacion(c);
    caja.classList.add('open');
    caja.onclick=e=>{const b=e.target.closest('button[data-promo]');if(!b&&(e.target!==caja||Date.now()-t0<400))return;caja.classList.remove('open');caja.onclick=null;if(b)jugar(from,to,b.dataset.promo);};
  };
  function tocarCasilla(e){
    const cell=e.target.closest('.sq');if(!cell)return;const sq=cell.dataset.sq;
    if(state.sel){
      if(sq===state.sel){state.sel=null;clearMarks();paintLast();return;}
      if(state.game.moves({square:state.sel,verbose:true}).some(m=>m.to===sq)){const d=state.sel;boardEl.dataset.arrastre='';tryMove(d,sq);return;}
    }
    if(!canSelect(sq)){state.sel=null;clearMarks();paintLast();return;}
    o.parar();apagar();state.sel=sq;showDests(sq);
    if(innerWidth>=769&&e.isPrimary!==false){boardEl.dataset.arrastre='1';startDrag(e,sq,state.game.moves({square:sq,verbose:true}));}
  }
  $('b-motor').onclick=()=>prender(!state.freemode);
  $('b-volver').onclick=()=>o.reponer();
  try{soundOn=localStorage.getItem(o.sonido)!=='0';}catch(e){}
  function pintarSonido(){$('b-sound').classList.toggle('mudo',!soundOn);$('b-sound').setAttribute('aria-label',soundOn?'Silenciar':'Activar sonido');}
  $('b-sound').onclick=()=>{soundOn=!soundOn;try{localStorage.setItem(o.sonido,soundOn?'1':'0');}catch(e){}pintarSonido();};
  pintarSonido();
  $('b-play').onclick=o.tocar;
  holdRepeat($('b-ant'),()=>avanzar(-1));holdRepeat($('b-sig'),()=>avanzar(1));
  [['b-ant',-1],['b-sig',1]].forEach(x=>$(x[0]).addEventListener('click',e=>{if(e.detail===0)avanzar(x[1]);}));
  document.addEventListener('keydown',e=>{
    if(!o.abierto()||e.ctrlKey||e.metaKey||e.altKey||document.querySelector('.pc-panel.open,.modal-bg.open'))return;
    const t=e.key;
    if(t==='ArrowRight'){e.preventDefault();avanzar(1);}
    else if(t==='ArrowLeft'){e.preventDefault();avanzar(-1);}
    else if(t===' '&&!(e.target.closest&&e.target.closest('button,a'))){e.preventDefault();o.tocar();}
  });
  /* tocar o deslizar sobre el tablero: jugada anterior o siguiente (con Stockfish encendido, se mueven las piezas) */
  LADOS.vale=()=>!state.freemode&&o.abierto();
  LADOS.paso=d=>{const f=state.game.fen();o.parar();o.seguir(d);return state.game.fen()!==f;};
  ladosTablero(boardEl,LADOS);
  boardEl.addEventListener('pointerdown',e=>{if(state.freemode)tocarCasilla(e);});
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')o.parar();});
  return {prender:prender,avanzar:avanzar,pintarRama:pintarRama,soltar(){const h=!!rama;rama=null;return h;},rama:()=>rama,suelta:()=>suelta};
  }

  /* ---------- video ----------
     o: v (id de YouTube), buscar (texto de la búsqueda), que ('la partida'…), alVer() */
  function video(o){
    const url='https://www.youtube.com/results?search_query='+encodeURIComponent(o.buscar),c=$('pt-video');
    c.innerHTML='<div class="pt-enlaces"><a class="pt-enlace buscar" target="_blank" rel="noopener" href="'+url+'">'+svg(IC.lupa)+(o.v?'Buscar más videos':'Buscar video en español')+'</a>'
      +(o.v?'<a class="pt-enlace yt" target="_blank" rel="noopener" href="https://www.youtube.com/watch?v='+o.v+'">'+svg(IC.video)+'Ver en YouTube</a>':'')+'</div>'
      +(o.v?'<div class="pt-marco"><button type="button" class="pt-poner" aria-label="Ver el video de '+o.que+', en español"><img src="https://i.ytimg.com/vi/'+o.v+'/hqdefault.jpg" alt="" referrerpolicy="no-referrer"><i>'+svg(IC.play)+'</i></button></div>':'');
    if(!o.v)return;
    c.querySelector('img').onerror=function(){this.remove();};
    c.querySelector('.pt-poner').onclick=function(){
      this.parentNode.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+o.v+'?autoplay=1&playsinline=1&rel=0&hl=es&cc_lang_pref=es" title="Video de '+o.que+'" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';
      o.alVer();
    };
  }

  /* botón Atrás de Android: pc-sistema.js lo define y aquí se le suman las vistas de la sección */
  function atras(cerrar){
    const antes=window.PC_ANDROID_BACK;
    window.PC_ANDROID_BACK=function(){
      if(document.querySelector('.modal-bg.open,.confirm-bg.open,[role="dialog"].open'))return antes();
      return cerrar();
    };
  }
  /* el botón central: reproducir, pausar o, cuando ya se vio todo, repetir */
  function pintarPlay(sonando,acabo){
    const b=document.getElementById('b-play');
    b.classList.toggle('on',sonando);b.classList.toggle('fin',!sonando&&acabo);
    b.setAttribute('aria-label',sonando?'Pausar':acabo?'Repetir':'Reproducir');
  }
  /* texto que se escribe letra a letra; el lector de pantalla lo recibe entero */
  let tecleo=0;
  function escribir(t){
    const e=c=>c==='&'?'&amp;':c==='<'?'&lt;':c,ya=CALMA.matches?' class="ya"':'';
    cancelAnimationFrame(tecleo);if(!CALMA.matches)tecleo=requestAnimationFrame(teclear);
    return '<span class="pt-oculto">'+[...t].map(e).join('')+'</span><span class="pt-letras" aria-hidden="true">'+t.split(' ').map(w=>'<b>'+[...w].map(c=>'<i'+ya+'>'+e(c)+'</i>').join('')+'</b>').join(' ')+'</span>';
  }
  /* 11 ms por letra, con un cursor que va delante */
  function teclear(t0){
    const L=document.querySelectorAll('.pt-letras i');let n=0,u=null;
    const paso=t=>{
      const h=Math.min(L.length,1+Math.floor((t-t0)/11));for(;n<h;n++)L[n].className='ya';
      if(u)u.classList.remove('ult');u=n<L.length?L[n-1]:null;if(u)u.classList.add('ult');
      if(n<L.length)tecleo=requestAnimationFrame(paso);
    };
    paso(t0);
  }
  /* encabezado del comentario: la jugada (o un rótulo) en grande y, al fondo, la pieza que se movió */
  function cabeza(num,san,rotulo){
    if(!san)return '<b class="k-jug"><span>'+esc(rotulo)+'</span></b>';
    const f=/^O/.test(san)?'K':/^[KQRBN]/.test(san)?san[0]:'P';
    return '<b class="k-jug"><span><u>'+num+'</u>'+figurina(san)+'</span></b><i class="k-fondo" aria-hidden="true">'+PIECES['w'+f]+'</i>';
  }
  return {cabeza:cabeza,escribir:escribir,pintarPlay:pintarPlay,numero:numero,esc:esc,svg:svg,IC:IC,BRILLANTE:BRILLANTE,CALMA:CALMA,guardado:guardado,llano:llano,lugar:lugar,capa:capa,ultima:ultima,marcarClave:marcarClave,brillar:brillar,apagar:apagar,visor:visor,video:video,atras:atras};
})();
