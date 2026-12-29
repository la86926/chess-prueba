/* Chess de L · escenas: las explicaciones animadas sobre el tablero de Aprende Ajedrez.
   Cada señal cuenta lo que pasa, en orden y una por una:
     mov      la pieza recorre el camino (fantasma) y deja su silueta en la llegada
     ataque   el rayo sale de la pieza, llega al blanco y lo apunta · amenaza: igual, latiendo
     defensa  la línea llega y aparece el escudo
     linea    la luz recorre las casillas una por una; si hay una pieza en medio, queda sujeta (clavada)
     oposicion, camino y cuadrado: reyes frente a frente, ruta de una pieza y regla del cuadrado
   Marcas: clave, amenazada, defendida, indefensa, jaque, escape, bloqueada (el rey lo intenta y rebota).
     barrera  sola, sin escribirla: cuando el rey (o una torre, en la escalera) le cierra al otro rey la fila o columna de al lado,
              se pinta esa tabla con transparencia; el rey rival choca con ella y queda en un pasillo contra el borde (función «barrera»)
   El color dice de quién es: verde lo tuyo, rojo lo del rival; azul defiende y violeta señala.
   Usa «state», «boardEl», «cellOf» y «PIECES» del tablero común. */
window.PCEscena=(function(){
  'use strict';
  const NS='http://www.w3.org/2000/svg',L8='abcdefgh';
  const CALMA=window.matchMedia?matchMedia('(prefers-reduced-motion: reduce)'):{matches:false};
  const VERDE='var(--es-tuya)',ROJO='var(--es-rival)',AZUL='var(--es-def)',VIOLETA='var(--es-clave)',GRIS='var(--es-gris)';
  let vivas=[],relojes=[],bajo=null,alto=null,tocadas=new Set(),muroVisto='';

  /* ---------- geometría ---------- */
  const xy=q=>{const f=L8.indexOf(q[0]),n=+q[1];return state.orient==='w'?[f,8-n]:[7-f,n-1];};
  const centro=q=>{const c=xy(q);return [c[0]+.5,c[1]+.5];};
  const num=v=>+v.toFixed(3);
  function entre(a,b){ /* casillas en línea desde a hasta b, con las dos */
    const x=L8.indexOf(a[0]),y=+a[1],X=L8.indexOf(b[0]),Y=+b[1],n=Math.max(Math.abs(X-x),Math.abs(Y-y)),o=[];
    if(!(x===X||y===Y||Math.abs(X-x)===Math.abs(Y-y)))return [a,b];
    for(let i=0;i<=n;i++)o.push(L8[x+Math.sign(X-x)*i]+(y+Math.sign(Y-y)*i));return o;
  }
  const pieza=q=>state.game.get(q);
  function ataca(a,b){
    const p=pieza(a);if(!p||a===b)return false;
    const dx=L8.indexOf(b[0])-L8.indexOf(a[0]),dy=b[1]-a[1],ax=Math.abs(dx),ay=Math.abs(dy);
    if(p.type==='n')return ax*ay===2;
    if(p.type==='k')return Math.max(ax,ay)===1;
    if(p.type==='p')return ax===1&&dy===(p.color==='w'?1:-1);
    const recta=!dx||!dy,diag=ax===ay;
    if(!(p.type==='q'?recta||diag:p.type==='r'?recta:diag))return false;
    return entre(a,b).slice(1,-1).every(q=>!pieza(q));
  }
  const TODAS=[];for(const f of L8)for(let n=1;n<9;n++)TODAS.push(f+n);
  const atacantes=(q,c)=>TODAS.filter(s=>{const p=pieza(s);return p&&p.color===c&&ataca(s,q);});
  const otro=c=>c==='w'?'b':'w';
  const rey=c=>TODAS.find(s=>{const p=pieza(s);return p&&p.type==='k'&&p.color===c;});
  const vecinas=q=>{const x=L8.indexOf(q[0]),y=+q[1],o=[];for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const f=L8[x+i],n=y+j;if((i||j)&&f&&n>0&&n<9)o.push(f+n);}return o;};

  /* ---------- piezas de dibujo ---------- */
  function capaSvg(cl){const s=document.createElementNS(NS,'svg');s.setAttribute('viewBox','0 0 8 8');s.setAttribute('class','es-capa '+cl);s.setAttribute('aria-hidden','true');boardEl.appendChild(s);return s;}
  function nodo(padre,tag,at,html){const e=document.createElementNS(NS,tag);for(const k in at)e.setAttribute(k,at[k]);if(html)e.innerHTML=html;padre.appendChild(e);return e;}
  function anima(e,cuadros,op){if(!e||!e.animate)return null;const a=e.animate(cuadros,Object.assign({fill:'backwards'},op));vivas.push(a);return a;}
  const luego=(ms,f)=>relojes.push(setTimeout(f,ms));
  const SUAVE='cubic-bezier(.22,1,.36,1)',REBOTE='cubic-bezier(.3,1.5,.5,1)';
  /* trazo que se dibuja solo; devuelve la línea */
  function trazo(padre,d,at,t0,ms){
    const p=nodo(padre,'path',Object.assign({d:d,fill:'none','stroke-linecap':'round','stroke-linejoin':'round',pathLength:1},at));
    if(ms){p.setAttribute('stroke-dasharray','1 1');anima(p,[{strokeDashoffset:1.02,opacity:0},{strokeDashoffset:.97,opacity:1,offset:.03},{strokeDashoffset:0,opacity:1}],{delay:t0,duration:ms,easing:'cubic-bezier(.45,0,.2,1)'});}
    return p;
  }
  function brota(e,t0,ms,desde){e.style.transformBox='fill-box';e.style.transformOrigin='center';anima(e,[{opacity:0,transform:'scale('+(desde||.3)+')'},{opacity:1,transform:'scale(1.12)',offset:.65},{opacity:1,transform:'none'}],{delay:t0,duration:ms||340,easing:'ease-out'});return e;}
  const aparece=(e,t0,ms)=>{anima(e,[{opacity:0},{opacity:1}],{delay:t0,duration:ms||260});return e;};
  /* un elemento viaja por un trazo ya dibujado (se mide el trazo: funciona igual en todos los navegadores) */
  function viaja(e,p,t0,ms,easing){
    const L=p.getTotalLength(),cu=[];for(let i=0;i<=16;i++){const q=p.getPointAtLength(L*i/16);cu.push({transform:'translate('+num(q.x)+'px,'+num(q.y)+'px)',opacity:1,offset:i/16*.95});}
    cu.push({transform:cu[16].transform,opacity:0,offset:1});e.style.transformOrigin='0 0';e.style.opacity=0;anima(e,cu,{delay:t0,duration:ms,easing:easing||'cubic-bezier(.45,0,.2,1)',fill:'forwards'});
  }
  /* camino de una pieza: recto, o en arco si es un salto de caballo */
  function ruta(a,b,corta,larga){
    const A=centro(a),B=centro(b),dx=B[0]-A[0],dy=B[1]-A[1],l=Math.hypot(dx,dy),salto=Math.abs(Math.abs(dx*dy)-2)<.01&&l<2.3;
    if(!salto){const u=[dx/l,dy/l],i=[A[0]+u[0]*corta,A[1]+u[1]*corta],f=[B[0]-u[0]*larga,B[1]-u[1]*larga];return {i:i,f:f,u:u,l:l,d:'M'+num(i[0])+' '+num(i[1])+'L'+num(f[0])+' '+num(f[1])};}
    const s=dx*dy>0?1:-1,c=[(A[0]+B[0])/2-dy*.24*s,(A[1]+B[1])/2+dx*.24*s],v=(p,q)=>{const x=q[0]-p[0],y=q[1]-p[1],m=Math.hypot(x,y);return [x/m,y/m];};
    const u0=v(A,c),u1=v(c,B),i=[A[0]+u0[0]*corta,A[1]+u0[1]*corta],f=[B[0]-u1[0]*larga,B[1]-u1[1]*larga];
    return {i:i,f:f,u:u1,l:l*1.15,d:'M'+num(i[0])+' '+num(i[1])+'Q'+num(c[0])+' '+num(c[1])+' '+num(f[0])+' '+num(f[1])};
  }
  const punta=(p,u,t)=>{const x=(s,q)=>num(p[0]+u[0]*s-u[1]*q)+' '+num(p[1]+u[1]*s+u[0]*q);return 'M'+x(-.05,-t*.62)+'L'+x(t,0)+'L'+x(-.05,t*.62)+'Q'+x(.04,0)+' '+x(-.05,-t*.62)+'z';};
  let serie=0;
  function flecha(a,b,color,o){
    const r=ruta(a,b,.34,o.larga||.5),id='es'+(++serie),ms=o.anima?Math.min(620,300+r.l*70)*o.k:0;
    const g=nodo(bajo,'g',{class:'es-flecha '+(o.cl||'')});
    nodo(g,'linearGradient',{id:id,gradientUnits:'userSpaceOnUse',x1:r.i[0],y1:r.i[1],x2:r.f[0],y2:r.f[1]+.0001},'<stop offset="0" style="stop-color:'+color+';stop-opacity:.25"/><stop offset=".5" style="stop-color:'+color+';stop-opacity:.95"/>');
    trazo(g,r.d,{style:'stroke:'+color,'stroke-width':(o.w||.15)*2.5,opacity:.2,class:'es-halo'},o.t,ms);
    const p=trazo(g,r.d,{stroke:'url(#'+id+')','stroke-width':o.w||.15},o.t,ms);
    const luz=nodo(g,'path',{d:r.d,class:'es-energia'});if(ms)aparece(luz,o.t+ms,300);
    const h=nodo(alto,'path',{d:punta(r.f,r.u,o.punta||.3),style:'fill:'+color});
    if(ms){
      anima(h,[{opacity:0},{opacity:1}],{delay:o.t+ms-90,duration:120});
      /* chispa que va por delante del trazo */
      viaja(nodo(alto,'circle',{r:.1,fill:'#fff',class:'es-chispa'}),p,o.t,ms);
      /* al llegar, un impacto */
      const c=centro(b),im=nodo(alto,'circle',{cx:c[0],cy:c[1],r:.42,fill:'none',style:'stroke:'+color,'stroke-width':.07});im.style.transformBox='fill-box';im.style.transformOrigin='center';im.style.opacity=0;
      anima(im,[{opacity:.95,transform:'scale(.35)'},{opacity:0,transform:'scale(1.7)'}],{delay:o.t+ms-40,duration:480,easing:'ease-out',fill:'forwards'});
    }
    return {t:o.t+ms,g:g,h:h,p:p};
  }
  /* cuatro esquinas que se cierran sobre la casilla */
  function mira(q,color,o){
    const c=xy(q),x=c[0]+.07,y=c[1]+.07,s=.86,b=.24,r=.12;
    const e=nodo(alto,'path',{class:'es-mira'+(o.late?' late':''),d:'M'+x+' '+(y+b)+'V'+(y+r)+'Q'+x+' '+y+' '+(x+r)+' '+y+'H'+(x+b)+'M'+(x+s-b)+' '+y+'H'+(x+s-r)+'Q'+(x+s)+' '+y+' '+(x+s)+' '+(y+r)+'V'+(y+b)+'M'+(x+s)+' '+(y+s-b)+'V'+(y+s-r)+'Q'+(x+s)+' '+(y+s)+' '+(x+s-r)+' '+(y+s)+'H'+(x+s-b)+'M'+(x+b)+' '+(y+s)+'H'+(x+r)+'Q'+x+' '+(y+s)+' '+x+' '+(y+s-r)+'V'+(y+s-b),style:'stroke:'+color});
    const f=nodo(bajo,'rect',{x:c[0],y:c[1],width:1,height:1,style:'fill:'+color,opacity:.2});
    if(o.anima){e.style.transformBox='fill-box';e.style.transformOrigin='center';anima(e,[{opacity:0,transform:'scale(1.7)'},{opacity:1,transform:'scale(.92)',offset:.7},{opacity:1,transform:'none'}],{delay:o.t,duration:360*o.k,easing:'ease-out'});aparece(f,o.t+120,240);}
  }
  function tiembla(q,t,fuerte){
    if(state.game.in_checkmate()&&q===rey(state.game.turn()))return; /* muerto, no se mueve */
    const c=cellOf(q),p=c&&c.querySelector('.pc');if(!p)return;const f=fuerte||1;
    anima(p,[0,-5,5,-3,3,0].map(v=>({transform:'translateX('+v*f+'%) rotate('+v*f*.6+'deg)'})),{delay:t,duration:380,fill:'none'});
  }
  /* insignia en la esquina de la casilla */
  const GLIFO={escudo:'<path d="M0-.13L.105-.085V.02C.105.09.06.13 0 .155-.06.13-.105.09-.105.02V-.085z" fill="#fff"/>',
    duda:'<path d="M-.055-.06C-.055-.13.06-.13.06-.055.06 0 0 0 0 .045" fill="none" stroke="#fff" stroke-width=".045" stroke-linecap="round"/><circle cy=".11" r=".028" fill="#fff"/>',
    alerta:'<path d="M0-.12V.03" stroke="#fff" stroke-width=".055" stroke-linecap="round"/><circle cy=".11" r=".032" fill="#fff"/>',
    no:'<path d="M-.07-.07L.07.07M.07-.07L-.07.07" stroke="#fff" stroke-width=".05" stroke-linecap="round"/>',
    si:'<path d="M-.085.005L-.025.065L.09-.06" fill="none" stroke="#fff" stroke-width=".05" stroke-linecap="round" stroke-linejoin="round"/>'};
  function insignia(q,color,gl,o,enMedio){
    const c=xy(q),x=enMedio?c[0]+.5:Math.min(c[0]+.83,7.8),y=enMedio?c[1]+.5:Math.max(c[1]+.17,.2),g=nodo(alto,'g',{transform:'translate('+x+' '+y+')'});
    const h=nodo(g,'g',{class:'es-insignia'},'<circle r=".19" fill="#fff"/><circle r=".165" style="fill:'+color+'"/>'+GLIFO[gl]);
    if(o.anima)brota(h,o.t,360*o.k,.1);
  }
  function casilla(q,color,o){
    const c=xy(q),e=nodo(bajo,'rect',{x:c[0]+.04,y:c[1]+.04,width:.92,height:.92,rx:.2,class:'es-casilla',style:'fill:'+color+';stroke:'+color});
    if(o.anima)brota(e,o.t,420*o.k,1.5);
    return e;
  }
  const tinte=(q,color,op,o)=>{const c=xy(q),e=nodo(bajo,'rect',{x:c[0],y:c[1],width:1,height:1,style:'fill:'+color,opacity:op});if(o&&o.anima)anima(e,[{opacity:0},{opacity:op*1.9,offset:.35},{opacity:op}],{delay:o.t,duration:420});return e;};
  /* fantasma de la pieza de q que recorre el camino */
  function fantasma(q,camino,o){
    const cel=cellOf(q)||null,pz=cel&&cel.querySelector('.pc');if(!pz||!o.anima)return;
    const e=document.createElement('i'),A=xy(camino[0]);e.className='es-fantasma';e.innerHTML=pz.innerHTML;e.style.left=A[0]*12.5+'%';e.style.top=A[1]*12.5+'%';boardEl.appendChild(e);
    const W=boardEl.clientWidth/8,n=camino.length-1,cu=[{transform:'none',opacity:0,offset:0},{transform:'scale(1.1)',opacity:.92,offset:.12}],tr=(x,y,s)=>'translate('+(x-A[0])*W+'px,'+(y-A[1])*W+'px) scale('+s+')';
    for(let i=1;i<=n;i++){const a=xy(camino[i-1]),b=xy(camino[i]),t0=.12+(i-1)*.7/n,t1=.12+i*.7/n;cu.push({transform:tr((a[0]+b[0])/2,(a[1]+b[1])/2-.16,1.2),opacity:.92,offset:(t0+t1)/2},{transform:tr(b[0],b[1],1.04),opacity:.92,offset:t1});}
    if(o.rebota){const b=xy(camino[n]),m=[(A[0]*.45+b[0]*.55),(A[1]*.45+b[1]*.55)];cu.length=2;cu.push({transform:tr(m[0],m[1],1.05),opacity:.92,offset:.5},{transform:tr(m[0]-(b[0]-A[0])*.12,m[1]-(b[1]-A[1])*.12,1),opacity:.85,offset:.62},{transform:'none',opacity:.6,offset:.9});}
    cu.push({transform:cu[cu.length-1].transform,opacity:0,offset:1});
    anima(e,cu,{delay:o.t,duration:o.ms,iterations:o.veces||1,easing:'ease-in-out',fill:'both'});
  }
  function silueta(q,desde,o){
    const cel=cellOf(desde),pz=cel&&cel.querySelector('.pc');if(!pz||pieza(q))return;
    const e=document.createElement('i'),A=xy(q);e.className='es-silueta';e.innerHTML=pz.innerHTML;e.style.left=A[0]*12.5+'%';e.style.top=A[1]*12.5+'%';boardEl.appendChild(e);
    if(o.anima)anima(e,[{opacity:0},{opacity:.42}],{delay:o.t,duration:300});
  }

  /* ---------- señales ---------- */
  function sMov(a,b,o,medio){
    const p=pieza(a),color=p&&p.color!==o.heroe?ROJO:VERDE,c=[a].concat(medio||[],[b]);
    if(medio){ /* recorrido de varias casillas: una línea seguida que se va trazando */
      const fin=ruta(c[c.length-2],b,.1,.4),pts=[centro(a)].concat(medio.map(centro),[fin.f]),l=trazo(bajo,'M'+pts.map(p=>num(p[0])+' '+num(p[1])).join('L'),{style:'stroke:'+color,'stroke-width':.1,opacity:.85},o.t,o.anima?c.length*230*o.k:0),h=nodo(alto,'path',{d:punta(fin.f,fin.u,.28),style:'fill:'+color});
      if(o.anima)aparece(h,o.t+c.length*230*o.k,160);
    }else c.slice(1).forEach((q,i)=>{const r=ruta(c[i],q,i?.08:.3,i===c.length-2?.42:.08),l=nodo(bajo,'path',{d:r.d,class:'es-puntos',style:'stroke:'+color});if(o.anima)aparece(l,o.t,300);if(i===c.length-2){const h=nodo(alto,'path',{d:punta(r.f,r.u,.28),style:'fill:'+color});if(o.anima)aparece(h,o.t+500*o.k,200);}});
    const ms=(760+c.length*170)*o.k;fantasma(a,c,{anima:o.anima,t:o.t,ms:ms,veces:2});silueta(b,a,{anima:o.anima,t:o.t+ms*.8});
    return ms;
  }
  function sAtaque(a,b,o,amenaza){
    const p=pieza(a),t=pieza(b),color=p&&p.color!==o.heroe?ROJO:VERDE,f=flecha(a,b,color,{anima:o.anima,t:o.t,k:o.k,cl:amenaza?'marcha':''});
    if(t)mira(b,color,{anima:o.anima,t:f.t-60,k:o.k,late:amenaza});else casilla(b,color,{anima:o.anima,t:f.t-60,k:o.k});
    if(o.anima&&t)tiembla(b,f.t);
    return f.t-o.t+200*o.k;
  }
  function sDefensa(a,b,o){
    const f=flecha(a,b,AZUL,{anima:o.anima,t:o.t,k:o.k,w:.12,punta:.24});insignia(b,AZUL,'escudo',{anima:o.anima,t:f.t,k:o.k});
    return f.t-o.t+240*o.k;
  }
  function sLinea(a,b,o){
    const c=entre(a,b),p=pieza(a),paso=95*o.k,color=VIOLETA;
    c.forEach((q,i)=>{if(i)tinte(q,color,.26,{anima:o.anima,t:o.t+i*paso});});
    const r=ruta(a,b,.36,.16),ms=o.anima?c.length*paso:0,tr=trazo(bajo,r.d,{style:'stroke:'+color,'stroke-width':.075,opacity:.95},o.t,ms);
    const fin=nodo(alto,'circle',{cx:r.f[0],cy:r.f[1],r:.1,style:'fill:'+color,stroke:'#fff','stroke-width':.035});
    if(o.anima){brota(fin,o.t+ms-60,260,.1);viaja(nodo(alto,'circle',{r:.13,fill:'#fff',class:'es-chispa'}),tr,o.t,ms);}
    /* una sola pieza rival en medio y otra detrás: está clavada (o hay rayos X) */
    const en=c.slice(1,-1).filter(q=>pieza(q)),z=pieza(b);let extra=0;
    if(p&&en.length===1&&z&&pieza(en[0]).color!==p.color&&z.color!==p.color){
      mira(en[0],ROJO.replace('rival',p.color===o.heroe?'tuya':'rival'),{anima:o.anima,t:o.t+ms+80*o.k,k:o.k,late:true});
      if(o.anima)tiembla(en[0],o.t+ms+200*o.k,1.4);extra=420*o.k;
    }
    return ms+extra+120*o.k;
  }
  function sOposicion(a,b,o){
    const TONO=bajo.classList.contains('con-claves')?AZUL:VIOLETA; /* junto a las casillas clave, en azul */
    const A=centro(a),B=centro(b),n=Math.round(Math.max(Math.abs(B[0]-A[0]),Math.abs(B[1]-A[1]))),en=t=>[num(A[0]+(B[0]-A[0])*t),num(A[1]+(B[1]-A[1])*t)],i=en(.42/n),f=en(1-.42/n);
    const l=nodo(alto,'path',{d:'M'+i+'L'+f,class:'es-puntos fina',style:'stroke:'+TONO});if(o.anima)aparece(l,o.t,320);
    for(let k=1;k<n;k++){const c=en(k/n),e=nodo(alto,'circle',{cx:c[0],cy:c[1],r:.2,style:'fill:'+TONO,stroke:'#fff','stroke-width':.05});if(o.anima)brota(e,o.t+(140+k*150)*o.k,420,.1);}
    if(o.anima)[a,b].forEach(q=>{const c=cellOf(q),p=c&&c.querySelector('.pc'),d=Math.sign(centro(q===a?b:a)[1]-centro(q)[1]),h=Math.sign(centro(q===a?b:a)[0]-centro(q)[0]);if(p)anima(p,[{transform:'none'},{transform:'translate('+h*9+'%,'+d*9+'%)',offset:.5},{transform:'none'}],{delay:o.t+80,duration:560,fill:'none'});});
    return (360+n*150)*o.k;
  }

  /* ---------- regla del cuadrado: primero la diagonal, y de ella salen los lados ----------
     a = casilla del peón · b = esquina opuesta, en la última fila. La diagonal va de esquina a esquina. */
  function esquinas(a,b){
    const A=xy(a),B=xy(b),sx=Math.sign(B[0]-A[0])||1,sy=Math.sign(B[1]-A[1])||1;
    return {i:[A[0]+(sx>0?0:1),A[1]+(sy>0?0:1)],f:[B[0]+(sx>0?1:0),B[1]+(sy>0?1:0)],x:Math.min(A[0],B[0]),y:Math.min(A[1],B[1]),n:Math.abs(A[0]-B[0])+1};
  }
  function diagonal(g,a,b,color,o){
    const e=esquinas(a,b),c=entre(a,b),paso=230*o.k,ms=o.anima?c.length*paso:0,d='M'+e.i+'L'+e.f;
    c.forEach((q,i)=>{const r=xy(q),x=nodo(g,'rect',{x:r[0]+.06,y:r[1]+.06,width:.88,height:.88,rx:.18,class:'es-paso',style:'fill:'+color});if(o.anima)brota(x,o.t+(i+.35)*paso,320,.4);});
    const l=trazo(g,d,{class:'es-diagonal',style:'stroke:'+color},o.t,ms);
    if(o.anima&&!o.sinPunta){const p=nodo(g,'g',{class:'es-lapiz'},'<circle r=".2" style="fill:'+color+'" opacity=".35"/><circle r=".11" fill="#fff" style="stroke:'+color+'" stroke-width=".05"/>');viaja(p,l,o.t,ms+40);}
    return ms;
  }
  function lados(g,a,b,color,o){
    const e=esquinas(a,b),i=e.i,f=e.f,ms=o.anima?680*o.k:0;
    const r=nodo(g,'rect',{x:e.x,y:e.y,width:e.n,height:e.n,rx:.05,class:'es-area',style:'fill:'+color});if(o.anima)aparece(r,o.t+ms*.7,360);
    /* de cada punta de la diagonal nacen dos lados, que se encuentran en las otras dos esquinas */
    [[i,[i[0],f[1]]],[i,[f[0],i[1]]],[f,[i[0],f[1]]],[f,[f[0],i[1]]]].forEach(l=>trazo(g,'M'+l[0]+'L'+l[1],{class:'es-lado',style:'stroke:'+color},o.t,ms));
    if(o.anima)[i,f].concat([[i[0],f[1]],[f[0],i[1]]]).forEach((p,k)=>{const c=nodo(g,'circle',{cx:p[0],cy:p[1],r:.13,fill:'#fff',style:'stroke:'+color,'stroke-width':.06});brota(c,o.t+(k>1?ms-60:0),300,.1);anima(c,[{opacity:1},{opacity:0}],{delay:o.t+ms+500*o.k,duration:300,fill:'forwards'});});
    return ms;
  }
  function cuadrado(svg,a,b,o){
    const g=nodo(svg,'g',{class:'es-cuadrado'}),color=o.color||VERDE,t1=diagonal(g,a,b,color,o),p=o.anima?160*o.k:0,t2=lados(g,a,b,color,Object.assign({},o,{t:o.t+t1+p}));
    return t1+p+t2+(o.anima?300*o.k:0);
  }
  /* ---------- marcas ---------- */
  function mBloqueada(q,o){
    /* si es la salida de un rey: lo intenta, choca y se ve quién la vigila */
    const ocup=pieza(q);let r=null;
    for(const c of state.game.game_over()?[o.rey]:[otro(o.heroe),o.heroe])if(!r){const k=rey(c);if(k&&vecinas(k).includes(q)&&(atacantesSinRey(q,otro(c),k).length||(ocup&&ocup.color===c)))r={k:k,c:c};}
    if(r&&!ocup&&o.anima){
      const de=atacantesSinRey(q,otro(r.c),r.k)[0],col=otro(r.c)===o.heroe?VERDE:ROJO;
      if(de){const u=ruta(de,q,.3,.3),l=trazo(bajo,u.d,{style:'stroke:'+col,'stroke-width':.07},o.t+180*o.k,260*o.k);anima(l,[{opacity:1},{opacity:1,offset:.7},{opacity:.0}],{delay:o.t+180*o.k,duration:1500*o.k,fill:'forwards'});}
      if(!state.game.in_checkmate())fantasma(r.k,[r.k,q],{anima:true,t:o.t,ms:720*o.k,rebota:true});
    }
    if(ocup)return 0;
    tinte(q,ROJO,.2,o.anima?{anima:true,t:o.t+300*o.k}:null);insignia(q,ROJO,'no',{anima:o.anima,t:o.t+330*o.k,k:o.k},true);
    return 330*o.k;
  }
  /* quién vigila q si el rey se quitara de en medio (al huir en línea recta sigue en jaque) */
  function atacantesSinRey(q,c,k){
    const g=state.game,p=g.get(k);g.remove(k);const r=atacantes(q,c);g.put(p,k);return r;
  }
  function mJaque(q,o){
    const p=pieza(q);if(!p)return 0;const c=centro(q),col=p.color===o.heroe?ROJO:VERDE,g=nodo(bajo,'g',{class:'es-jaque',style:'--c:'+col},'<circle class="f" cx="'+c[0]+'" cy="'+c[1]+'" r=".5"/><circle class="o" cx="'+c[0]+'" cy="'+c[1]+'" r=".5"/><circle class="o b" cx="'+c[0]+'" cy="'+c[1]+'" r=".5"/>');
    if(o.anima){aparece(g,o.t,200);tiembla(q,o.t,1.3);}
    return 200*o.k;
  }
  function marca(m,o){
    const q=m[0],p=pieza(q);
    switch(m[1]){
      case 'jaque':return mJaque(q,o);
      case 'bloqueada':return mBloqueada(q,o);
      case 'escape':{const k=[state.game.turn(),otro(state.game.turn())].map(rey).find(s=>s&&vecinas(s).includes(q));casilla(q,VERDE,Object.assign({},o,{t:o.t+(k?260*o.k:0)}));if(k)fantasma(k,[k,q],{anima:o.anima,t:o.t,ms:760*o.k});return 220*o.k;}
      case 'amenazada':{const col=p&&p.color===o.heroe?ROJO:VERDE;mira(q,col,{anima:o.anima,t:o.t,k:o.k,late:true});if(o.anima)tiembla(q,o.t+160);return 260*o.k;}
      case 'mala':insignia(q,ROJO,'duda',o);if(o.anima)tiembla(q,o.t+80);return 300*o.k; /* la jugada equivocada */
      case 'indefensa':insignia(q,'var(--es-aviso)','duda',o);if(o.anima)tiembla(q,o.t+80);return 300*o.k;
      case 'defendida':insignia(q,AZUL,'escudo',o);return 300*o.k;
      case 'tomada':casilla(q,ROJO,m[2]==='ya'?Object.assign({},o,{anima:false}):o);return m[2]==='ya'?0:240*o.k; /* casilla clave que pisa el rey rival */
      case 'buena':casilla(q,VERDE,o);return 240*o.k;
      default:{const e=casilla(q,VIOLETA,o);if(m[3])e.classList.add(m[3]);return 190*o.k;}
    }
  }

  /* ---------- la barrera ----------
     La tabla de un rey: las tres casillas que cuida delante de él y que el otro rey no puede pisar. Aparece sola:
       tunel     k está en el borde y la tabla es la línea vecina (o toda la línea de una torre o dama, en la escalera)
       frente    los reyes quedan a dos líneas: oposición, finales de peones y mates con el rey solo
       escolta   el rey va al lado de su peón y cuida las casillas por donde va a pasar
     Una vez puesta sigue a su rey, jugada a jugada, hasta que cambia el problema o los reyes se alejan. */
  const nq=q=>[L8.indexOf(q[0]),q[1]-1],cq=(x,y)=>x<0||x>7||y<0||y>7?'':L8[x]+(y+1);
  /* la tabla del rey r hacia el eje e (0 columnas, 1 filas) y el lado s */
  function tablaDe(r,e,s){const R=nq(r),v=R[e]+s,o=1-e;return v<0||v>7?[]:[-1,0,1].map(i=>R[o]+i).map(i=>e?cq(i,v):cq(v,i)).filter(Boolean);}
  function unaBarrera(heroe,antes){
    const g=state.game,fin=g.in_checkmate()||g.in_stalemate(),de=c=>TODAS.filter(q=>{const p=pieza(q);return p&&p.color===c&&p.type!=='k';}),tipos=l=>l.map(q=>pieza(q).type);
    const todas=tipos(de('w').concat(de('b'))),peones=todas.length>0&&todas.every(t=>t==='p');let vale=null;
    for(const d of fin?[g.turn()]:peones?[otro(heroe||'w')]:['w','b']){
      const c=otro(d),k=rey(d),r=rey(c);if(!k||!r)continue;
      const mias=de(c),suyas=de(d),t=tipos(mias),fuertes=t.filter(x=>'qr'.includes(x)).length,K=nq(k),R=nq(r),op=[];
      const pon=(o)=>op.push(Object.assign({k:k,c:c,de:r,fin:fin,junto:o.q.filter(q=>vecinas(k).includes(q))},o));
      if(fin||(suyas.length<2&&!suyas.some(q=>pieza(q).type==='p')&&(fuertes||t.filter(x=>'bn'.includes(x)).length>1)))[0,1].forEach(e=>{
        if(K[e]%7)return;const s=K[e]?1:-1,v=K[e]-s,o=1-e,cas=i=>i<0||i>7?'':e?cq(i,v):cq(v,i),junto=[-1,0,1].map(i=>cas(K[o]+i)).filter(Boolean);
        if(junto.some(q=>pieza(q)&&pieza(q).color===d)||junto.filter(pieza).length>1)return;
        if(R[e]===K[e]-2*s){const q=tablaDe(r,e,s),n=q.filter(x=>junto.includes(x)).length;if(n>1)pon({n:10+n,q:q,e:e,s:s,tunel:true});}
        if(fin||(!suyas.length&&fuertes>1))for(let i=0;i<8;i++){
          const p=pieza(cas(i));if(!p||p.color!==c||!'rq'.includes(p.type)||ataca(cas(i),k))continue;
          let a=i,b=i;while(a>0&&!pieza(cas(a-1)))a--;while(b<7&&!pieza(cas(b+1)))b++;
          const q=[];for(let j=a;j<=b;j++)q.push(cas(j));if(junto.every(x=>q.includes(x)))pon({n:9,q:q,de:cas(i),e:e,s:s,tunel:true,linea:true});
        }
      });
      const solo=!suyas.length&&(fuertes||t.filter(x=>'bn'.includes(x)).length>1),cerca=q=>TODAS.some(z=>{const p=pieza(z);return p&&p.type==='p'&&q.some(x=>Math.abs(nq(x)[0]-nq(z)[0])<3);});
      if(peones||(solo&&(antes||!g.in_check()))){
        [0,1].forEach(e=>{
          const o=1-e,l=K[e]-R[e],u=Math.abs(K[o]-R[o]),s=Math.sign(l),q=tablaDe(r,e,s);
          /* oposición distante: en la misma línea, con tres casillas en medio, y le toca al rival */
          if(peones&&!u&&Math.abs(l)===4&&g.turn()===d&&cerca(q)){pon({n:2,q:q,e:e,s:s,frente:true});return;}
          if(Math.abs(l)!==2||u>1||(peones&&!cerca(q)))return;
          if(peones&&!e&&u&&K[0]%7&&!q.some(x=>mias.some(z=>z[0]===x[0])))return; /* de lado, solo si por ahí pasa su peón */
          const j=q.filter(x=>vecinas(k).includes(x)&&!(pieza(x)&&pieza(x).color===d));if(j.length>1&&j.some(x=>!pieza(x)))pon({n:4+j.length,q:q,e:e,s:s,frente:!u});
        });
        /* escolta: la columna de su peón, por delante de él */
        if(peones)mias.forEach(z=>{const P=nq(z),s=P[0]-R[0],m=c==='w'?1:-1;if(Math.abs(s)!==1)return;const q=tablaDe(r,0,s),libre=q.filter(x=>(nq(x)[1]-P[1])*m>0&&!pieza(x));if(libre.length>1&&Math.max(Math.abs(K[0]-R[0]),Math.abs(K[1]-R[1]))<3)pon({n:3,q:q,e:0,s:s});});
      }
      op.sort((a,b)=>b.n-a.n);
      /* ya estaba puesta: acompaña a su rey, y mientras siga tapándole el paso al otro no cambia de lado */
      if((!op[0]||(op[0].n===3&&tablaDe(r,(antes||op[0]).e,(antes||op[0]).s).some(q=>vecinas(k).includes(q))))&&antes&&!antes.linea&&antes.c===c&&(peones||solo||fin)&&Math.max(Math.abs(K[0]-R[0]),Math.abs(K[1]-R[1]))<4){
        const q=tablaDe(r,antes.e,antes.s),j=q.filter(x=>vecinas(k).includes(x));if(q.length&&(!fin||j.length))op[0]={n:1,q:q,de:r,k:k,c:c,fin:fin,junto:j,e:antes.e,s:antes.s,sigue:true};
      }
      if(op[0]&&(!vale||op[0].n>vale.n))vale=op[0];
    }
    return vale;
  }
  /* se recorre la línea desde su primera posición: así la tabla no depende de cómo se llegó a ella (‹, ›, número o enlace) */
  let hecha={};
  function barrera(heroe){
    const g=state.game,h=[],clave=g.history().join(' ')+'|'+g.fen()+'|'+heroe;if(hecha.clave===clave)return hecha.b;
    let m,b;while((m=g.undo()))h.push(m);
    b=unaBarrera(heroe,null);while((m=h.pop())){g.move({from:m.from,to:m.to,promotion:m.promotion});b=unaBarrera(heroe,b);}
    hecha={clave:clave,b:b};return b;
  }
  function sBarrera(b,o){
    const A=xy(b.q[0]),B=xy(b.q[b.q.length-1]),x=Math.min(A[0],B[0]),y=Math.min(A[1],B[1]),w=Math.abs(A[0]-B[0])+1,h=Math.abs(A[1]-B[1])+1,hor=b.e===1,D=centro(b.de);
    const g=nodo(bajo,'g',{class:'es-barrera'}),t=nodo(g,'rect',{x:x+.04,y:y+.04,width:w-.08,height:h-.08,rx:.16,class:'t'});
    if(!o.anima)return 0;
    /* nace en quien la sostiene y se abre hacia los lados */
    const org=((D[0]-x)/w*100).toFixed(1)+'% '+((D[1]-y)/h*100).toFixed(1)+'%',ms=480*o.k;
    t.style.transformBox='fill-box';t.style.transformOrigin=org;{const s=hor?'scaleX':'scaleY';anima(t,[{opacity:0,transform:s+'(.02)'},{opacity:1,transform:s+'(1.04)',offset:.75},{opacity:1,transform:'none'}],{delay:o.t,duration:ms,easing:'cubic-bezier(.3,.8,.3,1)'});}
    if(b.fin||!o.rebote||!b.junto.length)return ms;
    /* el rey rival intenta pasar y rebota */
    const c=centro(b.k),q=b.junto.slice().sort((m,n)=>Math.hypot(centro(m)[0]-c[0],centro(m)[1]-c[1])-Math.hypot(centro(n)[0]-c[0],centro(n)[1]-c[1]))[0],t1=o.t+ms+60*o.k,v=860*o.k;
    if(q){fantasma(b.k,[b.k,q],{anima:true,t:t1,ms:v,rebota:true});anima(t,[{fillOpacity:.42},{fillOpacity:.85,offset:.3},{fillOpacity:.42}],{delay:t1+v*.44,duration:420*o.k,fill:'none'});}
    return ms+v;
  }

  /* ---------- foco: al empezar se apaga lo que no participa ---------- */
  function foco(casillas,ms,t){
    const id='esf'+(++serie),s=capaSvg('es-foco');
    s.innerHTML='<defs><mask id="'+id+'"><rect width="8" height="8" fill="#fff"/>'+casillas.map(q=>{const c=xy(q);return '<rect x="'+(c[0]-.02)+'" y="'+(c[1]-.02)+'" width="1.040" height="1.040" rx=".1" fill="#000"/>';}).join('')+'</mask></defs><rect width="8" height="8" class="v" mask="url(#'+id+')"/>';
    anima(s,[{opacity:0},{opacity:1,offset:Math.min(.25,260/ms)},{opacity:1,offset:.8},{opacity:0}],{delay:t||0,duration:ms,fill:'both'});
  }

  /* ---------- la escena completa ----------
     o: flechas, marcas, anima, velocidad, heroe (color de quien aprende), jugada (la que se acaba de hacer),
        completar (añade solo lo que se deduce de la posición), sinFoco (no apaga el tablero), nombradas (casillas que dice el texto), texto
     Devuelve lo que dura, en ms. */
  function limpiar(){
    vivas.forEach(a=>{try{a.cancel();}catch(e){}});vivas=[];relojes.forEach(clearTimeout);relojes=[];
    boardEl.querySelectorAll('.es-capa,.es-fantasma,.es-silueta').forEach(e=>e.remove());bajo=alto=null;
  }
  function deducir(o){
    const F=(o.flechas||[]).slice(),M=(o.marcas||[]).slice(),g=state.game,turno=g.turn(),k=rey(turno),hay=(a,b)=>F.some(f=>f[0]===a&&f[1]===b);
    if(k&&g.in_check()){
      if(!M.some(m=>m[0]===k&&m[1]==='jaque'))M.unshift([k,'jaque']);
      atacantes(k,otro(turno)).forEach(a=>{if(!hay(a,k))F.unshift([a,k,'ataque']);});
    }
    if(k&&(g.in_checkmate()||g.in_stalemate()))vecinas(k).forEach(q=>{if(!pieza(q)&&!M.some(m=>m[0]===q))M.push([q,'bloqueada']);
      else if(!M.some(m=>m[0]===q)&&pieza(q)&&pieza(q).color!==turno&&atacantesSinRey(q,otro(turno),k).length)M.push([q,'defendida']);});
    /* la jugada y las casillas que nombra el texto */
    const mv=o.jugada,no=o.nombradas||[];
    if(mv&&!(o.flechas||[]).length&&!g.game_over()&&!g.in_check()){
      let n=0;no.forEach(q=>{
        if(n>2||q===mv.to||q===mv.from||hay(mv.to,q)||!ataca(mv.to,q))return;const p=pieza(q);
        if(p&&p.color!==mv.color){F.push([mv.to,q,'ataque']);n++;}
        else if(p&&/defien|proteg|apoya|cuida|sostien/i.test(o.texto||'')){F.push([mv.to,q,'defensa']);n++;}
        else if(!p&&/control|vigil|domina/i.test(o.texto||'')){F.push([mv.to,q,'ataque']);n++;}
      });
    }
    /* en los ejemplos: todo lo valioso que queda atacado, también por la pieza a la que se le abrió el paso */
    if(mv&&o.amenazas&&!g.game_over()){
      const V={p:1,n:3,b:3,r:5,q:9,k:0},suyo=otro(mv.color);let n=0;
      TODAS.filter(q=>{const p=pieza(q);return p&&p.color===suyo&&p.type!=='k'&&V[p.type]>=3;}).sort((a,b)=>V[pieza(b).type]-V[pieza(a).type]).forEach(q=>{
        if(n>2)return;
        const de=[mv.to].concat(TODAS.filter(s=>{const p=pieza(s);return s!==mv.to&&p&&p.color===mv.color&&'qrb'.includes(p.type)&&entre(s,q).includes(mv.from);})).find(s=>ataca(s,q)&&(V[pieza(q).type]>V[pieza(s).type]||!atacantes(q,suyo).length));
        if(de&&!hay(de,q)){F.push([de,q,'ataque']);n++;}
      });
    }
    return {F:F,M:M};
  }
  function pintar(o){
    limpiar();tocadas=new Set();
    const d=o.completar&&!o.muerto?deducir(o):{F:o.flechas||[],M:o.marcas||[]};let F=d.F,M=d.M;
    /* tras el remate del mate (pc-cine.js) al rey no se le hace nada más: solo quedan las señales de otras casillas */
    if(o.muerto){const k=rey(state.game.turn());F=F.filter(f=>f[0]!==k&&f[1]!==k);M=M.filter(m=>m[0]!==k&&m[1]!=='bloqueada');}
    const an=!!o.anima&&!CALMA.matches,muro=o.completar?barrera(o.heroe||state.orient):null,clave=muro?muro.q.join()+state.orient:'',nace=an&&!!muro&&(clave!==muroVisto||!o.jugada),rebote=nace&&!muro.sigue&&(!muroVisto||muro.tunel||muro.frente);
    if(o.anima)muroVisto=clave;
    if(muro)M=M.filter(m=>m[1]!=='bloqueada'||!muro.q.includes(m[0])); /* la tabla ya lo dice */
    if(!F.length&&!M.length&&!muro)return 0;
    bajo=capaSvg('es-bajo');alto=capaSvg('es-alto');
    if(M.some(m=>m[1]==='clave'||m[1]==='tomada'))bajo.classList.add('con-claves'); /* la tabla del rey se aclara para que manden las casillas clave */
    const k=1/(o.velocidad||1),B={anima:an,k:k,heroe:o.heroe||state.orient,rey:state.game.turn()};let t=an?(o.espera||60):0;
    const en=(m,f)=>f(Object.assign({},B,{t:t}));
    const involucradas=tocadas=new Set();
    if(o.jugada)involucradas.add(o.jugada.to);
    if(muro){muro.q.concat(nace?[muro.de,muro.k]:[]).forEach(q=>involucradas.add(q));const ms=sBarrera(muro,Object.assign({},B,{t:t,anima:nace,rebote:rebote}));if(nace)t+=ms+120*k;}
    F.forEach(f=>{if(f[2]==='cuadrado')TODAS.forEach(q=>{const e=esquinas(f[0],f[1]),c=xy(q);if(c[0]>=e.x&&c[1]>=e.y&&c[0]<e.x+e.n&&c[1]<e.y+e.n)involucradas.add(q);});else entre(f[0],f[1]).concat(f[2]==='camino'?f[3]||[]:[]).forEach(q=>involucradas.add(q));});M.forEach(m=>involucradas.add(m[0]));
    /* 1 · casillas y piezas de las que se habla · 2 · flechas, una tras otra, con lo que provocan · 3 · el resto */
    const usadas=new Set(),deFlecha=q=>M.filter(m=>m[0]===q&&['jaque','amenazada','defendida','indefensa'].includes(m[1])&&!usadas.has(m));
    /* el peón le señala a su rey las casillas clave: de él salen los puntos y después se encienden ellas */
    if(o.senala&&(an||o.senala.fija)){
      const K=M.filter(m=>m[1]==='clave'||m[1]==='tomada'),P=centro(o.senala.de),lejos=m=>Math.abs(centro(m[0])[1]-P[1]),cerca=Math.min(...K.map(lejos)),nuevas=K.some(m=>m[2]!=='ya');
      if(nuevas||o.senala.fija){
        K.filter(m=>lejos(m)===cerca).forEach(m=>{
          const Q=centro(m[0]),l=Math.hypot(Q[0]-P[0],Q[1]-P[1]),u=[(Q[0]-P[0])/l,(Q[1]-P[1])/l],e=nodo(bajo,'path',{d:'M'+num(P[0]+u[0]*.42)+' '+num(P[1]+u[1]*.42)+'L'+num(Q[0]-u[0]*.3)+' '+num(Q[1]-u[1]*.3),class:'es-puntos es-senala',style:'stroke:'+VIOLETA});
          if(an&&nuevas){const n=700*k;e.style.clipPath='none';anima(e,[{opacity:0,strokeDashoffset:l},{opacity:1,strokeDashoffset:0}],{delay:t,duration:n,easing:'ease-out'});}
          if(!o.senala.fija)anima(e,[{opacity:1},{opacity:1,offset:.6},{opacity:0}],{delay:t+700*k,duration:1500*k,fill:'forwards'});
        });
        if(an&&nuevas)t+=520*k;
      }
    }
    M.filter(m=>m[1]==='clave').forEach(m=>{usadas.add(m);if(m[2]==='ya'){marca(m,Object.assign({},B,{t:0,anima:false}));return;}t+=marca(m,Object.assign({},B,{t:t}))*(an?.75:0);});
    const pausa=an?(o.pausa||230)*k:0;
    F.forEach(f=>{
      const p=Object.assign({},B,{t:t});let ms;
      if(f[2]==='ataque'||f[2]==='amenaza')ms=sAtaque(f[0],f[1],p,f[2]==='amenaza');
      else if(f[2]==='defensa')ms=sDefensa(f[0],f[1],p);
      else if(f[2]==='linea')ms=sLinea(f[0],f[1],p);
      else if(f[2]==='oposicion')ms=sOposicion(f[0],f[1],p);
      else if(f[2]==='cuadrado')ms=cuadrado(bajo,f[0],f[1],Object.assign(p,{color:VIOLETA,anima:an&&f[3]!=='ya'}));
      else ms=sMov(f[0],f[1],p,f[3]);
      if(an)t+=ms;
      deFlecha(f[1]).forEach(m=>{usadas.add(m);if(m[1]==='amenazada'&&(f[2]==='ataque'||f[2]==='amenaza'))return;marca(m,Object.assign({},B,{t:an?t-120*k:0}));});
      if(an)t+=pausa;
    });
    M.filter(m=>!usadas.has(m)).forEach(m=>{const ms=marca(m,Object.assign({},B,{t:t}));if(an)t+=ms*(m[1]==='bloqueada'?.75:.9);});
    if(an&&(F.length+M.length||nace)&&!F.some(f=>f[2]==='cuadrado')&&involucradas.size<34&&o.sinFoco!==true&&!o.muerto)foco([...involucradas],t+900*k-(o.espera||0),Math.max(0,(o.espera||0)-150));
    return an?t+300:0;
  }
  return {barrera:barrera,atacantes:atacantes,tocadas:()=>tocadas,pintar:pintar,limpiar:limpiar,cuadrado:cuadrado,capaSvg:capaSvg,cancelar(){vivas.forEach(a=>{try{a.finish();}catch(e){}});},CALMA:CALMA};
})();
