/* Chess de L · Partidas: lista por año, jugadores, reproductor y vistas.
   El tablero, Stockfish, las animaciones y el video están en pt-comun.js.
   Lo visto se guarda en aa_partidas_v1 y lo favorito en aa_partidas_favoritas_v1 (ver aa-datos.js); viajan con Mi ID. */
'use strict';
(function(){
  const CLAVE='aa_partidas_v1',CLAVE_FAV='aa_partidas_favoritas_v1',TODAS=window.PARTIDAS,CAMP=window.CAMPEONES,POR={};
  TODAS.forEach(p=>{POR[p.id]=p;p.s=p.m.split(' ');});
  const {esc,svg,IC,BRILLANTE,llano,marcarClave,brillar,apagar}=PT;

  /* ---------- lo visto ---------- */
  const VISTAS=PT.guardado(CLAVE),FAV=PT.guardado(CLAVE_FAV),vista=VISTAS.tiene,favorita=FAV.tiene;
  function marcar(id,s){if(VISTAS.poner(id,s))pintarVisto();}

  /* ---------- favoritas ---------- */
  function alternarFavorita(id){FAV.poner(id,!favorita(id));pintarCorazones();}
  /* en la lista no se quita la tarjeta al momento: así un toque por error se deshace con otro */
  function pintarCorazones(){
    const it=AADatos.leer(CLAVE_FAV).items;
    document.querySelectorAll('.pt-fav').forEach(b=>{
      const s=!!(it[b.dataset.id]&&it[b.dataset.id].s),p=POR[b.dataset.id];if(!p)return;
      b.setAttribute('aria-pressed',String(s));b.setAttribute('aria-label',(s?'Quitar de favoritas: ':'Guardar en favoritas: ')+p.n+', '+p.y);
      const t=b.querySelector('span');if(t)t.textContent=s?'Guardada':'Guardar';
    });
    if(pestana==='f')pintarCuentaFav();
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
    return '<div class="pt-item"><button class="pt-carta" type="button" data-id="'+p.id+'">'+sello(p)
      +'<span class="pt-carta-txt"><b>'+esc(p.n)+'</b>'+lado(p,'w')+lado(p,'b')+'<small>'+esc(p.l)+'<span class="pt-ap"><i class="w"></i>'+esc(p.a.split(',')[0])+'</span><span class="pt-ap"><i class="b"></i>'+esc(p.d.split(',')[0])+'</span></small></span>'
      +'<span class="pt-carta-ico">'+(p.v?svg(IC.video):'')+(v?'<i class="hecho" title="Vista">'+svg(IC.bien)+'</i>':'')+'</span></button><button class="pt-fav" type="button" data-id="'+p.id+'">'+svg(IC.cora)+'</button></div>';
  }
  function deJugador(n){return TODAS.filter(p=>p.w===n||p.b===n);}
  function base(){
    if(pestana==='f')return TODAS.filter(p=>favorita(p.id));
    if(pestana==='v')return TODAS.filter(p=>vista(p.id));
    if(pestana==='j')return jugador?deJugador(jugador):[];
    return TODAS.filter(p=>p.t===pestana);
  }
  function pintarLista(){
    const b=base(),conFiltro=pestana==='m'||pestana==='c';
    const l=conFiltro&&filtro==='ver'?b.filter(p=>!vista(p.id)):b;
    listaDe=l.map(p=>p.id);
    $('pt-titulo').textContent={m:'Memorables',c:'Campeones del mundo',j:jugador||'Jugadores',v:'Vistas',f:'Favoritas'}[pestana];
    $('pt-buscar').hidden=$('pt-orden').hidden=pestana!=='f'||!b.length;
    if(pestana==='f'){pintarFavoritas(b);return;}
    $('pt-quitar').hidden=!(pestana==='j'&&jugador);
    $('pt-filtro').hidden=!conFiltro;
    $('pt-filtro').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.f===filtro)));
    const n=b.filter(p=>vista(p.id)).length;
    $('pt-cuenta').textContent=pestana==='v'?(b.length===1?'1 partida':b.length+' partidas'):pestana==='j'?(jugador?(CAMP[jugador]?'Campeón del mundo '+CAMP[jugador]:b.length===1?'1 partida':b.length+' partidas'):'Toca un nombre para ver sus partidas'):n+' de '+b.length+' vistas';
    if(pestana==='j'&&!jugador){pintarJugadores();return;}
    $('pt-rejilla').className='pt-rejilla';
    $('pt-rejilla').innerHTML=l.map(tarjeta).join('')||'<p class="pt-vacio">'+(pestana==='v'?'Aquí se guardan las partidas que termines de ver.':'Ya las viste todas. Están en «Vistas».')+'</p>';
    pintarCorazones();
  }
  let orden='anio';
  /* «Defensa Siciliana, variante Najdorf» → «Defensa Siciliana» */
  const familia=t=>/^Respuesta/.test(t)?'Sin nombre propio':t.split(',')[0].replace(/ \(.*/,'');
  function pintarCuentaFav(){const n=TODAS.filter(p=>favorita(p.id)).length;$('pt-cuenta').textContent=n===1?'1 partida':n+' partidas';}
  function pintarFavoritas(b){
    $('pt-quitar').hidden=$('pt-filtro').hidden=true;pintarCuentaFav();
    $('pt-orden').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.o===orden)));
    const q=llano(b.length?$('pt-busca').value:'').split(/\s+/).filter(Boolean);
    const l=b.filter(p=>{const t=llano([p.n,p.w,p.b,p.a,p.d,p.l,p.e,p.y].join(' '));return q.every(x=>t.includes(x));});
    let h='';
    if(orden!=='anio'){
      const campo=orden==='defensa'?'d':'a';
      const g={};l.forEach(p=>{const k=familia(p[campo]);(g[k]=g[k]||[]).push(p);});
      const f=Object.keys(g).sort((x,y)=>x.localeCompare(y,'es'));
      h=f.map(k=>'<h2 class="pt-grupo">'+esc(k)+'</h2>'+g[k].map(tarjeta).join('')).join('');
      listaDe=f.flatMap(k=>g[k].map(p=>p.id));
    }else{h=l.map(tarjeta).join('');listaDe=l.map(p=>p.id);}
    $('pt-rejilla').className='pt-rejilla';
    $('pt-rejilla').innerHTML=h||'<p class="pt-vacio">'+(b.length?'Ninguna favorita coincide.':'Toca el corazón de una partida para guardarla aquí.')+'</p>';
    pintarCorazones();
  }
  function pintarJugadores(){
    const m={};TODAS.forEach(p=>[p.w,p.b].forEach(n=>{(m[n]=m[n]||{n:n,t:0,g:0,y:p.y}).t++;if(ganador(p)===n)m[n].g++;}));
    const todos=Object.values(m),camp=Object.keys(CAMP).map(n=>m[n]).filter(Boolean),resto=todos.filter(x=>!CAMP[x.n]).sort((a,b)=>a.y-b.y||a.n.localeCompare(b.n,'es'));
    const fila=x=>'<button class="pt-persona" type="button" data-j="'+esc(x.n)+'"><span class="pt-ini'+(CAMP[x.n]?' campeon':'')+'">'+(CAMP[x.n]?svg(IC.corona):esc(x.n.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase()))+'</span><span class="pt-persona-txt"><b>'+esc(x.n)+'</b><small>'+(CAMP[x.n]||(x.g?(x.g===1?'1 victoria':x.g+' victorias'):'Desde '+x.y))+'</small></span><em>'+x.t+'</em></button>';
    $('pt-rejilla').className='pt-gente';
    $('pt-rejilla').innerHTML='<h2>Campeones del mundo</h2><div class="pt-personas">'+camp.map(fila).join('')+'</div><h2>Otros grandes jugadores</h2><div class="pt-personas">'+resto.map(fila).join('')+'</div>';
  }
  function irPestana(v){
    pestana=v;jugador=null;$('pt-busca').value='';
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
    parar();V.prender(false);V.soltar();abierta=p;
    const otro=p.r==='w'?'b':'w';
    state.orient=p.r;
    $('pt-arriba').innerHTML=franja(p,otro);$('pt-abajo').innerHTML=franja(p,p.r);
    $('pt-atras').querySelector('span').textContent=pestana==='j'&&jugador?jugador:{m:'Memorables',c:'Mundiales',v:'Vistas',j:'Jugadores',f:'Favoritas'}[pestana];
    $('pt-guardar').dataset.id=id;pintarCorazones();
    $('pt-sello').innerHTML=sello(p,true);
    $('pt-nombre').textContent=p.n;$('pt-idea').textContent=p.i;
    const d=[['Torneo',p.e],['Lugar',p.l+', '+p.y]];
    d.push(['Apertura',p.a,'w'],['Defensa',p.d,'b']);
    if(p.g)d.push(['Campeón tras el duelo',p.g]);
    $('pt-datos').innerHTML=d.map(x=>'<div><dt>'+(x[2]?'<i class="'+x[2]+'"></i>':'')+x[0]+(x[2]?'<span class="pt-oculto"> de las '+(x[2]==='w'?'blancas':'negras')+'</span>':'')+'</dt><dd>'+esc(x[1])+'</dd></div>').join('');
    pintarVideo(p);pintarVisto();
    $('b-clave').hidden=!p.c;
    const l=vecinas();boton('[data-ir=previa]',l[0],'Partida anterior');boton('[data-ir=proxima]',l[1],'Partida siguiente');
    $('pt-lista').hidden=true;$('pt-partida').hidden=false;document.body.classList.add('en-partida');
    prepararTexto();ir(0,true);scrollTo(0,0);PCIntro.duelo(p,p.r);
    try{localStorage.setItem('aa_partidas_ultima',id);}catch(e){}
  }
  /* la siguiente es la próxima sin ver de la lista desde la que se entró */
  function vecinas(){
    const o=origen.ids&&origen.ids.length?origen.ids:TODAS.filter(p=>p.t===abierta.t).map(p=>p.id),i=o.indexOf(abierta.id);
    return [o[i-1],o.slice(i+1).find(x=>!vista(x))||o[i+1]];
  }
  /* hay dos parejas de botones: junto a Stockfish y al final de la ficha */
  function boton(sel,dest,txt){
    document.querySelectorAll(sel).forEach(b=>{
      b.disabled=!dest;b.dataset.id=dest||'';b.setAttribute('aria-label',txt+(dest?': '+POR[dest].n+', '+POR[dest].y:''));
    });
  }
  function cerrarPartida(sinLista){
    if(!abierta)return false;
    PCIntro.cortar();parar();V.prender(false);apagar();V.soltar();abierta=null;$('pt-video').innerHTML='';
    $('pt-partida').hidden=true;$('pt-lista').hidden=false;document.body.classList.remove('en-partida');
    if(!sinLista){pintarLista();scrollTo(0,yLista);}
    return true;
  }
  function ir(k,sinAnimar,salto){
    const p=abierta;if(!p)return;
    k=Math.max(0,Math.min(p.s.length,k));
    const deRama=V.soltar();state.sel=null;
    const paso=k===ptr+1&&!sinAnimar&&!deRama,estrella=paso&&k===p.c;
    apagar();D.limpiar();
    if(paso)state.game.move(p.s[k-1]);
    else if(k===ptr-1&&!sinAnimar&&!deRama)state.game.undo();
    else{state.game=new Chess();for(let i=0;i<k;i++)state.game.move(p.s[i]);}
    state.sinAnimacion=estrella||V.suelta()||deRama||(!paso&&k!==ptr-1);ptr=k;
    renderBoard();
    const suena=()=>{if(p.s[k-1].includes('x'))sndCapture();else sndMove();};
    if(paso&&!estrella)suena();
    botones();pintarTexto(k);D.dibujar(senalesDe(k),state.game.in_checkmate()&&PCCine.vivo()?PCCine.RM.fin-300:estrella?2500:paso?420:180);if(state.freemode)V.pintarRama();
    $('b-clave').setAttribute('aria-pressed',String(k===p.c));
    if(estrella)brillar(suena);else marcarClave(k===p.c);
    if(k===p.s.length){parar();if(!salto)marcar(p.id,true);} /* al saltar al final no se da por vista */
  }
  /* ---------- el porqué de la jugada: solo cuando hay algo que explicar; si no, el recuadro queda en blanco ---------- */
  const TEXTOS=window.PARTIDAS_TEXTOS||{},ANCHA=matchMedia('(min-width:881px) and (min-aspect-ratio:1/1)');
  const parteDe=(k,n)=>((TEXTOS[abierta.id]||{})[k]||'').split('|')[n]||'',textoDe=k=>parteDe(k,0).trim(),senalesDe=k=>parteDe(k,1).trim();
  const D=PT_DIBUJO(()=>abierta?abierta.r:'w');
  function pintarTexto(k){
    const t=textoDe(k);
    $('pt-porque').classList.toggle('vacio',!t);
    $('pt-porque').innerHTML=t?(k?PT.cabeza(PT.numero('',k),abierta.s[k-1]):PT.cabeza('','','Qué mirar'))+'<p class="k-dice">'+PT.escribir(t)+'</p>':'';
  }
  /* el alto se reserva para el texto más largo: los botones no se mueven bajo el dedo */
  function prepararTexto(){
    const c=$('pt-porque'),hay=!!TEXTOS[abierta.id];c.hidden=!hay;c.style.minHeight='';if(!hay)return;
    if(ANCHA.matches)document.querySelector('.pt-partida .sidecol').prepend(c);else $('pt-abajo').after(c);
    let alto=0;Object.keys(TEXTOS[abierta.id]).forEach(k=>{pintarTexto(+k);alto=Math.max(alto,c.offsetHeight);});
    c.style.minHeight=alto+'px';pintarTexto(ptr);
  }
  ANCHA.addEventListener('change',()=>{if(abierta)prepararTexto();});
  /* tiempo para leer: se detiene más en la jugada brillante y en las que llevan texto */
  const pausa=()=>{const t=textoDe(ptr),c=D.caminos(senalesDe(ptr).split(' '));return Math.max(ptr===abierta.c?5200:ptr?1900:700,t?1950+t.length*47:0,c.length?1400+c.reduce((s,x)=>s+D.durCamino(x),0):0);};
  /* ---------- jugada brillante ---------- */
  function parar(){clearTimeout(reloj);reloj=null;pintarPlay();}
  const pintarPlay=()=>PT.pintarPlay(!!reloj,!!abierta&&ptr===abierta.s.length);
  function tocar(){
    if(reloj){parar();return;}
    if(V.rama())ir(ptr,true);
    if(ptr>=abierta.s.length){ir(0,true);return;} /* Repetir: vuelve al principio y espera a ▶ */
    /* se detiene más en la jugada brillante */
    (function sigue(){reloj=setTimeout(()=>{ir(ptr+1);if(reloj)sigue();},pausa());})();
    pintarPlay();
  }
  function botones(){
    const x=V.rama();
    $('b-ant').disabled=$('b-ini').disabled=ptr===0&&!x;
    $('b-sig').disabled=x?x.n===x.m.length:ptr===abierta.s.length;
    $('b-fin').disabled=!x&&ptr===abierta.s.length;pintarPlay();
  }
  function pintarVisto(){
    if(!abierta)return;const v=vista(abierta.id),b=$('pt-visto');
    b.setAttribute('aria-pressed',String(v));b.querySelector('span').textContent=v?'Marcada como vista':'Marcar como vista';
  }

  /* Stockfish, sonido, teclas y gestos. El botón se llama b-motor y no b-edit porque la portada da medidas propias al b-edit de PC1 y PC2 */
  const V=PT.visor({sonido:'aa_partidas_sonido',abierto:()=>!!abierta,hechas:()=>abierta.s.slice(0,ptr),proxima:()=>abierta.s[ptr],seguir:d=>ir(ptr+d),reponer:()=>ir(ptr,true),pintar:()=>{D.limpiar();botones();},tocar:tocar,parar:parar});

  /* ---------- video ---------- */
  function pintarVideo(p){
    PT.video({v:p.v,que:'la partida',buscar:'partida de ajedrez '+p.w+' vs '+p.b+' '+p.y+' en español',alVer(){parar();marcar(p.id,true);}});
  }

  /* ---------- toques y teclas ---------- */
  $('tabs').addEventListener('click',e=>{const t=e.target.closest('.tab');if(t)irPestana(t.dataset.v);});
  $('b-home').onclick=()=>irPestana('m');
  $('pt-filtro').addEventListener('click',e=>{const b=e.target.closest('button');if(b){filtro=b.dataset.f;pintarLista();}});
  $('pt-quitar').onclick=()=>{jugador=null;pintarLista();scrollTo(0,0);};
  $('pt-orden').addEventListener('click',e=>{const b=e.target.closest('button');if(b){orden=b.dataset.o;pintarLista();}});
  $('pt-busca').addEventListener('input',()=>pintarFavoritas(base()));
  document.addEventListener('click',e=>{const b=e.target.closest('.pt-fav');if(b)alternarFavorita(b.dataset.id);});
  $('pt-rejilla').addEventListener('click',e=>{
    const c=e.target.closest('.pt-carta');if(c){abrir(c.dataset.id);return;}
    const j=e.target.closest('.pt-persona');if(j){jugador=j.dataset.j;pintarLista();scrollTo(0,0);}
  });
  $('pt-partida').addEventListener('click',e=>{
    const j=e.target.closest('.pt-jug button');
    if(j){const n=j.dataset.j;irPestana('j');jugador=n;pintarLista();}
  });
  $('pt-atras').onclick=()=>cerrarPartida();
  document.querySelectorAll('[data-ir]').forEach(b=>{b.onclick=()=>{if(b.dataset.id)abrir(b.dataset.id);};});
  $('pt-visto').onclick=()=>marcar(abierta.id,!vista(abierta.id));
  $('b-ini').onclick=()=>{parar();ir(0,true);};
  $('b-fin').onclick=()=>{parar();ir(abierta.s.length,true,true);};
  $('b-clave').onclick=()=>{if(!abierta.c)return;parar();ir(abierta.c-1,true);reloj=setTimeout(()=>{reloj=null;if(abierta)ir(ptr+1);},420);};
  $('b-flip').onclick=()=>{apagar();state.orient=state.orient==='w'?'b':'w';state.sinAnimacion=true;renderBoard();marcarClave(ptr===abierta.c&&!V.rama());if(!V.rama()){D.limpiar();D.dibujar(senalesDe(ptr),120);}
    const a=$('pt-arriba'),b=$('pt-abajo'),h=a.innerHTML;a.innerHTML=b.innerHTML;b.innerHTML=h;};
  window.addEventListener('storage',e=>{if(!e.key||e.key===CLAVE||e.key===CLAVE_FAV){if(abierta){pintarVisto();pintarCorazones();}else pintarLista();}});

  $('pt-total').textContent=TODAS.length+' partidas históricas';
  $('b-clave').innerHTML=BRILLANTE;
  pintarLista();
  /* se llama después de cargar pc-sistema.js, que define el botón Atrás de Android */
  window.partidasListas=function(){
    PT.atras(()=>{
      if(cerrarPartida())return true;
      if(pestana==='j'&&jugador){jugador=null;pintarLista();return true;}
      if(pestana!=='m'){irPestana('m');return true;}
      return false;
    });
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!e.defaultPrevented)cerrarPartida();});
  };
  window.ptIr=k=>{parar();ir(k,true);}; /* para las pruebas */
  window.ptAbrir=function(id){const p=POR[id];if(!p)return false;irPestana(p.t);abrir(id);return true;};
})();
