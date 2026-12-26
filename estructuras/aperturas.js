/* Chess de L · Aperturas y Estructuras de peones: lista, índice de apartados de cada lección y visor.
   Lo que cambia entre las dos secciones (datos, claves y palabras) está en SECCION, aquí abajo.
   Cada apartado (línea principal, objetivo, error, truco, cada línea…) es una lista de pasos {h jugadas ya hechas, t texto, d señales, s signo}; las señales se explican en aperturas-datos.js.
   El tablero, Stockfish, la animación «!!» y el video están en pt-comun.js.
   Lo estudiado y lo favorito se guardan en CLAVE y CLAVE_FAV (ver aa-datos.js); viajan con Mi ID. */
'use strict';
(function(){
  const ESTRUCTURAS=!!window.ESTRUCTURAS;
  /* ideas: apartados que son una lista de ideas · planes: apartados con jugadas, después de las ideas de cada bando */
  const SECCION=ESTRUCTURAS?{
    datos:window.ESTRUCTURAS,clave:'aa_estructuras_',primera:'c',
    titulo:{c:'Cerradas',a:'Abiertas',e:'Estudiadas',f:'Favoritas'},cuenta:{c:'El centro está trabado: se juega en los lados',a:'El centro puede abrirse en cualquier momento'},grupo:{c:'Cerradas',a:'Abiertas'},
    ideas:[['o','El esqueleto','Fin del esqueleto','La base'],['f','Qué buscan','Fin de las ideas','Con las blancas'],['c','Qué buscan','Fin de las ideas','Con las negras']],
    otras:'También sale de',otra:'Origen',finOtra:'Fin de la línea',truco:'',principal:'Cómo nace',
    vacioE:'Cuando termines una lección, aparecerá aquí con un visto. Así sabes cuáles te faltan.',vacioF:'Toca el corazón de una estructura para guardarla aquí.',ninguna:'Ninguna favorita coincide.',
    guardada:'Guardada',estudiada:'Estudiada',estudiar:'Marcar como estudiada',quitar:'Quitar de favoritas: ',poner:'Guardar en favoritas: ',buscar:'ajedrez estructura de peones ',total:'estructuras de peones'
  }:{
    datos:window.APERTURAS,clave:'aa_aperturas_',primera:'w',
    titulo:{w:'Aperturas',b:'Defensas',e:'Estudiadas',f:'Favoritas'},cuenta:{w:'Las blancas eligen el plan',b:'Las negras responden'},grupo:{w:'Aperturas',b:'Defensas'},
    ideas:[['o','Objetivo','Fin del objetivo'],['f','Puntos fuertes','Fin de los puntos fuertes'],['c','Puntos débiles','Fin de los puntos débiles']],
    otras:'Otras líneas',otra:'Línea',finOtra:'Fin de la línea',truco:'Truco para ganar ventaja',principal:'Línea principal',
    vacioE:'Cuando termines una lección, aparecerá aquí con un visto. Así sabes cuáles te faltan.',vacioF:'Toca el corazón de una apertura o defensa para guardarla aquí.',ninguna:'Ninguna favorita coincide.',
    guardada:'Guardada',estudiada:'Estudiada',estudiar:'Marcar como estudiada',quitar:'Quitar de favoritas: ',poner:'Guardar en favoritas: ',buscar:'ajedrez ',total:'aperturas y defensas'
  };
  const CLAVE=SECCION.clave+'v1',CLAVE_FAV=SECCION.clave+'favoritas_v1',TODAS=SECCION.datos,POR={};
  /* posición de partida: la inicial o una propia */
  const nuevo=F=>F?new Chess(F.split(' ').length>2?F:F+' - - 0 1'):new Chess();
  const {esc,svg,IC,CALMA,lugar,capa,ultima,llano,brillar,marcarClave}=PT;
  const ESTUDIO=PT.guardado(CLAVE),FAV=PT.guardado(CLAVE_FAV);
  const NIVEL=['','Para empezar','Intermedia','Avanzada'];
  const partir=t=>t.trim()?t.trim().split(/\s+/):[];
  /* «jugada | texto | señales» por renglón; el signo (!, !!, ?, ??, ?!) va pegado a la jugada */
  function leerJugadas(txt,previas){
    const h=previas.slice();
    return txt.split('\n').map(r=>{
      const c=r.split('|').map(x=>x.trim()),m=/^(.*?)(!!|\?\?|\?!|!\?|!|\?)?$/.exec(c[0]);
      h.push(m[1]);return {h:h.slice(),t:c[1]||'',d:c[2]||'',s:m[2]||''};
    });
  }
  TODAS.forEach(a=>{POR[a.id]=a;a.y=a.y||a.t;a.p=a.p||0;a.jug=leerJugadas(a.m,[]);a.s=a.jug[a.jug.length-1].h;if(ESTRUCTURAS)a.p=a.s.length;});

  /* desde qué lado se mira cada apartado de Estructuras: el plan de cada bando, desde ese bando; el error, desde quien lo aprovecha;
     lo demás, desde quien forma la estructura («y»), salvo que la línea diga otra cosa (y en sus notas) */
  function yerra(a){const n=previas(a,a.x).length+leerJugadas(a.x.m,[]).findIndex(j=>/\?/.test(j.s));return n%2?'b':'w';}
  function lado(a,p){
    if(!ESTRUCTURAS)return a.y;
    return {f:'w',w:'w',c:'b',b:'b'}[p.c]||(p.c==='x'?(yerra(a)==='w'?'b':'w'):p.c==='l'&&(a.l[p.i][3]||{}).y||a.y);
  }

  /* ---------- apartados: c tipo (y color) · g grupo del índice · r rótulo sobre el tablero · n nombre · s subtítulo · fin lo que se dice al acabar ---------- */
  const plural=(n,u,v)=>n+' '+(n===1?u:v);
  function apartados(a){
    const L=[{id:'m',c:'m',g:'La base',r:SECCION.principal,n:a.r,s:SECCION.principal+' · '+plural(Math.ceil(a.s.length/2),'jugada','jugadas'),fin:'Fin de la línea principal'}];
    SECCION.ideas.forEach(x=>{
      const g=x[3]||'La base',plan=ESTRUCTURAS&&{f:'w',c:'b'}[x[0]];
      L.push({id:x[0],c:x[0],g:g,r:g,n:x[1],s:plural(a[x[0]].length,'idea','ideas'),fin:x[2]});
      if(plan)L.push({id:plan,c:plan,g:g,r:g,n:a[plan].n,s:'El plan, jugada por jugada',fin:'Fin del plan'});
    });
    L.push({id:'x',c:'x',g:a.k?'Error y truco':'Error',r:'Error',n:a.x.n,s:ESTRUCTURAS?'Error de las '+(yerra(a)==='w'?'blancas':'negras'):'Error que debes evitar',fin:'Fin del error'});
    if(a.k)L.push({id:'k',c:'k',g:'Error y truco',r:'Truco',n:a.k.n,s:SECCION.truco,fin:'Fin del truco'});
    a.l.forEach((l,i)=>L.push({id:'l'+i,c:'l',i:i,g:SECCION.otras,r:SECCION.otra+' '+(i+1)+' de '+a.l.length,n:l[0],s:l[2],fin:SECCION.finOtra}));
    return L;
  }
  /* cada paso lleva su posición de partida en F */
  function pasos(a,p){
    const l=pasosDe(a,p),F=JUGADO.test(p.c)?a[p.c].F:p.c==='l'?a.l[p.i][4]:'';
    l.forEach(x=>{x.F=x.F||F||a.F||'';});return l;
  }
  /* apartados con jugadas propias: error, truco y el plan de cada bando. Sin «a» parten de la línea principal; con «+», de ella y algo más */
  const JUGADO=/^[xkwb]$/,previas=(a,e)=>!e.a||e.a[0]==='+'?a.s.concat(partir((e.a||'+').slice(1))):partir(e.a);
  function pasosDe(a,p){
    if(p.c==='m')return [{h:[],t:a.i,d:''}].concat(a.jug.map(x=>Object.assign({},x)));
    if(JUGADO.test(p.c)){
      const e=a[p.c],pre=ESTRUCTURAS?previas(a,e):partir(e.a),l=[{h:pre,t:e.i,d:''}].concat(leerJugadas(e.m,pre));
      if(e.z)l.push({h:l[l.length-1].h,t:e.z,d:'',nota:true});
      return l;
    }
    if(p.c==='l'){
      const j=partir(a.l[p.i][1]);let c=0;if(!a.l[p.i][4])while(c<j.length-1&&j[c]===a.s[c])c++;
      const l=[{h:j.slice(0,c),t:ESTRUCTURAS?'Otra apertura, casi los mismos peones.':c?'Hasta aquí es igual a la línea principal.':'Se aparta desde la primera jugada.',d:''}];
      const notas=a.l[p.i][3]||{};
      for(let i=c;i<j.length;i++){const x=(notas[i+1]||'').split('|');l.push({h:j.slice(0,i+1),t:x[0].trim()||(i===j.length-1?a.l[p.i][2]:''),d:(x[1]||'').trim()});}
      return l;
    }
    return a[p.c].map(x=>({h:x[3]?[]:x[2]===undefined?a.s:a.s.slice(0,x[2]),t:x[0],d:x[1]||'',F:x[3]}));
  }
  const PIEZA={N:'El caballo',B:'El alfil',R:'La torre',Q:'La dama',K:'El rey'};
  /* lo que oye el lector de pantalla cuando la jugada no trae explicación */
  function decir(san){
    const mate=san.includes('#'),fin=mate?' Jaque mate.':san.includes('+')?', con jaque.':'.';
    if(san.startsWith('O-O'))return (san.startsWith('O-O-O')?'Enroque largo':'Enroque corto')+(mate?'.'+fin:fin);
    const q=PIEZA[san[0]]||'El peón',a=/([a-h][1-8])(=[QRBN])?[+#]?$/.exec(san);
    return q+(san.includes('x')?' toma en ':q==='El peón'?' avanza a ':' va a ')+a[1]+(a[2]?' y corona':'')+(mate?'.'+fin:fin);
  }

  /* ---------- tarjetas con el tablero en pequeño ---------- */
  document.body.insertAdjacentHTML('beforeend','<svg width="0" height="0" style="position:absolute" aria-hidden="true">'+Object.keys(PIECES).map(k=>'<symbol id="ap-'+k+'" viewBox="0 0 45 45">'+PIECES[k].replace(/^[^>]*>|<\/svg>\s*$/g,'')+'</symbol>').join('')+'</svg>');
  let oscuras='';for(let r=0;r<8;r++)for(let f=0;f<8;f++)if((r+f)%2)oscuras+='M'+f+' '+r+'h1v1h-1z';
  function mini(a){
    const g=nuevo(a.F);let u;a.s.slice(0,a.p).forEach(m=>{u=g.move(m);});
    const xy=(f,r)=>a.y==='w'?[f,r]:[7-f,7-r];let p='';
    if(u&&!ESTRUCTURAS)[u.from,u.to].forEach(q=>{const c=xy(FILES.indexOf(q[0]),8-q[1]);p+='<path class="u" d="M'+c[0]+' '+c[1]+'h1v1h-1z"/>';});
    g.board().forEach((fila,r)=>fila.forEach((pz,f)=>{if(!pz||(ESTRUCTURAS&&pz.type!=='p'))return;const c=xy(f,r);p+='<use href="#ap-'+pz.color+pz.type.toUpperCase()+'" x="'+c[0]+'" y="'+c[1]+'" width="1" height="1"/>';}));
    return '<svg class="ap-mini" viewBox="0 0 8 8" aria-hidden="true"><path class="l" d="M0 0h8v8H0z"/><path class="d" d="'+oscuras+'"/>'+p+'</svg>';
  }
  const nivel=a=>(ESTRUCTURAS?'':a.e+' · ')+NIVEL[a.q];
  const arranque=a=>ESTRUCTURAS?(/^[a-h][1-8]/.test(a.e)?a.e:a.e[0].toUpperCase()+a.e.slice(1)):a.s.slice(0,a.p).map((m,i)=>'<span>'+(i%2?'':(i/2+1)+'.')+figurina(m)+'</span>').join(' ');
  function tarjeta(a){
    const v=ESTUDIO.tiene(a.id);
    return '<div class="pt-item"><button class="pt-carta ap-carta" type="button" data-id="'+a.id+'">'+mini(a)
      +'<span class="pt-carta-txt"><b>'+esc(a.n)+'</b><span class="ap-jugadas">'+arranque(a)+'</span><small>'+nivel(a)+'</small></span>'
      +'<span class="pt-carta-ico">'+(a.v?svg(IC.video):'')+(v?'<i class="hecho" title="'+SECCION.estudiada+'">'+svg(IC.bien)+'</i>':'')+'</span></button><button class="pt-fav" type="button" data-id="'+a.id+'">'+svg(IC.cora)+'</button></div>';
  }

  /* ---------- lista ---------- */
  let pestana=SECCION.primera,listaDe=[],abierta=null,yLista=0;
  const TITULO=SECCION.titulo;
  function base(){return TODAS.filter(a=>pestana==='e'?ESTUDIO.tiene(a.id):pestana==='f'?FAV.tiene(a.id):a.t===pestana);}
  const guardadas=n=>plural(n,'guardada','guardadas');
  function pintarLista(){
    const b=base(),q=llano($('pt-busca').value).trim();
    const l=pestana==='f'&&q?b.filter(a=>llano(a.n+' '+a.e+' '+a.g+' '+a.s.slice(0,a.p).join(' ')).includes(q)):b;
    listaDe=l.map(a=>a.id);
    $('pt-titulo').textContent=TITULO[pestana];
    $('pt-buscar').hidden=pestana!=='f'||!b.length;
    $('pt-cuenta').textContent=SECCION.cuenta[pestana]||guardadas(b.length);
    if(pestana==='e')$('pt-cuenta').textContent='Lecciones que ya terminaste: '+b.length+' de '+TODAS.length;
    let g='',h='';
    l.forEach(a=>{
      const n=SECCION.grupo[pestana]?a.g:SECCION.grupo[a.t];
      if(n!==g){g=n;h+='<h2 class="pt-grupo">'+n+'</h2>';}
      h+=tarjeta(a);
    });
    $('pt-rejilla').innerHTML=h||'<p class="pt-vacio">'+(pestana==='e'?SECCION.vacioE:b.length?SECCION.ninguna:SECCION.vacioF)+'</p>';
    pintarCorazones();
  }
  function pintarCorazones(){
    document.querySelectorAll('.pt-fav').forEach(b=>{
      const a=POR[b.dataset.id];if(!a)return;const s=FAV.tiene(a.id),t=b.querySelector('span');
      b.setAttribute('aria-pressed',String(s));b.setAttribute('aria-label',(s?SECCION.quitar:SECCION.poner)+a.n);
      if(t)t.textContent=s?SECCION.guardada:'Guardar';
    });
  }
  function pintarEstudio(){
    if(!abierta)return;const s=ESTUDIO.tiene(abierta.id),b=$('pt-visto');
    b.setAttribute('aria-pressed',String(s));b.querySelector('span').textContent=s?SECCION.estudiada:SECCION.estudiar;
  }
  function irPestana(v){
    pestana=v;$('pt-busca').value='';
    document.querySelectorAll('#tabs .tab').forEach(t=>t.classList.toggle('active',t.dataset.v===v));
    cerrar(true);pintarLista();scrollTo(0,0);
  }

  /* ---------- una apertura: índice de apartados y visor ----------
     En el teléfono son dos pantallas (clase «viendo» = visor); en pantallas anchas se ven a la vez. */
  const ANGOSTA=matchMedia('(max-width:880px) and (max-aspect-ratio:1/1)');
  let partes=[],ap=null,lista=[],k=0,reloj=null,vistos=new Set(),movs=[],esperas=[],viendo=false,eligio=false,yIndice=0,mirada='w';
  const FLECHA=svg('<path d="M9 5l7 7-7 7"/>');
  /* apartados ya terminados: se recuerdan solo en este dispositivo */
  const VISTOS=SECCION.clave+'vistos',MANO=SECCION.clave+'mano';
  function leerVistos(){try{return JSON.parse(localStorage.getItem(VISTOS))||{};}catch(e){return {};}}
  function abrir(id){
    const a=POR[id];if(!a)return;
    if(!abierta){yLista=scrollY;if(!listaDe.includes(id))listaDe=TODAS.filter(x=>x.t===a.t).map(x=>x.id);}
    parar();V.prender(false);V.soltar();abierta=a;partes=apartados(a);vistos=new Set(leerVistos()[id]||[]);state.orient=a.y;yIndice=0;eligio=false;
    $('pt-guardar').dataset.id=id;$('pt-total').textContent=a.n;
    $('ap-hero').innerHTML=mini(a)+'<div><h2>'+esc(a.n)+'</h2><p>'+esc(a.i)+'</p><small>'+(ESTRUCTURAS?arranque(a)+' · ':'')+nivel(a)+'</small></div>';
    PT.video({v:a.v,que:a.n,buscar:SECCION.buscar+a.n+' explicada en español',alVer:parar});
    const i=listaDe.indexOf(id);
    [['previa',i-1,'Anterior'],['proxima',i+1,'Siguiente']].forEach(x=>{const b=document.querySelector('[data-ir='+x[0]+']'),d=POR[listaDe[x[1]]];
      b.hidden=!d;b.dataset.id=d?d.id:'';b.querySelector('b').textContent=d?d.n:'';b.setAttribute('aria-label',x[2]+(d?': '+d.n:''));});
    $('pt-lista').hidden=true;$('pt-partida').hidden=false;document.body.classList.add('en-partida');
    cargar(partes[0]);ver(false);pintarCorazones();pintarEstudio();
    try{localStorage.setItem(SECCION.clave+'ultima',id);}catch(e){}
  }
  function cerrar(sinLista){
    if(!abierta)return false;
    parar();V.prender(false);PT.apagar();limpiar();V.soltar();ponerMano(null);abierta=null;total();$('pt-video').innerHTML='';
    $('pt-partida').hidden=true;$('pt-lista').hidden=false;document.body.classList.remove('en-partida');
    if(!sinLista){pintarLista();scrollTo(0,yLista);}
    return true;
  }
  /* pasa del índice al visor o al revés */
  function ver(si){
    if(viendo&&!si){parar();V.prender(false);}
    if(!viendo&&si)yIndice=scrollY;
    viendo=si;$('pt-partida').classList.toggle('viendo',si);rotuloAtras();
    if(ANGOSTA.matches)scrollTo(0,si?0:yIndice);
    ponerMano(si||!ANGOSTA.matches?$('b-play'):document.querySelector('.ap-fila'));
  }
  const enVisor=()=>viendo&&ANGOSTA.matches;
  function rotuloAtras(){$('pt-atras').querySelector('span').textContent=enVisor()?'Apartados':TITULO[pestana];}
  ANGOSTA.addEventListener&&ANGOSTA.addEventListener('change',()=>{if(abierta)rotuloAtras();});
  function volver(){if(abierta&&enVisor()){ver(false);return true;}return cerrar();}
  function cargar(p){
    ap=p;lista=pasos(abierta,p);mirada=lado(abierta,p);if(ESTRUCTURAS)state.orient=mirada;
    $('ap-rotulo').className='ap-rotulo c-'+p.c;$('ap-rotulo').innerHTML='<small>'+esc(p.r)+'</small><b>'+esc(p.n)+'</b>';
    $('ap-pasos').innerHTML=lista.length>1?lista.map(()=>'<i></i>').join(''):'';
    pintarIndice();ir(0,true);
  }
  function elegir(p){parar();eligio=true;cargar(p);ver(true);fijarAlto();}
  addEventListener('resize',()=>{if(abierta&&viendo)fijarAlto();});
  const REY={f:'wK',w:'wK',c:'bK',b:'bK'},FICHA={m:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M4 12h16M12 4v16"/>',o:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>',f:'<path d="M12 5v14M5 12h14"/>',c:'<path d="M5 12h14"/>'};
  function pintarIndice(){
    let g='',h='';
    partes.forEach((p,i)=>{
      if(p.g!==g){h+=(g?'</div>':'')+'<h3>'+p.g+'</h3><div class="ap-grupo">';g=p.g;}
      const v=vistos.has(p.id);
      h+='<button type="button" class="ap-fila c-'+p.c+'" data-p="'+i+'"'+(p===ap&&(eligio||!ANGOSTA.matches)?' aria-current="true"':'')+'><i>'+(ESTRUCTURAS&&REY[p.c]?'<svg class="rey" viewBox="0 0 45 45"><use href="#ap-'+REY[p.c]+'"/></svg>':FICHA[p.c]?svg(FICHA[p.c]):p.c==='l'?p.i+1:p.c==='x'?'??':'!!')+'</i><span><b>'+esc(p.n)+'</b><small>'+esc(p.s)+'</small></span>'+(v?'<em class="hecho">'+svg(IC.bien)+'<span class="pt-oculto">Terminado</span></em>':FLECHA)+'</button>';
    });
    $('ap-indice').innerHTML=h+'</div>';
  }
  /* los botones ‹ › nunca salen del apartado: al llegar al final se apagan */
  function seguir(d){if(lista[k+d])ir(k+d);}
  function ir(n,sinAnimar,salto){
    const a=abierta;if(!a)return;
    const p=lista[n],antes=state.game.history(),deRama=V.soltar();state.sel=null;
    const mismo=(state.F||'')===p.F;state.F=p.F;
    const paso=mismo&&!deRama&&p.h.length===antes.length+1&&antes.every((m,i)=>m===p.h[i]);
    const atras=mismo&&!deRama&&p.h.length===antes.length-1&&p.h.every((m,i)=>m===antes[i]);
    const quieto=mismo&&p.h.length===antes.length&&antes.every((m,i)=>m===p.h[i]);
    const eraEsqueleto=!deRama&&boardEl.querySelector('.ap-esqueleto'),sera=/^\^/.test(p.d||'');
    PT.apagar();limpiar();k=n;
    if(paso)state.game.move(p.h[p.h.length-1]);
    else if(atras)state.game.undo();
    else if(!quieto){state.game=nuevo(p.F);p.h.forEach(m=>state.game.move(m));}
    const estrella=paso&&p.s==='!!';
    state.sinAnimacion=!(paso||atras)||estrella||V.suelta();
    renderBoard();
    if(!paso&&!atras&&!quieto&&!CALMA.matches&&boardEl.animate)movs.push(boardEl.animate([{opacity:.25,transform:'scale(.985)'},{opacity:1,transform:'none'}],{duration:380,easing:'cubic-bezier(.22,1,.36,1)'}));
    const suena=()=>{if(p.h[p.h.length-1].includes('x'))sndCapture();else sndMove();};
    if(estrella)brillar(suena);else{if(paso)suena();signo(p.s,paso);}
    marcarReyMate();if(state.game.in_checkmate())caeRey(paso);
    /* entre dos ideas del esqueleto nada parpadea; al salir de él, las piezas vuelven poco a poco */
    const sigue=quieto&&eraEsqueleto&&sera;
    if(sigue)esqueleto(false);else if(eraEsqueleto&&!sera)reaparecer(eraEsqueleto);
    dibujar(p.d,estrella?2300:paso?420:180,sigue);
    pintarTexto(p);botones();if(state.freemode)V.pintarRama();
    if(n===lista.length-1&&!salto&&(n>0||sinAnimar!==true))terminado();
  }
  function terminado(){
    if(!vistos.has(ap.id)){
      vistos.add(ap.id);pintarIndice();
      try{const t=leerVistos();t[abierta.id]=[...vistos];localStorage.setItem(VISTOS,JSON.stringify(t));}catch(e){}
    }
    if(partes.every(p=>p.c==='l'||vistos.has(p.id))&&ESTUDIO.poner(abierta.id,true))pintarEstudio();
  }
  function botones(){
    const r=V.rama();
    $('b-ini').disabled=$('b-ant').disabled=!r&&k===0;
    $('b-sig').disabled=r?r.n===r.m.length:k===lista.length-1;
    $('b-fin').disabled=!r&&k===lista.length-1;pintarPlay();
  }

  /* ---------- texto ---------- */
  const SIGNO={'!!':['brillante','Brillante'],'!':['buena','Buena'],'?':['mala','Error'],'??':['grave','Error grave'],'?!':['duda','Dudosa'],'!?':['duda','Interesante']};
  function pintarTexto(p){
    [...$('ap-pasos').children].forEach((e,i)=>e.className=i<k?'ya':i===k?'ya aqui':'');
    const n=p.h.length,san=p.h[n-1],idea='ofc'.includes(ap.c),esJugada=k>0&&!p.nota&&!idea,final=k===lista.length-1,s=SIGNO[p.s];
    $('ap-texto').className='ap-texto c-'+ap.c;
    const cab=esJugada?'<b class="ap-san">'+PT.numero(p.F,n)+figurina(san)+'</b>'+(s?'<em class="s-'+s[0]+'">'+s[1]+'</em>':''):'<b>'+(idea?'Idea '+(k+1):p.nota?'Recuerda':'Inicio')+'</b>';
    const sola=!p.t;let i=0; /* sin explicación el recuadro queda en blanco (solo avisa el final); lo que ya muestra el tablero se dice al lector de pantalla */
    $('ap-dicho').innerHTML='<div class="ap-cab-t">'+(sola?'':cab)+(final?'<strong>'+svg(IC.bien)+ap.fin+'</strong>':sola?'':'<small>'+(k+1)+' de '+lista.length+'</small>')+'</div>'+(sola?'<p class="pt-oculto">'+esc(decir(san))+'</p>':'<p>'+esc(p.t).split(' ').map(w=>'<span style="--i:'+(i++)+'">'+w+'</span>').join(' ')+'</p>');
    $('pt-partida').classList.toggle('acabo',final);
  }
  /* reserva el alto del texto más largo del apartado: así los controles no se mueven bajo el dedo */
  function fijarAlto(){
    const c=$('ap-texto'),ya=k;let alto=0;c.style.minHeight='';
    lista.forEach((p,i)=>{k=i;pintarTexto(p);alto=Math.max(alto,c.offsetHeight);});
    k=ya;pintarTexto(lista[k]);if(alto)c.style.minHeight=alto+'px';
  }

  /* ---------- animaciones de la explicación ---------- */
  const NS='http://www.w3.org/2000/svg',centro=q=>{const l=lugar(q);return [l[0]/12.5+.5,l[1]/12.5+.5];};
  function limpiar(){
    esperas.forEach(clearTimeout);esperas=[];movs.forEach(m=>{try{m.cancel();}catch(e){}});movs=[];
    boardEl.querySelectorAll('.ap-capa').forEach(e=>e.remove());
    boardEl.querySelectorAll('.ap-fuera').forEach(e=>e.classList.remove('ap-fuera'));
  }
  const luego=(ms,f)=>{if(CALMA.matches)f();else esperas.push(setTimeout(f,ms));};
  function anima(e,cuadros,op){if(!CALMA.matches&&e.animate)movs.push(e.animate(cuadros,op));}
  function dibujar(d,demora,seguido){
    if(!d)return;
    const l=d.split(/\s+/),dib=document.createElementNS(NS,'svg');
    dib.setAttribute('viewBox','0 0 8 8');dib.setAttribute('class','ap-capa ap-dibujo');dib.setAttribute('aria-hidden','true');boardEl.appendChild(dib);
    l.forEach((x,i)=>luego(demora+(i&&l[0]==='^'&&!seguido?1500:0)+i*430,()=>{
      const menos=x[0]==='-';if(menos)x=x.slice(1);const cl=menos===(mirada===abierta.y)?'rival':'mia'; /* verde, el bando desde el que se mira */
      if(x==='^'){if(!seguido)esqueleto(true);}
      else if(x[0]==='*'||x[0]==='!')casilla(x.slice(1),x[0]==='!'?'floja':'buena');
      else if(x[0]==='>')camino(dib,x.slice(1).match(/../g),cl);
      else flecha(dib,x.replace('~',''),cl,x[0]==='~');
    }));
  }
  function casilla(q,cl){
    const l=lugar(q),e=capa('ap-capa ap-casilla '+cl,l[0],l[1]);boardEl.appendChild(e);
    anima(e,[{opacity:0,transform:'scale(1.9)'},{opacity:1,transform:'scale(.88)',offset:.6},{opacity:1,transform:'scale(1)'}],{duration:460,easing:'cubic-bezier(.3,1.4,.5,1)'});
  }
  /* solo los peones: las piezas se apagan y aparecen las cadenas (cada peón unido al que protege) */
  function esqueleto(animar){
    const s=document.createElementNS(NS,'svg'),P=[],g=state.game,an=animar&&!CALMA.matches;let j=0;
    s.setAttribute('viewBox','0 0 8 8');s.setAttribute('class','ap-capa ap-esqueleto');s.setAttribute('aria-hidden','true');boardEl.appendChild(s);
    boardEl.querySelectorAll('.sq').forEach(e=>{
      const z=g.get(e.dataset.sq),pz=e.querySelector('.pc');if(!z)return;
      if(z.type==='p')P.push([e.dataset.sq,z.color,pz]);
      else if(pz){pz.classList.add('ap-fuera');if(an)anima(pz,[{opacity:1,transform:'none'},{opacity:.09,transform:'scale(.86)'}],{duration:900,delay:35*j++,easing:'cubic-bezier(.4,0,.3,1)',fill:'backwards'});}
    });
    P.sort((a,b)=>centro(a[0])[0]-centro(b[0])[0]);
    P.forEach((p,i)=>{
      const c=centro(p[0]),cl=p[1]===mirada?'mia':'rival',r=document.createElementNS(NS,'rect');
      r.setAttribute('x',c[0]-.46);r.setAttribute('y',c[1]-.46);r.setAttribute('width',.92);r.setAttribute('height',.92);r.setAttribute('rx',.2);r.setAttribute('class',cl);s.appendChild(r);
      const t=760+i*55;if(an){r.style.transformBox='fill-box';r.style.transformOrigin='center';anima(r,[{opacity:0,transform:'scale(1.6)'},{opacity:1,transform:'none'}],{duration:340,delay:t,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'});if(p[2])anima(p[2],[{transform:'none'},{transform:'scale(1.16)',offset:.45},{transform:'none'}],{duration:380,delay:t});}
      const f=FILES.indexOf(p[0][0]),n=+p[0][1]+(p[1]==='w'?1:-1);
      [f-1,f+1].forEach(x=>{
        const q=(FILES[x]||'-')+n;if(!P.some(o=>o[0]===q&&o[1]===p[1]))return;
        const d=centro(q),l=document.createElementNS(NS,'path');l.setAttribute('d','M'+c+'L'+d);l.setAttribute('class','l '+cl);l.setAttribute('pathLength',1);l.setAttribute('stroke-dasharray','1 1');s.appendChild(l);
        if(an)anima(l,[{strokeDashoffset:1.02},{strokeDashoffset:0}],{duration:420,delay:t+180,easing:'cubic-bezier(.45,0,.2,1)',fill:'backwards'});
      });
    });
  }
  /* al dejar el esqueleto: las piezas reaparecen poco a poco mientras las cadenas se borran */
  function reaparecer(viejo){
    if(CALMA.matches||!boardEl.animate)return;
    let j=0;
    boardEl.querySelectorAll('.sq').forEach(e=>{
      const z=state.game.get(e.dataset.sq),pz=e.querySelector('.pc');
      if(z&&pz&&z.type!=='p')anima(pz,[{opacity:.09,transform:'scale(.86)'},{opacity:1,transform:'none'}],{duration:800,delay:30*j++,easing:'cubic-bezier(.3,0,.2,1)',fill:'backwards'});
    });
    if(viejo.isConnected)return;
    boardEl.appendChild(viejo);viejo.classList.remove('ap-esqueleto');viejo.classList.add('ap-esqueleto-va');
    const a=viejo.animate([{opacity:1},{opacity:0}],{duration:520,easing:'ease-out',fill:'forwards'});a.onfinish=()=>viejo.remove();movs.push(a);
  }
  function trazo(dib,puntos,cl,opc){
    const g=document.createElementNS(NS,'g');g.setAttribute('class',cl);
    const p=puntos.map(centro),n=p.length,a=p[n-2],b=p[n-1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/L,uy=(b[1]-a[1])/L;
    const fin=[b[0]-ux*.34,b[1]-uy*.34],ini=[p[0][0]+(p[1][0]-p[0][0])*.32/Math.hypot(p[1][0]-p[0][0],p[1][1]-p[0][1]),p[0][1]+(p[1][1]-p[0][1])*.32/Math.hypot(p[1][0]-p[0][0],p[1][1]-p[0][1])];
    const d='M'+[ini].concat(p.slice(1,-1),[fin]).map(z=>z[0].toFixed(3)+' '+z[1].toFixed(3)).join('L');
    const w=.3,t=.4,pt=(s,q)=>(fin[0]+ux*s-uy*q).toFixed(3)+' '+(fin[1]+uy*s+ux*q).toFixed(3);
    g.innerHTML='<path class="t'+(opc?' punteada':'')+'" d="'+d+'"'+(opc?'':' pathLength="1" stroke-dasharray="1 1"')+'/><path class="p" d="M'+pt(-.06,-w)+'L'+pt(t-.06,0)+'L'+pt(-.06,w)+'z"/>';
    dib.appendChild(g);
    const dur=Math.min(700,260+n*90+L*45);
    if(opc)anima(g,[{opacity:0},{opacity:1}],{duration:420});
    else anima(g.firstChild,[{strokeDashoffset:1},{strokeDashoffset:0}],{duration:dur,easing:'cubic-bezier(.4,0,.2,1)'});
    anima(g.lastChild,[{opacity:0},{opacity:0,offset:.8},{opacity:1}],{duration:dur});
    return dur;
  }
  function flecha(dib,x,cl,atraves){trazo(dib,[x.slice(0,2),x.slice(2,4)],cl,atraves);}
  /* la pieza recorre el camino, dos veces, y queda su silueta en la casilla de llegada */
  function camino(dib,q,cl){
    const de=x=>{const o=cellOf(x);return o&&o.querySelector('.pc');},pz=de(q[0])||de(q[q.length-1]); /* si ya hizo el recorrido, está al final */trazo(dib,q,cl,true);
    if(!pz)return;
    const A=lugar(q[0]),Z=lugar(q[q.length-1]),W=boardEl.clientWidth/100;
    const huella=capa('ap-capa ap-huella',Z[0],Z[1],pz.innerHTML);boardEl.appendChild(huella);
    if(CALMA.matches||!pz.animate)return;
    const f=capa('ap-capa ap-fantasma',A[0],A[1],pz.innerHTML);boardEl.appendChild(f);
    const n=q.length-1,cu=[{transform:'translate(0,0) scale(1)',opacity:0,offset:0},{transform:'translate(0,0) scale(1.12)',opacity:.95,offset:.1}];
    for(let i=1;i<=n;i++){
      const a=lugar(q[i-1]),b=lugar(q[i]),t0=.1+(i-1)*.74/n,t1=.1+i*.74/n,m=(a,b)=>(a+b)/2,tr=(x,y,s)=>'translate('+(x-A[0])*W+'px,'+(y-A[1])*W+'px) scale('+s+')';
      cu.push({transform:tr(m(a[0],b[0]),m(a[1],b[1])-2.5,1.24),opacity:.95,offset:t0+(t1-t0)*.45},{transform:tr(b[0],b[1],1.08),opacity:.95,offset:t0+(t1-t0)*.8},{transform:tr(b[0],b[1],1.08),opacity:.95,offset:t1});
    }
    cu.push({transform:cu[cu.length-1].transform,opacity:0,offset:1});
    const dur=900+n*620;
    anima(f,cu,{duration:dur,iterations:2,easing:'ease-in-out',fill:'both'});
    anima(huella,[{opacity:0},{opacity:0,offset:.75},{opacity:.5}],{duration:dur});
  }
  /* sello del signo sobre la casilla; en el error grave el tablero tiembla */
  function signo(s,recien){
    if(!s)return;
    if(s==='!!'){marcarClave(true);return;}
    const u=ultima(),l=lugar(u.to),mal=s==='?'||s==='??';
    const c=capa('ap-capa ap-tinte '+SIGNO[s][0],l[0],l[1]),e=capa('ap-capa ap-signo '+SIGNO[s][0],Math.min(l[0]+8.8,92.4),Math.max(l[1]-3,.4),s);
    boardEl.append(c,e);if(!recien)return;
    anima(e,[{opacity:0,transform:'scale(0) rotate(-30deg)'},{opacity:0,transform:'scale(0) rotate(-30deg)',offset:.35},{opacity:1,transform:'scale(1.7) rotate(6deg)',offset:.7},{opacity:1,transform:'none'}],{duration:760,easing:'cubic-bezier(.3,1.2,.5,1)'});
    if(!mal)return;
    luego(260,()=>{
      if(s==='??')anima(boardEl,[0,-6,6,-5,4,-2,0].map(x=>({transform:'translateX('+x+'px)'})),{duration:420});
      if(soundOn){beep(196,.28,.05,'triangle');if(s==='??')setTimeout(()=>beep(139,.4,.06,'triangle'),130);}
    });
  }
  function caeRey(recien){
    if(!recien)return;const t=state.game.turn();
    const c=[...boardEl.querySelectorAll('.sq')].find(e=>{const p=state.game.get(e.dataset.sq);return p&&p.type==='k'&&p.color===t;}),r=c&&c.querySelector('.pc');
    if(r)anima(r,[{transform:'rotate(0)'},{transform:'rotate(0)',offset:.3},{transform:'rotate(82deg)',offset:.75},{transform:'rotate(74deg)',offset:.87},{transform:'rotate(80deg)'}],{duration:1100,easing:'ease-in',fill:'forwards'});
  }

  /* ---------- reproducir el apartado: se detiene al acabarlo ---------- */
  function parar(){clearTimeout(reloj);reloj=null;pintarPlay();}
  const pintarPlay=()=>PT.pintarPlay(!!reloj,!!abierta&&lista.length>1&&k===lista.length-1);
  function duracion(p){
    const n=p.d?p.d.split(/\s+/).length:0;
    return (p.t?1950+p.t.length*47:1500)+n*430+(p.d.includes('>')?1500:0)+(p.d[0]==='^'?900:0)+(p.s==='!!'?1600:0);
  }
  function tocar(){
    manoLista();
    if(reloj){parar();return;}
    if(V.rama())ir(k,true);
    if(!lista[k+1]){if(lista.length>1)ir(0,true);return;} /* Repetir: vuelve al principio y espera a ▶ */
    (function sigue(primera){reloj=setTimeout(()=>{
      if(!abierta)return;
      ir(k+1);if(lista[k+1])sigue();else parar();
    },primera?900:duracion(lista[k]));})(k===0);
    pintarPlay();
  }

  /* ---------- la primera vez, una mano enseña qué tocar: un apartado y luego ▶ ---------- */
  function manoLista(){ponerMano(null);try{localStorage.setItem(MANO,'1');}catch(e){}}
  function ponerMano(donde){
    const ya=document.querySelector('.ap-mano');if(ya)ya.remove();
    let v='1';try{v=localStorage.getItem(MANO);}catch(e){}
    if(v==='1'||!donde)return;
    const m=document.createElement('span');m.className='ap-mano';m.setAttribute('aria-hidden','true');
    m.innerHTML='<i></i><svg viewBox="0 0 48 48"><path d="M19 27V11.500a3.500 3.500 0 0 1 7 0V22l9.500 2.200a5 5 0 0 1 3.800 5.600l-1.300 8.400A6 6 0 0 1 32 43.500h-7.500a7 7 0 0 1-5.400-2.600l-7.600-9.300a3.300 3.300 0 0 1 4.900-4.400z"/></svg>';
    donde.appendChild(m);
  }

  /* ---------- toques ---------- */
  const V=PT.visor({sonido:'aa_partidas_sonido',abierto:()=>!!abierta,F:()=>state.F||'',nuevo:nuevo,hechas:()=>lista[k].h,proxima:()=>{const s=lista[k+1];return s&&s.h.length===lista[k].h.length+1?s.h[s.h.length-1]:null;},
    seguir:d=>{manoLista();seguir(d);},reponer:()=>ir(k,true),pintar:()=>{limpiar();botones();},tocar:tocar,parar:parar});
  document.querySelectorAll('#tabs .tab').forEach(t=>{t.onclick=()=>irPestana(t.dataset.v);});
  $('pt-busca').addEventListener('input',pintarLista);
  document.addEventListener('click',e=>{const b=e.target.closest('.pt-fav');if(!b)return;FAV.poner(b.dataset.id,!FAV.tiene(b.dataset.id));pintarCorazones();if(pestana==='f'&&!abierta)$('pt-cuenta').textContent=guardadas(base().length);});
  $('pt-rejilla').addEventListener('click',e=>{const c=e.target.closest('.pt-carta');if(c){abrir(c.dataset.id);scrollTo(0,0);}});
  $('ap-indice').addEventListener('click',e=>{const b=e.target.closest('.ap-fila');if(b)elegir(partes[+b.dataset.p]);});
  $('ap-ver').onclick=()=>ver(false);
  document.querySelectorAll('[data-ir]').forEach(b=>{b.onclick=()=>{if(b.dataset.id){abrir(b.dataset.id);scrollTo(0,0);}};});
  $('pt-atras').onclick=volver;
  $('pt-visto').onclick=()=>{ESTUDIO.poner(abierta.id,!ESTUDIO.tiene(abierta.id));pintarEstudio();};
  $('b-ini').onclick=()=>{parar();ir(0,true);};
  $('b-fin').onclick=()=>{parar();ir(lista.length-1,true,true);};
  $('b-flip').onclick=()=>{state.orient=state.orient==='w'?'b':'w';if(V.rama()){state.sinAnimacion=true;limpiar();renderBoard();marcarReyMate();}else ir(k,true);};
  window.addEventListener('storage',e=>{if(!e.key||e.key===CLAVE||e.key===CLAVE_FAV){if(abierta){pintarEstudio();pintarCorazones();}else pintarLista();}});

  function total(){$('pt-total').textContent=TODAS.length+' '+SECCION.total;}
  total();pintarLista();
  /* se llama después de cargar pc-sistema.js, que define el botón Atrás de Android */
  window.aperturasListas=function(){
    PT.atras(()=>{
      if(volver())return true;
      if(pestana!==SECCION.primera){irPestana(SECCION.primera);return true;}
      return false;
    });
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!e.defaultPrevented)volver();});
  };
  window.apAbrir=function(id,c,l){const a=POR[id];if(!a)return false;irPestana(a.t);abrir(id);if(c)elegir(partes.find(p=>p.id===(c==='l'?'l'+(l||0):c)));return true;};
  window.apIr=n=>{parar();ir(n,true);}; /* para las pruebas */
})();
