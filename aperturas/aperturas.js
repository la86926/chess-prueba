/* Chess de L · Aperturas: lista, lección por capítulos y otras líneas.
   Cada capítulo es una lista de pasos {h jugadas ya hechas, t texto, d señales, s signo}; las señales se explican en aperturas-datos.js.
   El tablero, Stockfish, la animación «!!» y el video están en pt-comun.js.
   Lo estudiado se guarda en aa_aperturas_v1 y lo favorito en aa_aperturas_favoritas_v1 (ver aa-datos.js); viajan con Mi ID. */
'use strict';
(function(){
  const CLAVE='aa_aperturas_v1',CLAVE_FAV='aa_aperturas_favoritas_v1',TODAS=window.APERTURAS,POR={};
  const {esc,svg,IC,CALMA,lugar,capa,ultima,llano,brillar,marcarClave}=PT;
  const ESTUDIO=PT.guardado(CLAVE),FAV=PT.guardado(CLAVE_FAV);
  const CAPS=[['m','Línea principal'],['o','Objetivo'],['f','Fuertes'],['c','Débiles'],['x','Error'],['k','Truco'],['l','Líneas']];
  const NIVEL=['','Para empezar','Intermedia','Avanzada'];
  const partir=t=>t.trim().split(/\s+/);
  /* «jugada | texto | señales» por renglón; el signo (!, !!, ?, ??, ?!) va pegado a la jugada */
  function leerJugadas(txt,previas){
    const h=previas.slice();
    return txt.split('\n').map(r=>{
      const c=r.split('|').map(x=>x.trim()),m=/^(.*?)(!!|\?\?|\?!|!\?|!|\?)?$/.exec(c[0]);
      h.push(m[1]);return {h:h.slice(),t:c[1]||'',d:c[2]||'',s:m[2]||''};
    });
  }
  TODAS.forEach(a=>{POR[a.id]=a;a.jug=leerJugadas(a.m,[]);a.s=a.jug[a.jug.length-1].h;});

  /* ---------- capítulos ---------- */
  function pasos(a,cap,linea){
    if(cap==='m')return [{h:[],t:a.i,d:''}].concat(a.jug);
    if(cap==='x'||cap==='k'){
      const e=a[cap],pre=partir(e.a),l=[{h:pre,t:e.i,d:'',n:e.n}].concat(leerJugadas(e.m,pre));
      if(e.z)l.push({h:l[l.length-1].h,t:e.z,d:'',fin:true});
      return l;
    }
    if(cap==='l'){
      if(linea===null)return [{h:a.s,t:'',d:'',lista:true}];
      const j=partir(a.l[linea][1]);let c=0;while(c<j.length-1&&j[c]===a.s[c])c++;
      const l=[{h:j.slice(0,c),t:c?'Hasta aquí es igual a la línea principal.':'Se aparta desde la primera jugada.',d:'',n:a.l[linea][0]}];
      for(let i=c;i<j.length;i++)l.push({h:j.slice(0,i+1),t:i===j.length-1?a.l[linea][2]:'',d:''});
      return l;
    }
    return a[cap].map(x=>({h:x[2]===undefined?a.s:a.s.slice(0,x[2]),t:x[0],d:x[1]||''}));
  }
  const PIEZA={N:'El caballo',B:'El alfil',R:'La torre',Q:'La dama',K:'El rey'};
  /* lo que se dice cuando la jugada no trae explicación */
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
    const g=new Chess();let u;a.s.slice(0,a.p).forEach(m=>{u=g.move(m);});
    const xy=(f,r)=>a.t==='w'?[f,r]:[7-f,7-r];let p='';
    [u.from,u.to].forEach(q=>{const c=xy(FILES.indexOf(q[0]),8-q[1]);p+='<path class="u" d="M'+c[0]+' '+c[1]+'h1v1h-1z"/>';});
    g.board().forEach((fila,r)=>fila.forEach((pz,f)=>{if(!pz)return;const c=xy(f,r);p+='<use href="#ap-'+pz.color+pz.type.toUpperCase()+'" x="'+c[0]+'" y="'+c[1]+'" width="1" height="1"/>';}));
    return '<svg class="ap-mini" viewBox="0 0 8 8" aria-hidden="true"><path class="l" d="M0 0h8v8H0z"/><path class="d" d="'+oscuras+'"/>'+p+'</svg>';
  }
  const arranque=a=>a.s.slice(0,a.p).map((m,i)=>'<span>'+(i%2?'':(i/2+1)+'.')+figurina(m)+'</span>').join(' ');
  function tarjeta(a){
    const v=ESTUDIO.tiene(a.id);
    return '<div class="pt-item"><button class="pt-carta ap-carta" type="button" data-id="'+a.id+'">'+mini(a)
      +'<span class="pt-carta-txt"><b>'+esc(a.n)+'</b><span class="ap-jugadas">'+arranque(a)+'</span><small>'+a.e+' · '+NIVEL[a.q]+'</small></span>'
      +'<span class="pt-carta-ico">'+(a.v?svg(IC.video):'')+(v?'<i class="hecho" title="Estudiada">'+svg(IC.bien)+'</i>':'')+'</span></button><button class="pt-fav" type="button" data-id="'+a.id+'">'+svg(IC.cora)+'</button></div>';
  }

  /* ---------- lista ---------- */
  let pestana='w',listaDe=[],abierta=null,yLista=0;
  const TITULO={w:'Aperturas',b:'Defensas',e:'Estudiadas',f:'Favoritas'};
  const contar=(n,u,v)=>n+' '+(n===1?u:v);
  function base(){return TODAS.filter(a=>pestana==='e'?ESTUDIO.tiene(a.id):pestana==='f'?FAV.tiene(a.id):a.t===pestana);}
  function pintarLista(){
    const b=base(),q=llano($('pt-busca').value).trim();
    const l=pestana==='f'&&q?b.filter(a=>llano(a.n+' '+a.e+' '+a.g+' '+a.s.slice(0,a.p).join(' ')).includes(q)):b;
    listaDe=l.map(a=>a.id);
    $('pt-titulo').textContent=TITULO[pestana];
    $('pt-buscar').hidden=pestana!=='f'||!b.length;
    $('pt-cuenta').textContent=pestana==='w'?'Las blancas eligen el plan':pestana==='b'?'Las negras responden':contar(b.length,'guardada','guardadas');
    if(pestana==='e')$('pt-cuenta').textContent='Lecciones que ya terminaste: '+b.length+' de '+TODAS.length;
    let g='',h='';
    l.forEach(a=>{
      const n=pestana==='w'||pestana==='b'?a.g:a.t==='w'?'Aperturas':'Defensas';
      if(n!==g){g=n;h+='<h2 class="pt-grupo">'+n+'</h2>';}
      h+=tarjeta(a);
    });
    $('pt-rejilla').innerHTML=h||'<p class="pt-vacio">'+(pestana==='e'?'Cuando termines una lección, aparecerá aquí con un visto. Así sabes cuáles te faltan.':b.length?'Ninguna favorita coincide.':'Toca el corazón de una apertura o defensa para guardarla aquí.')+'</p>';
    pintarCorazones();
  }
  function pintarCorazones(){
    document.querySelectorAll('.pt-fav').forEach(b=>{
      const a=POR[b.dataset.id];if(!a)return;const s=FAV.tiene(a.id),t=b.querySelector('span');
      b.setAttribute('aria-pressed',String(s));b.setAttribute('aria-label',(s?'Quitar de favoritas: ':'Guardar en favoritas: ')+a.n);
      if(t)t.textContent=s?'Guardada':'Guardar';
    });
  }
  function pintarEstudio(){
    if(!abierta)return;const s=ESTUDIO.tiene(abierta.id),b=$('pt-visto');
    b.setAttribute('aria-pressed',String(s));b.querySelector('span').textContent=s?'Estudiada':'Marcar como estudiada';
  }
  function irPestana(v){
    pestana=v;$('pt-busca').value='';
    document.querySelectorAll('#tabs .tab').forEach(t=>t.classList.toggle('active',t.dataset.v===v));
    cerrar(true);pintarLista();scrollTo(0,0);
  }

  /* ---------- lección ---------- */
  let cap='m',linea=null,lista=[],k=0,reloj=null,vistos=new Set(),movs=[],esperas=[];
  function abrir(id){
    const a=POR[id];if(!a)return;
    if(!abierta){yLista=scrollY;if(!listaDe.includes(id))listaDe=TODAS.filter(x=>x.t===a.t).map(x=>x.id);}
    parar();V.prender(false);V.soltar();abierta=a;vistos=new Set();state.orient=a.t;
    $('pt-guardar').dataset.id=id;$('ap-nombre').textContent=$('pt-total').textContent=a.n;pintarCorazones();pintarEstudio();
    PT.video({v:a.v,que:a.n,buscar:'ajedrez '+a.n+' explicada en español',alVer:parar});
    $('pt-lista').hidden=true;$('pt-partida').hidden=false;document.body.classList.add('en-partida');
    capitulo('m');scrollTo(0,0);ponerMano();
    try{localStorage.setItem('aa_aperturas_ultima',id);}catch(e){}
  }
  function cerrar(sinLista){
    if(!abierta)return false;
    parar();V.prender(false);PT.apagar();limpiar();V.soltar();quitarMano();abierta=null;total();$('pt-video').innerHTML='';
    $('pt-partida').hidden=true;$('pt-lista').hidden=false;document.body.classList.remove('en-partida');
    if(!sinLista){pintarLista();scrollTo(0,yLista);}
    return true;
  }
  function capitulo(c,l,alFinal){
    cap=c;linea=l===undefined?null:l;lista=pasos(abierta,cap,linea);pintarCaps();pintarVecinas();
    $('ap-pasos').innerHTML=lista.length>1?lista.map(()=>'<i></i>').join(''):'';
    ir(alFinal?lista.length-1:0,true);
  }
  function pintarCaps(){
    $('ap-caps').innerHTML=CAPS.map(c=>'<button type="button" data-c="'+c[0]+'" class="c-'+c[0]+'" aria-pressed="'+(c[0]===cap)+'">'+(vistos.has(c[0])?svg(IC.bien):'')+c[1]+'</button>').join('');
    centrar($('ap-caps'));
    /* dentro de una línea, una segunda tira dice cuál se ve y cuáles hay */
    const t=$('ap-tira');t.hidden=!enLinea();$('pt-partida').classList.toggle('en-linea',enLinea());
    t.innerHTML=enLinea()?abierta.l.map((l,i)=>'<button type="button" data-l="'+i+'" aria-pressed="'+(i===linea)+'">'+'<i>'+(vistos.has('l'+i)?svg(IC.bien):i+1)+'</i>'+esc(l[0])+'</button>').join(''):'';
    centrar(t);
  }
  const enLinea=()=>cap==='l'&&linea!==null;
  function centrar(z){
    const b=z.querySelector('[aria-pressed=true]');
    if(b&&z.scrollWidth>z.clientWidth)z.scrollTo({left:b.offsetLeft-z.offsetLeft-(z.clientWidth-b.offsetWidth)/2,behavior:CALMA.matches?'auto':'smooth'});
  }
  /* «anterior» y «siguiente» dicen a dónde llevan: en el apartado Líneas, a otra línea; en lo demás, a otra apertura */
  const corto=a=>a.n.replace(/^(Apertura|Sistema|Defensa( de los)?) /,'');
  function pintarVecinas(){
    const enL=cap==='l',i=listaDe.indexOf(abierta.id);
    [['previa',-1,'Anterior','Línea anterior'],['proxima',1,'Siguiente','Siguiente línea']].forEach(x=>{
      const b=document.querySelector('[data-ir='+x[0]+']'),n=enL?(linea===null?(x[1]>0?0:-1):linea+x[1]):i+x[1],d=enL?abierta.l[n]:POR[listaDe[n]];
      b.disabled=!d;b.dataset.id=d&&!enL?d.id:'';b.dataset.l=d&&enL?n:'';
      b.querySelector('small').textContent=enL?x[3]:x[2];b.querySelector('b').textContent=d?(enL?d[0]:corto(d)):'—';
      b.setAttribute('aria-label',(enL?x[3]:x[2])+(d?': '+(enL?d[0]:d.n):''));
    });
    $('pt-atras').querySelector('span').textContent=enLinea()?'Todas las líneas':TITULO[pestana];
  }
  /* capítulo que sigue o antecede; una línea termina en sí misma: la siguiente la elige la persona */
  function contiguo(d){
    if(enLinea())return d<0?['l']:null;
    if(cap==='l'&&d>0)return null;
    const i=CAPS.findIndex(c=>c[0]===cap)+d;return CAPS[i]?[CAPS[i][0]]:null;
  }
  function seguir(d){
    if(lista[k+d]){ir(k+d);return;}
    const c=contiguo(d);if(c)capitulo(c[0],c[1],d<0);
  }
  function ir(n,sinAnimar){
    const a=abierta;if(!a)return;
    const p=lista[n],antes=state.game.history(),deRama=V.soltar();state.sel=null;
    const paso=!deRama&&p.h.length===antes.length+1&&antes.every((m,i)=>m===p.h[i]);
    const atras=!deRama&&p.h.length===antes.length-1&&p.h.every((m,i)=>m===antes[i]);
    const quieto=p.h.length===antes.length&&antes.every((m,i)=>m===p.h[i]);
    PT.apagar();limpiar();k=n;
    if(paso)state.game.move(p.h[p.h.length-1]);
    else if(atras)state.game.undo();
    else if(!quieto){state.game=new Chess();p.h.forEach(m=>state.game.move(m));}
    const estrella=paso&&p.s==='!!';
    state.sinAnimacion=!(paso||atras)||estrella||V.suelta();
    renderBoard();
    if(!paso&&!atras&&!quieto&&!CALMA.matches&&boardEl.animate)movs.push(boardEl.animate([{opacity:.25,transform:'scale(.985)'},{opacity:1,transform:'none'}],{duration:380,easing:'cubic-bezier(.22,1,.36,1)'}));
    const suena=()=>{if(p.h[p.h.length-1].includes('x'))sndCapture();else sndMove();};
    if(estrella)brillar(suena);else{if(paso)suena();signo(p.s,paso);}
    marcarReyMate();if(state.game.in_checkmate())caeRey(paso);
    dibujar(p.d,estrella?2300:paso?420:180);
    pintarTexto(p);botones();if(state.freemode)V.pintarRama();
    if(n===lista.length-1&&!p.lista)terminado();
  }
  function terminado(){
    const c=enLinea()?'l'+linea:cap;if(!vistos.has(c)){vistos.add(c);pintarCaps();}
    if(CAPS.every(c=>c[0]==='l'||vistos.has(c[0]))&&ESTUDIO.poner(abierta.id,true))pintarEstudio();
  }
  function botones(){
    const r=V.rama();
    $('b-ini').disabled=!r&&k===0;$('b-ant').disabled=!r&&k===0&&!contiguo(-1);
    $('b-sig').disabled=r?r.n===r.m.length:k===lista.length-1&&!contiguo(1);
  }

  /* ---------- texto ---------- */
  const SIGNO={'!!':['brillante','Brillante'],'!':['buena','Buena'],'?':['mala','Error'],'??':['grave','Error grave'],'?!':['duda','Dudosa'],'!?':['duda','Interesante']};
  function pintarTexto(p){
    [...$('ap-pasos').children].forEach((e,i)=>e.className=i<k?'ya':i===k?'ya aqui':'');
    const c=$('ap-dicho'),n=p.h.length,san=p.h[n-1],esJugada=k>0&&!p.fin&&'mxkl'.includes(cap);
    $('ap-texto').className='ap-texto c-'+cap;
    if(p.lista){
      c.innerHTML='<div class="ap-lineas">'+abierta.l.map((l,i)=>'<button type="button" data-l="'+i+'"><b>'+esc(l[0])+'</b><small>'+esc(l[2])+'</small>'+svg('<path d="M9 5l7 7-7 7"/>')+'</button>').join('')+'</div>';return;
    }
    const s=SIGNO[p.s],nombre=lista[0].n,cab=esJugada?'<b class="ap-san">'+Math.ceil(n/2)+(n%2?'. ':'… ')+figurina(san)+'</b>'+(s?'<em class="s-'+s[0]+'">'+s[1]+'</em>':''):'<b>'+esc(p.fin?nombre:p.n||('ofc'.includes(cap)?{o:'Objetivo',f:'Punto fuerte',c:'Punto débil'}[cap]+' '+(k+1):abierta.n))+'</b>';
    const t=p.t||decir(san);let i=0;
    c.innerHTML='<div class="ap-cab-t">'+cab+(enLinea()?'<small>Línea '+(linea+1)+' de '+abierta.l.length+'</small>':esJugada&&nombre?'<small>'+esc(nombre)+'</small>':'')+'</div><p'+(p.t?'':' class="simple"')+'>'+esc(t).split(' ').map(w=>'<span style="--i:'+(i++)+'">'+w+'</span>').join(' ')+'</p>'+(enLinea()&&k===lista.length-1?finDeLinea():'');
  }
  function finDeLinea(){
    const s=abierta.l[linea+1],boton=(d,t)=>'<button type="button" '+d+'>'+t+svg('<path d="M9 5l7 7-7 7"/>')+'</button>';
    return '<div class="ap-fin">'+(s?boton('data-l="'+(linea+1)+'"','<span>Siguiente línea: <b>'+esc(s[0])+'</b></span>'):boton('data-todas','<span>Última línea. <b>Ver todas</b></span>'))+'</div>';
  }

  /* ---------- animaciones de la explicación ---------- */
  const NS='http://www.w3.org/2000/svg',centro=q=>{const l=lugar(q);return [l[0]/12.5+.5,l[1]/12.5+.5];};
  function limpiar(){
    esperas.forEach(clearTimeout);esperas=[];movs.forEach(m=>{try{m.cancel();}catch(e){}});movs=[];
    boardEl.querySelectorAll('.ap-capa').forEach(e=>e.remove());
  }
  const luego=(ms,f)=>{if(CALMA.matches)f();else esperas.push(setTimeout(f,ms));};
  function anima(e,cuadros,op){if(!CALMA.matches&&e.animate)movs.push(e.animate(cuadros,op));}
  function dibujar(d,demora){
    if(!d)return;
    const l=d.split(/\s+/),dib=document.createElementNS(NS,'svg');
    dib.setAttribute('viewBox','0 0 8 8');dib.setAttribute('class','ap-capa ap-dibujo');dib.setAttribute('aria-hidden','true');boardEl.appendChild(dib);
    l.forEach((x,i)=>luego(demora+i*430,()=>{
      const rival=x[0]==='-';if(rival)x=x.slice(1);const cl=rival?'rival':'mia';
      if(x[0]==='*'||x[0]==='!')casilla(x.slice(1),x[0]==='!'?'floja':'buena');
      else if(x[0]==='>')camino(dib,x.slice(1).match(/../g),cl);
      else flecha(dib,x.replace('~',''),cl,x[0]==='~');
    }));
  }
  function casilla(q,cl){
    const l=lugar(q),e=capa('ap-capa ap-casilla '+cl,l[0],l[1]);boardEl.appendChild(e);
    anima(e,[{opacity:0,transform:'scale(1.9)'},{opacity:1,transform:'scale(.88)',offset:.6},{opacity:1,transform:'scale(1)'}],{duration:460,easing:'cubic-bezier(.3,1.4,.5,1)'});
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

  /* ---------- reproducir la lección, capítulo tras capítulo ---------- */
  function parar(){clearTimeout(reloj);reloj=null;$('b-play').classList.remove('on');$('b-play').setAttribute('aria-label','Reproducir');}
  function duracion(p){
    if(p.lista)return 0;
    const n=p.d?p.d.split(/\s+/).length:0;
    return (p.t?1500+p.t.length*42:1250)+n*430+(p.d.includes('>')?1500:0)+(p.s==='!!'?1500:0)+(k===lista.length-1?700:0);
  }
  function tocar(){
    quitarMano();
    if(reloj){parar();return;}
    if(V.rama())ir(k,true);
    if(cap==='l'&&linea===null)capitulo('l',0);
    else if(!lista[k+1]&&!contiguo(1))ir(0,true);
    $('b-play').classList.add('on');$('b-play').setAttribute('aria-label','Pausar');
    (function sigue(primera){reloj=setTimeout(()=>{
      if(!abierta)return;
      if(lista[k+1])ir(k+1);
      else{const c=contiguo(1);if(!c||c[0]==='l'){parar();return;}capitulo(c[0],c[1]);}
      if(reloj)sigue();
    },primera?500:duracion(lista[k]));})(k===0&&cap==='m');
  }

  /* ---------- la primera vez, una mano enseña qué tocar ---------- */
  function quitarMano(){const m=document.querySelector('.ap-mano');if(!m)return;m.remove();try{localStorage.setItem('aa_aperturas_mano','1');}catch(e){}}
  function ponerMano(){
    let v='1';try{v=localStorage.getItem('aa_aperturas_mano');}catch(e){}
    if(v==='1'||document.querySelector('.ap-mano'))return;
    const m=document.createElement('span');m.className='ap-mano';m.setAttribute('aria-hidden','true');
    m.innerHTML='<i></i><svg viewBox="0 0 48 48"><path d="M19 27V11.500a3.500 3.500 0 0 1 7 0V22l9.500 2.200a5 5 0 0 1 3.800 5.600l-1.300 8.400A6 6 0 0 1 32 43.500h-7.500a7 7 0 0 1-5.400-2.600l-7.600-9.300a3.300 3.300 0 0 1 4.900-4.400z"/></svg>';
    $('b-play').appendChild(m);
  }

  /* ---------- toques ---------- */
  const V=PT.visor({sonido:'aa_partidas_sonido',abierto:()=>!!abierta,hechas:()=>lista[k].h,proxima:()=>{const s=lista[k+1];return s&&s.h.length===lista[k].h.length+1?s.h[s.h.length-1]:null;},
    seguir:d=>{quitarMano();seguir(d);},reponer:()=>ir(k,true),pintar:()=>{limpiar();botones();},tocar:tocar,parar:parar});
  document.querySelectorAll('#tabs .tab').forEach(t=>{t.onclick=()=>irPestana(t.dataset.v);});
  $('pt-busca').addEventListener('input',pintarLista);
  document.addEventListener('click',e=>{const b=e.target.closest('.pt-fav');if(!b)return;FAV.poner(b.dataset.id,!FAV.tiene(b.dataset.id));pintarCorazones();if(pestana==='f'&&!abierta)$('pt-cuenta').textContent=contar(base().length,'guardada','guardadas');});
  $('pt-rejilla').addEventListener('click',e=>{const c=e.target.closest('.pt-carta');if(c)abrir(c.dataset.id);});
  $('ap-caps').addEventListener('click',e=>{const b=e.target.closest('button');if(b){parar();quitarMano();capitulo(b.dataset.c);}});
  $('ap-dicho').addEventListener('click',e=>{const b=e.target.closest('button');if(b){parar();capitulo('l',b.dataset.l===undefined?undefined:+b.dataset.l);}});
  $('ap-tira').addEventListener('click',e=>{const b=e.target.closest('button');if(b){parar();capitulo('l',+b.dataset.l);}});
  document.querySelectorAll('[data-ir]').forEach(b=>{b.onclick=()=>{if(b.dataset.l){parar();capitulo('l',+b.dataset.l);}else if(b.dataset.id)abrir(b.dataset.id);};});
  const volver=()=>{if(abierta&&enLinea()){parar();capitulo('l');return true;}return cerrar();};
  $('pt-atras').onclick=volver;
  $('pt-visto').onclick=()=>{ESTUDIO.poner(abierta.id,!ESTUDIO.tiene(abierta.id));pintarEstudio();};
  $('b-ini').onclick=()=>{parar();ir(0,true);};
  $('b-flip').onclick=()=>{state.orient=state.orient==='w'?'b':'w';if(V.rama()){state.sinAnimacion=true;limpiar();renderBoard();marcarReyMate();}else ir(k,true);};
  window.addEventListener('storage',e=>{if(!e.key||e.key===CLAVE||e.key===CLAVE_FAV){if(abierta){pintarEstudio();pintarCorazones();}else pintarLista();}});

  function total(){$('pt-total').textContent=TODAS.length+' aperturas y defensas';}
  total();pintarLista();
  /* se llama después de cargar pc-sistema.js, que define el botón Atrás de Android */
  window.aperturasListas=function(){
    PT.atras(()=>{
      if(volver())return true;
      if(pestana!=='w'){irPestana('w');return true;}
      return false;
    });
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!e.defaultPrevented)volver();});
  };
  window.apAbrir=function(id,c,l){const a=POR[id];if(!a)return false;irPestana(a.t);abrir(id);if(c)capitulo(c,l);return true;};
  window.apIr=n=>{parar();ir(n,true);}; /* para las pruebas */
})();
