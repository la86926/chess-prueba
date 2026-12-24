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
  const IC={bien:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',video:'<rect x="2.8" y="5.5" width="18.4" height="13" rx="4"/><path d="M10.4 9.3v5.4l4.6-2.7z" fill="currentColor"/>',corona:'<path d="M4 8.2l4 3.6L12 6l4 5.8 4-3.6-1.6 9.3H5.6z"/>',fuera:'<path d="M9 6H6.5A1.5 1.5 0 0 0 5 7.5v10A1.5 1.5 0 0 0 6.5 19h10a1.5 1.5 0 0 0 1.5-1.5V15M13 5h6v6M19 5l-8.5 8.5"/>'};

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
      +'<text class="anio" x="60" y="'+(grande?66:69)+'" text-anchor="middle"'+(grande?' style="font-size:21px"':'')+'>'+p.y+'</text>'
      +(grande?'<path class="onda" d="M42 74q4.500-4 9 0t9 0 9 0 9 0"/>':'')+'</svg>';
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
    return '<i class="'+c+'"></i><button type="button" data-j="'+esc(n)+'">'+esc(n)+'</button><span>'+(c==='w'?'Blancas':'Negras')+'</span>'+(g?'<b>'+svg(IC.corona)+'Ganó</b>':'');
  }
  function abrir(id,desde){
    const p=POR[id];if(!p)return;
    if(!abierta){yLista=scrollY;origen={ids:listaDe.slice()};}
    if(desde)origen={ids:desde};
    parar();abierta=p;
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
    parar();abierta=null;$('pt-video').innerHTML='';
    $('pt-partida').hidden=true;$('pt-lista').hidden=false;document.body.classList.remove('en-partida');
    if(!sinLista){pintarLista();scrollTo(0,yLista);}
    return true;
  }
  function pintarJugadas(p){
    let h='';
    p.s.forEach((s,k)=>{if(k%2===0)h+='<span class="par"><span class="num">'+(k/2+1)+'.</span>';h+='<button type="button" class="ply'+(k+1===p.c?' estrella':'')+'" data-k="'+(k+1)+'">'+figurina(s)+'</button>'+(k%2||k===p.s.length-1?'</span> ':'');});
    $('movelist').innerHTML=h;
  }
  function ir(k,sinAnimar){
    const p=abierta;if(!p)return;
    k=Math.max(0,Math.min(p.s.length,k));
    const paso=k===ptr+1&&!sinAnimar;
    if(paso)state.game.move(p.s[k-1]);
    else if(k===ptr-1&&!sinAnimar)state.game.undo();
    else{state.game=new Chess();for(let i=0;i<k;i++)state.game.move(p.s[i]);}
    state.sinAnimacion=!paso&&k!==ptr-1;ptr=k;
    renderBoard();
    if(paso){if(p.s[k-1].includes('x'))sndCapture();else sndMove();}
    const ml=$('movelist'),a=ml.querySelector('.now');if(a)a.classList.remove('now');
    const n=ml.querySelector('[data-k="'+k+'"]');
    if(n){n.classList.add('now');const r=n.getBoundingClientRect().top-ml.getBoundingClientRect().top+ml.scrollTop-ml.clientHeight/2;ml.scrollTo({top:r,behavior:'auto'});}else ml.scrollTop=0;
    $('b-ant').disabled=$('b-ini').disabled=k===0;$('b-sig').disabled=k===p.s.length;
    $('b-clave').setAttribute('aria-pressed',String(k===p.c));
    marcarClave(k===p.c);
    if(k===p.s.length){parar();marcar(p.id,true);}
  }
  function marcarClave(si){
    if(!si)return;const h=state.game.history({verbose:true}),u=h[h.length-1],c=u&&cellOf(u.to);if(!c)return;
    const e=document.createElement('span');e.className='pt-clave';e.innerHTML=$('b-clave').innerHTML;c.appendChild(e);
  }
  function parar(){clearTimeout(reloj);reloj=null;$('b-play').classList.remove('on');$('b-play').setAttribute('aria-label','Reproducir');}
  function tocar(){
    if(reloj){parar();return;}
    if(ptr>=abierta.s.length)ir(0,true);
    $('b-play').classList.add('on');$('b-play').setAttribute('aria-label','Pausar');
    /* se detiene un poco más en la jugada clave */
    (function sigue(){reloj=setTimeout(()=>{ir(ptr+1);if(reloj)sigue();},ptr===abierta.c?2600:ptr?1150:450);})();
  }
  function pintarVisto(){
    if(!abierta)return;const v=vista(abierta.id),b=$('pt-visto');
    b.setAttribute('aria-pressed',String(v));b.querySelector('span').textContent=v?'Vista':'Marcar como vista';
  }

  /* ---------- video ---------- */
  function buscarUrl(p){return 'https://www.youtube.com/results?search_query='+encodeURIComponent('ajedrez '+p.w+' vs '+p.b+' '+p.y);}
  function pintarVideo(p){
    const c=$('pt-video');
    c.innerHTML=p.v
      ?'<button type="button" class="pt-poner"><i>'+svg(IC.video)+'</i><span><b>Ver el video</b><small>YouTube'+(p.vl==='en'?' · en inglés':' · en español')+'</small></span></button>'
      :'<a class="pt-poner" target="_blank" rel="noopener" href="'+buscarUrl(p)+'"><i>'+svg(IC.video)+'</i><span><b>Buscar video</b><small>Abre YouTube</small></span></a>';
  }
  $('pt-video').addEventListener('click',e=>{
    const b=e.target.closest('button.pt-poner');if(!b||!abierta)return;
    parar();const p=abierta;
    $('pt-video').innerHTML='<div class="pt-marco"><iframe src="https://www.youtube-nocookie.com/embed/'+p.v+'?autoplay=1&playsinline=1&rel=0&hl=es" title="Video de la partida" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div><a class="pt-enlace" target="_blank" rel="noopener" href="https://www.youtube.com/watch?v='+p.v+'">'+svg(IC.fuera)+'Abrir en YouTube</a>';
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
  $('b-clave').onclick=()=>{parar();ir(abierta.c-1,true);reloj=setTimeout(()=>{reloj=null;if(abierta)ir(ptr+1);},420);};
  $('b-flip').onclick=()=>{state.orient=state.orient==='w'?'b':'w';state.sinAnimacion=true;renderBoard();marcarClave(ptr===abierta.c);
    const a=$('pt-arriba'),b=$('pt-abajo'),h=a.innerHTML;a.innerHTML=b.innerHTML;b.innerHTML=h;};
  $('b-sound').onclick=()=>{soundOn=!soundOn;try{localStorage.setItem('aa_partidas_sonido',soundOn?'1':'0');}catch(e){}pintarSonido();};
  function pintarSonido(){$('b-sound').classList.toggle('mudo',!soundOn);$('b-sound').setAttribute('aria-label',soundOn?'Silenciar':'Activar sonido');}
  holdRepeat($('b-ant'),()=>{parar();ir(ptr-1);});holdRepeat($('b-sig'),()=>{parar();ir(ptr+1);});
  [['b-ant',-1],['b-sig',1]].forEach(x=>$(x[0]).addEventListener('click',e=>{if(e.detail===0){parar();ir(ptr+x[1]);}}));
  document.addEventListener('keydown',e=>{
    if(!abierta||e.ctrlKey||e.metaKey||e.altKey||document.querySelector('.pc-panel.open,.modal-bg.open'))return;
    const t=e.key;
    if(t==='ArrowRight'){e.preventDefault();parar();ir(ptr+1);}
    else if(t==='ArrowLeft'){e.preventDefault();parar();ir(ptr-1);}
    else if(t===' '&&!(e.target.closest&&e.target.closest('button,a'))){e.preventDefault();tocar();}
  });
  /* deslizar sobre el tablero: jugada anterior o siguiente */
  let x0=null;
  boardEl.addEventListener('pointerdown',e=>{x0=e.clientX;});
  boardEl.addEventListener('pointerup',e=>{if(x0===null)return;const d=e.clientX-x0;x0=null;if(Math.abs(d)<8){parar();ir(ptr+(e.clientX>boardEl.getBoundingClientRect().left+boardEl.offsetWidth/2?1:-1));}else if(Math.abs(d)>36){parar();ir(ptr+(d<0?1:-1));}});
  boardEl.addEventListener('pointercancel',()=>{x0=null;});
  window.addEventListener('storage',e=>{if(!e.key||e.key===CLAVE){if(abierta)pintarVisto();else pintarLista();}});
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')parar();});

  $('pt-total').textContent=TODAS.length+' partidas históricas';
  pintarSonido();pintarLista();
  /* pc-sistema.js define el botón Atrás de Android; aquí se le suman las vistas de esta sección */
  window.partidasListas=function(){
    const atras=window.PC_ANDROID_BACK;
    window.PC_ANDROID_BACK=function(){
      if(document.querySelector('.modal-bg.open,[role="dialog"].open'))return atras();
      if(cerrarPartida())return true;
      if(pestana==='j'&&jugador){jugador=null;pintarLista();return true;}
      if(pestana!=='m'){irPestana('m');return true;}
      return false;
    };
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!e.defaultPrevented)cerrarPartida();});
  };
  window.ptAbrir=function(id){const p=POR[id];if(!p)return false;irPestana(p.t);abrir(id);return true;};
})();
