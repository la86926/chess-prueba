/* Chess de L · PC1 y PC2: «Tu entrenamiento», el repaso en su día y el reto diario.
   Repaso: cada ejercicio del cuaderno de errores vuelve al día siguiente, a los 3 días y a la semana.
   La fecha se calcula con lo que ya guarda el cuaderno (last = último intento, clean = veces limpias),
   así viaja con Mi ID sin datos nuevos. El reto diario está en pc-reto.js y se juega en PC1. */
window.pcPlan=(function(){
  'use strict';
  const PAUSAS=[1,3,7],TANDA=10,DIA=864e5;
  let ses=null,yendo=false;   /* ses: {tipo:'repaso'|'reto', n, cola, i, antes, fin} */

  /* ---------- fechas ---------- */
  function dia(ts,mas){const d=new Date(ts);d.setHours(0,0,0,0);if(mas)d.setDate(d.getDate()+mas);return d.getTime();}
  const vence=e=>dia(e.last||0,PAUSAS[Math.min(e.clean||0,PAUSAS.length-1)]);
  const toca=e=>vence(e)<=dia(Date.now());
  const pendientes=()=>Object.keys(errorBook).map(k=>errorBook[k]).filter(e=>e&&!e.mastered).sort((a,b)=>vence(a)-vence(b)||a.n-b.n);
  const hoy=()=>pendientes().filter(toca);
  function cuando(e){const n=Math.round((vence(e)-dia(Date.now()))/DIA);return n<=0?'Hoy':n===1?'Mañana':'En '+n+' días';}

  /* ---------- sesiones ---------- */
  function ir(n){
    yendo=true;
    try{const t=document.querySelector('.tab[data-v="train"]');if(t&&!t.classList.contains('active'))t.click();jumpToNumber(n);}
    finally{yendo=false;}
    pintar();
  }
  const antes=()=>ses?ses.antes:curr().n;
  function repasar(){
    const cola=hoy().slice(0,TANDA).map(e=>e.n);if(!cola.length)return;
    ses={tipo:'repaso',cola:cola,i:0,n:cola[0],antes:antes()};ir(ses.n);
  }
  function reto(){
    if(!window.PCReto)return;
    const n=PCReto.ejercicio();
    ses={tipo:'reto',n:n,antes:antes(),fin:PCReto.hecho()};ir(n);
  }
  function siguiente(){
    if(ses.i+1<ses.cola.length){ses.i++;ses.n=ses.cola[ses.i];ir(ses.n);}
    else{ses.fin=true;pintar();}
  }
  function volver(){const n=ses.antes;ses=null;ir(n);}

  /* ---------- la cinta bajo el tablero ---------- */
  const caja=(function(){
    const m=document.querySelector('#v-train .boardcol .frame'),d=document.createElement('div');
    d.id='hoy';d.hidden=true;d.setAttribute('aria-live','polite');m.insertAdjacentElement('afterend',d);
    d.addEventListener('click',e=>{const b=e.target.closest('[data-h]');if(b)({repasar:repasar,reto:reto,siguiente:siguiente,volver:volver})[b.dataset.h]();});
    return d;
  })();
  const boton=(h,t,fuerte)=>'<button type="button" class="hoy-b'+(fuerte?' f':'')+'" data-h="'+h+'">'+t+'</button>';
  const X='<button type="button" class="hoy-x" data-h="volver" aria-label="Salir y volver a mi ejercicio"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg></button>';
  function dias(){return '<span class="hoy-semana" aria-hidden="true">'+PCReto.semana().map(d=>'<i class="'+(d.hecho?'si':'')+(d.hoy?' hoy':'')+'">'+d.dia+'</i>').join('')+'</span>';}
  function pintar(){
    let h='',e;
    if(!ses){
      const n=hoy().length;
      if(n)h+=boton('repasar','Repasar hoy <b>'+n+'</b>',true);
      if(window.PCReto&&!PCReto.hecho())h+=boton('reto','Reto de hoy',!n);
    }else if(ses.tipo==='repaso'){
      e=errorBook[ses.n];
      const visto=state.attemptUsedSolution,ya=ses.hecho===ses.n||visto;
      if(ses.fin)h='<span class="hoy-t"><b>Repaso terminado</b></span>'+boton('volver','Volver',true);
      else h='<span class="hoy-t"><b>Repaso</b> '+(ses.i+1)+' de '+ses.cola.length+(ya&&e?'<small>'+(e.mastered?'Dominado':'Vuelve '+cuando(e).toLowerCase())+'</small>':'')+'</span>'+(ya?boton('siguiente',ses.i+1<ses.cola.length?'Siguiente':'Terminar',true):'')+X;
    }else{
      const r=PCReto.racha();
      if(ses.fin)h='<span class="hoy-t"><b>Reto cumplido</b><small>'+(r===1?'1 día':r+' días seguidos')+'</small></span>'+dias()+boton('volver','Volver',true);
      else h='<span class="hoy-t"><b>Reto de hoy</b>'+(state.attemptUsedSolution?'<small>Reinicia y resuélvelo tú</small>':r?'<small>Racha: '+r+(r===1?' día':' días')+'</small>':'')+'</span>'+dias()+X;
    }
    caja.hidden=!h;caja.className=ses?'sesion':'';
    if(caja.dataset.v!==h){caja.dataset.v=h;caja.innerHTML=h;}
  }
  /* avisos de pc-tablero.js */
  function alCargar(p){
    if(ses&&!yendo&&p.n!==ses.n)ses=null;
    if(ses&&ses.hecho===p.n)ses.hecho=0;
    if(!yendo)pintar();
  }
  function alResolver(p){
    if(ses&&p.n===ses.n){
      if(ses.tipo==='repaso')ses.hecho=p.n;
      else if(!state.attemptUsedSolution){PCReto.marcar();ses.fin=true;}
    }
    pintar();
  }

  /* ---------- «Tu entrenamiento» ---------- */
  function nuevo(){
    const total=PUZZLES.length,actual=curr()?curr().n:1;
    const orden=PUZZLES.slice().sort((a,b)=>((a.n-actual+total)%total)-((b.n-actual+total)%total));
    return (orden.find(p=>!solved.has(p.n))||orden[0]).n;
  }
  const cuenta=(n,uno,varios)=>n?n+' '+(n===1?uno:varios):'';
  function render(){
    const hechos=resueltosHoy(),lista=pendientes(),h=hoy().length,pct=Math.min(1,hechos/trainingGoal);
    $('plan-today').textContent=hechos;$('plan-goal').textContent=trainingGoal;$('plan-goal-label').textContent='de '+trainingGoal+' hoy';
    $('goal-ring').style.setProperty('--goal',(pct*360)+'deg');
    $('plan-day-streak').textContent=rachaDeDias();
    $('plan-unresolved').textContent=Math.max(0,PUZZLES.length-solved.size);
    $('plan-errors').textContent=h;$('plan-errors-total').textContent='de '+lista.length+' en tu cuaderno';
    $('plan-next-title').textContent=h?(h===1?'Hoy te toca repasar 1 posición':'Hoy te toca repasar '+h+' posiciones'):'Hoy no tienes repasos';
    $('plan-next-text').textContent=h?'Inténtalo otra vez, sin pista.':'Sigue con un ejercicio nuevo.';
    $('plan-recommended').textContent=h?'Repasar hoy':'Ejercicio nuevo';
    $('plan-message').textContent=hechos>=trainingGoal?'Meta diaria completada':'Llevas '+hechos+' de '+trainingGoal+' hoy';
    $('plan-errors-start').hidden=!h;
    $('error-list').innerHTML=!lista.length?'<div class="error-empty">Tu cuaderno está limpio.</div>':lista.slice(0,12).map(e=>
      '<button class="error-item" type="button" data-error-n="'+e.n+'"><span class="error-number">'+e.n+'</span><span class="error-copy"><strong>Ejercicio '+e.n+'</strong><span>'
      +[cuenta(e.errors,'error','errores'),cuenta(e.hints,'pista','pistas'),cuenta(e.solutions,'solución','soluciones')].filter(Boolean).join(' · ')
      +'</span></span><span class="error-score'+(toca(e)?' hoy':'')+'">'+cuando(e)+' · '+(e.clean||0)+'/'+PAUSAS.length+'</span></button>').join('')
      +(lista.length>12?'<div class="error-empty">y '+(lista.length-12)+' más</div>':'');
    pintar();
  }
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)pintar();});
  return {alCargar:alCargar,alResolver:alResolver,pintar:pintar,render:render,repasar:repasar,reto:reto,nuevo:nuevo,hoy:hoy,toca:toca,veces:PAUSAS.length,enSesion:()=>!!ses||yendo};
})();
