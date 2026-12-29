/* Chess de L · cine: el movimiento de las piezas en Aprende Ajedrez, donde se aprende viendo, y el remate del mate en todas las secciones.
     entrada(o)       las piezas caen al tablero en oleada, con la luz que lo barre
     volar(fen,o)     adelante o atrás en la misma línea: cada pieza vuela a su sitio, las nuevas caen y las que sobran se van
     foto() y corte(foto,o)  a otra posición distinta: el tablero anterior sale por un lado y entra el nuevo, con su rótulo.
                      Ninguna pieza viaja de un tablero al otro, para que no parezca una jugada
     mover(mv,o)      una jugada. La que se enseña brilla: se apaga el tablero, la pieza se levanta, viaja con estela y sombra, y golpea;
                      lo capturado se rompe. La respuesta del rival (o.brilla===false) solo se desliza hasta su casilla
     remate(mv,o)     la jugada de mate, en todas las secciones: la pieza hace su recorrido y, mientras, la corriente sacude al rey; al caer, el fuego sale recto por su línea y la X lo tumba
     mate(rey,t)      la cámara se acerca, salen rayos y el rótulo JAQUE MATE
     victoria(mv,o)   ejercicio resuelto en PC1 y PC2: golpe de juego de pelea, rótulo y racha
     letrero(texto,o) rótulo sobre el tablero · camara(casillas,o) acerca el tablero a esas casillas
   Todo devuelve lo que dura, en ms, y limpiar() lo corta. Con «reducir movimiento» no hace nada.
   Las señales (flechas, escudos, jaques) son de pc-escena.js. */
window.PCCine=(function(){
  'use strict';
  const L8='abcdefgh',CALMA=window.matchMedia?matchMedia('(prefers-reduced-motion: reduce)'):{matches:false};
  let vivas=[],nodos=[],relojes=[],alCortar=[],usada=null,pasado=0,ritmo=1,resto=null;
  /* el tablero sobre el que se trabaja; la explicación de PC1 y PC2 trae el suyo (o.mesa en remate) */
  const NORMAL={get el(){return boardEl;},get orient(){return state.orient;},get game(){return state.game;},cel:q=>cellOf(q),pieza:q=>{const c=cellOf(q);return c&&c.querySelector('.pc:not(.pc-animada)');},todas:()=>[...boardEl.querySelectorAll('.pc')]};
  let mesa=NORMAL;
  const quieto=()=>CALMA.matches||!mesa.el.animate||!mesa.el.offsetWidth;
  const xyDe=(q,o)=>{const f=L8.indexOf(q[0]),n=+q[1];return o==='w'?[f,8-n]:[7-f,n-1];},xy=q=>xyDe(q,mesa.orient);
  function anima(e,cu,op){const a=e.animate(cu,Object.assign({fill:'backwards'},op));if(ritmo!==1)a.playbackRate=ritmo;vivas.push(a);return a;}
  function pon(cl,html,padre){const e=document.createElement('i');e.className=cl;e.setAttribute('aria-hidden','true');if(html)e.innerHTML=html;(padre||mesa.el).appendChild(e);nodos.push(e);return e;}
  function enCasilla(e,q){const c=xy(q);e.style.left=c[0]*12.5+'%';e.style.top=c[1]*12.5+'%';return e;}
  /* «siempre»: también se hace si ese momento ya pasó (cuando el tablero se redibuja a mitad del remate) */
  const luego=(ms,f,siempre)=>{if(ms>=pasado)relojes.push(setTimeout(f,(ms-pasado)/ritmo));else if(siempre)f();};
  const pieza=q=>mesa.pieza(q);
  const figura=(color,tipo)=>PIECES[color+tipo.toUpperCase()];
  function limpiar(){
    alCortar.forEach(f=>f());alCortar=[];
    vivas.forEach(a=>{try{a.cancel();}catch(e){}});nodos.forEach(e=>e.remove());relojes.forEach(clearTimeout);vivas=[];nodos=[];relojes=[];resto=null;
    if(usada)usada.classList.remove('cine-vuela');
  }
  /* mientras vuelan, las casillas no recortan a las piezas */
  function vuelan(ms){const el=usada=mesa.el;el.classList.add('cine-vuela');luego(ms,()=>el.classList.remove('cine-vuela'),true);}

  /* ---------- efectos sueltos ---------- */
  function onda(q,color,t,g){const e=enCasilla(pon('cine-onda'),q);e.style.setProperty('--c',color);anima(e,[{opacity:0,transform:'scale(.2)'},{opacity:.95,transform:'scale(.3)',offset:.03},{opacity:0,transform:'scale('+(g||2.4)+')'}],{delay:t,duration:620,easing:'cubic-bezier(.12,.7,.3,1)',fill:'both'});}
  function polvo(q,color,t,n,r){
    const W=mesa.el.clientWidth/8;
    for(let i=0;i<n;i++){
      const e=enCasilla(pon('cine-mota'),q),a=i/n*Math.PI*2+Math.random()*.5,l=W*(r||.9)*(.55+Math.random()*.7),x=Math.cos(a)*l,y=Math.sin(a)*l;e.style.background=i%3?color:'#fff';
      anima(e,[{opacity:1,transform:'scale('+(.7+Math.random())+')'},{opacity:1,transform:'translate('+x*.8+'px,'+(y*.8-W*.18)+'px) scale(1)',offset:.55},{opacity:0,transform:'translate('+x+'px,'+(y+W*.3)+'px) scale(.2)'}],{delay:t,duration:640+Math.random()*320,easing:'cubic-bezier(.15,.7,.4,1)',fill:'forwards'});
    }
  }
  function golpe(t,f){const m=mesa.el.parentNode;anima(m,[0,-1,.8,-.5,.3,0].map((v,i)=>({transform:'translate('+v*f*(i%2?1:.4)+'px,'+v*f+'px)'})),{delay:t,duration:300,fill:'none'});}
  /* la pieza capturada se rompe en pedazos */
  function romper(q,html,t){
    const W=mesa.el.clientWidth/8,N=4;
    const entera=enCasilla(pon('cine-trozo',html),q);anima(entera,[{opacity:1},{opacity:1}],{duration:t,fill:'none'});luego(t,()=>entera.remove());
    for(let i=0;i<N;i++)for(let j=0;j<N;j++){
      const e=enCasilla(pon('cine-trozo',html),q),a=100/N,cx=(j+.5)/N-.5,cy=(i+.5)/N-.5,x=cx*W*(2.2+Math.random()*1.6),y=cy*W*1.7-W*(.35+Math.random()*.5);
      e.style.clipPath='inset('+i*a+'% '+(100-(j+1)*a)+'% '+(100-(i+1)*a)+'% '+j*a+'%)';e.style.transformOrigin=(j+.5)*a+'% '+(i+.5)*a+'%';
      anima(e,[{opacity:1,transform:'none'},{opacity:1,transform:'translate('+x*.7+'px,'+y+'px) rotate('+(cx*260)+'deg)',offset:.42},{opacity:0,transform:'translate('+x+'px,'+(y+W*1.5)+'px) rotate('+(cx*620)+'deg) scale(.7)'}],{delay:t,duration:760+Math.random()*200,easing:'cubic-bezier(.2,.6,.5,1)',fill:'both'});
    }
  }

  /* ---------- de una posición a otra ---------- */
  const leer=fen=>{const r={};new Chess(fen).board().forEach((f,y)=>f.forEach((c,x)=>{if(c)r[L8[x]+(8-y)]=c.color+c.type;}));return r;};
  function entrada(o){
    if(quieto())return 0;
    const T=o&&o.t||0;limpiar();vuelan(1500+T);let max=0;
    mesa.el.querySelectorAll('.sq').forEach(c=>{
      const e=c.querySelector('.pc'),p=xy(c.dataset.sq),t=(p[0]+(7-p[1]))*34;
      if(e){max=Math.max(max,t);anima(e,[{opacity:0,transform:'translateY(-170%) scale(1.45)',easing:'cubic-bezier(.5,0,.9,.6)'},{opacity:1,transform:'translateY(0) scale(1.06,.9)',offset:.58,easing:'ease-out'},{transform:'translateY(-13%) scale(.99,1.03)',offset:.76,easing:'ease-in'},{opacity:1,transform:'none'}],{delay:T+t+120,duration:560});}
    });
    const l=pon('cine-luz');anima(l,[{transform:'translateX(-120%) skewX(-18deg)'},{transform:'translateX(240%) skewX(-18deg)'}],{delay:T,duration:1150,easing:'cubic-bezier(.4,0,.3,1)',fill:'both'});
    return T+max+680;
  }
  function volar(antes,oAntes){
    if(quieto()||!antes)return 0;
    limpiar();
    const v=leer(antes),n=leer(mesa.game.fen()),W=mesa.el.clientWidth/8,libres=Object.keys(v),pares=[],nuevas=[];
    const dist=(a,b)=>{const A=xyDe(a,oAntes),B=xy(b);return Math.hypot(A[0]-B[0],A[1]-B[1]);};
    /* primero las que no se mueven; después, la más cercana de su misma clase */
    const orden=Object.keys(n).sort((a,b)=>(v[b]===n[b])-(v[a]===n[a]));
    orden.forEach(q=>{const c=libres.filter(z=>v[z]===n[q]).sort((a,b)=>dist(a,q)-dist(b,q))[0];if(c){libres.splice(libres.indexOf(c),1);if(dist(c,q)>.01)pares.push([c,q]);}else nuevas.push(q);});
    if(!pares.length&&!nuevas.length&&!libres.length)return 0;
    vuelan(1300);
    pares.forEach(([a,b],i)=>{const e=pieza(b);if(!e)return;const A=xyDe(a,oAntes),B=xy(b),x=(A[0]-B[0])*W,y=(A[1]-B[1])*W;
      anima(e,[{transform:'translate('+x+'px,'+y+'px)'},{transform:'translate('+x*.5+'px,'+(y*.5-W*.3)+'px) scale(1.2)',offset:.5},{transform:'none'}],{delay:Math.min(i*22,260),duration:640,easing:'cubic-bezier(.5,0,.15,1)'});});
    nuevas.forEach((q,i)=>{const e=pieza(q);if(e)anima(e,[{opacity:0,transform:'translateY(-120%) scale(1.4)',easing:'cubic-bezier(.5,0,.9,.6)'},{opacity:1,transform:'scale(1.07,.9)',offset:.7,easing:'ease-out'},{opacity:1,transform:'none'}],{delay:260+Math.min(i*26,320),duration:420});});
    libres.forEach((q,i)=>{const e=pon('cine-trozo',figura(v[q][0],v[q][1])),A=xyDe(q,oAntes);e.style.left=A[0]*12.5+'%';e.style.top=A[1]*12.5+'%';anima(e,[{opacity:1,transform:'none'},{opacity:0,transform:'translateY(-45%) scale(.55)'}],{delay:Math.min(i*14,180),duration:330,easing:'ease-in',fill:'both'});});
    return 1000;
  }

  /* ---------- a otra posición: pasa la página ---------- */
  function foto(){
    if(quieto()||!mesa.el.querySelector('.sq'))return null;
    const v=[...mesa.el.querySelectorAll('.pc')].map(e=>getComputedStyle(e).transform),c=mesa.el.cloneNode(true);
    c.querySelectorAll('.pc').forEach((e,i)=>{if(v[i]&&v[i]!=='none')e.style.transform=v[i];}); /* el rey caído sigue caído */
    return copia(c);
  }
  function copia(c){
    c.removeAttribute('id');c.classList.remove('cine-vuela');c.removeAttribute('style');c.classList.add('cine-pagina');
    [...c.children].forEach(e=>{if(!e.matches('.sq,.roto'))e.remove();}); /* solo las casillas, y el vidrio roto si lo hay */
    c.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));return c;
  }
  /* o: texto (rótulo), sub, atras (se vuelve: entra por la izquierda) */
  function corte(vieja,o){
    o=o||{};if(quieto()||!vieja)return 0;
    limpiar();const m=marco(),nueva=copia(mesa.el.cloneNode(true)),s=o.atras?-1:1,ms=660,op={duration:ms,easing:'cubic-bezier(.6,0,.14,1)',fill:'both'};
    m.classList.add('cine-libro');m.style.borderRadius=getComputedStyle(mesa.el).borderRadius;m.append(vieja,nueva);
    anima(vieja,[{transform:'none',filter:'brightness(1)'},{transform:'translateX('+-104*s+'%)',filter:'brightness(.6)'}],op);
    anima(nueva,[{transform:'translateX('+104*s+'%)'},{transform:'none'}],op);
    luego(ms+20,()=>m.remove(),true);
    if(!o.texto)return ms;
    letrero(o.texto,{t:ms*.55,ms:1350,sub:o.sub});return ms*.55+1350;
  }

  /* ---------- la jugada ---------- */
  function estela(a,b,color,t,ms,salto){
    const A=xy(a),B=xy(b),x=A[0]+.5,y=A[1]+.5,X=B[0]+.5,Y=B[1]+.5,id='cn'+Math.random().toString(36).slice(2,8),h=salto?.62:.12;
    const d='M'+x+' '+y+'Q'+(x+X)/2+' '+((y+Y)/2-h)+' '+X+' '+Y;
    const s=pon('cine-estela','<svg viewBox="0 0 8 8"><linearGradient id="'+id+'" gradientUnits="userSpaceOnUse" x1="'+x+'" y1="'+y+'" x2="'+X+'" y2="'+(Y+.001)+'"><stop offset="0" style="stop-color:'+color+';stop-opacity:0"/><stop offset="1" style="stop-color:'+color+';stop-opacity:.95"/></linearGradient><path class="a" d="'+d+'" pathLength="1" stroke="url(#'+id+')"/><path class="b" d="'+d+'" pathLength="1" stroke="#fff"/></svg>');
    s.querySelectorAll('path').forEach(p=>anima(p,[{strokeDashoffset:1,opacity:1},{strokeDashoffset:0,opacity:1,offset:.5},{strokeDashoffset:0,opacity:0}],{delay:t,duration:ms*2,easing:'cubic-bezier(.45,0,.3,1)',fill:'both'}));
  }
  function viajar(q,desde,color,t,op){
    const e=pieza(q);if(!e)return 0;
    const W=mesa.el.clientWidth/8,A=xy(desde),B=xy(q),x=(A[0]-B[0])*W,y=(A[1]-B[1])*W,l=Math.hypot(A[0]-B[0],A[1]-B[1]),salto=op.salto,alto=W*(salto?.85:.32),ms=Math.min(980,480+l*62)+(salto?90:0);
    e.style.zIndex=20; /* solo la pieza: si subiera la casilla, taparía a la capturada */
    const en=(p,h,s)=>'translate('+x*(1-p)+'px,'+(y*(1-p)-h)+'px) scale('+s+')',cu=[{transform:en(0,0,1),offset:0},{transform:en(0,W*.16,1.2),offset:.17}];
    for(let i=1;i<=6;i++){const p=i/6,s=p*p*(3-2*p);cu.push({transform:en(s,W*.16*(1-p)+alto*4*p*(1-p)*.8,1.2+.14*Math.sin(Math.PI*p)-.2*p*p),offset:.17+.6*p});}
    cu.push({transform:'translate(0,0) scale(1.15,.8)',offset:.82},{transform:'translate(0,-'+W*.07+'px) scale(.96,1.06)',offset:.91},{transform:'none',offset:1});
    anima(e,cu,{delay:t,duration:ms});
    /* sombra en el suelo y dos imágenes que la siguen */
    const so=enCasilla(pon('cine-sombra'),q);anima(so,[{opacity:0,transform:'translate('+x+'px,'+y+'px) scale(.8)'},{opacity:.42,transform:'translate('+x+'px,'+y+'px) scale(1)',offset:.17},{opacity:.3,transform:'translate('+x*.5+'px,'+y*.5+'px) scale(.72)',offset:.47},{opacity:.45,transform:'none',offset:.8},{opacity:0,transform:'none'}],{delay:t,duration:ms,fill:'both'});
    [.26,.15].forEach((o,i)=>{const f=enCasilla(pon('cine-trozo eco',e.innerHTML),q);anima(f,cu.slice(0,8).map((c,k,z)=>({transform:c.transform,offset:c.offset,opacity:k&&k<z.length-1?o:0})).concat({transform:'none',opacity:0,offset:1}),{delay:t+(i+1)*55,duration:ms,fill:'both'});});
    estela(desde,q,color,t+ms*.17,ms*.6,salto);
    return ms;
  }
  /* respuesta del rival o jugada equivocada: sin levantarse, sin estela ni golpe, para que no parezca un logro */
  function deslizar(q,desde,ms){
    const e=pieza(q);if(!e)return;const W=mesa.el.clientWidth/8,A=xy(desde),B=xy(q);
    e.style.zIndex=20;anima(e,[{transform:'translate('+(A[0]-B[0])*W+'px,'+(A[1]-B[1])*W+'px)'},{transform:'none'}],{duration:ms,easing:'cubic-bezier(.4,0,.2,1)'});
  }
  function sencilla(mv){
    const ms=380,n=mv.to[1];deslizar(mv.to,mv.from,ms);
    if(mv.flags.includes('k'))deslizar('f'+n,'h'+n,ms);if(mv.flags.includes('q'))deslizar('d'+n,'a'+n,ms);
    if(mv.promotion){const e=pieza(mv.to),nueva=e.innerHTML;e.innerHTML=figura(mv.color,'p');const cambia=()=>{e.innerHTML=nueva;};alCortar.push(cambia);luego(ms,cambia);}
    if(mv.captured){const e=enCasilla(pon('cine-trozo',figura(mv.color==='w'?'b':'w',mv.captured)),mv.flags.includes('e')?mv.to[0]+mv.from[1]:mv.to);anima(e,[{opacity:1},{opacity:1,offset:.55},{opacity:0}],{duration:ms,fill:'both'});}
    vuelan(ms+60);return {golpe:ms,ms:ms+60};
  }
  /* se apaga el tablero menos la casilla de salida y la de llegada */
  function foco(casillas,ms){
    const id='cf'+Math.random().toString(36).slice(2,8);
    const e=pon('cine-foco','<svg viewBox="0 0 8 8"><mask id="'+id+'"><rect width="8" height="8" fill="#fff"/>'+casillas.map(q=>{const c=xy(q);return '<rect x="'+c[0]+'" y="'+c[1]+'" width="1" height="1" rx=".1" fill="#000"/>';}).join('')+'</mask><rect width="8" height="8" mask="url(#'+id+')"/></svg>');
    anima(e,[{opacity:0},{opacity:1,offset:.22},{opacity:1,offset:.78},{opacity:0}],{duration:ms,fill:'both'});
  }
  /* o: heroe (de quién es la lección), brilla (false: jugada sencilla) · Se llama con la jugada ya puesta en el tablero. Devuelve cuándo golpea y cuánto dura. */
  function mover(mv,o){
    if(quieto()||!mv)return {golpe:0,ms:0};
    limpiar();if(o&&o.brilla===false)return sencilla(mv);
    const color=mv.color===(o&&o.heroe||mesa.orient)?'var(--es-tuya)':'var(--es-rival)',salto=mv.piece==='n';
    let ms=viajar(mv.to,mv.from,color,60,{salto:salto});const g=60+ms*.8;
    if(mv.flags.includes('k')||mv.flags.includes('q')){const n=mv.to[1],c=mv.flags.includes('k');ms+=viajar((c?'f':'d')+n,(c?'h':'a')+n,'var(--es-clave)',60+ms*.62,{salto:true})*.62;onda((c?'f':'d')+n,'var(--es-clave)',ms*.96);}
    if(mv.promotion){ /* llega el peón y ahí se transforma */
      const e=pieza(mv.to),nueva=e.innerHTML;e.innerHTML=figura(mv.color,'p');const cambia=()=>{e.innerHTML=nueva;};alCortar.push(cambia);luego(g+90,cambia);
      rayos(mv.to,g,1500);polvo(mv.to,'#F2B632',g+60,20,1.5);onda(mv.to,'var(--es-oro)',g+80,3.2);
    }
    vuelan(ms+200);foco([mv.from,mv.to],ms+520);
    onda(mv.to,color,g,mv.captured?3:2.6);
    if(mv.captured){
      const q=mv.flags.includes('e')?mv.to[0]+mv.from[1]:mv.to;
      romper(q,figura(mv.color==='w'?'b':'w',mv.captured),g);polvo(mv.to,color,g,14,1.1);golpe(g,5);
    }else{polvo(mv.to,'#fff',g,9,.7);golpe(g,1.6);}
    if(/[+#]/.test(mv.san)){const k=rey(mesa.game.turn());if(k){jaques(k).forEach(q=>{if(mesa.game.get(q).type!=='n')haz(q,k,color,g+40);rayo(q,k,g+40);});golpe(g+120,4);}}
    return {golpe:g,ms:ms+120};
  }
  const rey=c=>{for(const f of L8)for(let n=1;n<9;n++){const p=mesa.game.get(f+n);if(p&&p.type==='k'&&p.color===c)return f+n;}return null;};
  /* quién da el jaque de verdad: en un jaque a la descubierta no es la pieza que se movió, sino la que quedó destapada */
  const jaques=k=>{
    const o=[],K=[L8.indexOf(k[0]),+k[1]],turno=mesa.game.turn();
    for(const f of L8)for(let n=1;n<9;n++){
      const p=mesa.game.get(f+n);if(!p||p.color===turno)continue;
      const dx=K[0]-L8.indexOf(f),dy=K[1]-n,x=Math.abs(dx),y=Math.abs(dy),recta=!dx||!dy,diag=x===y;let si;
      if(p.type==='n')si=x*y===2;else if(p.type==='p')si=x===1&&dy===(p.color==='w'?1:-1);else if(p.type==='k')si=false;
      else{si=p.type==='q'?recta||diag:p.type==='r'?recta:diag;for(let i=1;si&&i<Math.max(x,y);i++)if(mesa.game.get(L8[L8.indexOf(f)+Math.sign(dx)*i]+(n+Math.sign(dy)*i)))si=false;}
      if(si)o.push(f+n);
    }
    return o;
  };
  /* la línea de luz por donde llega el jaque */
  function haz(a,b,color,t,ms){
    const A=xy(a),B=xy(b),d='M'+(A[0]+.5)+' '+(A[1]+.5)+'L'+(B[0]+.5)+' '+(B[1]+.501);
    const s=pon('cine-estela haz','<svg viewBox="0 0 8 8"><path class="a" d="'+d+'" pathLength="1" style="stroke:'+color+'"/><path class="b" d="'+d+'" pathLength="1" stroke="#fff"/></svg>');
    s.querySelectorAll('path').forEach(p=>anima(p,[{strokeDashoffset:1,opacity:0},{strokeDashoffset:.98,opacity:.95,offset:.01},{strokeDashoffset:0,opacity:.95,offset:.32},{strokeDashoffset:0,opacity:.8,offset:.7},{strokeDashoffset:0,opacity:0}],{delay:t,duration:ms||900,easing:'ease-out',fill:'both'}));
    onda(a,color,t,2.2);
  }
  /* temblor de todo el tablero: empieza fuerte y se va apagando */
  function temblor(t,f){
    const m=mesa.el.parentNode,cu=[{transform:'none'}];for(let i=1;i<13;i++){const z=1-i/13,g=i%2?1:-1;cu.push({transform:'translate('+(g*f*z*(.5+Math.random()*.5)).toFixed(1)+'px,'+((i%4<2?1:-1)*f*z).toFixed(1)+'px) rotate('+(g*z*f*.07).toFixed(2)+'deg)'});}
    cu.push({transform:'none'});anima(m,cu,{delay:t,duration:550,easing:'linear',fill:'none'});
  }
  /* descarga de quien da el jaque hasta el rey */
  function rayo(a,b,t){
    const A=xy(a),B=xy(b),dx=B[0]-A[0],dy=B[1]-A[1],l=Math.hypot(dx,dy)||1,n=Math.max(4,Math.round(l*3)),P=k=>{const p=[];for(let i=0;i<=n;i++){const z=i&&i<n?(Math.random()-.5)*k:0;p.push((A[0]+.5+dx*i/n-dy/l*z).toFixed(3)+' '+(A[1]+.5+dy*i/n+dx/l*z).toFixed(3));}return 'M'+p.join('L');};
    const s=pon('cine-rayo','<svg viewBox="0 0 8 8"><path class="a" d="'+P(.5)+'"/><path class="b" d="'+P(.36)+'"/><path class="b" d="'+P(.7)+'"/></svg>');
    anima(s,[{opacity:0},{opacity:1,offset:.1},{opacity:.25,offset:.25},{opacity:1,offset:.4},{opacity:.5,offset:.6},{opacity:0}],{delay:t,duration:520,fill:'both'});
    onda(b,'var(--es-rival)',t+90,2.8);
  }

  /* ---------- cámara y rótulos ---------- */
  function camara(casillas,o){
    if(quieto()||!casillas.length)return 0;
    const p=casillas.map(xy),x0=Math.min(...p.map(c=>c[0])),x1=Math.max(...p.map(c=>c[0]))+1,y0=Math.min(...p.map(c=>c[1])),y1=Math.max(...p.map(c=>c[1]))+1;
    const s=Math.max(1.12,Math.min(o.s||1.45,7.4/Math.max(x1-x0,y1-y0))),pin=v=>Math.max(1-s,Math.min(0,.5-s*v)),tx=pin((x0+x1)/16),ty=pin((y0+y1)/16);
    const en=k=>{const z=1+(s-1)*k,X=tx*k,Y=ty*k,i=v=>(v*100).toFixed(2)+'%';return {transform:'translate('+i(X)+','+i(Y)+') scale('+z.toFixed(4)+')',clipPath:'inset('+i(-Y/z)+' '+i(1-(1-X)/z)+' '+i(1-(1-Y)/z)+' '+i(-X/z)+' round '+(10/z).toFixed(1)+'px)'};};
    const cu=[],N=8,e=v=>v*v*(3-2*v),va=(o.va||620)/o.ms,vuelve=1-(o.vuelve||620)/o.ms;
    for(let i=0;i<=N;i++)cu.push(Object.assign(en(e(i/N)),{offset:va*i/N}));for(let i=0;i<=N;i++)cu.push(Object.assign(en(1-e(i/N)),{offset:vuelve+(1-vuelve)*i/N}));
    mesa.el.style.transformOrigin='0 0';anima(mesa.el,cu,{delay:o.t||0,duration:o.ms,fill:'none'});
    return o.ms;
  }
  /* capa del tamaño del tablero pero fuera de él: la cámara no la agranda */
  function marco(){
    const m=pon('cine-marco','',mesa.el.offsetParent||mesa.el.parentNode);
    m.style.cssText='left:'+mesa.el.offsetLeft+'px;top:'+mesa.el.offsetTop+'px;width:'+mesa.el.offsetWidth+'px;height:'+mesa.el.offsetHeight+'px';return m;
  }
  function letrero(texto,o){
    o=o||{};if(quieto())return 0;
    const ms=o.ms||1900,m=marco(),e=pon('cine-letrero '+(o.clase||''),'',m),largo=texto.length;
    e.style.top=(o.y===undefined?50:o.y)+'%';
    e.innerHTML='<b style="font-size:'+Math.max(5.2,Math.min(13,108/Math.max(8,Math.min(largo,largo>18?largo*.56:largo))))+'cqw">'+texto.split(' ').map(w=>'<span class="w">'+[...w].map(c=>'<span>'+c+'</span>').join('')+'</span>').join(' ')+'</b>'+(o.sub?'<small>'+o.sub+'</small>':'');
    const l=e.querySelectorAll('.w>span'),t=o.t||0;
    anima(e,[{opacity:0,clipPath:'inset(0 50% 0 50%)'},{opacity:1,clipPath:'inset(0 0% 0 0%)',offset:260/ms},{opacity:1,clipPath:'inset(0 0% 0 0%)',offset:1-300/ms},{opacity:0,clipPath:'inset(50% 0% 50% 0%)'}],{delay:t,duration:ms,easing:'ease-out',fill:'both'});
    l.forEach((c,i)=>anima(c,[{opacity:0,transform:'translateY(90%) rotate(14deg) scale(.6)'},{opacity:1,transform:'translateY(-14%) rotate(-3deg) scale(1.12)',offset:.65},{opacity:1,transform:'none'}],{delay:t+150+i*Math.min(38,520/l.length),duration:420,easing:'ease-out',fill:'both'}));
    if(o.sub)anima(e.querySelector('small'),[{opacity:0,transform:'translateY(60%)'},{opacity:1,transform:'none'}],{delay:t+480,duration:360,easing:'ease-out',fill:'both'});
    return t+ms;
  }
  /* ---------- remate: la jugada que da mate ----------
     La pieza va directo a su casilla, sin tocar al rey, y mientras viaja lo sacude con corriente. Al caer ella, en el mismo instante,
     aparece la X, tiembla todo el tablero y el rey sale volando, se estrella y rompe el suelo como un vidrio. AHÍ TERMINA: al rey ya no se le hace
     nada más y todo queda quieto, con el vidrio roto debajo, hasta que cambie la posición.
     o: mesa (otro tablero), suelta (la soltó el dedo, ya está en su casilla), lleva (ms ya vistos: sigue por donde iba si el tablero se vuelve
     a dibujar), corto (lo mismo, a otro ritmo: en los ejercicios de PC1 y PC2, que marcan state.remateCorto). Devuelve lo que dura. */
  const RM={carga:460,cae:1400,suelo:1980,fin:3500},RITMO=2.4,CORTO={};for(const i in RM)CORTO[i]=Math.round(RM[i]/RITMO); /* cae: la pieza llega, sale la X y tiembla todo · suelo: el rey queda tumbado */
  function remate(mv,o){
    o=o||{};const antes=mesa;if(o.mesa)mesa=o.mesa;pasado=0;
    try{
      const k=mv&&!/[kq]/.test(mv.flags)&&!quieto()&&rey(mesa.game.turn()),e=k&&pieza(mv.to),r=k&&pieza(k);if(!e||!r)return 0;
      limpiar();ritmo=mesa===NORMAL&&state.remateCorto?RITMO:1;pasado=(o.lleva||0)*ritmo;escenaRemate(mv,o,k,e,r);
      if(pasado)vivas.forEach(a=>{a.currentTime=pasado;});
      return RM.fin/ritmo;
    }finally{mesa=antes;pasado=0;ritmo=1;}
  }
  function escenaRemate(mv,o,k,e,r){
    const W=mesa.el.clientWidth/8,A=xy(o.suelta?mv.to:mv.from),B=xy(mv.to),K=xy(k),D=RM.cae,S=RM.suelo,salto=mv.piece==='n',caja=mesa.el.parentNode,quien=jaques(k);
    vuelan(S+40);caja.classList.add('cine-remate');const abre=()=>caja.classList.remove('cine-remate','cine-ligera');alCortar.push(abre);luego(S+40,abre,true);
    /* noche: solo quedan a la luz el rey y quienes le dan mate */
    const n=pon('cine-noche');n.style.setProperty('--x',(K[0]+.5)*12.5+'%');n.style.setProperty('--y',(K[1]+.5)*12.5+'%');
    const hora=anima(n,[{opacity:0},{opacity:1,offset:.1},{opacity:1,offset:.79},{opacity:0}],{duration:S+300,fill:'both'}),luces=[e,r].concat(quien.map(pieza));
    mesa.todas().forEach(x=>{if(!luces.includes(x))anima(x,[{opacity:1},{opacity:.13,offset:.12},{opacity:.13,offset:.58},{opacity:.36,offset:.65},{opacity:.36,offset:.82},{opacity:1}],{duration:S+200});});
    /* la pieza: se levanta, carga y hace su recorrido natural en cámara lenta */
    const F=D+200,p=(t,q,s,g,ea)=>({offset:t/F,transform:'translate('+((q[0]-B[0])*W).toFixed(1)+'px,'+((q[1]-B[1])*W).toFixed(1)+'px) rotate('+g+'deg) scale('+s+')',easing:ea||'linear'}),giro=B[0]<A[0]?-1:1,alto=salto||o.suelta?1:.5;
    const cu=[p(0,A,1,0,'ease-out'),p(260,[A[0],A[1]-.2],1.34,0,'ease-in-out'),p(RM.carga,[A[0],A[1]-.26],1.48,-6*giro)];
    for(let i=1;i<10;i++){const v=i/10,q=v+.09*Math.sin(2*Math.PI*v);cu.push(p(RM.carga+(D-RM.carga)*v,[A[0]+(B[0]-A[0])*q,A[1]+(B[1]-A[1])*q-.26*(1-q)-alto*4*q*(1-q)*.8-(i===9?.16:0)],1.48+.14*Math.sin(Math.PI*v)-(i>8?.08:0),-6*giro*Math.cos(Math.PI*v)));}
    cu[cu.length-1].easing='ease-in';cu.push({offset:D/F,transform:'scale(1.2,.78)',easing:'ease-out'},{offset:(D+90)/F,transform:'translateY(-6%) scale(.96,1.05)'},{offset:1,transform:'none'});
    e.style.zIndex=28; /* siempre a la vista, también por encima de la X */e.classList.add('cine-autor');const apaga=()=>e.classList.remove('cine-autor');alCortar.push(apaga);luego(S,apaga,true);anima(e,cu,{duration:F});
    if(!o.suelta){
      [.3,.18,.09].forEach((op,i)=>{const f=enCasilla(pon('cine-trozo eco',e.innerHTML),mv.to);f.style.opacity=0;anima(f,cu.map((c,j)=>({transform:c.transform,offset:c.offset,easing:c.easing,opacity:j>2&&j<12?op:0})),{delay:(i+1)*60,duration:F,fill:'both'});});
    }
    if(mv.promotion){const nueva=e.innerHTML;e.innerHTML=figura(mv.color,'p');const cambia=()=>{e.innerHTML=nueva;};alCortar.push(cambia);luego(D,cambia,true);}
    if(mv.captured&&!o.suelta)romper(mv.flags.includes('e')?mv.to[0]+mv.from[1]:mv.to,figura(mv.color==='w'?'b':'w',mv.captured),D);
    /* el rey: la corriente lo sacude cada vez más hasta que cae la pieza; entonces la X lo levanta y se estrella tumbado, lejos de ella */
    const lejos=(x,y)=>Math.min(...[.45,.75,1].map(z=>Math.hypot(B[0]-K[0]-(x-K[0])*z,B[1]-K[1]-(y-K[1])*z)));
    let C=K,nota=-9;for(let i=0;i<72;i++){const a=i/24*Math.PI*2,l=[1.7,2.2,2.7][Math.floor(i/24)],x=K[0]+Math.cos(a)*l,y=K[1]+Math.sin(a)*l;if(x<.45||x>6.55||y<.5||y>6.5)continue;const v=Math.min(2.2,lejos(x,y))-Math.hypot(x-3.5,y-3.5)*.1-l*.12;if(v>nota){nota=v;C=[x,y];}}
    const x=(C[0]-K[0])*W,y=(C[1]-K[1])*W,G=S,s=K[0]>=3.5?-1:1,fin=s>0?440:-280,rk=(t,tr,ea)=>({offset:t/G,transform:tr,easing:ea||'linear'}),ck=[rk(0,'none'),rk(RM.carga,'none')];
    for(let i=1,n=Math.floor((D-RM.carga)/44);i<n;i++){const z=i/n,g=(i%2?-1:1)*(1+z*6);ck.push(rk(RM.carga+i*44,'translate('+(i%2?-1:1)*(2+z*6)+'%,'+((i%3?1.5:-2)-z*9)+'%) rotate('+g+'deg) scale('+(1+z*.2)+')'));}
    ck.push(rk(D,'translate(0,-10%) scale(1.22)','cubic-bezier(.3,0,1,1)'),rk(D+50,'scale(1.42,.62)','cubic-bezier(.1,.7,.4,1)'),rk(D+230,'translate('+x*.88+'px,'+y*.88+'px) rotate('+s*200+'deg) scale(1.95)','cubic-bezier(.2,.6,.6,1)'),rk(D+400,'translate('+x+'px,'+y+'px) rotate('+s*262+'deg) scale(2.05)','cubic-bezier(.7,0,1,.7)'),
      rk(S,'rotate('+fin+'deg)'));
    r.style.zIndex=23;r.classList.add('cine-herido');const sana=()=>r.classList.remove('cine-herido');alCortar.push(sana);luego(S,sana,true);anima(r,ck,{duration:G});
    const dib=r.querySelector('svg');if(dib)anima(dib,[0,1,0,1,0,.6,0].map(v=>({filter:'invert('+v+') brightness('+(1+v*.5)+')'})),{delay:RM.carga+60,duration:D-RM.carga-60,easing:'steps(2,end)',fill:'none'});
    corriente(hora,e,r,mv.to,quien,W);
    /* todo en el instante en que cae la pieza: la X sobre el rey, el destello, las grietas y el temblor */
    const X=K[0]+.5,Y=K[1]+.5;
    [[-1.9,1.5,1.9,-1.5],[-1.75,-1.6,1.75,1.6]].forEach((v,i)=>{const d='M'+(X+v[0])+' '+(Y+v[1])+'L'+(X+v[2])+' '+(Y+v[3]),t=pon('cine-tajo','<svg viewBox="0 0 8 8"><path class="a" pathLength="1" d="'+d+'"/><path class="b" pathLength="1" d="'+d+'"/></svg>');t.querySelectorAll('path').forEach(q=>anima(q,[{strokeDashoffset:1,opacity:0},{strokeDashoffset:.98,opacity:1,offset:.01},{strokeDashoffset:0,opacity:1,offset:.1},{strokeDashoffset:0,opacity:1,offset:.55},{strokeDashoffset:0,opacity:0}],{delay:D-10+i*50,duration:780,easing:'ease-out',fill:'both'}));});
    const m=marco(),fl=pon('cine-destello','',m);fl.style.setProperty('--x',X*12.5+'%');fl.style.setProperty('--y',Y*12.5+'%');anima(fl,[{opacity:0},{opacity:.9,offset:.12},{opacity:0}],{delay:D-10,duration:220,easing:'ease-out',fill:'both'});
    const queman=quien.filter(q=>'qrb'.includes(mesa.game.get(q).type));if(queman.length)fuego(hora,k,queman); /* el fuego es de la dama, la torre y el alfil; caballo y peón, solo corriente */
    onda(k,'#FF5A36',D,3.6);polvo(k,'#FF5A36',D,22,2.1);grietas(mv.to,D);onda(mv.to,'#5CC8FF',D,4.4);onda(mv.to,'#DDF3FF',D+90,3);polvo(mv.to,'#BFEAFF',D,18,1.5);temblor(D,13);
    destruir(k,r,[x,y],s,fin,D,S,W);
    /* la onda del golpe recorre el tablero y hace saltar las demás piezas */
    mesa.todas().forEach(z=>{if(z===e||z===r)return;const a=z.getBoundingClientRect(),b=mesa.el.getBoundingClientRect(),q=b.width/8||1,d=Math.hypot((a.left+a.width/2-b.left)/q-B[0]-.5,(a.top+a.height/2-b.top)/q-B[1]-.5);
      anima(z,[{transform:'none',easing:'cubic-bezier(.1,.6,.4,1)'},{transform:'translateY(-'+Math.max(9,40-d*5)+'%) rotate('+(Math.random()-.5)*16+'deg)',offset:.38,easing:'cubic-bezier(.6,0,.9,.5)'},{transform:'scale(1.06,.93)',offset:.8},{transform:'none'}],{delay:D+20+d*38,duration:360,fill:'none'});});
    /* el rey se estrella y el suelo se rompe: es lo último, y así se queda */
    const roto=grietas(k,S,true);onda(k,'var(--es-oro)',S-40,3.4);polvo(k,'#F2B632',S-40,14,1.5);
    if(mesa===NORMAL)resto={k:k,html:roto.innerHTML,o:mesa.orient,queman:queman};
    quien.forEach(q=>{if(mesa.game.get(q).type!=='n')haz(q,k,'#5CC8FF',D,S-D);}); /* se va antes que la noche: al final solo queda el fuego */
    const cx=Math.round(C[0]),cy=Math.round(C[1]),vuela=mesa.orient==='w'?L8[cx]+(8-cy):L8[7-cx]+(cy+1);
    camara([k,mv.to,vuela],{t:RM.carga+120,ms:S-RM.carga-120,va:480,vuelve:300,s:1.34});
    luego(D,()=>{try{sndCapture();}catch(z){}});luego(S,()=>{try{sndCapture();}catch(z){}});
    letrero('JAQUE MATE',{t:S,ms:1500,y:K[1]<4?74:26,clase:'oro remate'});
    const cosas=nodos.filter(q=>q!==roto&&!q.classList.contains('cine-hoguera'));luego(RM.fin,()=>cosas.forEach(q=>q.remove()),true);
  }
  /* la X parte al rey en cuatro: explota, los pedazos quedan un instante suspendidos y se estrellan juntos, ya tumbado */
  function destruir(k,r,C,s,fin,D,S,W){
    const G=S+20,html=r.innerHTML,claro=mesa.game.get(k).color==='w';
    anima(r,[{opacity:1},{opacity:1,offset:(D+44)/G},{opacity:0,offset:(D+46)/G},{opacity:0,offset:(S-2)/G},{opacity:1,offset:S/G},{opacity:1}],{duration:G});
    [['0 0,100% 0,50% 50%',0,-1],['100% 0,100% 100%,50% 50%',1,0],['100% 100%,0 100%,50% 50%',0,1],['0 100%,0 0,50% 50%',-1,0]].forEach((c,i)=>{
      const e=enCasilla(pon('cine-trozo cine-pedazo',html),k),T=S-D,gira=(i%2?1:-1)*(35+Math.random()*50),en=(t,a,o,g,z,ea)=>({offset:t/T,transform:'translate('+(C[0]*a+c[1]*W*o).toFixed(1)+'px,'+(C[1]*a+c[2]*W*o).toFixed(1)+'px) rotate('+g+'deg) scale('+z+')',easing:ea||'linear',opacity:1});
      e.firstElementChild.style.clipPath='polygon('+c[0]+')';e.style.opacity=0;
      anima(e,[en(0,0,0,0,1.25,'cubic-bezier(.05,.8,.3,1)'),en(150,.7,.75,s*120+gira*.6,1.75,'cubic-bezier(.2,.6,.6,1)'),en(390,1,1.08,s*235+gira,1.95,'cubic-bezier(.75,0,1,.6)'),en(T,0,0,fin,1)],{delay:D+44,duration:T-44,fill:'none'});
    });
    /* bola de fuego, anillo y humo */
    const b=enCasilla(pon('cine-fuego'),k);anima(b,[{opacity:0,transform:'scale(.3)'},{opacity:1,transform:'scale(1.7)',offset:.07},{opacity:1,transform:'scale(3.2)',offset:.26},{opacity:.6,transform:'scale(3.9)',offset:.55},{opacity:0,transform:'scale(4.4)'}],{delay:D,duration:680,fill:'both'});
    const a=enCasilla(pon('cine-anillo'),k);anima(a,[{opacity:0,transform:'scale(.3)'},{opacity:1,transform:'scale(.6)',offset:.05},{opacity:0,transform:'scale(7)'}],{delay:D+20,duration:620,easing:'cubic-bezier(.08,.7,.3,1)',fill:'both'});
    for(let i=0;i<7;i++){const h=enCasilla(pon('cine-humo'),k),g=i/7*Math.PI*2+Math.random(),l=W*(.5+Math.random()*.9);anima(h,[{opacity:0,transform:'scale(.4)'},{opacity:.6,transform:'translate('+Math.cos(g)*l*.6+'px,'+Math.sin(g)*l*.6+'px) scale(1.2)',offset:.22},{opacity:0,transform:'translate('+Math.cos(g)*l*1.3+'px,'+(Math.sin(g)*l*1.3-W*.7)+'px) scale(2.4)'}],{delay:D+70+i*14,duration:760,easing:'cubic-bezier(.1,.6,.4,1)',fill:'both'});}
    brasas(vivas[0],r,claro,D,S,W);
  }
  /* brasas y astillas del rey, cuadro a cuadro */
  function brasas(hora,r,claro,D,S,W){
    const m=marco(),cv=document.createElement('canvas'),c=cv.getContext&&cv.getContext('2d');if(!c)return;
    const z=Math.min(2,window.devicePixelRatio||1),w=m.offsetWidth,h=m.offsetHeight,al=Math.random,L=[];cv.width=w*z;cv.height=h*z;cv.className='cine-corriente';m.appendChild(cv);c.scale(z,z);c.lineCap='round';
    const caja=mesa.el.parentNode,lote=(t0,n,v,asti)=>{for(let i=0;i<n;i++){const a=al()*Math.PI*2,q=W*v*(.25+al()*al()*1.1);L.push({t0:t0+al()*50,vx:Math.cos(a)*q,vy:Math.sin(a)*q-W*1.4,vida:t0>D?220+al()*200:320+al()*640,g:W*(asti?13:7),n:asti?W*(.05+al()*.1):W*(.018+al()*.032),asti:asti,gi:al()*6,vg:(al()-.5)*26,f:[al(),al(),al()]});}};
    lote(D,95,15,false);lote(D,34,12,true);lote(S-30,30,8,false);
    const pos=(p,t)=>{const s=Math.max(0,t)/1000,k=(1-Math.exp(-3.2*s))/3.2;return [p.o[0]+p.vx*k,p.o[1]+p.vy*k+p.g*s*s*.5];};
    (function cuadro(){
      if(!cv.isConnected)return;const t=hora.currentTime||0;c.clearRect(0,0,w,h);const queda=Math.min(1,(S+290-t)/170);if(queda<=0)return;requestAnimationFrame(cuadro);if(t<D-8)return;
      let o=null;const centro=()=>{if(!o){const a=r.getBoundingClientRect(),b=m.getBoundingClientRect(),g=b.width/w||1;o=[(a.left-b.left+a.width/2)/g,(a.top-b.top+a.height/2)/g];}return o;};
      L.forEach((p,i)=>{
        if(i%2&&caja.classList.contains('cine-ligera'))return;const e=t-p.t0;if(e<0||e>p.vida)return;if(!p.o)p.o=centro();const f=1-e/p.vida,q=pos(p,e);
        if(p.asti){c.globalCompositeOperation='source-over';c.save();c.translate(q[0],q[1]);c.rotate(p.gi+p.vg*e/1000);c.globalAlpha=Math.min(1,f*2.2)*queda;c.beginPath();p.f.forEach((v,i)=>{const a=i*2.09+v,l=p.n*(.7+v);i?c.lineTo(Math.cos(a)*l,Math.sin(a)*l):c.moveTo(Math.cos(a)*l,Math.sin(a)*l);});c.closePath();c.fillStyle=claro?'#fff':'#0B0A10';c.strokeStyle=claro?'#1A1712':'#FF9A5C';c.lineWidth=W*.014;c.fill();c.stroke();c.restore();}
        else{const a=pos(p,e-26);c.globalCompositeOperation='lighter';c.globalAlpha=Math.min(1,f*1.6)*queda;c.strokeStyle=f>.72?'#FFF3D6':f>.4?'#FFB04A':'#FF4A1C';c.lineWidth=p.n*(.5+f);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(q[0],q[1]);c.stroke();}
      });c.globalAlpha=1;
    })();
  }
  /* fuego: cuando cae la pieza se prende su línea (fila, columna o diagonal), casilla tras casilla, hasta metérsele al rey.
     Son llamas calculadas punto por punto: un combustible (la línea y el rey) que el ruido deforma, empuja hacia el rey y levanta, y que al
     final se deshace en jirones. El color sale de la intensidad: humo, rojo, naranja, amarillo y casi blanco. Antes de caer no hay fuego, y el rey cae dentro de las llamas. Cuando vuelve la
     luz no se apaga: baja, deja ver al rey y sigue dibujando la línea del mate hasta que cambia la posición (limpiar o quedar).
     hora: el reloj del remate; sin él, el fuego ya empieza bajo (tablero girado) */
  let ruido=null,tizne=null;
  function prepararFuego(){
    const N=256,al=Math.random;ruido=new Float32Array(N*N);let suma=0;
    for(let o=0,c=8,f=1;o<5;o++,c*=2,f*=.55){ /* ruido suave que se repite sin costura, en cinco tamaños */
      const g=new Float32Array(c*c).map(al),e=N/c;suma+=f;
      for(let y=0;y<N;y++){const Y=y/e,j=Y|0,v=Y-j,V=v*v*(3-2*v),j1=(j+1)%c;for(let x=0;x<N;x++){const X=x/e,i=X|0,u=X-i,U=u*u*(3-2*u),i1=(i+1)%c,p=g[j*c+i],q=g[j*c+i1],r=g[j1*c+i],t=g[j1*c+i1];ruido[y*N+x]+=f*(p+(q-p)*U+(r-p)*V+(p-q-r+t)*U*V);}}
    }
    let m=1,M=0;for(let i=0;i<N*N;i++){ruido[i]/=suma;m=Math.min(m,ruido[i]);M=Math.max(M,ruido[i]);}for(let i=0;i<N*N;i++)ruido[i]=(ruido[i]-m)/(M-m);
    tizne=new Uint8ClampedArray(1024);
    const K=[[0,20,10,8,0],[.1,48,18,12,46],[.22,120,22,8,150],[.38,204,50,8,222],[.55,246,104,14,246],[.72,255,168,40,252],[.87,255,220,110,255],[1,255,247,214,255]];
    for(let i=0;i<256;i++){const v=i/255;let k=1;while(v>K[k][0])k++;const A=K[k-1],B=K[k],z=(v-A[0])/(B[0]-A[0]);for(let j=0;j<4;j++)tizne[i*4+j]=A[j+1]+(B[j+1]-A[j+1])*z;}
  }
  function fuego(hora,k,quien){
    const m=marco(),cv=document.createElement('canvas'),c=cv.getContext&&cv.getContext('2d');if(!c)return;if(!ruido)prepararFuego();
    const z=Math.min(2,window.devicePixelRatio||1),w=m.offsetWidth,h=m.offsetHeight,D=RM.cae,S=RM.suelo,F=S+520,al=Math.random,caja=mesa.el.parentNode,tab=mesa.el;
    cv.width=w*z;cv.height=h*z;cv.className='cine-corriente cine-llama';m.appendChild(cv);m.classList.add('cine-hoguera');
    const K=xy(k).map(v=>v+.5),V=quien.map(q=>{const P=xy(q).map(v=>v+.5),dx=K[0]-P[0],dy=K[1]-P[1],l=Math.hypot(dx,dy)||1;return {P:P,x:dx/l,y:dy/l,l:l,va:95+l*15};}),llega=D+Math.min(...V.map(v=>v.va))*.7;
    /* se calcula en pequeño, solo alrededor de la línea, y se amplía con suavidad */
    const G=1.35,x0=Math.max(0,Math.min(K[0],...V.map(v=>v.P[0]))-G),y0=Math.max(0,Math.min(K[1],...V.map(v=>v.P[1]))-G-.25),x1=Math.min(8,Math.max(K[0],...V.map(v=>v.P[0]))+G),y1=Math.min(8,Math.max(K[1],...V.map(v=>v.P[1]))+G);
    let R=26,A,B,lo,lc,im;const medir=()=>{A=Math.ceil((x1-x0)*R);B=Math.ceil((y1-y0)*R);lo=document.createElement('canvas');lo.width=A;lo.height=B;lc=lo.getContext('2d');im=lc.createImageData(A,B);};medir();
    const alza=Math.min(K[1],...V.map(v=>v.P[1]))<1?.34:.62, /* contra el borde de arriba no hay sitio para que suban */
      semilla=al()*256,sube=(t,a,b)=>{const v=Math.max(0,Math.min(1,(t-a)/(b-a)));return v*v*(3-2*v);};
    const chispas=[];for(let i=0;i<70;i++){const v=V[i%V.length],d=al()*v.l;chispas.push({t0:D+30+d/v.l*90+al()*380,vida:260+al()*420,x:v.P[0]+v.x*d+(al()-.5)*.4,y:v.P[1]+v.y*d+(al()-.5)*.4,vx:v.x*(1+al()*2.6)+(al()-.5)*2,vy:v.y*(1+al()*2.6)-1.2-al()*2.4,n:.007+al()*.013,f:al()*6.3});}
    let fase=0,antes=0,desde=0;
    /* baja: 0 mientras dura la noche, 1 cuando ya es el fuego que se queda */
    function llamas(t){
      const px=im.data,n=ruido,baja=sube(t,S+40,F),crece=sube(t,llega,llega+130),prende=1-sube(t,llega-20,llega+60),alto=alza*(1-.36*baja),fino=1-.36*baja;
      if(t>=antes&&antes)fase+=Math.min(70,t-antes)/1000*(1-.5*baja);antes=t;
      V.forEach(v=>{v.f=(v.l+.4)*Math.max(0,Math.min(1,(t-D+10)/v.va))-.62*baja;}); /* avanza a paso parejo hasta el rey */
      /* el ruido corre hacia el rey y hacia arriba */
      const T=fase,u0=V[0],ax=u0.x*7.5*T*30,ay=u0.y*7.5*T*30-(-2.4)*T*30,bx=u0.x*10*T*58,by=u0.y*10*T*58+4.6*T*58;
      let p=0;
      for(let j=0;j<B;j++){const Y=y0+(j+.5)/R;for(let i=0;i<A;i++,p+=4){
        const X=x0+(i+.5)/R;
        const g1=n[((Y*30-ay+semilla)&255)<<8|((X*30-ax+semilla)&255)],g2=n[((Y*58-by+g1*46+semilla)&255)<<8|((X*58-bx+g1*30)&255)];
        /* las lenguas suben: cada punto mira lo que arde debajo de él */
        const qx=X+(g1-.5)*.62,qy=Y+(g2*.62+(g1-.5)*.5)*alto-alto*.16;let fu=-1;
        for(let o=0;o<V.length;o++){const v=V[o],dx=qx-v.P[0],dy=qy-v.P[1],s=dx*v.x+dy*v.y,l=Math.abs(dx*v.y-dy*v.x),frente=v.f-(g1-.4)*.9;
          const an=(.2+.3*Math.min(1,Math.max(0,(s-.25)/1.1)))*fino,d=1-l/an-Math.max(0,(.42-s)*3.2)-Math.max(0,(s-frente)*2.6);if(d>fu)fu=d;}
        fu-=baja*.1;
        const rx=qx-K[0],ry=qy-K[1],d=(1-Math.hypot(rx,ry)/(.3+.62*crece))-prende*2.6-baja*2.2;if(d>fu)fu=d;
        let I=fu<=-.75?0:(fu*.95+(g2-.5)*1.25+(g1-.5)*.35+.12);I=I<=0?0:I>=1?255:I*255|0;
        const e=I*4;px[p]=tizne[e];px[p+1]=tizne[e+1];px[p+2]=tizne[e+2];px[p+3]=tizne[e+3];
      }}
      lc.putImageData(im,0,0);
    }
    let cuadros=0,ultimo=0;llamas(D+200);antes=0; /* se prepara mientras la pieza viaja: así no arranca con un tirón */
    /* el reloj del remate se detiene al volver la luz; desde ahí se cuenta con el del equipo */
    const reloj=ya=>{const t=hora?hora.currentTime||0:F;if(hora&&t<S+295)return t;desde=desde||ya;return t+ya-desde;};
    (function cuadro(){
      if(!cv.isConnected||(CALMA.matches&&cuadros))return;const ya=performance.now(),t=reloj(ya); /* sin animaciones, el fuego se ve quieto */
      requestAnimationFrame(cuadro);if(t<D-10)return;
      if(t>F&&(ya-ultimo<30||!tab.offsetWidth))return;ultimo=ya; /* el que se queda va a 30 cuadros por segundo, y descansa si la sección no se ve */
      c.setTransform(z,0,0,z,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';c.clearRect(0,0,w,h);
      if(!cuadros++&&caja.classList.contains('cine-ligera')){R=15;medir();}
      const a=tab.getBoundingClientRect(),b=m.getBoundingClientRect(),g=b.width/w||1,ox=(a.left-b.left)/g,oy=(a.top-b.top)/g,q=a.width/g/8;
      llamas(t);
      c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';const X=ox+x0*q,Y=oy+y0*q,L=A/R*q,H=B/R*q;
      /* resplandor sobre las casillas vecinas, y encima las llamas */
      c.globalCompositeOperation='lighter';[[.34,.2],[.14,.3]].forEach(r=>{c.globalAlpha=r[1];c.drawImage(lo,X-q*r[0],Y-q*r[0],L+q*r[0]*2,H+q*r[0]*2);});
      c.globalCompositeOperation='source-over';c.globalAlpha=1;c.drawImage(lo,X,Y,L,H);
      c.globalCompositeOperation='lighter';c.lineCap='round';
      /* ya en calma, alguna chispa suelta sube de la línea */
      if(t>F)chispas.forEach((p,i)=>{if(i<9&&t>p.t0+p.vida){const v=V[i%V.length],d=.4+al()*Math.max(.1,v.l-.8);Object.assign(p,{t0:t+al()*2600,vida:420+al()*500,x:v.P[0]+v.x*d,y:v.P[1]+v.y*d,vx:(al()-.5)*.9,vy:-.9-al()*1.1,n:.006+al()*.009});}});
      chispas.forEach(p=>{const e=t-p.t0;if(e<0||e>p.vida)return;const r=e/1000,o=1-e/p.vida,en=r=>[ox+(p.x+p.vx*r*.8+Math.sin(r*9+p.f)*.07)*q,oy+(p.y+p.vy*r*.8+r*r*.9)*q],A=en(Math.max(0,r-.02)),B=en(r);
        c.globalAlpha=Math.min(1,o*1.7);c.strokeStyle=o>.6?'#FFF0C2':o>.3?'#FFA63C':'#E8480F';c.lineWidth=Math.max(.6,p.n*q*(.6+o));c.beginPath();c.moveTo(A[0],A[1]);c.lineTo(B[0],B[1]);c.stroke();});
    })();
    return m;
  }
  /* corriente eléctrica en vivo: sale de quien da el mate, sigue a la pieza en su viaje y envuelve al rey */
  function corriente(hora,e,r,llega,quien,W){
    const m=marco(),cv=document.createElement('canvas'),c=cv.getContext&&cv.getContext('2d');if(!c)return;
    const z=Math.min(2,window.devicePixelRatio||1),w=m.offsetWidth,h=m.offsetHeight,D=RM.cae,u=W/46,de=quien.map(q=>pieza(q)).filter(Boolean),viaja=quien.includes(llega);
    cv.width=w*z;cv.height=h*z;cv.className='cine-corriente';m.appendChild(cv);c.scale(z,z);c.lineCap=c.lineJoin='round';c.globalCompositeOperation='lighter';
    const az=v=>(Math.random()-.5)*v,sube=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a)));
    const centro=x=>{const a=x.getBoundingClientRect(),b=m.getBoundingClientRect(),g=b.width/w||1;return [(a.left-b.left+a.width/2)/g,(a.top-b.top+a.height/2)/g,Math.min(a.width,a.height)/g];};
    function quebrada(a,b,f){let p=[a,b];for(let v=0;v<5;v++){const q=[p[0]];for(let i=1;i<p.length;i++){const A=p[i-1],B=p[i],dx=B[0]-A[0],dy=B[1]-A[1],d=az(f);q.push([(A[0]+B[0])/2-dy*d,(A[1]+B[1])/2+dx*d],B);}p=q;}return p;}
    function traza(p,g,a){
      c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));
      [[11,'rgba(52,92,255,'+.2*a+')'],[4.6,'rgba(92,200,255,'+.5*a+')'],[1.5,'rgba(255,255,255,'+.95*a+')']].forEach(l=>{c.lineWidth=l[0]*u*g;c.strokeStyle=l[1];c.stroke();});
    }
    function rama(a,b,g,al){
      const p=quebrada(a,b,.42);traza(p,g,al);
      for(let i=0;i<2;i++){const q=p[4+Math.floor(Math.random()*(p.length-10))],l=Math.hypot(b[0]-a[0],b[1]-a[1])*.22+W*.2,t=Math.atan2(b[1]-a[1],b[0]-a[0])+az(2.2);traza(quebrada(q,[q[0]+Math.cos(t)*l,q[1]+Math.sin(t)*l],.5),g*.55,al*.7);}
    }
    function envuelve(q,n,al){for(let i=0;i<n;i++){const a=Math.random()*6.3,b=a+.7+Math.random()*1.3,R=q[2]*(.42+Math.random()*.2);traza(quebrada([q[0]+Math.cos(a)*R,q[1]+Math.sin(a)*R],[q[0]+Math.cos(b)*R,q[1]+Math.sin(b)*R],.7),.6,al);}}
    let paso=-1,cuadros=0,ini=0;const caja=mesa.el.parentNode;
    (function cuadro(){
      if(!cv.isConnected)return;const t=hora.currentTime||0;
      /* si el equipo va lento, se quitan brillos, humo y la mitad de las brasas (cine-ligera) */
      if(!cuadros++)ini=performance.now();else if(cuadros===9&&(performance.now()-ini)/8>30)caja.classList.add('cine-ligera');
      if(t>D+480){c.clearRect(0,0,w,h);return;}requestAnimationFrame(cuadro);
      const s=Math.floor(t/46);if(s===paso)return;paso=s;c.clearRect(0,0,w,h);if(t<300)return;
      const R=centro(r),llegando=t>=D-40,a=llegando?1-sube(t,D+160,D+470):1;
      if(!viaja||t<RM.carga+80)envuelve(centro(e),2+Math.round(4*sube(t,300,RM.carga)),.8*sube(t,280,460)*(viaja||t<D?1:0));
      if(t>RM.carga)de.forEach(x=>{
        const P=centro(x),l=Math.hypot(R[0]-P[0],R[1]-P[1])||1,v=[(R[0]-P[0])/l,(R[1]-P[1])/l],i=[P[0]+v[0]*P[2]*.3,P[1]+v[1]*P[2]*.3],f=[R[0]-v[0]*R[2]*.18,R[1]-v[1]*R[2]*.18];
        const fuerza=llegando?1.7:.6+.6*sube(t,RM.carga,D);if(!llegando&&Math.random()<.1)return;
        rama(i,f,fuerza,a);if(fuerza>1||s%2)rama(i,f,fuerza*.6,a*.75);envuelve(P,2,.6*a);
      });
      if(t>RM.carga+60){envuelve(R,llegando?6:5,a);const g=c.createRadialGradient(R[0],R[1],0,R[0],R[1],W*1.5);g.addColorStop(0,'rgba(90,180,255,'+(.3+Math.random()*.22)*a+')');g.addColorStop(1,'rgba(40,80,255,0)');c.fillStyle=g;c.fillRect(0,0,w,h);}
    })();
  }
  function grietas(q,t,queda){
    /* como un vidrio roto: rayos quebrados y trozos de anillo que los unen */
    const c=xy(q),X=c[0]+.5,Y=c[1]+(queda?.5:.6),N=queda?14:11,az=v=>(Math.random()-.5)*v,R=queda?[.13,.34,.56,.82,1.14]:[.16,.42,.74,1.1],pt=[];let d='',caras='';
    for(let i=0;i<N;i++){const a=i/N*Math.PI*2+az(.3);pt.push(R.map(l=>[X+Math.cos(a+az(.22))*l*(1+az(.3)),Y+Math.sin(a+az(.22))*l*(1+az(.3))].map(v=>v.toFixed(2)).join(' ')));}
    /* el que queda bajo el rey: los trozos de vidrio, unos con más luz que otros, y casi todos los anillos cerrados */
    if(queda)pt.forEach((p,i)=>{const z=pt[(i+1)%N],largo=2+Math.floor(Math.random()*3);d+='M'+p.slice(0,largo+1).join('L');for(let j=0;j<largo;j++){const v=Math.random();caras+='<path d="M'+p[j]+'L'+p[j+1]+'L'+z[j+1]+'L'+z[j]+'z" fill="'+(v<.72?'#fff':'#0B1330')+'" opacity="'+(v<.72?.12+v*.62*(1-j*.17):.1+(v-.72)*.7).toFixed(2)+'"/>';if(Math.random()<.86)d+='M'+p[j]+'L'+z[j];}d+='M'+p[largo]+'L'+z[largo];});
    else pt.forEach((p,i)=>{d+='M'+p.slice(0,i%3?4:3).join('L');for(let j=0;j<3;j++)if(Math.random()<.62-j*.14)d+='M'+p[j]+'L'+pt[(i+1)%N][j];});
    const s=pon('cine-grieta'+(queda?' roto':''),'<svg viewBox="0 0 8 8"><g>'+caras+'</g><path class="l" pathLength="1" d="'+d+'"/><path pathLength="1" d="'+d+'"/></svg>');
    anima(s,[{opacity:0,clipPath:'circle(0 at '+X*12.5+'% '+Y*12.5+'%)'},{opacity:1,clipPath:'circle(30% at '+X*12.5+'% '+Y*12.5+'%)',offset:.09},{opacity:1,clipPath:'circle(30% at '+X*12.5+'% '+Y*12.5+'%)',offset:.55},{opacity:queda?1:0,clipPath:'circle(30% at '+X*12.5+'% '+Y*12.5+'%)'}],{delay:t,duration:queda?1900:RM.suelo-t+300,fill:'both'});return s;
  }
  function rayos(q,t,ms){
    const r=enCasilla(pon('cine-rayos'),q);
    anima(r,[{opacity:0,transform:'scale(.2) rotate(0deg)'},{opacity:1,transform:'scale(1) rotate(25deg)',offset:.2},{opacity:1,transform:'scale(1.05) rotate(70deg)',offset:.75},{opacity:0,transform:'scale(1.3) rotate(95deg)'}],{delay:t,duration:ms,fill:'both'});
  }
  /* t: cuándo golpea la pieza que da mate · quien: casillas de los que dan el jaque */
  function mate(q,quien,t){
    if(quieto()||!q)return 0;
    const y=xy(q)[1];rayos(q,t,2300);
    camara([q].concat(quien||[]),{t:Math.max(0,t-260),ms:2500,s:1.5});
    onda(q,'var(--es-oro)',t+200,3.4);polvo(q,'#F2B632',t+240,26,1.9);golpe(t+260,7);
    letrero('JAQUE MATE',{t:t+420,ms:1900,y:y<4?74:26,clase:'oro'});
    return t+2350;
  }
  /* en cada dibujo del tablero: si el rey ya está muerto, el vidrio sigue roto y el fuego encendido (al girarlo, en su nueva línea). Con otra
     posición se apaga todo */
  function quedar(t){
    if(!resto){armar(t);return;}
    const p=state.game.get(resto.k);
    if(!p||p.type!=='k'||!state.game.in_checkmate()||resto.o!==state.orient){resto=null;nodos.filter(n=>n.classList.contains('cine-hoguera')).forEach(n=>n.remove());armar(t);return;}
    if(!resto.html||nodos.some(n=>n.isConnected&&n.classList.contains('cine-grieta')))return;
    pon('cine-grieta roto',resto.html).style.opacity=1;
  }
  /* un mate que se ve sin su remate (se llegó con un número, un enlace, ‹, un resumen, un enroque o el tablero de la explicación) se muestra igual
     que cuando el remate termina: el rey sobre el vidrio roto y el fuego en la línea. t: ms que tarda en aparecer · otra: otro tablero */
  function armar(t,otra){
    const antes=mesa;if(otra)mesa=otra;
    try{
      if(!mesa.el.animate||!mesa.game.in_checkmate())return;
      const k=rey(mesa.game.turn());if(!k||!pieza(k))return;
      if(!mesa.el.offsetWidth){relojes.push(setTimeout(()=>{if(!resto)armar(0,otra);},500));return;} /* la sección no se ve todavía */
      const queman=jaques(k).filter(q=>'qrb'.includes(mesa.game.get(q).type)),roto=grietas(k,0,true),ve=e=>{if(t)anima(e,[{opacity:0},{opacity:1}],{delay:t,duration:260,fill:'both'});};
      roto.getAnimations().forEach(a=>a.cancel());roto.style.opacity=1;ve(roto);
      if(mesa===NORMAL)resto={k:k,html:roto.innerHTML,o:mesa.orient,queman:queman};
      if(queman.length){const m=fuego(null,k,queman);if(m)ve(m);}
    }finally{mesa=antes;}
  }
  /* ---------- ejercicio resuelto (PC1 y PC2) ----------
     Cierre de juego de pelea: relámpago, líneas de velocidad, estallido bajo la pieza que resolvió y las letras que se estampan.
     mv: la última jugada · o: t (cuándo cae la pieza), racha (resueltos seguidos), limpio (sin errores ni ayudas), texto. No bloquea nada. */
  function victoria(mv,o){
    o=o||{};if(quieto())return 0;
    limpiar();const q=mv&&mv.to,t=o.t||0,gran=o.racha>1&&o.racha%10===0,W=mesa.el.clientWidth/8,m=marco();m.classList.add('cine-ko');
    const c=q?xy(q):[3.5,3.5],X=c[0]+.5,Y=c[1]+.5,al=Math.random,n=v=>v.toFixed(2);
    if(q){
      const e=pieza(q);
      if(e){e.style.zIndex=28;e.classList.add('cine-campeona');const quita=()=>{e.classList.remove('cine-campeona');e.style.zIndex='';};alCortar.push(quita);luego(t+900,quita);vuelan(t+940);
        anima(e,[{transform:'none',easing:'ease-out'},{transform:'scale(1.4,.62)',offset:.1,easing:'cubic-bezier(.1,.7,.3,1)'},{transform:'translateY(-46%) scale(1.3,1.5)',offset:.36,easing:'cubic-bezier(.6,0,.9,.5)'},{transform:'scale(1.28,.76)',offset:.62,easing:'ease-out'},{transform:'none'}],{delay:t,duration:560,fill:'none'});}
      /* líneas de velocidad: vienen de los bordes hacia la pieza y parpadean como en un dibujo animado */
      const lineas=()=>{let d='';for(let i=0;i<34;i++){const a=(i+al()*.8)/34*Math.PI*2,g=.012+al()*.03,r=1.5+al()*1.5;d+='M'+n(X+Math.cos(a)*r)+' '+n(Y+Math.sin(a)*r)+'L'+n(X+Math.cos(a-g)*12)+' '+n(Y+Math.sin(a-g)*12)+'L'+n(X+Math.cos(a+g)*12)+' '+n(Y+Math.sin(a+g)*12)+'z';}return '<path d="'+d+'"/>';};
      const v=pon('cine-velo','',m);v.style.setProperty('--x',X*12.5+'%');v.style.setProperty('--y',Y*12.5+'%');anima(v,[{opacity:0},{opacity:1,offset:.1},{opacity:1,offset:.45},{opacity:0}],{delay:t,duration:620,fill:'both'});
      [0,1,2].forEach(i=>{const l=pon('cine-lineas','<svg viewBox="0 0 8 8">'+lineas()+'</svg>',m);anima(l,[{opacity:0},{opacity:.95,offset:.02},{opacity:.95,offset:.98},{opacity:0}],{delay:t+30+i*85,duration:85,fill:'both'});});
      /* estallido de puntas, en tres capas */
      const punta=(N,a,b)=>{let d='';for(let i=0;i<N*2;i++){const g=i/N*Math.PI,r=i%2?b:a*(.68+al()*.5);d+=(i?'L':'M')+n(50+Math.cos(g)*r)+' '+n(50+Math.sin(g)*r);}return d+'z';};
      [['#FF4A1C',50,24,0],['#FFC42E',40,19,25],['#fff',28,13,45]].forEach((k,i)=>{const s=enCasilla(pon('cine-estallido','<svg viewBox="0 0 100 100"><path d="'+punta(11,k[1],k[2])+'" fill="'+k[0]+'"/></svg>'),q),z=gran?1.35:1;anima(s,[{opacity:1,transform:'scale(.2) rotate(0deg)'},{opacity:1,transform:'scale('+4.6*z+') rotate('+(i%2?-14:14)+'deg)',offset:.3,easing:'ease-in'},{opacity:1,transform:'scale('+4*z+') rotate('+(i%2?-20:20)+'deg)',offset:.62},{opacity:0,transform:'scale('+1.2*z+') rotate('+(i%2?-34:34)+'deg)'}],{delay:t+k[3],duration:400,easing:'cubic-bezier(.1,.8,.3,1)',fill:'both'});});
      onda(q,'#5CC8FF',t,5);onda(q,'#FFD35A',t+80,3.6);polvo(q,'#FFC42E',t,gran?30:16,2.2);
      if(gran){onda(q,'#fff',t+190,6);rayos(q,t+60,900);}
    }
    temblor(t,gran?12:8);
    /* el rótulo: cada letra llega enorme y se estampa; la banda entra de un tajo */
    const texto=o.texto||(o.limpio?'¡PERFECTO!':'¡RESUELTO!'),ms=1250,T=t+150,e=pon('cine-golpe','',m),alto=Y<4?71:29,tam=Math.min(15,118/texto.length);
    e.style.top=alto+'%';e.innerHTML='<i></i><b style="font-size:'+n(tam)+'cqw">'+[...texto].map(c=>c===' '?'<span>&nbsp;</span>':'<span>'+c+'</span>').join('')+'</b>'+(o.racha>1?'<em>'+o.racha+'<small>seguidos</small></em>':'');
    anima(e,[{opacity:1,transform:'none'},{opacity:1,transform:'none',offset:.86,easing:'ease-in'},{opacity:0,transform:'translateX(38%) skewX(-24deg)'}],{delay:T,duration:ms,fill:'both'});
    anima(e.firstChild,[{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0 0 0)'}],{delay:T,duration:150,easing:'cubic-bezier(.1,.8,.2,1)',fill:'both'});
    e.querySelectorAll('b>span').forEach((x,i)=>anima(x,[{opacity:0,transform:'translate(-60%,-40%) scale(4.2)',easing:'cubic-bezier(.5,0,.9,.6)'},{opacity:1,transform:'scale(.84)',offset:.7},{opacity:1,transform:'none'}],{delay:T+60+i*24,duration:170,fill:'both'}));
    const u=T+60+texto.length*24+110,r=e.querySelector('em');if(r){anima(r,[{opacity:0,transform:'scale(3.4) rotate(-22deg)',easing:'cubic-bezier(.5,0,.9,.6)'},{opacity:1,transform:'scale(.86) rotate(-6deg)',offset:.7},{opacity:1,transform:'rotate(-6deg)'}],{delay:u,duration:210,fill:'both'});golpe(u+140,2.5);}
    const fuera=nodos.slice();luego(T+ms+60,()=>fuera.forEach(x=>x.remove()));
    return T+ms;
  }
  return {entrada:entrada,volar:volar,foto:foto,corte:corte,mover:mover,mate:mate,remate:remate,victoria:victoria,quedar:quedar,asentar:m=>armar(0,m),murio:()=>!!resto,get RM(){return state.remateCorto?CORTO:RM;},LARGO:RM,vivo:()=>nodos.some(n=>n.isConnected&&n.className==='cine-noche'),puede:()=>!quieto(),letrero:letrero,camara:camara,limpiar:limpiar,rey:rey,jaques:jaques};
})();
