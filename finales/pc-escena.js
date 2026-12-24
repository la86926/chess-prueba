/* Chess de L · escenas: las explicaciones animadas sobre el tablero (Aprende Ajedrez, Aperturas y Finales).
   Cada señal cuenta lo que pasa, en orden y una por una:
     mov      la pieza recorre el camino (fantasma) y deja su silueta en la llegada
     ataque   el rayo sale de la pieza, llega al blanco y lo apunta · amenaza: igual, latiendo
     defensa  la línea llega y aparece el escudo
     linea    la luz recorre las casillas una por una; si hay una pieza en medio, queda sujeta (clavada)
     oposicion, camino y cuadrado: reyes frente a frente, ruta de una pieza y regla del cuadrado
   Marcas: clave, amenazada, defendida, indefensa, jaque, escape, bloqueada (el rey lo intenta y rebota).
   El color dice de quién es: verde lo tuyo, rojo lo del rival; azul defiende y violeta señala.
   Usa «state», «boardEl», «cellOf» y «PIECES» del tablero común. */
window.PCEscena=(function(){
  'use strict';
  const NS='http://www.w3.org/2000/svg',L8='abcdefgh';
  const CALMA=window.matchMedia?matchMedia('(prefers-reduced-motion: reduce)'):{matches:false};
  const VERDE='var(--es-tuya)',ROJO='var(--es-rival)',AZUL='var(--es-def)',VIOLETA='var(--es-clave)',GRIS='var(--es-gris)';
  let vivas=[],relojes=[],bajo=null,alto=null,tocadas=new Set();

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
    cu.push({transform:cu[16].transform,opacity:0,offset:1});e.style.transformOrigin='0 0';anima(e,cu,{delay:t0,duration:ms,easing:easing||'cubic-bezier(.45,0,.2,1)',fill:'both'});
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
    const p=trazo(g,r.d,{stroke:'url(#'+id+')','stroke-width':o.w||.15},o.t,ms);
    const h=nodo(alto,'path',{d:punta(r.f,r.u,o.punta||.3),style:'fill:'+color});
    if(ms){
      anima(h,[{opacity:0},{opacity:1}],{delay:o.t+ms-90,duration:120});
      /* chispa que va por delante del trazo */
      viaja(nodo(alto,'circle',{r:.1,fill:'#fff',class:'es-chispa'}),p,o.t,ms);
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
    const A=centro(a),B=centro(b),n=Math.round(Math.max(Math.abs(B[0]-A[0]),Math.abs(B[1]-A[1]))),en=t=>[num(A[0]+(B[0]-A[0])*t),num(A[1]+(B[1]-A[1])*t)],i=en(.42/n),f=en(1-.42/n);
    const l=nodo(alto,'path',{d:'M'+i+'L'+f,class:'es-puntos fina',style:'stroke:'+VIOLETA});if(o.anima)aparece(l,o.t,320);
    for(let k=1;k<n;k++){const c=en(k/n),e=nodo(alto,'circle',{cx:c[0],cy:c[1],r:.2,style:'fill:'+VIOLETA,stroke:'#fff','stroke-width':.05});if(o.anima)brota(e,o.t+(140+k*150)*o.k,420,.1);}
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
  /* la persona traza la diagonal con el dedo; al llegar arriba se forma el cuadrado. Devuelve {solo, quitar} */
  function trazar(a,b,o){
    o=o||{};const svg=capaSvg('es-traza'),g=nodo(svg,'g',{}),e=esquinas(a,b),c=entre(a,b),color=o.color||VERDE,V=[e.f[0]-e.i[0],e.f[1]-e.i[1]],L2=V[0]*V[0]+V[1]*V[1];
    const guia=nodo(g,'path',{d:'M'+e.i+'L'+e.f,class:'es-guia',style:'stroke:'+color}),pasos=c.map(q=>{const r=xy(q);return nodo(g,'rect',{x:r[0]+.06,y:r[1]+.06,width:.88,height:.88,rx:.18,class:'es-paso',style:'fill:'+color,opacity:0});});
    const linea=nodo(g,'path',{d:'M'+e.i+'L'+e.i,class:'es-diagonal',style:'stroke:'+color}),bola=nodo(g,'g',{class:'es-bola'},'<circle r=".3" style="fill:'+color+'" opacity=".28"/><circle r=".16" fill="#fff" style="stroke:'+color+'" stroke-width=".07"/>');
    const mano=document.createElement('span');mano.className='es-mano'+(V[1]>0?' abajo':'');mano.innerHTML='<svg viewBox="0 0 48 48"><path d="M19 27V11.500a3.500 3.500 0 0 1 7 0V22l9.500 2.200a5 5 0 0 1 3.800 5.600l-1.300 8.400A6 6 0 0 1 32 43.500h-7.500a7 7 0 0 1-5.400-2.600l-7.600-9.300a3.300 3.300 0 0 1 4.900-4.400z"/></svg>';
    const A=centro(a),B=centro(b);mano.style.left=A[0]*12.5+'%';mano.style.top=A[1]*12.5+'%';boardEl.appendChild(mano);
    const W=boardEl.clientWidth/8,vueltas=CALMA.matches||!mano.animate?null:mano.animate([{transform:'none',opacity:0},{transform:'none',opacity:1,offset:.14},{transform:'translate('+(B[0]-A[0])*W+'px,'+(B[1]-A[1])*W+'px)',opacity:1,offset:.78},{transform:'translate('+(B[0]-A[0])*W+'px,'+(B[1]-A[1])*W+'px)',opacity:0}],{duration:2300,iterations:Infinity,easing:'ease-in-out'});
    let t=1/c.length,dedo=null,hecho=false,n=0;
    function pon(v){
      t=Math.max(1/c.length,Math.min(1,v));linea.setAttribute('d','M'+e.i+'L'+num(e.i[0]+V[0]*t)+' '+num(e.i[1]+V[1]*t));bola.setAttribute('transform','translate('+num(e.i[0]+V[0]*t)+' '+num(e.i[1]+V[1]*t)+')');
      let k=0;pasos.forEach((p,i)=>{const si=t>=(i+.4)/c.length;p.setAttribute('opacity',si?1:0);if(si)k++;});
      if(k>n&&o.paso)o.paso(k);n=k;
    }
    function lee(ev){const r=boardEl.getBoundingClientRect(),x=(ev.clientX-r.left)/r.width*8,y=(ev.clientY-r.top)/r.height*8;return {t:((x-e.i[0])*V[0]+(y-e.i[1])*V[1])/L2,x:x,y:y};}
    function fin(){
      if(hecho)return;hecho=true;soltar();if(vueltas)vueltas.cancel();mano.remove();guia.remove();bola.remove();pon(1);
      const ms=lados(g,a,b,color,{anima:!CALMA.matches,t:0,k:1});g.setAttribute('class','es-cuadrado');if(o.listo)relojes.push(setTimeout(o.listo,ms+200));
    }
    function baja(ev){if(hecho)return;const p=lee(ev),B0=[e.i[0]+V[0]*t,e.i[1]+V[1]*t];if(Math.hypot(p.x-B0[0],p.y-B0[1])>1.25)return;ev.preventDefault();ev.stopImmediatePropagation();dedo=ev.pointerId;mano.style.display='none';try{boardEl.setPointerCapture(dedo);}catch(x){}}
    function mueve(ev){if(dedo===null||ev.pointerId!==dedo)return;ev.preventDefault();ev.stopImmediatePropagation();pon(lee(ev).t);if(t>.95)fin();}
    function sube(ev){if(dedo===null||ev.pointerId!==dedo)return;ev.stopImmediatePropagation();dedo=null;if(!hecho){if(t>.82)fin();else{pon(0);mano.style.display='';}}}
    const EV=[['click',ev=>{ev.preventDefault();ev.stopImmediatePropagation();}],['pointerdown',baja],['pointermove',mueve],['pointerup',sube],['pointercancel',sube]];
    EV.forEach(x=>boardEl.addEventListener(x[0],x[1],true));boardEl.classList.add('es-trazando');
    function soltar(){EV.forEach(x=>boardEl.removeEventListener(x[0],x[1],true));boardEl.classList.remove('es-trazando');}
    pon(0);
    return {quitar(){hecho=true;soltar();if(vueltas)vueltas.cancel();mano.remove();svg.remove();},hecho:()=>hecho,
      solo(){if(hecho)return;mano.style.display='none';const t0=performance.now(),ms=c.length*190;(function va(z){if(hecho||dedo!==null||!svg.isConnected)return;const v=Math.min(1,(z-t0)/ms);pon(v);if(v<1)requestAnimationFrame(va);else fin();})(t0);}};
  }

  /* ---------- marcas ---------- */
  function mBloqueada(q,o){
    /* si es la salida de un rey: lo intenta, choca y se ve quién la vigila */
    const ocup=pieza(q);let r=null;
    for(const c of state.game.game_over()?[o.rey]:[otro(o.heroe),o.heroe])if(!r){const k=rey(c);if(k&&vecinas(k).includes(q)&&(atacantesSinRey(q,otro(c),k).length||(ocup&&ocup.color===c)))r={k:k,c:c};}
    if(r&&!ocup&&o.anima){
      const de=atacantesSinRey(q,otro(r.c),r.k)[0],col=otro(r.c)===o.heroe?VERDE:ROJO;
      if(de){const u=ruta(de,q,.3,.3),l=trazo(bajo,u.d,{style:'stroke:'+col,'stroke-width':.07},o.t+180*o.k,260*o.k);anima(l,[{opacity:1},{opacity:1,offset:.7},{opacity:.0}],{delay:o.t+180*o.k,duration:1500*o.k,fill:'forwards'});}
      fantasma(r.k,[r.k,q],{anima:true,t:o.t,ms:720*o.k,rebota:true});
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
      case 'indefensa':insignia(q,'var(--es-aviso)','duda',o);if(o.anima)tiembla(q,o.t+80);return 300*o.k;
      case 'defendida':insignia(q,AZUL,'escudo',o);return 300*o.k;
      case 'buena':casilla(q,VERDE,o);return 240*o.k;
      default:casilla(q,VIOLETA,o);return 190*o.k;
    }
  }

  /* ---------- foco: al empezar se apaga lo que no participa ---------- */
  function foco(casillas,ms){
    const id='esf'+(++serie),s=capaSvg('es-foco');
    s.innerHTML='<defs><mask id="'+id+'"><rect width="8" height="8" fill="#fff"/>'+casillas.map(q=>{const c=xy(q);return '<rect x="'+(c[0]-.02)+'" y="'+(c[1]-.02)+'" width="1.040" height="1.040" rx=".1" fill="#000"/>';}).join('')+'</mask></defs><rect width="8" height="8" class="v" mask="url(#'+id+')"/>';
    anima(s,[{opacity:0},{opacity:1,offset:Math.min(.25,260/ms)},{opacity:1,offset:.8},{opacity:0}],{duration:ms,fill:'both'});
  }

  /* ---------- jugadas ---------- */
  function estallido(q,color,n,t){
    const c=centro(q),g=nodo(alto,'g',{});
    const a=nodo(g,'circle',{cx:c[0],cy:c[1],r:.5,fill:'none',style:'stroke:'+color,'stroke-width':.08});a.style.transformBox='fill-box';a.style.transformOrigin='center';anima(a,[{opacity:.9,transform:'scale(.3)'},{opacity:0,transform:'scale(1.7)'}],{delay:t,duration:520,easing:'ease-out',fill:'both'});
    for(let i=0;i<n;i++){const an=i/n*Math.PI*2+.3,l=.55+(i%3)*.16,e=nodo(g,'circle',{cx:c[0],cy:c[1],r:.05+(i%2)*.025,style:'fill:'+(i%2?color:'#fff')});e.style.transformBox='fill-box';anima(e,[{opacity:1,transform:'none'},{opacity:0,transform:'translate('+Math.cos(an)*l+'px,'+Math.sin(an)*l+'px) scale(.3)'}],{delay:t,duration:560,easing:SUAVE,fill:'both'});}
  }
  /* lo que se ve al llegar: captura, coronación, enroque y captura al paso */
  function jugada(mv,o){
    if(!mv)return 0;const col=mv.color===o.heroe?VERDE:ROJO;
    if(mv.flags.includes('k')||mv.flags.includes('q')){
      const n=mv.to[1],corto=mv.flags.includes('k'),t=[(corto?'h':'a')+n,(corto?'f':'d')+n];
      [[mv.from,mv.to],t].forEach((x,i)=>{const A=centro(x[0]),B=centro(x[1]),s=(state.orient==='w')===(n==='1')?-1:1,y=i?.62:.95,d='M'+A+'Q'+(A[0]+B[0])/2+' '+(A[1]+s*y*2)+' '+B;const p=trazo(alto,d,{style:'stroke:'+(i?VIOLETA:col),'stroke-width':.07,class:'es-arco'},o.t,520*o.k);anima(p,[{opacity:1},{opacity:1,offset:.75},{opacity:.35}],{delay:o.t,duration:1500,fill:'forwards'});});
      return 620*o.k;
    }
    if(mv.flags.includes('e')){const q=mv.to[0]+mv.from[1];tinte(q,ROJO,.0001);const c=cellOf(q),e=document.createElement('i'),A=xy(q);if(c){e.className='es-fantasma';e.innerHTML=PIECES[otro(mv.color)+'P'];e.style.left=A[0]*12.5+'%';e.style.top=A[1]*12.5+'%';boardEl.appendChild(e);anima(e,[{opacity:.9,transform:'none'},{opacity:.9,transform:'scale(1.15)',offset:.35},{opacity:0,transform:'scale(.2) rotate(30deg)'}],{delay:o.t,duration:620,fill:'both'});}estallido(q,col,10,o.t+240);return 520;}
    if(mv.promotion){
      const c=cellOf(mv.to),p=c&&c.querySelector('.pc'),k=centro(mv.to),g=nodo(bajo,'g',{});
      for(let i=0;i<12;i++){const an=i*Math.PI/6,r=nodo(g,'path',{d:'M'+num(k[0]+Math.cos(an)*.42)+' '+num(k[1]+Math.sin(an)*.42)+'L'+num(k[0]+Math.cos(an)*1.05)+' '+num(k[1]+Math.sin(an)*1.05),style:'stroke:var(--es-oro)','stroke-width':.09,'stroke-linecap':'round',pathLength:1,'stroke-dasharray':'1 1'});anima(r,[{strokeDashoffset:1,opacity:1},{strokeDashoffset:0,opacity:1,offset:.5},{strokeDashoffset:0,opacity:0}],{delay:o.t,duration:900,fill:'both'});}
      if(p)anima(p,[{transform:'scale(.2) rotate(-40deg)',filter:'brightness(3)'},{transform:'scale(1.3) rotate(6deg)',filter:'brightness(1.6)',offset:.6},{transform:'none',filter:'none'}],{delay:o.t,duration:720,easing:'ease-out'});
      return 760;
    }
    if(mv.captured){estallido(mv.to,col,12,o.t);return 260;}
    return 0;
  }
  function caeRey(q,t){const c=cellOf(q),p=c&&c.querySelector('.pc');if(p)anima(p,[{transform:'none'},{transform:'rotate(82deg)',offset:.62},{transform:'rotate(74deg)',offset:.8},{transform:'rotate(80deg)'}],{delay:t,duration:760,easing:'ease-in',fill:'forwards'});}

  /* ---------- la escena completa ----------
     o: flechas, marcas, anima, velocidad, heroe (color de quien aprende), jugada (la que se acaba de hacer),
        completar (añade solo lo que se deduce de la posición), nombradas (casillas que dice el texto), texto
     Devuelve lo que dura, en ms. */
  function limpiar(){
    vivas.forEach(a=>{try{a.cancel();}catch(e){}});vivas=[];relojes.forEach(clearTimeout);relojes=[];
    boardEl.querySelectorAll('.es-capa,.es-fantasma,.es-silueta,.es-mano').forEach(e=>e.remove());bajo=alto=null;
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
    return {F:F,M:M};
  }
  function pintar(o){
    limpiar();tocadas=new Set();
    const d=o.completar?deducir(o):{F:o.flechas||[],M:o.marcas||[]},F=d.F,M=d.M;
    const an=!!o.anima&&!CALMA.matches;if(!F.length&&!M.length&&!(an&&o.jugada))return 0;
    bajo=capaSvg('es-bajo');alto=capaSvg('es-alto');
    const k=1/(o.velocidad||1),B={anima:an,k:k,heroe:o.heroe||state.orient,rey:state.game.turn()};let t=an?(o.espera||60):0;
    const en=(m,f)=>f(Object.assign({},B,{t:t}));
    if(an&&o.jugada){const j=jugada(o.jugada,Object.assign({},B,{t:t}));t+=j*.75;}
    const involucradas=tocadas=new Set();
    if(o.jugada)involucradas.add(o.jugada.to);
    F.forEach(f=>{if(f[2]==='cuadrado')TODAS.forEach(q=>{const e=esquinas(f[0],f[1]),c=xy(q);if(c[0]>=e.x&&c[1]>=e.y&&c[0]<e.x+e.n&&c[1]<e.y+e.n)involucradas.add(q);});else entre(f[0],f[1]).concat(f[2]==='camino'?f[3]||[]:[]).forEach(q=>involucradas.add(q));});M.forEach(m=>involucradas.add(m[0]));
    /* 1 · casillas y piezas de las que se habla · 2 · flechas, una tras otra, con lo que provocan · 3 · el resto */
    const usadas=new Set(),deFlecha=q=>M.filter(m=>m[0]===q&&['jaque','amenazada','defendida','indefensa'].includes(m[1])&&!usadas.has(m));
    M.filter(m=>m[1]==='clave').forEach(m=>{usadas.add(m);t+=marca(m,Object.assign({},B,{t:t}))*(an?.75:0);});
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
    if(an&&o.completar&&state.game.in_checkmate())caeRey(rey(state.game.turn()),t+320*k);
    if(an&&F.length+M.length&&!F.some(f=>f[2]==='cuadrado')&&involucradas.size<34)foco([...involucradas],t+900*k);
    return an?t+(state.game.in_checkmate()?1000:300):0;
  }
  return {tocadas:()=>tocadas,pintar:pintar,limpiar:limpiar,cuadrado:cuadrado,trazar:trazar,capaSvg:capaSvg,cancelar(){vivas.forEach(a=>{try{a.finish();}catch(e){}});},CALMA:CALMA};
})();
