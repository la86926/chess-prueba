/* Chess de L · cine: el movimiento de las piezas en Aprende Ajedrez, donde se aprende viendo, y el remate del mate en todas las secciones.
     entrada(o)       las piezas caen al tablero en oleada, con la luz que lo barre
     volar(fen,o)     de una posición a otra: cada pieza vuela a su sitio, las nuevas caen y las que sobran se van
     mover(mv,o)      una jugada. La que se enseña brilla: se apaga el tablero, la pieza se levanta, viaja con estela y sombra, y golpea;
                      lo capturado se rompe. La respuesta del rival (o.brilla===false) solo se desliza hasta su casilla
     remate(mv,o)     la jugada de mate, en todas las secciones: la pieza hace su recorrido y, mientras, la corriente y la X tumban al rey
     mate(rey,t)      la cámara se acerca, salen rayos y el rótulo JAQUE MATE
     letrero(texto,o) rótulo sobre el tablero · camara(casillas,o) acerca el tablero a esas casillas
   Todo devuelve lo que dura, en ms, y limpiar() lo corta. Con «reducir movimiento» no hace nada.
   Las señales (flechas, escudos, jaques) son de pc-escena.js. */
window.PCCine=(function(){
  'use strict';
  const L8='abcdefgh',CALMA=window.matchMedia?matchMedia('(prefers-reduced-motion: reduce)'):{matches:false};
  let vivas=[],nodos=[],relojes=[],alCortar=[],usada=null,pasado=0;
  /* el tablero sobre el que se trabaja; la explicación de PC1 y PC2 trae el suyo (o.mesa en remate) */
  const NORMAL={get el(){return boardEl;},get orient(){return state.orient;},get game(){return state.game;},cel:q=>cellOf(q),pieza:q=>{const c=cellOf(q);return c&&c.querySelector('.pc:not(.pc-animada)');},todas:()=>[...boardEl.querySelectorAll('.pc')]};
  let mesa=NORMAL;
  const quieto=()=>CALMA.matches||!mesa.el.animate||!mesa.el.offsetWidth;
  const xyDe=(q,o)=>{const f=L8.indexOf(q[0]),n=+q[1];return o==='w'?[f,8-n]:[7-f,n-1];},xy=q=>xyDe(q,mesa.orient);
  function anima(e,cu,op){const a=e.animate(cu,Object.assign({fill:'backwards'},op));vivas.push(a);return a;}
  function pon(cl,html,padre){const e=document.createElement('i');e.className=cl;e.setAttribute('aria-hidden','true');if(html)e.innerHTML=html;(padre||mesa.el).appendChild(e);nodos.push(e);return e;}
  function enCasilla(e,q){const c=xy(q);e.style.left=c[0]*12.5+'%';e.style.top=c[1]*12.5+'%';return e;}
  /* «siempre»: también se hace si ese momento ya pasó (cuando el tablero se redibuja a mitad del remate) */
  const luego=(ms,f,siempre)=>{if(ms>=pasado)relojes.push(setTimeout(f,ms-pasado));else if(siempre)f();};
  const pieza=q=>mesa.pieza(q);
  const figura=(color,tipo)=>PIECES[color+tipo.toUpperCase()];
  function limpiar(){
    alCortar.forEach(f=>f());alCortar=[];
    vivas.forEach(a=>{try{a.cancel();}catch(e){}});nodos.forEach(e=>e.remove());relojes.forEach(clearTimeout);vivas=[];nodos=[];relojes=[];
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
  function haz(a,b,color,t){
    const A=xy(a),B=xy(b),d='M'+(A[0]+.5)+' '+(A[1]+.5)+'L'+(B[0]+.5)+' '+(B[1]+.501);
    const s=pon('cine-estela haz','<svg viewBox="0 0 8 8"><path class="a" d="'+d+'" pathLength="1" style="stroke:'+color+'"/><path class="b" d="'+d+'" pathLength="1" stroke="#fff"/></svg>');
    s.querySelectorAll('path').forEach(p=>anima(p,[{strokeDashoffset:1,opacity:0},{strokeDashoffset:.98,opacity:.95,offset:.01},{strokeDashoffset:0,opacity:.95,offset:.32},{strokeDashoffset:0,opacity:.8,offset:.7},{strokeDashoffset:0,opacity:0}],{delay:t,duration:900,easing:'ease-out',fill:'both'}));
    onda(a,color,t,2.2);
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
     La pieza va directo a su casilla, sin tocar al rey. Mientras viaja le pasa corriente; sobre él aparece la X, sale volando y cae
     justo cuando ella llega. Ahí termina. o: mesa (otro tablero), suelta (la soltó el dedo, ya está en su casilla),
     lleva (ms ya vistos: sigue por donde iba si el tablero se vuelve a dibujar). Devuelve lo que dura. */
  const RM={carga:520,golpe:960,cae:1680,fin:3900};
  function remate(mv,o){
    o=o||{};const antes=mesa;if(o.mesa)mesa=o.mesa;pasado=0;
    try{
      const k=mv&&!/[kq]/.test(mv.flags)&&!quieto()&&rey(mesa.game.turn()),e=k&&pieza(mv.to),r=k&&pieza(k);if(!e||!r)return 0;
      limpiar();pasado=o.lleva||0;escenaRemate(mv,o,k,e,r);
      if(pasado)vivas.forEach(a=>{a.currentTime=pasado;});
      return RM.fin;
    }finally{mesa=antes;pasado=0;}
  }
  function escenaRemate(mv,o,k,e,r){
    const W=mesa.el.clientWidth/8,A=xy(o.suelta?mv.to:mv.from),B=xy(mv.to),K=xy(k),D=RM.cae,salto=mv.piece==='n',caja=mesa.el.parentNode,quien=jaques(k);
    vuelan(D+900);caja.classList.add('cine-remate');const abre=()=>caja.classList.remove('cine-remate');alCortar.push(abre);luego(D+900,abre,true);
    /* noche: solo quedan a la luz el rey y quienes le dan mate */
    const n=pon('cine-noche');n.style.setProperty('--x',(K[0]+.5)*12.5+'%');n.style.setProperty('--y',(K[1]+.5)*12.5+'%');
    const hora=anima(n,[{opacity:0},{opacity:1,offset:.12},{opacity:1,offset:.72},{opacity:0}],{duration:D+700,fill:'both'}),luces=[e,r].concat(quien.map(pieza));
    mesa.todas().forEach(x=>{if(!luces.includes(x))anima(x,[{opacity:1},{opacity:.13,offset:.14},{opacity:.13,offset:.74},{opacity:1}],{duration:D+500});});
    /* la pieza: se levanta, carga y hace su recorrido natural en cámara lenta */
    const F=D+200,p=(t,q,s,g,ea)=>({offset:t/F,transform:'translate('+((q[0]-B[0])*W).toFixed(1)+'px,'+((q[1]-B[1])*W).toFixed(1)+'px) rotate('+g+'deg) scale('+s+')',easing:ea||'linear'}),giro=B[0]<A[0]?-1:1,alto=salto||o.suelta?1:.5;
    const raya=[{strokeDashoffset:1,opacity:0,offset:0}],cu=[p(0,A,1,0,'ease-out'),p(260,[A[0],A[1]-.2],1.34,0,'ease-in-out'),p(RM.carga,[A[0],A[1]-.26],1.48,-6*giro)];
    for(let i=1;i<10;i++){const v=i/10,q=v+.09*Math.sin(2*Math.PI*v);raya.push({strokeDashoffset:1-q,opacity:.85,offset:v*.8});cu.push(p(RM.carga+(D-RM.carga)*v,[A[0]+(B[0]-A[0])*q,A[1]+(B[1]-A[1])*q-.26*(1-q)-alto*4*q*(1-q)*.8-(i===9?.16:0)],1.48+.14*Math.sin(Math.PI*v)-(i>8?.08:0),-6*giro*Math.cos(Math.PI*v)));}
    cu[cu.length-1].easing='ease-in';cu.push({offset:D/F,transform:'scale(1.2,.78)',easing:'ease-out'},{offset:(D+90)/F,transform:'translateY(-6%) scale(.96,1.05)'},{offset:1,transform:'none'});
    e.style.zIndex=24;e.classList.add('cine-autor');const apaga=()=>e.classList.remove('cine-autor');alCortar.push(apaga);luego(D+500,apaga,true);anima(e,cu,{duration:F});
    if(!o.suelta){
      [.3,.18,.09].forEach((op,i)=>{const f=enCasilla(pon('cine-trozo eco',e.innerHTML),mv.to);f.style.opacity=0;anima(f,cu.map((c,j)=>({transform:c.transform,offset:c.offset,easing:c.easing,opacity:j>2&&j<12?op:0})),{delay:(i+1)*60,duration:F,fill:'both'});});
      if(!salto){ /* la línea va detrás de la pieza, a su mismo paso */
        const d='M'+(A[0]+.5)+' '+(A[1]+.5)+'L'+(B[0]+.5)+' '+(B[1]+.501),h=pon('cine-estela haz','<svg viewBox="0 0 8 8"><path class="a" d="'+d+'" pathLength="1" style="stroke:#3E8BFF"/><path class="b" d="'+d+'" pathLength="1" stroke="#DDF3FF"/></svg>');
        raya.push({strokeDashoffset:0,opacity:.85,offset:.8},{strokeDashoffset:0,opacity:0,offset:1});h.querySelectorAll('path').forEach(q=>anima(q,raya,{delay:RM.carga,duration:(D-RM.carga)/.8,fill:'both'}));
      }
    }
    if(mv.promotion){const nueva=e.innerHTML;e.innerHTML=figura(mv.color,'p');const cambia=()=>{e.innerHTML=nueva;};alCortar.push(cambia);luego(D,cambia,true);}
    if(mv.captured&&!o.suelta)romper(mv.flags.includes('e')?mv.to[0]+mv.from[1]:mv.to,figura(mv.color==='w'?'b':'w',mv.captured),D);
    /* el rey: la corriente lo sacude, la X lo levanta y se estrella tumbado. Vuela lejos de la pieza, para que no se crucen */
    const donde=t=>{const v=Math.min(1,(t-RM.carga)/(D-RM.carga)),q=v+.09*Math.sin(2*Math.PI*v);return [A[0]+(B[0]-A[0])*q,A[1]+(B[1]-A[1])*q-.26*(1-q)-alto*3.2*q*(1-q)];};
    const lejos=(x,y)=>{let m=9;[[120,.5],[260,.85],[380,.95],[500,1],[600,.75]].forEach(z=>{const q=donde(RM.golpe+z[0]);m=Math.min(m,Math.hypot(q[0]-K[0]-(x-K[0])*z[1],q[1]-K[1]-(y-K[1])*z[1]));});return m;};
    let C=K,nota=-9;for(let i=0;i<72;i++){const a=i/24*Math.PI*2,l=[1.7,2.2,2.7][Math.floor(i/24)],x=K[0]+Math.cos(a)*l,y=K[1]+Math.sin(a)*l;if(x<.45||x>6.55||y<.5||y>6.5)continue;const v=Math.min(2.2,lejos(x,y))-Math.hypot(x-3.5,y-3.5)*.1-l*.12;if(v>nota){nota=v;C=[x,y];}}
    const x=(C[0]-K[0])*W,y=(C[1]-K[1])*W,G=D+330,s=K[0]>=3.5?-1:1,fin=s>0?440:-280,rk=(t,tr,ea)=>({offset:t/G,transform:tr,easing:ea||'linear'}),ck=[rk(0,'none'),rk(RM.carga,'none')];
    for(let i=1;i<10;i++)ck.push(rk(RM.carga+i*42,'translate('+(i%2?-1:1)*(2+i*.55)+'%,'+(i%3?1.5:-2)+'%) rotate('+(i%2?-1:1)*(1+i*.45)+'deg) scale('+(1+i*.012)+')'));
    ck.push(rk(RM.golpe,'scale(1.26,.72)','ease-out'),rk(RM.golpe+260,'translate('+x*.85+'px,'+y*.85+'px) rotate('+s*195+'deg) scale(1.8)','cubic-bezier(.2,.6,.6,1)'),rk(RM.golpe+500,'translate('+x+'px,'+y+'px) rotate('+s*255+'deg) scale(1.95)','cubic-bezier(.7,0,1,.7)'),
      rk(D,'rotate('+fin+'deg) scale(1.16,.9)','ease-out'),rk(D+140,'translate(0,-12%) rotate('+(fin-6*s)+'deg)','ease-in'),rk(G,'rotate('+fin+'deg)'));
    r.style.zIndex=23;r.classList.add('cine-herido');const sana=()=>r.classList.remove('cine-herido');alCortar.push(sana);luego(D+500,sana,true);anima(r,ck,{duration:G});
    const dib=r.querySelector('svg');if(dib)anima(dib,[0,1,0,1,0,.6,0].map(v=>({filter:'invert('+v+') brightness('+(1+v*.5)+')'})),{delay:RM.carga+60,duration:RM.golpe-RM.carga-60,easing:'steps(2,end)',fill:'none'});
    corriente(hora,e,r,mv.to,quien,W);
    /* la X, el destello y la sacudida */
    const X=K[0]+.5,Y=K[1]+.5;
    [[-1.5,1.1,1.5,-1.1],[-1.3,-1.2,1.3,1.2]].forEach((v,i)=>{const d='M'+(X+v[0])+' '+(Y+v[1])+'L'+(X+v[2])+' '+(Y+v[3]),t=pon('cine-tajo','<svg viewBox="0 0 8 8"><path class="a" pathLength="1" d="'+d+'"/><path class="b" pathLength="1" d="'+d+'"/></svg>');t.querySelectorAll('path').forEach(q=>anima(q,[{strokeDashoffset:1,opacity:0},{strokeDashoffset:.98,opacity:1,offset:.01},{strokeDashoffset:0,opacity:1,offset:.18},{strokeDashoffset:0,opacity:1,offset:.45},{strokeDashoffset:0,opacity:0}],{delay:RM.golpe-40+i*110,duration:680,easing:'ease-out',fill:'both'}));});
    const m=marco(),fl=pon('cine-destello','',m);fl.style.setProperty('--x',X*12.5+'%');fl.style.setProperty('--y',Y*12.5+'%');anima(fl,[{opacity:0},{opacity:1,offset:.15},{opacity:0}],{delay:RM.golpe-15,duration:230,easing:'ease-out',fill:'both'});
    polvo(k,'#FF5A36',RM.golpe,22,2);onda(k,'#FF5A36',RM.golpe,3.4);golpe(RM.golpe,8);
    /* la llegada: el tablero se agrieta bajo el rey y se ve quién da el mate */
    grietas(k,D);onda(k,'var(--es-oro)',D,4);onda(mv.to,'#5CC8FF',D,2.8);polvo(k,'#F2B632',D,16,1.7);polvo(mv.to,'#BFEAFF',D,10,.9);golpe(D,10);
    quien.forEach(q=>{if(mesa.game.get(q).type!=='n')haz(q,k,'#5CC8FF',D);});
    const cx=Math.round(C[0]),cy=Math.round(C[1]),vuela=mesa.orient==='w'?L8[cx]+(8-cy):L8[7-cx]+(cy+1);
    camara([k,mv.to,vuela],{t:RM.carga+160,ms:D-RM.carga+780,va:420,vuelve:560,s:1.34});
    luego(RM.golpe,()=>{try{sndCapture();}catch(z){}});luego(D,()=>{try{sndCapture();}catch(z){}});
    letrero('JAQUE MATE',{t:D+260,ms:1900,y:K[1]<4?74:26,clase:'oro remate'});
    const cosas=nodos.slice();luego(RM.fin-200,()=>cosas.forEach(q=>q.remove()),true);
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
    let paso=-1;
    (function cuadro(){
      if(!cv.isConnected)return;const t=hora.currentTime||0;
      if(t>D+480){c.clearRect(0,0,w,h);return;}requestAnimationFrame(cuadro);
      const s=Math.floor(t/46);if(s===paso)return;paso=s;c.clearRect(0,0,w,h);if(t<300)return;
      const R=centro(r),llegando=t>=D-40,a=llegando?1-sube(t,D+160,D+470):1;
      if(!viaja||t<RM.carga+80)envuelve(centro(e),2+Math.round(4*sube(t,300,RM.carga)),.8*sube(t,280,460)*(viaja||t<D?1:0));
      if(t>RM.carga)de.forEach(x=>{
        const P=centro(x),l=Math.hypot(R[0]-P[0],R[1]-P[1])||1,v=[(R[0]-P[0])/l,(R[1]-P[1])/l],i=[P[0]+v[0]*P[2]*.3,P[1]+v[1]*P[2]*.3],f=[R[0]-v[0]*R[2]*.18,R[1]-v[1]*R[2]*.18];
        const fuerza=llegando?1.5:t<RM.golpe+160?.7+.5*sube(t,RM.carga,RM.golpe):.75;if(!llegando&&t>RM.golpe+160&&Math.random()<.22)return;
        rama(i,f,fuerza,a);if(fuerza>1||s%2)rama(i,f,fuerza*.6,a*.75);envuelve(P,2,.6*a);
      });
      if(t>RM.carga+60){envuelve(R,llegando?6:5,a);const g=c.createRadialGradient(R[0],R[1],0,R[0],R[1],W*1.5);g.addColorStop(0,'rgba(90,180,255,'+(.3+Math.random()*.22)*a+')');g.addColorStop(1,'rgba(40,80,255,0)');c.fillStyle=g;c.fillRect(0,0,w,h);}
    })();
  }
  function grietas(q,t){
    /* como un vidrio roto: rayos quebrados y trozos de anillo que los unen */
    const c=xy(q),X=c[0]+.5,Y=c[1]+.6,N=11,az=v=>(Math.random()-.5)*v,R=[.16,.42,.74,1.1],pt=[];let d='';
    for(let i=0;i<N;i++){const a=i/N*Math.PI*2+az(.3);pt.push(R.map(l=>[X+Math.cos(a+az(.22))*l*(1+az(.3)),Y+Math.sin(a+az(.22))*l*(1+az(.3))].map(v=>v.toFixed(2)).join(' ')));}
    pt.forEach((p,i)=>{d+='M'+p.slice(0,i%3?4:3).join('L');for(let j=0;j<3;j++)if(Math.random()<.62-j*.14)d+='M'+p[j]+'L'+pt[(i+1)%N][j];});
    const s=pon('cine-grieta','<svg viewBox="0 0 8 8"><path class="l" pathLength="1" d="'+d+'"/><path pathLength="1" d="'+d+'"/></svg>');
    anima(s,[{opacity:0,clipPath:'circle(0 at '+X*12.5+'% '+Y*12.5+'%)'},{opacity:1,clipPath:'circle(30% at '+X*12.5+'% '+Y*12.5+'%)',offset:.09},{opacity:1,clipPath:'circle(30% at '+X*12.5+'% '+Y*12.5+'%)',offset:.55},{opacity:0,clipPath:'circle(30% at '+X*12.5+'% '+Y*12.5+'%)'}],{delay:t,duration:1900,fill:'both'});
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
  return {entrada:entrada,volar:volar,mover:mover,mate:mate,remate:remate,RM:RM,vivo:()=>nodos.some(n=>n.isConnected&&n.className==='cine-noche'),puede:()=>!quieto(),letrero:letrero,camara:camara,limpiar:limpiar,rey:rey,jaques:jaques};
})();
