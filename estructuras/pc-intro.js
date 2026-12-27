/* Chess de L · la entrada de cada apartado, sobre el tablero, como en un videojuego. Cada sección tiene la suya:
     duelo(p)      Las mejores partidas: los dos jugadores frente a frente, VS y el torneo
     apertura(o)   Aperturas y defensas: el nombre y sus jugadas, una detrás de otra
     estructura(o) Estructuras: las dos filas de peones chocan y sale el nombre
     titulo(o)     al elegir un apartado dentro de ellas: solo su nombre
   Aprende Ajedrez usa PCCine.letrero; PC1 y PC2 no llevan entrada. No bloquea nada: con el primer toque o tecla se va.
   Con «reducir movimiento» no sale. */
window.PCIntro=(function(){
  'use strict';
  const LIBRE='cubic-bezier(.16,.9,.25,1)';
  let marco=null,vivas=[],reloj=0;
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const quieto=()=>!boardEl.animate||!boardEl.offsetWidth||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
  const q=s=>marco.querySelector(s),todo=s=>[...marco.querySelectorAll(s)];
  /* la curva va en cada tramo, no en el total: así los tiempos son los que se escriben */
  function anima(e,cu,t,ms,mas){if(!mas||!mas.easing)cu=cu.map(k=>Object.assign({easing:LIBRE},k));const a=e.animate(cu,Object.assign({delay:t,duration:ms,fill:'both'},mas));vivas.push(a);return a;}
  function cortar(){
    if(!marco)return;const m=marco;marco=null;clearTimeout(reloj);
    vivas.forEach(a=>{try{a.pause();}catch(e){}});PCCine.limpiar();
    m.animate([{opacity:1},{opacity:0}],{duration:130,fill:'forwards'}).onfinish=()=>m.remove();vivas=[];
  }
  ['pointerdown','keydown'].forEach(e=>addEventListener(e,cortar,true));
  function abrir(clase,html,ms){
    if(marco){marco.remove();marco=null;clearTimeout(reloj);}vivas=[];if(quieto())return false;
    const c=document.createElement('div');c.className='cine-marco in-marco '+clase;c.setAttribute('aria-hidden','true');c.innerHTML=html;
    c.style.cssText='left:'+boardEl.offsetLeft+'px;top:'+boardEl.offsetTop+'px;width:'+boardEl.offsetWidth+'px;height:'+boardEl.offsetHeight+'px';
    (boardEl.offsetParent||boardEl.parentNode).appendChild(c);marco=c;reloj=setTimeout(()=>{if(marco===c){c.remove();marco=null;}},ms);
    return true;
  }
  const letras=t=>t.split(' ').map(w=>'<span class="w">'+[...w].map(c=>'<span>'+esc(c)+'</span>').join('')+'</span>').join(' ');
  /* tamaño para que el texto quepa: en una línea si es corto, en dos si es largo */
  const cabe=(n,tope,k)=>'font-size:'+Math.max(5,Math.min(tope,k/(n>16?n*.58:n))).toFixed(2)+'cqw';
  function saltan(sel,t,paso){todo(sel).forEach((c,i)=>anima(c,[{opacity:0,transform:'translateY(90%) rotate(14deg) scale(.6)'},{opacity:1,transform:'translateY(-14%) rotate(-3deg) scale(1.12)',offset:.65},{opacity:1,transform:'none'}],t+i*paso,400));}
  function sacude(t,f){anima(marco,[0,-1,.8,-.5,.3,0].map((v,i)=>({transform:'translate('+v*f*(i%2?1:.5)+'px,'+v*f+'px) scale('+(v?1.035:1)+')'})),t,320,{fill:'none',easing:'linear'});}
  function banda(t,ms,antes){
    anima(q('.in-banda'),[{clipPath:'inset(0 50% 0 50%)',opacity:0},{clipPath:'inset(0 0% 0 0%)',opacity:1,offset:240/ms},{clipPath:'inset(0 0% 0 0%)',opacity:1,offset:1-280/ms},{clipPath:'inset(50% 0% 50% 0%)',opacity:0}],t,ms);
    todo('.in-filo').forEach((f,i)=>anima(f,[{transform:'translateX('+(i?100:-100)+'%)'},{transform:'none',offset:420/ms},{transform:'none',offset:1-280/ms},{transform:'translateX('+(i?-100:100)+'%)'}],t,ms));
    anima(q('.in-velo'),[{opacity:0},{opacity:1,offset:220/ms},{opacity:1,offset:1-300/ms},{opacity:0}],t-(antes||0),ms+(antes||0),{easing:'linear'});
  }
  const caja=(o,extra)=>'<i class="in-velo"></i>'+(extra||'')+'<div class="in-banda"><i class="in-filo"></i>'+(o.arriba?'<small>'+esc(o.arriba)+'</small>':'')+'<b style="'+cabe(o.titulo.length,o.tope||12,104)+'">'+letras(o.titulo)+'</b>'+(o.abajo||'')+'<i class="in-filo"></i></div>';
  function asoma(sel,t,de){todo(sel).forEach(e=>anima(e,[{opacity:0,transform:'translateY('+de+'%)'},{opacity:1,transform:'none'}],t,340));}

  /* p: la partida (w, b, e, y) · abajo: qué bando se ve abajo */
  function duelo(p,abajo){
    const otro=abajo==='w'?'b':'w',lado=(c,cl)=>{
      const m=/^(.*?)\s((?:von |van |La )*\S+)$/.exec(p[c])||['','',p[c]],ap=m[2].toUpperCase();
      return '<div class="in-lado '+cl+' c-'+c+'"><i class="in-rayas"></i><i class="in-rey">'+PIECES[c+'K']+'</i><p><small>'+esc(m[1])+'</small><b style="font-size:'+Math.min(12.5,88/ap.length).toFixed(2)+'cqw">'+esc(ap)+'</b></p></div>';
    };
    if(!abrir('in-duelo',lado(otro,'arriba')+lado(abajo,'abajo')+'<i class="in-corte"></i><i class="in-golpe"></i><b class="in-vs">VS</b><span class="in-pie">'+esc(p.e)+' · '+p.y+'</span>',2450))return;
    PCCine.entrada({t:1650});
    const ms=2400,sale=1800,lados={arriba:-1,abajo:1};
    for(const k in lados){const s=lados[k];
      anima(q('.in-lado.'+k),[{transform:'translateX('+s*112+'%)',easing:LIBRE},{transform:'none',offset:360/ms},{transform:'none',offset:sale/ms,easing:'cubic-bezier(.6,0,.9,.4)'},{transform:'translateX('+s*112+'%)',offset:(sale+340)/ms},{transform:'translateX('+s*112+'%)'}],0,ms);
      anima(q('.'+k+' .in-rey'),[{transform:'translateX('+s*60+'%) scale(1.25)',opacity:0},{transform:'none',opacity:1}],160,620);
      anima(q('.'+k+' p'),[{transform:'translateX('+s*70+'%) skewX('+-s*16+'deg)',opacity:0},{transform:'translateX('+-s*3+'%) skewX('+s*3+'deg)',opacity:1,offset:.7},{transform:'none',opacity:1}],230,460);
    }
    anima(q('.in-corte'),[{transform:'scaleX(0)',opacity:1},{transform:'none',opacity:1,offset:.12},{transform:'none',opacity:1,offset:sale/ms},{transform:'none',opacity:0,offset:(sale+200)/ms},{opacity:0}],260,ms);
    anima(q('.in-vs'),[{opacity:0,transform:'scale(5) rotate(-18deg)'},{opacity:1,transform:'scale(.86) rotate(-8deg)',offset:.62},{opacity:1,transform:'scale(1.08) rotate(-8deg)',offset:.8},{opacity:1,transform:'scale(1) rotate(-8deg)'}],520,420,{easing:'cubic-bezier(.5,0,.8,.5)'});
    anima(q('.in-vs'),[{},{opacity:0,transform:'scale(2.2) rotate(-8deg)'}],sale,240,{fill:'forwards'});
    anima(q('.in-golpe'),[{opacity:0,transform:'scale(.2)'},{opacity:1,transform:'scale(.7)',offset:.15},{opacity:0,transform:'scale(1.7)'}],770,460);
    sacude(780,7);asoma('.in-pie',900,80);anima(q('.in-pie'),[{},{opacity:0}],sale,180,{fill:'forwards'});
    setTimeout(()=>{if(marco&&marco.classList.contains('in-duelo'))try{sndCapture();}catch(e){}},780);
  }
  /* o: titulo, arriba (de quién es), jugadas (html de cada una) */
  function apertura(o){
    const ms=2300;
    if(!abrir('in-apertura c-'+o.lado,caja({titulo:o.titulo,arriba:o.arriba,abajo:'<div class="in-jugadas">'+o.jugadas.map(j=>'<span>'+j+'</span>').join('')+'</div>'},'<i class="in-rey">'+PIECES[o.lado+'K']+'</i>'),ms+60))return;
    banda(0,ms);saltan('.in-banda b .w>span',170,Math.min(34,480/o.titulo.length));asoma('.in-banda small',260,-80);
    anima(q('.in-rey'),[{opacity:0,transform:'translateY(40%) scale(.8)'},{opacity:1,transform:'none',offset:.25},{opacity:1,transform:'translateY(-3%)',offset:.85},{opacity:0,transform:'translateY(-14%)'}],60,ms-60);
    const n=o.jugadas.length;todo('.in-jugadas>span').forEach((e,i)=>anima(e,[{opacity:0,transform:'scale(2.4)'},{opacity:1,transform:'scale(.9)',offset:.6},{opacity:1,transform:'none'}],620+i*Math.min(130,760/n),260,{easing:'ease-in'}));
  }
  function estructura(o){
    const ms=2300,fila=(c,cl)=>'<div class="in-peones '+cl+'">'+Array.from({length:8},()=>'<i>'+PIECES[c+'P']+'</i>').join('')+'</div>',otro=o.lado==='w'?'b':'w';
    if(!abrir('in-estructura',caja({titulo:o.titulo,arriba:o.arriba},fila(otro,'arriba')+fila(o.lado,'abajo')),ms+60))return;
    [['arriba',-1],['abajo',1]].forEach(([k,s])=>todo('.in-peones.'+k+' i').forEach((e,i)=>{
      const t=Math.abs(i-3.5)*42;
      anima(e,[{opacity:0,transform:'translateY('+s*230+'%)',easing:'cubic-bezier(.5,0,.9,.5)'},{opacity:1,transform:'translateY('+-s*16+'%) scale(1.06,.9)',offset:.17},{transform:'translateY('+s*5+'%)',offset:.22,easing:'ease-out'},{transform:'none',offset:.27},{opacity:1,transform:'none',offset:.8},{opacity:0,transform:'translateY('+s*120+'%)'}],t,ms-160);
    }));
    sacude(400,4);banda(330,ms-330,330);saltan('.in-banda b .w>span',500,Math.min(34,460/o.titulo.length));asoma('.in-banda small',620,-80);
  }
  function titulo(o){
    const ms=1550;if(!abrir('in-titulo',caja({titulo:o.titulo,arriba:o.arriba,tope:9.5}),ms+60))return;
    banda(0,ms);saltan('.in-banda b .w>span',130,Math.min(24,320/o.titulo.length));asoma('.in-banda small',200,-80);
  }
  return {duelo:duelo,apertura:apertura,estructura:estructura,titulo:titulo,cortar:cortar};
})();
