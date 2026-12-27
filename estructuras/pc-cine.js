/* Chess de L · cine: el movimiento de las piezas en Aprende Ajedrez, donde se aprende viendo.
     entrada(o)       las piezas caen al tablero en oleada, con la luz que lo barre
     volar(fen,o)     de una posición a otra: cada pieza vuela a su sitio, las nuevas caen y las que sobran se van
     mover(mv,o)      una jugada. La que se enseña brilla: se apaga el tablero, la pieza se levanta, viaja con estela y sombra, y golpea;
                      lo capturado se rompe. La respuesta del rival (o.brilla===false) solo se desliza hasta su casilla
     mate(rey,t)      la cámara se acerca, salen rayos y el rótulo JAQUE MATE
     letrero(texto,o) rótulo sobre el tablero · camara(casillas,o) acerca el tablero a esas casillas
   Todo devuelve lo que dura, en ms, y limpiar() lo corta. Con «reducir movimiento» no hace nada.
   Las señales (flechas, escudos, jaques) son de pc-escena.js. */
window.PCCine=(function(){
  'use strict';
  const L8='abcdefgh',CALMA=window.matchMedia?matchMedia('(prefers-reduced-motion: reduce)'):{matches:false};
  let vivas=[],nodos=[],relojes=[],alCortar=[];
  const quieto=()=>CALMA.matches||!boardEl.animate||!boardEl.offsetWidth;
  const xyDe=(q,o)=>{const f=L8.indexOf(q[0]),n=+q[1];return o==='w'?[f,8-n]:[7-f,n-1];},xy=q=>xyDe(q,state.orient);
  function anima(e,cu,op){const a=e.animate(cu,Object.assign({fill:'backwards'},op));vivas.push(a);return a;}
  function pon(cl,html,padre){const e=document.createElement('i');e.className=cl;e.setAttribute('aria-hidden','true');if(html)e.innerHTML=html;(padre||boardEl).appendChild(e);nodos.push(e);return e;}
  function enCasilla(e,q){const c=xy(q);e.style.left=c[0]*12.5+'%';e.style.top=c[1]*12.5+'%';return e;}
  const luego=(ms,f)=>relojes.push(setTimeout(f,ms));
  const pieza=q=>{const c=cellOf(q);return c&&c.querySelector('.pc:not(.pc-animada)');};
  const figura=(color,tipo)=>PIECES[color+tipo.toUpperCase()];
  function limpiar(){
    alCortar.forEach(f=>f());alCortar=[];
    vivas.forEach(a=>{try{a.cancel();}catch(e){}});nodos.forEach(e=>e.remove());relojes.forEach(clearTimeout);vivas=[];nodos=[];relojes=[];
    boardEl.classList.remove('cine-vuela');
  }
  /* mientras vuelan, las casillas no recortan a las piezas */
  function vuelan(ms){boardEl.classList.add('cine-vuela');luego(ms,()=>boardEl.classList.remove('cine-vuela'));}

  /* ---------- efectos sueltos ---------- */
  function onda(q,color,t,g){const e=enCasilla(pon('cine-onda'),q);e.style.setProperty('--c',color);anima(e,[{opacity:.95,transform:'scale(.2)'},{opacity:0,transform:'scale('+(g||2.4)+')'}],{delay:t,duration:620,easing:'cubic-bezier(.12,.7,.3,1)',fill:'forwards'});}
  function polvo(q,color,t,n,r){
    const W=boardEl.clientWidth/8;
    for(let i=0;i<n;i++){
      const e=enCasilla(pon('cine-mota'),q),a=i/n*Math.PI*2+Math.random()*.5,l=W*(r||.9)*(.55+Math.random()*.7),x=Math.cos(a)*l,y=Math.sin(a)*l;e.style.background=i%3?color:'#fff';
      anima(e,[{opacity:1,transform:'scale('+(.7+Math.random())+')'},{opacity:1,transform:'translate('+x*.8+'px,'+(y*.8-W*.18)+'px) scale(1)',offset:.55},{opacity:0,transform:'translate('+x+'px,'+(y+W*.3)+'px) scale(.2)'}],{delay:t,duration:640+Math.random()*320,easing:'cubic-bezier(.15,.7,.4,1)',fill:'forwards'});
    }
  }
  function golpe(t,f){const m=boardEl.parentNode;anima(m,[0,-1,.8,-.5,.3,0].map((v,i)=>({transform:'translate('+v*f*(i%2?1:.4)+'px,'+v*f+'px)'})),{delay:t,duration:300,fill:'none'});}
  /* la pieza capturada se rompe en pedazos */
  function romper(q,html,t){
    const W=boardEl.clientWidth/8,N=4;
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
    boardEl.querySelectorAll('.sq').forEach(c=>{
      const e=c.querySelector('.pc'),p=xy(c.dataset.sq),t=(p[0]+(7-p[1]))*34;
      if(e){max=Math.max(max,t);anima(e,[{opacity:0,transform:'translateY(-170%) scale(1.45)',easing:'cubic-bezier(.5,0,.9,.6)'},{opacity:1,transform:'translateY(0) scale(1.06,.9)',offset:.58,easing:'ease-out'},{transform:'translateY(-13%) scale(.99,1.03)',offset:.76,easing:'ease-in'},{opacity:1,transform:'none'}],{delay:T+t+120,duration:560});}
    });
    const l=pon('cine-luz');anima(l,[{transform:'translateX(-120%) skewX(-18deg)'},{transform:'translateX(240%) skewX(-18deg)'}],{delay:T,duration:1150,easing:'cubic-bezier(.4,0,.3,1)',fill:'both'});
    return T+max+680;
  }
  function volar(antes,oAntes){
    if(quieto()||!antes)return 0;
    limpiar();
    const v=leer(antes),n=leer(state.game.fen()),W=boardEl.clientWidth/8,libres=Object.keys(v),pares=[],nuevas=[];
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
    const W=boardEl.clientWidth/8,A=xy(desde),B=xy(q),x=(A[0]-B[0])*W,y=(A[1]-B[1])*W,l=Math.hypot(A[0]-B[0],A[1]-B[1]),salto=op.salto,alto=W*(salto?.85:.32),ms=Math.min(980,480+l*62)+(salto?90:0);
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
    const e=pieza(q);if(!e)return;const W=boardEl.clientWidth/8,A=xy(desde),B=xy(q);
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
    const color=mv.color===(o&&o.heroe||state.orient)?'var(--es-tuya)':'var(--es-rival)',salto=mv.piece==='n';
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
    if(/[+#]/.test(mv.san)){const k=rey(state.game.turn());if(k){rayo(mv.to,k,g+40);golpe(g+120,4);}}
    return {golpe:g,ms:ms+120};
  }
  const rey=c=>{for(const f of L8)for(let n=1;n<9;n++){const p=state.game.get(f+n);if(p&&p.type==='k'&&p.color===c)return f+n;}return null;};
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
    boardEl.style.transformOrigin='0 0';anima(boardEl,cu,{delay:o.t||0,duration:o.ms,fill:'none'});
    return o.ms;
  }
  /* capa del tamaño del tablero pero fuera de él: la cámara no la agranda */
  function marco(){
    const m=pon('cine-marco','',boardEl.offsetParent||boardEl.parentNode);
    m.style.cssText='left:'+boardEl.offsetLeft+'px;top:'+boardEl.offsetTop+'px;width:'+boardEl.offsetWidth+'px;height:'+boardEl.offsetHeight+'px';return m;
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
  return {entrada:entrada,volar:volar,mover:mover,mate:mate,letrero:letrero,camara:camara,limpiar:limpiar,rey:rey};
})();
