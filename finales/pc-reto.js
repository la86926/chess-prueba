/* Chess de L · reto diario: una posición de PC1 al día, la misma para todos, y la racha.
   Lo usan el menú (index.html) y PC1. Los días cumplidos se guardan en «wp_reto» y viajan con Mi ID
   (se suman los de todos los dispositivos, ver pc-fusion.js). La lista la arma tools/pc1/reto.py. */
window.PCReto=(function(){
  'use strict';
  var CLAVE='wp_reto',DIA=864e5,INICIO=Date.UTC(2026,11,24)/DIA;
  var LISTA=[358,67,106,539,360,8,179,659,279,499,845,389,329,170,918,38,486,455,774,910,444,798,231,120,923,116,514,650,463,357,98,913,962,354,148,117,479,804,194,280,827,102,524,501,28,537,855,143,435,964,96,571,806,509,424,757,335,299,47,980,853,178,480,769,362,85,834,301,783,736,529,699,895,200,300,146,521,622,664,453,766,788,152,870,142,386,734,590,69,167,40,230,817,291,712,818,75,447,281,924,967,651,26,108,763,498,331,541,955,1,465,51,461,525,748,848,844,251,411,123,564,410,182,131,878,726,293,247,639,840,119,37,193,565,785,153,803,89,73,892,596,186,610,202,671,44,473,776,282,574,496,944,700,613,104,151,897,39,890,124,402,594,789,233,121,959,802,160,59,662,900,941,543,12,42,979,266,2,192,195,966,758,850,168,451,632,418,777,32,271,395,729,814,915,191,462,333,797,403,482,209,9,429,556,412,105,669,682,833,223,57,10,474,370,780,523,796,130,950,107,157,400,545,221,438,723,653,127,145,6,760,227,274,270,887,938,454,527,544,612,97,406,800,371,477,283,504,101,821,265,981,746,50,816,206,383,460,978,676,164,394,324,216,161,338,751,448,554,30,392,181,930,517,211,201,491,81,469,553,433,205,927,416,519,716,298,156,268,898,207,229,589,94,588,754,513,735,687,321,99,939,154,866,667,325,311,572,768,198,953,911,790,912,177,415,663,741,431,921,561,611,725,23,518,77,255,881,189,56,744,875,956,500,847,786,831,7,351,273,823,634,100,350,163,327,367,312,771,242,125,602,904,604,680,183,276,65,269,58,388,562,946,199,605,118,228,432,3,647,399,511,52,378,53,626,397,456,15,352,877,879,791,138,675,888,505,540,86,434,317,72,933,819,122,958,348,197,795,607,566,960,147,188,134,63,601,133,430,830,793,750,326,928,533,246,446,860,943,408,239,29,115,277,772,584,810,811,889,165,290,393,305,937,440,560];
  /* el día es el del calendario de la persona, no el de Londres */
  function numero(d){d=d||new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/DIA;}
  function clave(n){return new Date(n*DIA).toISOString().slice(0,10);}
  function leer(){try{var v=JSON.parse(localStorage.getItem(CLAVE)||'null');return v&&typeof v==='object'&&!Array.isArray(v)?v:{};}catch(e){return {};}}
  function ejercicio(d){var i=(numero(d)-INICIO)%LISTA.length;return LISTA[i<0?i+LISTA.length:i];}
  function hecho(d){return !!leer()[clave(numero(d))];}
  function marcar(d){
    var v=leer(),k=clave(numero(d));if(v[k])return false;
    v[k]=1;try{localStorage.setItem(CLAVE,JSON.stringify(v));}catch(e){}
    return true;
  }
  function racha(){
    var v=leer(),n=numero(),r=0;if(!v[clave(n)])n--;
    while(v[clave(n)]){r++;n--;}
    return r;
  }
  /* los últimos siete días, de ayer hacia atrás y hoy al final */
  function semana(){var v=leer(),n=numero(),o=[];for(var i=6;i>=0;i--)o.push({dia:'DLMXJVS'[new Date((n-i)*DIA).getUTCDay()],hecho:!!v[clave(n-i)],hoy:!i});return o;}
  return {ejercicio:ejercicio,hecho:hecho,marcar:marcar,racha:racha,semana:semana,total:function(){return LISTA.length;}};
})();
