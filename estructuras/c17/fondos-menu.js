/* ==================================================================
   Chess de L · el fondo, en el menú: elegir uno, subir una foto y desenfocarla
   Al mover el desenfoque, el menú se aparta y se ve la sección con el fondo en vivo (un lienzo
   en su sitio, #c17-vivo). Al soltar se prepara la imagen definitiva y se guarda (C17Fondos).
   Nada sale del dispositivo.
   ================================================================== */
(function(){
  'use strict';
  var $=function(i){return document.getElementById(i);},F=window.C17Fondos,fila=$('c-fondos'),nombre=$('c-fondo-nombre'),menu=$('drawer-backdrop');
  if(!fila||!F)return;
  var caja=$('c-fondo-des'),barra=$('c-fondo-nivel'),valor=$('c-fondo-valor'),quitar=$('c-fondo-quitar'),nota=$('c-fondo-nota'),entrada=$('c-fondo-archivo');
  var LADO=1600,MAX_FOTOS=12,elegido=F.leer(),turno=0,minis=false;

  /* ---------- la imagen ---------- */
  function lienzo(w,h){var c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c;}
  function escalar(src,w,h){ /* de mitad en mitad: reducir de golpe deja dientes */
    var sw=src.naturalWidth||src.width,sh=src.naturalHeight||src.height,c=src;
    do{
      var nw=Math.max(w,sw/2),nh=Math.max(h,sh/2);if(sw<w){nw=w;nh=h;}
      var n=lienzo(nw,nh),x=n.getContext('2d');x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(c,0,0,n.width,n.height);
      c=n;sw=nw;sh=nh;
    }while(sw>w+.5);
    return c;
  }
  /* tres pasadas de promedio por canal, casi idénticas a un desenfoque gaussiano (Safari no lo trae para los lienzos) */
  function desenfocar(c,s){
    var w=c.width,h=c.height,x=c.getContext('2d'),im=x.getImageData(0,0,w,h),d=im.data,n=w*h;
    var ideal=Math.sqrt(12*s*s/3+1),menor=Math.floor(ideal);if(menor%2===0)menor--;
    var m=Math.round((12*s*s-3*menor*menor-12*menor-9)/(-4*menor-4)),radios=[0,1,2].map(function(i){return ((i<m?menor:menor+2)-1)/2;});
    function pasada(a,b,largo,filas,paso,salto,r){
      if(r<1){b.set(a);return;}
      var k=1/(2*r+1);
      for(var f=0;f<filas;f++){
        var o=f*salto,ult=o+(largo-1)*paso,suma=a[o]*(r+1),i;
        for(i=1;i<=r;i++)suma+=a[o+Math.min(i,largo-1)*paso];
        for(i=0;i<largo;i++){b[o+i*paso]=suma*k;suma+=(i+r+1<largo?a[o+(i+r+1)*paso]:a[ult])-(i-r>0?a[o+(i-r)*paso]:a[o]);}
      }
    }
    for(var q=0;q<3;q++){
      var a=new Float32Array(n),b=new Float32Array(n),i;for(i=0;i<n;i++)a[i]=d[i*4+q];
      radios.forEach(function(r){pasada(a,b,w,h,1,w,r);pasada(b,a,h,w,w,1,r);});
      for(i=0;i<n;i++)d[i*4+q]=a[i]+Math.random()-.5; /* el grano evita las franjas en los degradados */
    }
    x.putImageData(im,0,0);return c;
  }
  /* b: 0 nítida · 100 solo colores. Cuanto más desenfoque, más pequeña se trabaja: se ve igual y es inmediato */
  function preparar(src,b,tope){
    var W=src.width,H=src.height,s=Math.pow(b/100,1.6)*.085*Math.min(W,H),e=Math.min(1,tope/Math.max(W,H),s>5?5/s:1);
    var c=escalar(src,W*e,H*e);return s*e>.35?desenfocar(c,s*e):c;
  }
  function jpg(c,q){return new Promise(function(si,no){c.toBlob(function(b){b?si(b):no(new Error('sin imagen'));},'image/jpeg',q);});}
  function abrir(url){return new Promise(function(si,no){var i=new Image();i.onload=function(){si(i);};i.onerror=function(){no(new Error('no se pudo abrir'));};i.src=url;});}
  var original={id:'',c:null}; /* la que se está usando, sin desenfocar */
  function traer(id){
    if(original.id===id)return Promise.resolve(original.c);
    var f=F.datos(id),u='';
    return (f.mia?F.bd('readonly',function(s){return s.get('foto:'+id);}).then(function(r){if(!r)throw new Error('sin foto');return u=URL.createObjectURL(new Blob([r],{type:'image/jpeg'}));}):Promise.resolve(F.archivo(id)))
      .then(abrir).then(function(i){if(u)URL.revokeObjectURL(u);var c=lienzo(i.naturalWidth,i.naturalHeight);c.getContext('2d').drawImage(i,0,0);original={id:id,c:c};return c;});
  }

  /* ---------- en vivo ---------- */
  function visible(){var f=document.querySelector('iframe.app-frame.active');try{if(f&&f.contentDocument&&f.contentDocument.body)return f.contentDocument;}catch(e){}return document;}
  var vivo=null,cuadro=0;
  function mostrar(b){
    cancelAnimationFrame(cuadro);cuadro=requestAnimationFrame(function(){
      if(original.id!==elegido)return;
      var p=preparar(original.c,b,520),d=visible();
      if(!vivo||vivo.ownerDocument!==d){soltar();vivo=d.createElement('canvas');vivo.id='c17-vivo';d.body.appendChild(vivo);}
      vivo.width=p.width;vivo.height=p.height;vivo.getContext('2d').drawImage(p,0,0);
    });
  }
  function soltar(){cancelAnimationFrame(cuadro);if(vivo){vivo.remove();vivo=null;}}

  /* ---------- elegir ---------- */
  function decir(t){nota.textContent=t||'';nota.hidden=!t;}
  /* deja listo el fondo con su desenfoque y lo pone */
  function poner(id){
    var t=++turno,f=F.datos(id),b=f?F.nivel(id):0;
    if(!f||(!f.mia&&!b)){F.guardar(f?id:'ninguno');return Promise.resolve();}
    var k=F.clave(id);
    if(F.hecho().k===k){F.guardar(id);return Promise.resolve();}
    return traer(id).then(function(c){
      if(t!==turno)return;
      var p=preparar(c,b,LADO),grande=Math.max(p.width,p.height)<640?escalar(p,p.width*640/Math.max(p.width,p.height),p.height*640/Math.max(p.width,p.height)):p;
      var m=300/Math.max(p.width,p.height),previa=(m<1?escalar(p,p.width*m,p.height*m):p).toDataURL('image/jpeg',.72);
      return jpg(grande,.88).then(function(blob){
        return blob.arrayBuffer().then(function(a){return F.bd('readwrite',function(s){return s.put({k:k,b:a},'listo');});}).catch(function(){}).then(function(){
          if(t!==turno)return;
          F.ponerPrevia(k,previa);return F.usar(k,blob).then(function(){if(t===turno)F.guardar(id);});
        });
      });
    }).catch(function(){if(t===turno)decir('No se pudo preparar el fondo.');});
  }
  function marcar(){
    var d=F.datos(elegido),b=fila.querySelectorAll('.fondo-op[data-fondo]');
    for(var j=0;j<b.length;j++){var on=b[j].getAttribute('data-fondo')===(d?elegido:'ninguno');b[j].setAttribute('aria-checked',on?'true':'false');b[j].tabIndex=on?0:-1;}
    nombre.textContent=d?d.n:'Sin fondo';quitar.hidden=!(d&&d.mia);caja.hidden=!d;
    if(d){barra.value=F.nivel(elegido);pintarBarra();}
  }
  function pintarBarra(){var v=barra.value;barra.style.setProperty('--v',v+'%');valor.textContent=v+' %';barra.setAttribute('aria-valuetext',v+' por ciento');}
  function elegir(id){elegido=id;decir('');marcar();return poner(id);}
  function pintar(){
    var h='<button type="button" class="fondo-op sin" role="radio" data-fondo="ninguno" aria-label="Sin fondo" title="Sin fondo"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7.5"/><path d="M6.8 17.2L17.2 6.8"/></svg></button>'
      +'<button type="button" class="fondo-op subir" id="c-fondo-subir" aria-label="Usar una foto tuya" title="Usar una foto tuya"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.4" y="4.8" width="17.200" height="14.400" rx="3.600"/><circle cx="8.600" cy="9.800" r="1.500"/><path d="M4 16.600l4.200-3.700 3 2.600 4-4.200 5 4.900"/></svg></button>';
    F.fotos().slice().reverse().forEach(function(f){h+='<button type="button" class="fondo-op" role="radio" data-fondo="'+f.id+'" aria-label="Tu foto" title="Tu foto" style="background-image:url('+f.m+')"></button>';});
    F.lista.forEach(function(f){h+='<button type="button" class="fondo-op" role="radio" data-fondo="'+f.id+'" aria-label="'+f.n+'" title="'+f.n+'" data-mini="c17/fondos/'+f.id+'-m.webp"></button>';});
    fila.innerHTML=h;if(minis)cargarMinis();marcar();
  }
  /* las miniaturas se piden la primera vez que se abre el menú, no al cargar la página */
  function cargarMinis(){minis=true;var b=fila.querySelectorAll('[data-mini]');for(var j=0;j<b.length;j++)b[j].style.backgroundImage='url('+b[j].getAttribute('data-mini')+')';}

  /* ---------- tu foto ---------- */
  function subir(archivo){
    if(!archivo)return;decir('Preparando tu foto…');
    var u=URL.createObjectURL(archivo),id='m'+Date.now().toString(36);
    return abrir(u).then(function(i){
      URL.revokeObjectURL(u);
      var w=i.naturalWidth,h=i.naturalHeight,e=Math.min(1,LADO/Math.max(w,h)),c=escalar(i,w*e,h*e);
      /* luz media, y la de arriba (centro, que es lo que se ve en el teléfono), para el color de lo escrito encima */
      function luz(y0,y1,x0,x1){var p=escalar(c,16,16).getContext('2d').getImageData(x0,y0,x1-x0,y1-y0).data,l=0;for(var j=0;j<p.length;j+=4)l+=(p[j]*.2126+p[j+1]*.7152+p[j+2]*.0722)/255/(p.length/4);return Math.round(l*100)/100;}
      var q=lienzo(104,104),z=Math.max(104/c.width,104/c.height),r=escalar(c,c.width*z,c.height*z);q.getContext('2d').drawImage(r,(104-r.width)/2,(104-r.height)/2);
      return jpg(c,.88).then(function(b){return b.arrayBuffer();}).then(function(a){return F.bd('readwrite',function(s){return s.put(a,'foto:'+id);});}).then(function(){
        if(!F.ponerFotos(F.fotos().concat([{id:id,l:luz(0,16,0,16),a:luz(0,5,4,12),m:q.toDataURL('image/jpeg',.75)}])))throw new Error('sin espacio');
        original={id:id,c:c};elegido=id;pintar();return elegir(id);
      });
    }).catch(function(e){
      F.bd('readwrite',function(s){return s.delete('foto:'+id);}).catch(function(){});
      decir(e&&e.message==='no se pudo abrir'?'Esa foto no se pudo abrir. Prueba con otra en JPG o PNG.':'No hay espacio para guardar la foto en este dispositivo.');
    });
  }
  function borrar(id){
    F.ponerFotos(F.fotos().filter(function(f){return f.id!==id;}));F.ponerNivel(id,null);
    F.bd('readwrite',function(s){s.delete('listo');return s.delete('foto:'+id);}).catch(function(){});F.ponerPrevia('','');
    if(original.id===id)original={id:'',c:null};elegir('ninguno');pintar();
  }

  fila.addEventListener('click',function(e){
    var b=e.target.closest('.fondo-op');if(!b)return;
    if(b.id==='c-fondo-subir'){
      /* las apps Android instaladas antes de la 2.1.13 solo dejan elegir copias del avance */
      if(window.ChessAndroid&&!window.ChessAndroid.fotos){decir('Para usar tus fotos, instala de nuevo la app.');return;}
      if(F.fotos().length>=MAX_FOTOS){decir('Ya tienes '+MAX_FOTOS+' fotos. Quita una para subir otra.');return;}
      decir('');entrada.click();return;
    }
    elegir(b.getAttribute('data-fondo'));
  });
  fila.addEventListener('keydown',function(e){
    if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;
    var b=[].slice.call(fila.querySelectorAll('.fondo-op[data-fondo]')),i=b.indexOf(document.activeElement);if(i<0)return;
    var n=b[(i+(e.key==='ArrowRight'?1:b.length-1))%b.length];n.focus();n.click();e.preventDefault();
  });
  entrada.addEventListener('change',function(){var f=entrada.files&&entrada.files[0];entrada.value='';subir(f);});
  quitar.addEventListener('click',function(){borrar(elegido);});

  /* ---------- desenfoque ---------- */
  var volver=0;
  function apartar(si){clearTimeout(volver);if(si)menu.classList.add('viendo');else volver=setTimeout(function(){menu.classList.remove('viendo');},350);}
  barra.addEventListener('input',function(){pintarBarra();apartar(true);var b=+barra.value;if(original.id===elegido)mostrar(b);else traer(elegido).then(function(){mostrar(+barra.value);}).catch(function(){});});
  barra.addEventListener('change',function(){
    apartar(false);F.ponerNivel(elegido,+barra.value);
    var v=vivo;poner(elegido).then(function(){setTimeout(function(){if(v===vivo&&!menu.classList.contains('viendo'))soltar();else if(v===vivo)setTimeout(soltar,500);},120);});
  });
  ['pointerup','pointercancel','touchend','blur'].forEach(function(n){barra.addEventListener(n,function(){if(menu.classList.contains('viendo'))apartar(false);});});

  pintar();
  /* si el navegador borró la imagen preparada, se rehace con la original */
  if(F.datos(elegido)&&(F.datos(elegido).mia||F.nivel(elegido)))setTimeout(function(){if(F.hecho().k!==F.clave(elegido))poner(elegido);},2500);
  window.addEventListener('storage',function(e){if(e.key==='c17_fondo'||e.key==='c17_fondos_fotos'||e.key==='c17_fondos_nivel'){elegido=F.leer();pintar();}});
  new MutationObserver(function(){
    if(!menu.classList.contains('open')||menu.classList.contains('viendo'))return;if(!minis)cargarMinis();
    /* centra el elegido solo de lado: scrollIntoView también movía el menú hacia abajo y el logo quedaba bajo el botón */
    var a=fila.querySelector('[aria-checked="true"]');if(a&&!fila.dataset.visto){fila.dataset.visto='1';var ra=a.getBoundingClientRect(),rf=fila.getBoundingClientRect();if(ra.right>rf.right-6||ra.left<rf.left)fila.scrollLeft+=(ra.left-rf.left)-(rf.width-ra.width)/2;}
  }).observe(menu,{attributes:true,attributeFilter:['class']});
  new MutationObserver(function(){if(!menu.classList.contains('open'))delete fila.dataset.visto;}).observe(menu,{attributes:true,attributeFilter:['class']});
  window.C17FondosMenu={subir:subir,elegir:elegir,preparar:preparar};
})();
