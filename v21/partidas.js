/* Chess de L · Partidas: lista por año, jugadores, reproductor y vistas.
   El tablero se dibuja con pc-tablero.js (renderBoard) sobre «state» y «boardEl».
   Lo visto se guarda en aa_partidas_v1 (ver aa-datos.js) y viaja con Mi ID. */
'use strict';
const $=id=>document.getElementById(id);
const boardEl=$('board');
const state={game:new Chess(),orient:'w',freemode:false,premove:null,sinAnimacion:true,tableroVisual:null};
const AUDIOS={move:new Audio('Move.mp3'),capture:new Audio('Capture.mp3')};
let soundOn=true,audioCtx=null;
try{soundOn=localStorage.getItem('aa_partidas_sonido')!=='0';}catch(e){}

(function(){
  const CLAVE='aa_partidas_v1',TODAS=window.PARTIDAS,CAMP=window.CAMPEONES,POR={};
  TODAS.forEach(p=>{POR[p.id]=p;p.s=p.m.split(' ');});
  const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const svg=d=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+d+'</svg>';
  /* «!!»: sello de la jugada brillante (tablero, botón y animación) */
  const BRILLANTE='<svg class="pt-bang" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11"/><path d="M6.700 5.600h3.600l-.62 7.700H7.320zM13.700 5.600h3.600l-.62 7.700h-2.360z"/><circle class="p" cx="8.500" cy="16.700" r="1.700"/><circle class="p" cx="15.500" cy="16.700" r="1.700"/></svg>';
  const IC={bien:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',video:'<rect x="2.8" y="5.5" width="18.4" height="13" rx="4"/><path d="M10.4 9.3v5.4l4.6-2.7z" fill="currentColor"/>',corona:'<path d="M4 8.2l4 3.6L12 6l4 5.8 4-3.6-1.6 9.3H5.6z"/>',lupa:'<circle cx="10.8" cy="10.8" r="6.300"/><path d="M15.500 15.500L20 20"/>',play:'<path d="M8.500 5.500v13l10.500-6.500z" fill="currentColor"/>',fuera:'<path d="M9 6H6.5A1.5 1.5 0 0 0 5 7.5v10A1.5 1.5 0 0 0 6.5 19h10a1.5 1.5 0 0 0 1.5-1.5V15M13 5h6v6M19 5l-8.5 8.5"/>'};

  /* ---------- lo visto ---------- */
  const leer=()=>AADatos.leer(CLAVE).items;
  const vista=id=>{const r=leer()[id];return !!(r&&r.s);};
  function marcar(id,s){
    const d=AADatos.leer(CLAVE);if(!!(d.items[id]&&d.items[id].s)===s)return;
    d.items[id]={s:s?1:0,t:Date.now()};AADatos.guardar(CLAVE,d);
    pintarVisto();
  }

  /* ---------- sello: matasellos con el año y el lugar ---------- */
  let nSello=0;
  function sello(p,grande){
    const arriba=p.l.toLocaleUpperCase('es'),abajo=(p.t==='c'?'Mundial · '+p.n:p.e).toLocaleUpperCase('es');
    const id='s'+(++nSello);
    let r='';for(let i=0;i<28;i++){const a=i/28*Math.PI*2;r+='<circle cx="'+(60+56*Math.cos(a)).toFixed(1)+'" cy="'+(60+56*Math.sin(a)).toFixed(1)+'" r="3.4"/>';}
    const largo=(t,max)=>{const f=grande?10.4:0,e=t.length*f*.68+t.length*1.1;return e>max?' textLength="'+max+'" lengthAdjust="spacingAndGlyphs"':'';};
    return '<svg class="pt-sello '+p.r+'" viewBox="0 0 120 120" aria-hidden="true"><mask id="'+id+'m"><circle cx="60" cy="60" r="57" fill="#fff"/><g fill="#000">'+r+'</g></mask>'
      +'<circle class="papel" cx="60" cy="60" r="57" mask="url(#'+id+'m)"/><circle class="aro" cx="60" cy="60" r="49"/><circle class="aro fino" cx="60" cy="60" r="'+(grande?33:45)+'"/>'
      +(grande?'<path id="'+id+'a" d="M22 60a38 38 0 0 1 76 0" fill="none"/><path id="'+id+'b" d="M15.500 60a44.500 44.500 0 0 0 89 0" fill="none"/>'
        +'<text class="borde"><textPath href="#'+id+'a" startOffset="50%" text-anchor="middle"'+largo(arriba,112)+'>'+esc(arriba)+'</textPath></text>'
        +'<text class="borde"><textPath href="#'+id+'b" startOffset="50%" text-anchor="middle"'+largo(abajo,130)+'>'+esc(abajo)+'</textPath></text>':'')
      +'<text class="rot" x="60.8" y="'+(grande?48:43)+'" text-anchor="middle"'+(grande?' style="font-size:8px"':'')+'>AÑO</text>'
      +'<text class="anio" x="60" y="'+(grande?67:72)+'" text-anchor="middle"'+(grande?' style="font-size:21px"':'')+'>'+p.y+'</text>'
      +(grande?'<path class="onda" d="M42 75q4.500-4 9 0t9 0 9 0 9 0"/>':'')+'</svg>';
  }

  /* ---------- listas ---------- */
  let pestana='m',filtro='ver',jugador=null,abierta=null,listaDe=[],origen={};
  const ganador=p=>p.r==='w'?p.w:p.b;
  const lado=(p,c)=>'<span class="pt-lado'+(p.r===c?' gana':'')+'"><i class="'+c+'"></i>'+esc(c==='w'?p.w:p.b)+'</span>';
  function tarjeta(p){
    const v=vista(p.id);
    return '<button class="pt-carta" type="button" data-id="'+p.id+'">'+sello(p)
      +'<span class="pt-carta-txt"><b>'+esc(p.n)+'</b>'+lado(p,'w')+lado(p,'b')+'<small>'+esc(p.l)+(p.a?' · '+esc(p.a):'')+'</small></span>'
      +'<span class="pt-carta-ico">'+(p.v?svg(IC.video):'')+(v?'<i class="hecho" title="Vista">'+svg(IC.bien)+'</i>':'')+'</span></button>';
  }
  function deJugador(n){return TODAS.filter(p=>p.w===n||p.b===n);}
  function base(){
    if(pestana==='v')return TODAS.filter(p=>vista(p.id));
    if(pestana==='j')return jugador?deJugador(jugador):[];
    return TODAS.filter(p=>p.t===pestana);
  }
  function pintarLista(){
    const b=base(),conFiltro=pestana==='m'||pestana==='c';
    const l=conFiltro&&filtro==='ver'?b.filter(p=>!vista(p.id)):b;
    listaDe=l.map(p=>p.id);
    $('pt-titulo').textContent={m:'Memorables',c:'Campeones del mundo',j:jugador||'Jugadores',v:'Vistas'}[pestana];
    $('pt-quitar').hidden=!(pestana==='j'&&jugador);
    $('pt-filtro').hidden=!conFiltro;
    $('pt-filtro').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.f===filtro)));
    const n=b.filter(p=>vista(p.id)).length;
    $('pt-cuenta').textContent=pestana==='v'?(b.length===1?'1 partida':b.length+' partidas'):pestana==='j'?(jugador?(CAMP[jugador]?'Campeón del mundo '+CAMP[jugador]:b.length===1?'1 partida':b.length+' partidas'):'Toca un nombre para ver sus partidas'):n+' de '+b.length+' vistas';
    if(pestana==='j'&&!jugador){pintarJugadores();return;}
    $('pt-rejilla').className='pt-rejilla';
    $('pt-rejilla').innerHTML=l.map(tarjeta).join('')||'<p class="pt-vacio">'+(pestana==='v'?'Aquí se guardan las partidas que termines de ver.':'Ya las viste todas. Están en «Vistas».')+'</p>';
  }
  function pintarJugadores(){
    const m={};TODAS.forEach(p=>[p.w,p.b].forEach(n=>{(m[n]=m[n]||{n:n,t:0,g:0,y:p.y}).t++;if(ganador(p)===n)m[n].g++;}));
    const todos=Object.values(m),camp=Object.keys(CAMP).map(n=>m[n]).filter(Boolean),resto=todos.filter(x=>!CAMP[x.n]).sort((a,b)=>a.y-b.y||a.n.localeCompare(b.n,'es'));
    const fila=x=>'<button class="pt-persona" type="button" data-j="'+esc(x.n)+'"><span class="pt-ini'+(CAMP[x.n]?' campeon':'')+'">'+(CAMP[x.n]?svg(IC.corona):esc(x.n.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase()))+'</span><span class="pt-persona-txt"><b>'+esc(x.n)+'</b><small>'+(CAMP[x.n]||(x.g?(x.g===1?'1 victoria':x.g+' victorias'):'Desde '+x.y))+'</small></span><em>'+x.t+'</em></button>';
    $('pt-rejilla').className='pt-gente';
    $('pt-rejilla').innerHTML='<h2>Campeones del mundo</h2><div class="pt-personas">'+camp.map(fila).join('')+'</div><h2>Otros grandes jugadores</h2><div class="pt-personas">'+resto.map(fila).join('')+'</div>';
  }
  function irPestana(v){
    pestana=v;jugador=null;
    document.querySelectorAll('#tabs .tab').forEach(t=>t.classList.toggle('active',t.dataset.v===v));
    cerrarPartida(true);pintarLista();scrollTo(0,0);
  }

  /* ---------- partida ---------- */
  let ptr=0,reloj=null,yLista=0;
  function franja(p,c){
    const g=p.r===c,n=c==='w'?p.w:p.b;
    return '<i class="'+c+'"></i><button type="button" data-j="'+esc(n)+'">'+esc(n)+'</button>'+(g?'<b>'+svg(IC.corona)+(c==='w'?'Ganaron blancas':'Ganaron negras')+'</b>':'<span>'+(c==='w'?'Blancas':'Negras')+'</span>');
  }
  function abrir(id,desde){
    const p=POR[id];if(!p)return;
    if(!abierta){yLista=scrollY;origen={ids:listaDe.slice()};}
    if(desde)origen={ids:desde};
    parar();prender(false);rama=null;abierta=p;
    const otro=p.r==='w'?'b':'w';
    state.orient=p.r;
    $('pt-arriba').innerHTML=franja(p,otro);$('pt-abajo').innerHTML=franja(p,p.r);
    $('pt-atras').querySelector('span').textContent=pestana==='j'&&jugador?jugador:{m:'Memorables',c:'Mundiales',v:'Vistas',j:'Jugadores'}[pestana];
    $('pt-sello').innerHTML=sello(p,true);
    $('pt-nombre').textContent=p.n;$('pt-idea').textContent=p.i;
    const d=[['Torneo',p.e],['Lugar',p.l+', '+p.y]];
    if(p.a)d.push(['Apertura',p.a]);
    if(p.g)d.push(['Campeón tras el duelo',p.g]);
    $('pt-datos').innerHTML=d.map(x=>'<div><dt>'+x[0]+'</dt><dd>'+esc(x[1])+'</dd></div>').join('');
    pintarVideo(p);pintarJugadas(p);pintarVisto();
    $('b-clave').hidden=!p.c;$('b-clave').parentNode.classList.toggle('sin-clave',!p.c);
    const l=vecinas();boton('pt-previa',l[0],'Anterior');boton('pt-proxima',l[1],'Siguiente');
    $('pt-lista').hidden=true;$('pt-partida').hidden=false;document.body.classList.add('en-partida');
    ir(0,true);scrollTo(0,0);
    try{localStorage.setItem('aa_partidas_ultima',id);}catch(e){}
  }
  /* la siguiente es la próxima sin ver de la lista desde la que se entró */
  function vecinas(){
    const o=origen.ids&&origen.ids.length?origen.ids:TODAS.filter(p=>p.t===abierta.t).map(p=>p.id),i=o.indexOf(abierta.id);
    return [o[i-1],o.slice(i+1).find(x=>!vista(x))||o[i+1]];
  }
  function boton(id,dest,txt){
    const b=$(id);b.disabled=!dest;b.dataset.id=dest||'';
    b.textContent=txt;b.setAttribute('aria-label',txt+(dest?': '+POR[dest].n+', '+POR[dest].y:''));
  }
  function cerrarPartida(sinLista){
    if(!abierta)return false;
    parar();prender(false);apagar();rama=null;abierta=null;$('pt-video').innerHTML='';
    $('pt-partida').hidden=true;$('pt-lista').hidden=false;document.body.classList.remove('en-partida');
    if(!sinLista){pintarLista();scrollTo(0,yLista);}
    return true;
  }
  function pintarJugadas(p){
    let h='';
    p.s.forEach((s,k)=>{if(k%2===0)h+='<span class="par"><span class="num">'+(k/2+1)+'.</span>';h+='<button type="button" class="ply'+(k+1===p.c?' brillante':'')+'" data-k="'+(k+1)+'">'+figurina(s)+(k+1===p.c?'<em>!!</em>':'')+'</button>'+(k%2||k===p.s.length-1?'</span> ':'');});
    $('movelist').innerHTML=h;
  }
  function ir(k,sinAnimar){
    const p=abierta;if(!p)return;
    k=Math.max(0,Math.min(p.s.length,k));
    const deRama=!!rama;rama=null;state.sel=null;
    const paso=k===ptr+1&&!sinAnimar&&!deRama,estrella=paso&&k===p.c;
    apagar();
    if(paso)state.game.move(p.s[k-1]);
    else if(k===ptr-1&&!sinAnimar&&!deRama)state.game.undo();
    else{state.game=new Chess();for(let i=0;i<k;i++)state.game.move(p.s[i]);}
    state.sinAnimacion=estrella||suelta||deRama||(!paso&&k!==ptr-1);ptr=k;
    renderBoard();
    const suena=()=>{if(p.s[k-1].includes('x'))sndCapture();else sndMove();};
    if(paso&&!estrella)suena();
    const ml=$('movelist'),a=ml.querySelector('.now');if(a)a.classList.remove('now');
    const n=ml.querySelector('[data-k="'+k+'"]');
    if(n){n.classList.add('now');const r=n.getBoundingClientRect().top-ml.getBoundingClientRect().top+ml.scrollTop-ml.clientHeight/2;ml.scrollTo({top:r,behavior:'auto'});}else ml.scrollTop=0;
    botones();if(state.freemode)pintarRama();
    $('b-clave').setAttribute('aria-pressed',String(k===p.c));
    if(estrella)brillar(suena);else marcarClave(k===p.c);
    if(k===p.s.length){parar();marcar(p.id,true);}
  }
  /* ---------- jugada brillante ---------- */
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
    cuando(VUELO-20,()=>{suena();campanas();});
    cuando(VUELO+140,()=>{pieza.style.visibility='';s.capa.querySelectorAll('.pt-vuela').forEach(e=>e.remove());an(pieza,[{transform:'scale(1)'},{transform:'scale(1.180)',offset:.35},{transform:'scale(1)'}],{duration:420,easing:'ease-out',fill:'none'});});
    cuando(2420,apagar);
  }
  function campanas(){if(soundOn&&typeof beep==='function')[784,1047,1319,1568,2093].forEach((f,i)=>setTimeout(()=>{if(soundOn)beep(f,.5,.07,'sine');},i*75));}
  function parar(){clearTimeout(reloj);reloj=null;$('b-play').classList.remove('on');$('b-play').setAttribute('aria-label','Reproducir');}
  function tocar(){
    if(reloj){parar();return;}
    if(rama)ir(ptr,true);
    if(ptr>=abierta.s.length)ir(0,true);
    $('b-play').classList.add('on');$('b-play').setAttribute('aria-label','Pausar');
    /* se detiene más en la jugada brillante */
    (function sigue(){reloj=setTimeout(()=>{ir(ptr+1);if(reloj)sigue();},ptr===abierta.c?4200:ptr?1150:450);})();
  }
  function pintarVisto(){
    if(!abierta)return;const v=vista(abierta.id),b=$('pt-visto');
    b.setAttribute('aria-pressed',String(v));b.querySelector('span').textContent=v?'Vista':'Marcar como vista';
  }

  /* ---------- Stockfish: analiza lo que se ve y deja mover las piezas ----------
     rama = variante propia que sale de la partida en la media jugada ptr; n = cuántas de sus jugadas se ven */
  let rama=null,suelta=false;
  window.PC_MOTOR_MS=4000; /* aquí se estudia la posición con calma; al cambiar de jugada se corta */
  function prender(si){
    if(si===!!motorOn&&si===state.freemode)return;
    if(si){
      parar();apagar();state.freemode=true;$('engine-box').hidden=false;$('b-edit').setAttribute('aria-pressed','true');
      if(!motor&&!iniciarMotor()){$('eng-line').textContent='No se pudo iniciar Stockfish.';pintarRama();return;}
      motorOn=true;$('eng-eval').textContent='—';$('eng-line').textContent='Analizando posición…';pintarRama();analizarPosicion();
    }else{
      detenerMotor();state.freemode=false;state.sel=null;clearMarks();
      $('engine-box').hidden=true;$('b-edit').setAttribute('aria-pressed','false');
      if(rama)ir(ptr,true);
    }
    boardEl.classList.toggle('pt-libre',si);
  }
  function pintarRama(){
    const v=$('pt-var');$('b-volver').hidden=!rama;
    if(!rama){v.textContent='Mueve las piezas para probar otra jugada.';return;}
    let h='';rama.m.forEach((s,i)=>{const k=ptr+i;h+=(k%2===0?(k/2+1)+'. ':i===0?((k-1)/2+1)+'… ':'')+'<span'+(i+1===rama.n?' class="now"':'')+'>'+figurina(s)+'</span> ';});
    v.innerHTML='<small>Tu variante</small> '+h;
  }
  /* pone en el tablero la partida hasta ptr y las n primeras jugadas de la variante */
  function verRama(n){
    const sig=n>rama.n;state.sinAnimacion=suelta||Math.abs(n-rama.n)!==1;rama.n=n;
    if(!n&&!sig){ir(ptr,true);return;}
    state.sel=null;state.game=new Chess();for(let i=0;i<ptr;i++)state.game.move(abierta.s[i]);
    let u;for(let i=0;i<n;i++)u=state.game.move(rama.m[i]);
    renderBoard();marcarReyMate();if(sig){if(u.captured)sndCapture();else sndMove();}
    pintarRama();botones();
  }
  function jugar(from,to,promotion){
    const g=new Chess(state.game.fen()),m=g.move({from:from,to:to,promotion:promotion||'q'});if(!m)return;
    /* si es la jugada de la partida, se sigue la partida */
    if(!rama&&abierta.s[ptr]===m.san){ir(ptr+1);return;}
    if(!rama)rama={m:[],n:0};
    if(rama.m[rama.n]!==m.san)rama.m=rama.m.slice(0,rama.n).concat(m.san);
    verRama(rama.n+1);
  }
  function avanzar(d){
    parar();
    if(!rama){ir(ptr+d);return;}
    const n=rama.n+d;if(n>=0&&n<=rama.m.length)verRama(n);
  }
  function botones(){
    $('b-ant').disabled=$('b-ini').disabled=ptr===0&&!rama;
    $('b-sig').disabled=rama?rama.n===rama.m.length:ptr===abierta.s.length;
  }
  /* el tablero común llama a estas funciones; aquí se adaptan a Partidas */
  window.actualizarBotonEditar=function(){};
  window.tryMove=function(from,to){
    clearMarks();state.sel=null;suelta=!!state.sinAnimacion&&boardEl.dataset.arrastre==='1';
    const corona=state.game.moves({square:from,verbose:true}).some(m=>m.to===to&&m.promotion);
    if(!corona){jugar(from,to);suelta=false;return;}
    const c=state.game.turn(),op=$('promo-opts'),caja=$('promo-modal'),t0=Date.now();suelta=false;
    op.querySelectorAll('button').forEach(b=>{b.innerHTML=PIECES[c+b.dataset.promo.toUpperCase()];b.style.background=c==='b'?'#e9e4d6':'';});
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
    parar();apagar();state.sel=sq;showDests(sq);
    if(innerWidth>=769&&e.isPrimary!==false){boardEl.dataset.arrastre='1';startDrag(e,sq,state.game.moves({square:sq,verbose:true}));}
  }
  $('b-edit').onclick=()=>prender(!state.freemode);
  $('b-volver').onclick=()=>ir(ptr,true);

  /* ---------- video ---------- */
  function buscarUrl(p){return 'https://www.youtube.com/results?search_query='+encodeURIComponent('partida de ajedrez '+p.w+' vs '+p.b+' '+p.y+' en español');}
  function pintarVideo(p){
    const mas='<a class="pt-enlace" target="_blank" rel="noopener" href="'+buscarUrl(p)+'">'+svg(IC.lupa)+(p.v?'Buscar más videos':'Buscar video en español')+'</a>';
    $('pt-video').innerHTML=(p.v?'<div class="pt-marco"><button type="button" class="pt-poner" aria-label="Ver el video de la partida, en español"><img src="https://i.ytimg.com/vi/'+p.v+'/hqdefault.jpg" alt="" referrerpolicy="no-referrer"><i>'+svg(IC.play)+'</i></button></div>':'')
      +'<div class="pt-enlaces">'+mas+(p.v?'<a class="pt-enlace" target="_blank" rel="noopener" href="https://www.youtube.com/watch?v='+p.v+'">'+svg(IC.fuera)+'YouTube</a>':'')+'</div>';
    const im=$('pt-video').querySelector('img');if(im)im.onerror=()=>im.remove();
  }
  $('pt-video').addEventListener('click',e=>{
    const b=e.target.closest('.pt-poner');if(!b||!abierta)return;
    parar();const p=abierta;
    b.parentNode.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+p.v+'?autoplay=1&playsinline=1&rel=0&hl=es&cc_lang_pref=es" title="Video de la partida" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';
    marcar(p.id,true);
  });

  /* ---------- toques y teclas ---------- */
  $('tabs').addEventListener('click',e=>{const t=e.target.closest('.tab');if(t)irPestana(t.dataset.v);});
  $('b-home').onclick=()=>irPestana('m');
  $('pt-filtro').addEventListener('click',e=>{const b=e.target.closest('button');if(b){filtro=b.dataset.f;pintarLista();}});
  $('pt-quitar').onclick=()=>{jugador=null;pintarLista();scrollTo(0,0);};
  $('pt-rejilla').addEventListener('click',e=>{
    const c=e.target.closest('.pt-carta');if(c){abrir(c.dataset.id);return;}
    const j=e.target.closest('.pt-persona');if(j){jugador=j.dataset.j;pintarLista();scrollTo(0,0);}
  });
  $('pt-partida').addEventListener('click',e=>{
    const j=e.target.closest('.pt-jug button');
    if(j){const n=j.dataset.j;irPestana('j');jugador=n;pintarLista();}
  });
  $('pt-atras').onclick=()=>cerrarPartida();
  $('pt-previa').onclick=$('pt-proxima').onclick=function(){if(this.dataset.id)abrir(this.dataset.id);};
  $('pt-visto').onclick=()=>marcar(abierta.id,!vista(abierta.id));
  $('movelist').addEventListener('click',e=>{const b=e.target.closest('.ply');if(b){parar();ir(+b.dataset.k,true);}});
  $('b-ini').onclick=()=>{parar();ir(0,true);};
  $('b-play').onclick=tocar;
  $('b-clave').onclick=()=>{if(!abierta.c)return;parar();ir(abierta.c-1,true);reloj=setTimeout(()=>{reloj=null;if(abierta)ir(ptr+1);},420);};
  $('b-flip').onclick=()=>{apagar();state.orient=state.orient==='w'?'b':'w';state.sinAnimacion=true;renderBoard();marcarClave(ptr===abierta.c&&!rama);
    const a=$('pt-arriba'),b=$('pt-abajo'),h=a.innerHTML;a.innerHTML=b.innerHTML;b.innerHTML=h;};
  $('b-sound').onclick=()=>{soundOn=!soundOn;try{localStorage.setItem('aa_partidas_sonido',soundOn?'1':'0');}catch(e){}pintarSonido();};
  function pintarSonido(){$('b-sound').classList.toggle('mudo',!soundOn);$('b-sound').setAttribute('aria-label',soundOn?'Silenciar':'Activar sonido');}
  holdRepeat($('b-ant'),()=>avanzar(-1));holdRepeat($('b-sig'),()=>avanzar(1));
  [['b-ant',-1],['b-sig',1]].forEach(x=>$(x[0]).addEventListener('click',e=>{if(e.detail===0)avanzar(x[1]);}));
  document.addEventListener('keydown',e=>{
    if(!abierta||e.ctrlKey||e.metaKey||e.altKey||document.querySelector('.pc-panel.open,.modal-bg.open'))return;
    const t=e.key;
    if(t==='ArrowRight'){e.preventDefault();avanzar(1);}
    else if(t==='ArrowLeft'){e.preventDefault();avanzar(-1);}
    else if(t===' '&&!(e.target.closest&&e.target.closest('button,a'))){e.preventDefault();tocar();}
  });
  /* deslizar sobre el tablero: jugada anterior o siguiente (con Stockfish encendido, se mueven las piezas) */
  let x0=null;
  boardEl.addEventListener('pointerdown',e=>{if(state.freemode){x0=null;tocarCasilla(e);}else x0=e.clientX;});
  boardEl.addEventListener('pointerup',e=>{if(x0===null)return;const d=e.clientX-x0;x0=null;if(Math.abs(d)<8){parar();ir(ptr+(e.clientX>boardEl.getBoundingClientRect().left+boardEl.offsetWidth/2?1:-1));}else if(Math.abs(d)>36){parar();ir(ptr+(d<0?1:-1));}});
  boardEl.addEventListener('pointercancel',()=>{x0=null;});
  window.addEventListener('storage',e=>{if(!e.key||e.key===CLAVE){if(abierta)pintarVisto();else pintarLista();}});
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')parar();});

  $('pt-total').textContent=TODAS.length+' partidas históricas';
  $('b-clave').innerHTML=BRILLANTE;
  pintarSonido();pintarLista();
  /* pc-sistema.js define el botón Atrás de Android; aquí se le suman las vistas de esta sección */
  window.partidasListas=function(){
    const atras=window.PC_ANDROID_BACK;
    window.PC_ANDROID_BACK=function(){
      if(document.querySelector('.modal-bg.open,.confirm-bg.open,[role="dialog"].open'))return atras();
      if(cerrarPartida())return true;
      if(pestana==='j'&&jugador){jugador=null;pintarLista();return true;}
      if(pestana!=='m'){irPestana('m');return true;}
      return false;
    };
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!e.defaultPrevented)cerrarPartida();});
  };
  window.ptAbrir=function(id){const p=POR[id];if(!p)return false;irPestana(p.t);abrir(id);return true;};
})();
