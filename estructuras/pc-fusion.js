/* Chess de L · fusión de PC1 (l1) y PC2 (l2) al sincronizar
   ------------------------------------------------------------------
   Cada dato (clave) lleva su propio sello: cuándo cambió por última vez.
   Al juntar dos dispositivos gana el cambio más reciente de CADA dato, no
   de la sección entera, y lo que es avance se suma en lugar de elegir:
     · resueltos            → unión de los dos lados
     · primera vez resuelto → la fecha más antigua de cada ejercicio
     · historial            → unión de eventos, menos los borrados
     · libro de errores     → el registro más reciente de cada ejercicio
     · reto diario          → se suman los días cumplidos
   «registro» = {clave:[sello,huella]}. La huella es un resumen del valor:
   si no coincide, el dato cambió aunque nadie avisara (por ejemplo sin
   internet), y se sella en ese momento. No depende del DOM. */
(function(raiz){
  'use strict';
  function plano(v){return !!v&&typeof v==='object'&&!Array.isArray(v);}
  function num(v){v=Number(v);return Number.isFinite(v)?v:0;}
  function parse(raw){if(raw==null||raw==='')return null;try{return typeof raw==='string'?JSON.parse(raw):raw;}catch(e){return null;}}
  function tiene(o,k){return Object.prototype.hasOwnProperty.call(o,k);}
  function huella(s){
    s=String(s);var a=0xdeadbeef,b=0x41c6ce57;
    for(var i=0;i<s.length;i++){var c=s.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677);}
    return s.length.toString(36)+'.'+(a>>>0).toString(36)+(b>>>0).toString(36);
  }
  /* Pone al día el registro con lo que hay ahora. inicial = sello para lo que nunca se registró. */
  function sellar(mapa,registro,inicial,ahora){
    registro=plano(registro)?registro:{};var out={},cambio=false;
    Object.keys(mapa).forEach(function(k){
      var h=huella(mapa[k]),r=registro[k];
      if(Array.isArray(r)&&r[1]===h){out[k]=r;return;}
      cambio=true;
      out[k]=[Array.isArray(r)?Math.max(ahora,num(r[0])+1):inicial,h];
    });
    return {registro:out,cambio:cambio};
  }
  function resueltos(a){
    var v=parse(a),out=[];
    function p(x){x=Number(x);if(Number.isInteger(x)&&x>0)out.push(x);}
    if(Array.isArray(v))v.forEach(p);else if(plano(v))Object.keys(v).forEach(p);
    return out;
  }
  function unir(a,b){var s={},o=[];a.concat(b).forEach(function(n){if(!s[n]){s[n]=1;o.push(n);}});return o;}
  /* unión de dos listas; si una ya lo tiene todo se devuelve tal cual (mismo texto en todos lados) */
  function juntar(a,b,leer,max){
    var x=leer(a),y=leer(b),u=unir(y,x);
    if(u.length===y.length)return String(b);
    if(u.length===x.length)return String(a);
    return JSON.stringify(max?u.slice(-max):u);
  }
  function eventos(a){var v=parse(a);return Array.isArray(v)?v.filter(function(e){return plano(e)&&num(e.t)>0;}):[];}

  /* a, b: {storage:{clave:texto}, sellos:{clave:ms}} · mandaB: se está recuperando el ID, gana la nube */
  function fusionar(pref,a,b,mandaB){
    var A=a.storage||{},B=b.storage||{},sa=a.sellos||{},sb=b.sellos||{},out={},sellos={};
    var claves={};Object.keys(A).concat(Object.keys(B)).forEach(function(k){claves[k]=1;});
    Object.keys(claves).forEach(function(k){
      var ha=tiene(A,k),hb=tiene(B,k),ga=num(sa[k]),gb=num(sb[k]);
      /* empate: la nube, para que todos los dispositivos terminen iguales */
      var ganaB=ha&&hb?(mandaB||gb>=ga):hb;
      out[k]=String(ganaB?B[k]:A[k]);
      sellos[k]=Math.max(ha?ga:0,hb?gb:0);
    });
    var K={r:pref+'solved',f:pref+'solved_at',h:pref+'hist_log',c:pref+'hist_corte',q:pref+'hist_quitados',e:pref+'error_book',d:pref+'reto'};
    if(tiene(A,K.r)&&tiene(B,K.r))out[K.r]=juntar(A[K.r],B[K.r],resueltos);
    if(tiene(A,K.q)&&tiene(B,K.q))out[K.q]=juntar(A[K.q],B[K.q],function(x){x=parse(x);return Array.isArray(x)?x:[];},600);
    var corte=num(out[K.c]),quitados={};(parse(out[K.q])||[]).forEach(function(t){quitados[t]=1;});
    if(tiene(A,K.f)&&tiene(B,K.f)){
      var x=parse(A[K.f])||{},y=parse(B[K.f])||{},f={};
      Object.keys(x).concat(Object.keys(y)).forEach(function(n){
        var t=[num(x[n]),num(y[n])].filter(function(v){return v>corte;});
        if(t.length)f[n]=Math.min.apply(null,t);
      });
      out[K.f]=igual(f,y)?B[K.f]:igual(f,x)?A[K.f]:JSON.stringify(f);
    }
    if(tiene(A,K.h)&&tiene(B,K.h)){
      var v={},l=[];
      eventos(A[K.h]).concat(eventos(B[K.h])).forEach(function(e){
        var id=e.n+'|'+e.t;if(v[id]||num(e.t)<=corte||quitados[e.t])return;v[id]=1;l.push(e);
      });
      l.sort(function(p,q){return q.t-p.t||p.n-q.n;});
      out[K.h]=JSON.stringify(l);
    }
    if(tiene(A,K.e)&&tiene(B,K.e)){
      var m=parse(A[K.e])||{},n=parse(B[K.e])||{},e={};
      Object.keys(m).concat(Object.keys(n)).forEach(function(i){
        e[i]=!m[i]?n[i]:!n[i]?m[i]:(num(n[i]&&n[i].last)>=num(m[i]&&m[i].last)?n[i]:m[i]);
      });
      out[K.e]=JSON.stringify(e);
    }
    if(tiene(A,K.d)&&tiene(B,K.d)){
      var da=parse(A[K.d])||{},db=parse(B[K.d])||{},d={};
      Object.keys(da).concat(Object.keys(db)).sort().forEach(function(k){d[k]=1;});
      out[K.d]=igual(d,db)?String(B[K.d]):igual(d,da)?String(A[K.d]):JSON.stringify(d);
    }
    return {storage:out,sellos:sellos};
  }
  function igual(a,b){var k=Object.keys(a);return k.length===Object.keys(b).length&&k.every(function(x){return num(a[x])===num(b[x]);});}
  function mismo(a,b){var k=Object.keys(a||{});return k.length===Object.keys(b||{}).length&&k.every(function(x){return tiene(b,x)&&String(a[x])===String(b[x]);});}
  /* Sellos de la nube. Si la última escritura la hizo una versión antigua (no sella), vale la fecha de la sección. */
  function sellosNube(parte){
    var st=(parte&&parte.storage)||{},u=num(parte&&parte.updatedAt),ok=plano(parte&&parte.sellos)&&num(parte.selladoEn)===u,out={};
    Object.keys(st).forEach(function(k){out[k]=ok&&tiene(parte.sellos,k)?num(parte.sellos[k]):u;});
    return out;
  }
  var API=Object.freeze({huella:huella,sellar:sellar,fusionar:fusionar,mismo:mismo,sellosNube:sellosNube});
  raiz.PCFusion=API;
  if(typeof module!=='undefined'&&module.exports)module.exports=API;
})(typeof window!=='undefined'?window:globalThis);
