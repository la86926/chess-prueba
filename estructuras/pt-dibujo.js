/* Chess de L · dibujos sobre el tablero, comunes a Partidas, Aperturas y Estructuras.
   Señales, separadas por espacios (se dibujan una detrás de otra):
     e2e4   flecha: ataca o defiende · ~g4d1  lo mismo a través de otra pieza · /c8h3  camino libre: se ilumina la línea, sin punta de flecha
            (si una dama, torre o alfil mira hasta una casilla vacía se dibuja así aunque no lleve /)
     >f1g3f5  la pieza hace ese recorrido (un plan); varios recorridos van en orden
     *d4 casilla buena · !d4 casilla débil · =g8 y ^ solo los usa Estructuras
   El color sale de la pieza: verde, el bando desde el que se mira; rojo, el otro. Un - delante se admite y no cambia nada. */
window.PT_DIBUJO=function(mirada){
  'use strict';
  const CALMA=PT.CALMA,lugar=PT.lugar,capa=PT.capa;
  let movs=[],esperas=[];
  const NS='http://www.w3.org/2000/svg',centro=q=>{const l=lugar(q);return [l[0]/12.5+.5,l[1]/12.5+.5];};
  function limpiar(){
    esperas.forEach(clearTimeout);esperas=[];movs.forEach(m=>{try{m.cancel();}catch(e){}});movs=[];
    boardEl.querySelectorAll('.ap-capa').forEach(e=>e.remove());
    boardEl.querySelectorAll('.ap-fuera').forEach(e=>e.classList.remove('ap-fuera'));
  }
  /* de quién es la pieza que nombra la señal */
  function bando(x){const q=x.match(/[a-h][1-8]/g)||[],z=state.game.get(q[0]||'a1')||state.game.get(q[q.length-1]||'a1');return z&&z.color!==mirada()?'rival':'mia';}
  /* una dama, torre o alfil que mira hasta una casilla vacía: no va a moverse ahí, solo tiene el camino libre */
  function abierta(x){const q=x.match(/[a-h][1-8]/g),z=state.game.get(q[0]);return !!z&&'brq'.includes(z.type)&&!state.game.get(q[1]);}
  const luego=(ms,f)=>{if(CALMA.matches)f();else esperas.push(setTimeout(f,ms));};
  function anima(e,cuadros,op){if(!CALMA.matches&&e.animate)movs.push(e.animate(cuadros,op));}
  const caminos=l=>l.filter(x=>/^-?>/.test(x)),durCamino=x=>900+(x.replace(/[^a-h]/g,'').length-1)*620;
  function dibujar(d,demora){
    if(!d)return;
    /* el rey ya cayó en el remate: no se le señala más */
    const rey=window.PCCine&&PCCine.murio()?PCCine.rey(state.game.turn()):null,l=d.split(/\s+/).filter(x=>!rey||!x.includes(rey)),dib=document.createElementNS(NS,'svg');
    dib.setAttribute('viewBox','0 0 8 8');dib.setAttribute('class','ap-capa ap-dibujo');dib.setAttribute('aria-hidden','true');boardEl.appendChild(dib);
    /* varios recorridos van en orden, como un plan, y el plan entero se repite una vez */
    const varios=caminos(l),vuelta=varios.length>1?varios.reduce((s,x)=>s+durCamino(x),0):0;let t=demora;
    l.forEach(x=>{const a=t;t+=vuelta&&/^-?>/.test(x)?durCamino(x):/[\^=]/.test(x[0])?0:430;luego(a,()=>{
      x=x.replace(/^-/,'');const cl=bando(x); /* verde, el bando desde el que se mira */
      if(x==='^'||x[0]==='=')return;
      if(x[0]==='*'||x[0]==='!')casilla(x.slice(1),x[0]==='!'?'floja':'buena');
      else if(x[0]==='>')camino(dib,x.slice(1).match(/../g),cl,vuelta);
      else if(x[0]==='/'||abierta(x))linea(x.replace(/[~\/]/,''),cl);
      else flecha(dib,x.replace('~',''),cl,x[0]==='~');
    });});
  }
  function casilla(q,cl){
    const l=lugar(q),e=capa('ap-capa ap-casilla '+cl,l[0],l[1]);boardEl.appendChild(e);
    anima(e,[{opacity:0,transform:'scale(1.9)'},{opacity:1,transform:'scale(.88)',offset:.6},{opacity:1,transform:'scale(1)'}],{duration:460,easing:'cubic-bezier(.3,1.4,.5,1)'});
  }
  /* camino libre: las casillas se encienden una tras otra desde la pieza y se van apagando con la distancia */
  function linea(x,cl){
    const a=x.slice(0,2),b=x.slice(2,4),df=Math.sign(FILES.indexOf(b[0])-FILES.indexOf(a[0])),dr=Math.sign(b[1]-a[1]),q=[];
    for(let f=FILES.indexOf(a[0])+df,r=+a[1]+dr;;f+=df,r+=dr){const c=(FILES[f]||'')+r;if(!FILES[f]||r<1||r>8)break;q.push(c);if(c===b)break;}
    const o=lugar(a),foco=capa('ap-capa ap-foco '+cl,o[0],o[1]);boardEl.appendChild(foco);
    q.forEach((c,i)=>{
      const l=lugar(c),e=capa('ap-capa ap-luz '+cl,l[0],l[1]),v=.62-.4*i/Math.max(1,q.length-1);e.style.setProperty('--v',v);e.style.setProperty('--i',i);boardEl.appendChild(e);
      anima(e,[{opacity:0,transform:'scale(.3)'},{opacity:1,transform:'scale(1.06)',offset:.7},{opacity:v,transform:'none'}],{duration:360,delay:90*i,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'});
    });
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
  function camino(dib,q,cl,vuelta){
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
    anima(f,cu,{duration:dur,iterations:vuelta?1:2,easing:'ease-in-out',fill:'both'});
    if(vuelta)anima(f,cu,{duration:dur,delay:vuelta,easing:'ease-in-out'});
    anima(huella,[{opacity:0},{opacity:0,offset:.75},{opacity:.5}],{duration:dur});
  }
  return {NS:NS,centro:centro,limpiar:limpiar,luego:luego,anima:anima,caminos:caminos,durCamino:durCamino,dibujar:dibujar,seguir:a=>movs.push(a)};
};
