/* Chess de L · Explicación de PC1 y PC2: un tablero que se mueve y tres apartados.
     posicion  lo que hay que ver antes de jugar
     jugada    la solución, movida en el tablero, y cómo sigue
     otra      PC2: la jugada que tienta y por qué es peor; PC1: la otra defensa del rival y cómo se responde
   Los textos están en pc1-explica-datos.js y pc2-explica-datos.js; se comprueban con tools/pc1/validar.py y tools/pc2/validar.py.
   Cada página dice cuál usa en window.PC_EXPLICA_TEXTOS.
   En los textos, una casilla (d5) se ilumina en el tablero y una jugada de pieza (Cd5) dibuja su flecha. */
state.remateCorto=true; /* en los ejercicios de PC1 y PC2 el remate del mate es rápido; en la explicación se ve entero */
window.PC_EXPLICA=(function(){
  'use strict';
  const $=id=>document.getElementById(id),CALMA=window.matchMedia?matchMedia('(prefers-reduced-motion: reduce)'):{matches:false};
  const ES={K:'R',Q:'D',R:'T',B:'A',N:'C'},EN={R:'K',D:'Q',T:'R',A:'B',C:'N'};
  const san=s=>String(s).replace(/^[KQRBN]/,c=>ES[c]).replace(/=([QRBN])/,(t,c)=>'='+ES[c]).replace(/O/g,'0');
  const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const TOKEN=/(\d+\.(?:\.\.)?|\u2026)?(0-0-0|0-0|[RDTAC][a-h]?[1-8]?x?[a-h][1-8][+#]?|[a-h]x[a-h][1-8](?:=[DTAC])?[+#]?|[a-h][1-8](?:=[DTAC])?[+#]?)(?![\wáéíóúñ])/g;
  let p=null,d=null,vista='posicion',paso=0,linea=[],piezas={},reloj=0,datos=null,espera=[];

  /* ---------- textos: llegan la primera vez que se abre ---------- */
  function cargar(cuando){
    if(datos){cuando();return;}
    espera.push(cuando);if(espera.length>1)return;
    const s=document.createElement('script');s.src=window.PC_EXPLICA_TEXTOS;
    s.onload=()=>{datos=window.PC_EXPLICA_DATOS||{};espera.splice(0).forEach(f=>f());};
    s.onerror=()=>{s.remove();espera=[];$('xp-texto').innerHTML='<p>No se pudo cargar la explicación. Revisa tu conexión y vuelve a abrirla.</p>';};
    document.head.appendChild(s);
  }

  /* ---------- líneas ---------- */
  function jugadas(us){
    const g=new Chess(p.fen),r=[];
    for(const u of us||[]){const m=g.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]||'q'});if(!m)break;r.push({m:m,fen:g.fen()});}
    return r;
  }
  const numero=i=>{const f=p.fen.split(' '),k=(f[1]==='b'?1:0)+i;return (+f[5]+(k>>1))+(k%2?'\u2026':'.');};
  const fenAhora=()=>paso?linea[paso-1].fen:p.fen;

  /* ---------- tablero ---------- */
  const lugar=q=>{const f='abcdefgh'.indexOf(q[0]),n=+q[1];return p.o==='b'?[7-f,n-1]:[f,8-n];};
  function casillas(){
    let h='';const negras=p.o==='b';
    for(let y=0;y<8;y++)for(let x=0;x<8;x++){
      const f=negras?7-x:x,n=negras?y+1:8-y,q='abcdefgh'[f]+n;
      h+='<div class="ex-sq '+((f+n)%2?'d':'l')+'" data-sq="'+q+'">'+(y===7?'<span class="ex-coord f">'+q[0]+'</span>':'')+(x===0?'<span class="ex-coord r">'+n+'</span>':'')+'</div>';
    }
    $('explain-board').innerHTML=h+'<div class="xp-piezas"></div><svg class="xp-flechas" viewBox="0 0 8 8" aria-hidden="true"></svg>';piezas={};
  }
  function poner(e,q){const l=lugar(q);e.style.left=l[0]*12.5+'%';e.style.top=l[1]*12.5+'%';}
  /* este tablero, para pc-cine.js */
  const tabla=g=>({el:$('explain-board'),orient:p.o==='b'?'b':'w',game:g,cel:q=>$('explain-board').querySelector('[data-sq="'+q+'"]'),pieza:q=>piezas[q]&&piezas[q].e,todas:()=>Object.values(piezas).map(z=>z.e)});
  /* de una posición a otra: cada pieza que cambia de casilla se desliza hasta la nueva */
  function dibujar(fen,anima){
    const g=new Chess(fen),capa=document.querySelector('.xp-piezas'),quiere={},libres=[],nuevas=[];
    g.board().forEach((f,y)=>f.forEach((c,x)=>{if(c)quiere['abcdefgh'[x]+(8-y)]=c.color+c.type.toUpperCase();}));
    capa.classList.toggle('quieta',!anima||CALMA.matches);
    for(const q in piezas)if(quiere[q]!==piezas[q].k)libres.push(q);
    for(const q in quiere)if(!piezas[q]||piezas[q].k!==quiere[q])nuevas.push(q);
    const fuera={};libres.forEach(q=>{fuera[q]=piezas[q];delete piezas[q];});
    nuevas.forEach(q=>{
      const de=Object.keys(fuera).find(o=>fuera[o].k===quiere[q]);let e;
      if(de){e=fuera[de].e;delete fuera[de];}
      else{e=document.createElement('span');e.className='ex-pc xp-pc';e.innerHTML=PIECES[quiere[q]];capa.appendChild(e);}
      poner(e,q);piezas[q]={k:quiere[q],e:e};
    });
    /* jaque mate: el rey cae; al volver atrás, se levanta */
    const mate=g.in_checkmate()?g.turn()+'K':'',cine=window.PCCine,remata=mate&&anima&&paso&&cine&&cine.puede();if(cine)cine.limpiar();
    if(remata){capa.classList.add('quieta');for(const o in fuera){fuera[o].e.remove();delete fuera[o];}}
    for(const q in piezas){const x=piezas[q];if(x.k===mate){if(!x.caido){x.caido=true;tumbarRey(x.e,remata?cine.LARGO.suelo-430:100,anima?0:9999);}}else if(x.caido){x.caido=false;x.e.getAnimations().forEach(a=>a.cancel());x.e.style.transform='';}}
    if(remata)cine.remate(linea[paso-1].m,{mesa:tabla(g)});
    else if(mate&&cine)cine.asentar(tabla(g));
    for(const o in fuera){const e=fuera[o].e;e.classList.add('fuera');setTimeout(()=>e.remove(),anima&&!CALMA.matches?230:0);}
  }
  function flecha(a,b,clase){
    const A=lugar(a),B=lugar(b),x=A[0]+.5,y=A[1]+.5,X=B[0]+.5,Y=B[1]+.5,l=Math.hypot(X-x,Y-y),ux=(X-x)/l,uy=(Y-y)/l,w=.085,c=.25,t=.42;
    const P=(k,s)=>(x+ux*k-uy*s).toFixed(3)+' '+(y+uy*k+ux*s).toFixed(3),f=l-.24;
    return '<path class="'+clase+'" d="M'+P(.3,w)+'L'+P(f-t,w)+'L'+P(f-t,c)+'L'+P(f,0)+'L'+P(f-t,-c)+'L'+P(f-t,-w)+'L'+P(.3,-w)+'Z"/>';
  }
  /* casilla de salida de una jugada del texto, si es legal para alguno de los dos bandos en lo que se ve */
  function origen(t,fen){
    const f=fen.split(' ');
    for(const c of [f[1],f[1]==='w'?'b':'w']){
      const k=f.slice();k[1]=c;if(c!==f[1])k[3]='-';
      try{const g=new Chess(k.join(' ')),s=t.replace(/^[RDTAC]/,x=>EN[x]).replace(/0/g,'O').replace(/[+#]/g,''),m=g.moves({verbose:true}).find(v=>v.san.replace(/[+#]/g,'')===s);if(m)return m;}catch(e){}
    }
    return null;
  }
  function marcas(texto){
    const b=$('explain-board'),fen=fenAhora();let fl='';
    b.querySelectorAll('.ex-sq').forEach(c=>c.classList.remove('xp-foco','xp-de','xp-a'));
    const pon=(q,c)=>{const e=b.querySelector('[data-sq="'+q+'"]');if(e)e.classList.add(c);};
    if(paso){const m=linea[paso-1].m;pon(m.from,'xp-de');pon(m.to,'xp-a');if(paso===1&&!/#/.test(m.san))fl+=flecha(m.from,m.to,'suya');}
    else if(texto){
      let n=0;
      String(texto).replace(TOKEN,(t,num,s)=>{
        if(/^[a-h][1-8]$/.test(s)){pon(s,'xp-foco');return t;}
        const m=/^[RDTAC]/.test(s)&&n<3?origen(s,fen):null;if(m){n++;fl+=flecha(m.from,m.to,m.color===p.fen.split(' ')[1]?'suya':'rival');}
        return t;
      });
    }
    b.querySelector('.xp-flechas').innerHTML=fl;
  }
  function pulsar(t){
    const b=$('explain-board'),casilla=q=>{const e=b.querySelector('[data-sq="'+q+'"]');if(!e)return;e.classList.remove('xp-pulso');void e.offsetWidth;e.classList.add('xp-pulso');};
    if(/^[a-h][1-8]$/.test(t)){casilla(t);return;}
    const m=origen(t,fenAhora());if(!m)return;
    b.querySelector('.xp-flechas').innerHTML=flecha(m.from,m.to,m.color===p.fen.split(' ')[1]?'suya':'rival');casilla(m.to);
  }

  /* ---------- pantalla ---------- */
  /* el signo que sigue a una casilla viaja pegado a ella: así nunca empieza un renglón con un punto */
  const rico=t=>esc(t).replace(TOKEN,(a,num,s)=>'<b role="button" tabindex="0" data-t="'+s+'">'+(num||'')+s+'</b>').replace(/(<b [^>]*>[^<]*<\/b>[.,;:)]+)/g,'<span class="xp-j">$1</span>');
  function texto(){
    if(vista==='posicion')return d.p;
    if(vista==='otra')return d.a[1];
    if(d.k)return d.k[Math.max(0,paso-1)]||'';   /* PC1: una frase por jugada */
    return paso<2?d.j:(d.s||d.j);
  }
  function pintar(anima){
    clearTimeout(reloj);
    const t=texto(),n=linea.length,sin=vista==='posicion';
    dibujar(fenAhora(),anima);marcas(t);
    document.querySelectorAll('#xp-tabs button').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.v===vista)));
    $('xp-linea').innerHTML=sin?'<span class="xp-turno">Juegan '+(p.fen.split(' ')[1]==='w'?'blancas':'negras')+'</span>':linea.map((x,i)=>'<button type="button" data-i="'+(i+1)+'"'+(i+1===paso?' class="now" aria-current="true"':'')+'>'+((p.fen.split(' ')[1]==='w'?i%2===0:i%2===1)||!i?'<i>'+numero(i)+'</i>':'')+san(x.m.san)+'</button>').join('');
    const act=$('xp-linea').querySelector('.now');if(act)$('xp-linea').scrollTo({left:act.offsetLeft-$('xp-linea').clientWidth/2+act.offsetWidth/2,behavior:anima?'smooth':'auto'});
    $('xp-ant').disabled=sin||!paso;$('xp-sig').disabled=sin||paso>=n;
    let h='<p>'+rico(t)+'</p>';
    if(vista==='otra'&&d.v)h+=barras();
    if($('xp-texto').dataset.h!==h){$('xp-texto').dataset.h=h;$('xp-texto').innerHTML=h;$('xp-texto').classList.remove('entra');void $('xp-texto').offsetWidth;$('xp-texto').classList.add('entra');}
  }
  const cifra=c=>Math.abs(c)>=9000?(c>0?'mate':'−mate'):(c>0?'+':c<0?'−':'')+(Math.abs(c)/100).toFixed(1);
  function barras(){
    const f=(s,c,k)=>'<div class="xp-barra '+k+'"><b>'+s+'</b><em>'+cifra(c)+'</em><span><i style="width:'+Math.round(50+50*Math.tanh(c/320))+'%"></i></span></div>';
    const j=jugadas(p.u)[0],o=linea[0];if(!j||!o)return '';
    return '<div class="xp-barras" role="img" aria-label="Ventaja según Stockfish: '+san(j.m.san)+' '+cifra(d.v[0])+', '+san(o.m.san)+' '+cifra(d.v[1])+'">'+f(san(j.m.san),d.v[0],'bien')+f(san(o.m.san),d.v[1],'mal')+'</div>';
  }
  function ver(v){
    if(v==='otra'&&!d.a)v='posicion';
    vista=v;paso=v==='otra'&&d.a[2]?1:0;linea=v==='jugada'?jugadas(d.l||p.u):v==='otra'?jugadas(d.a[0]):[];
    pintar(false);
    if(v!=='posicion')reloj=setTimeout(()=>ir(paso+1,true),CALMA.matches?0:420);
  }
  function ir(n,suena){
    n=Math.max(0,Math.min(linea.length,n));if(n===paso)return;
    const una=Math.abs(n-paso)===1,sube=n>paso;paso=n;pintar(una);
    if(suena&&sube&&una)try{if(linea[n-1].m.captured)sndCapture();else sndMove();}catch(e){}
  }
  function abrir(q){
    p=q;d=null;clearTimeout(reloj);casillas();dibujar(p.fen,false);
    $('explain-kicker').textContent='Ejercicio '+p.n;$('explain-title').textContent='';$('explain-subtitle').textContent='';
    $('xp-texto').innerHTML='';$('xp-texto').dataset.h='';$('xp-linea').innerHTML='';$('xp-video').hidden=true;$('xp-cine').hidden=true;$('xp-cine').innerHTML='';
    cargar(()=>{
      if(p!==q)return;
      d=datos[q.n];if(!d){$('xp-texto').innerHTML='<p>Este ejercicio todavía no tiene explicación.</p>';return;}
      $('explain-title').textContent=d.t;$('explain-subtitle').textContent=d.g||'';
      $('xp-video').hidden=!d.y;
      const o=document.querySelector('#xp-tabs [data-v="otra"]');o.hidden=!d.a;
      if(d.a){const m=jugadas(d.a[0])[d.a[2]||0];o.textContent='¿Y si '+(m?san(m.m.san):'…')+'?';}
      ver('posicion');
    });
  }
  function cerrar(){clearTimeout(reloj);$('xp-cine').hidden=true;$('xp-cine').innerHTML='';}
  function cine(){
    const c=$('xp-cine');if(!c.hidden){cerrar();return;}
    c.innerHTML=d.y.map(v=>'<figure><iframe src="https://www.youtube-nocookie.com/embed/'+v[0]+'?rel=0&playsinline=1" title="'+esc(v[1])+'" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" loading="lazy"></iframe><figcaption>'+esc(v[1])+(v[2]==='en'?' · en inglés':'')+'</figcaption></figure>').join('');
    c.hidden=false;c.scrollIntoView({behavior:CALMA.matches?'auto':'smooth',block:'nearest'});
  }

  $('xp-tabs').onclick=e=>{const b=e.target.closest('button');if(b&&d)ver(b.dataset.v);};
  /* tocar los lados: en «Posición», el derecho pasa a la jugada; al principio de la línea, el izquierdo vuelve a la posición */
  function lado(n){
    if(vista==='posicion'){if(n<0)return false;ver('jugada');return true;}
    if(n<0&&!paso){ver('posicion');return true;}
    if(paso+n>linea.length)return false;
    clearTimeout(reloj);ir(paso+n,true);return true;
  }
  ladosTablero($('explain-board'),{vale:()=>!!d,paso:lado});
  $('xp-ant').onclick=()=>ir(paso-1,true);$('xp-sig').onclick=()=>ir(paso+1,true);
  $('xp-linea').onclick=e=>{const b=e.target.closest('[data-i]');if(b)ir(+b.dataset.i,true);};
  $('xp-texto').onclick=e=>{const b=e.target.closest('[data-t]');if(b)pulsar(b.dataset.t);};
  $('xp-texto').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.target.click();}};
  $('xp-video').onclick=cine;
  document.addEventListener('keydown',e=>{
    if(!$('explain-modal').classList.contains('open')||e.key==='Escape'||e.key==='Tab')return;
    if(e.key==='ArrowRight'&&d)lado(1);else if(e.key==='ArrowLeft'&&d)lado(-1);else if(e.key==='Enter'||e.key===' ')return;
    e.stopPropagation();
  },true);
  return {abrir:abrir,cerrar:cerrar};
})();
