/* Chess de L · piezas comunes a PC1, PC2 y Aprende Ajedrez:
   botón atrás, ventanas del selector de tableros, apariencia, navegación móvil y copias de seguridad. */

/* ---------- botón atrás ---------- */
(function(){
  function pcGoHome(){
    try{
      var tab=document.querySelector('#tabs .tab[data-v="train"]');
      if(tab){ tab.click(); }
      else{
        var views=document.querySelectorAll('.view');
        for(var i=0;i<views.length;i++) views[i].classList.remove('active');
        var train=document.getElementById('v-train');
        if(train) train.classList.add('active');
      }
    }catch(e){}
    try{ window.scrollTo(0,0); }catch(e){}
  }

  function pcCloseOpenWindows(){
    var hadOpen=false;
    var selectors=[
      '.workspace-bg.open',
      '.modal-bg.open',
      '.confirm-bg.open',
      '.gift-bg.open',
      '.pc-io-bg.open',
      '[role="dialog"].open'
    ];
    var nodes=document.querySelectorAll(selectors.join(','));
    for(var i=0;i<nodes.length;i++){
      hadOpen=true;
      nodes[i].classList.remove('open');
      nodes[i].setAttribute('aria-hidden','true');
    }
    try{ document.body.classList.remove('workspace-open'); }catch(e){}

    try{ if(typeof exHistoryActive!=='undefined') exHistoryActive=false; }catch(e){}
    try{ if(typeof explainHistoryActive!=='undefined') explainHistoryActive=false; }catch(e){}
    try{
      if(history.state && (history.state.wpExplainOpen || history.state.wp2ExplainOpen)){
        var nextState={};
        for(var k in history.state){
          if(k!=='wpExplainOpen' && k!=='wp2ExplainOpen') nextState[k]=history.state[k];
        }
        history.replaceState(nextState,'',location.href);
      }
    }catch(e){}
    return hadOpen;
  }

  /* Atrás: primero cierra lo que esté abierto, luego vuelve a la pestaña principal;
     si no queda nada por cerrar devuelve false y la app se cierra. */
  window.PC_ANDROID_BACK=function(){
    var explica=document.getElementById('explain-modal'),x=document.getElementById('b-explain-close');
    if(explica && explica.classList.contains('open') && x){ x.click(); return true; }
    if(pcCloseOpenWindows()) return true;
    if(window.PC_SECCION==='3') return false; /* aa-app.js decide sobre sus pestañas */
    var pestana=document.querySelector('#tabs .tab[data-v="train"]');
    if(pestana && !pestana.classList.contains('active')){ pcGoHome(); return true; }
    return false;
  };

  document.addEventListener('keydown',function(e){
    if(e.key==='Escape'){
      var open=document.querySelector('.workspace-bg.open,.modal-bg.open,.confirm-bg.open,.gift-bg.open');
      if(open){
        e.preventDefault();
        window.PC_ANDROID_BACK();
      }
    }
  },true);
})();

/* ---------- ventanas del selector de tableros ---------- */
document.currentScript.insertAdjacentHTML('beforebegin',`
<div class="pc-perso-bg" id="pc-perso-bg" role="dialog" aria-modal="true" aria-hidden="true" aria-label="Tablero personalizado">
  <div class="pc-temas-box">
    <button class="pc-io-close pc-perso-cierre-flotante" id="pc-perso-x" type="button" aria-label="Cerrar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg></button>
    <div class="pc-perso-cab">
      <div class="pc-temas-head">
        <div class="pc-perso-titulo">
          <h3>Tablero personalizado</h3>
          <p>Elige los dos colores. La vista previa se actualiza mientras ajustas.</p>
        </div>
        <div class="pc-perso-head-acciones">
          <div class="pc-modo pc-modo-mini pc-perso-modo" role="group" aria-label="Apariencia del tablero personalizado"><button type="button" data-modo="claro" aria-pressed="false" title="Claro" aria-label="Apariencia: Claro"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.1"/><path d="M12 3.2v2.1M12 18.7v2.1M3.2 12h2.1M18.7 12h2.1M5.9 5.9l1.5 1.5M16.6 16.6l1.5 1.5M18.1 5.9l-1.5 1.5M7.4 16.6l-1.5 1.5"/></svg></button><button type="button" data-modo="oscuro" aria-pressed="false" title="Oscuro" aria-label="Apariencia: Oscuro"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 13.1A8.3 8.3 0 1 1 11 3.2a6.6 6.6 0 0 0 9.8 9.9z"/></svg></button><button type="button" data-modo="sistema" aria-pressed="false" title="Como el sistema" aria-label="Apariencia: Como el sistema"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.2" y="4.8" width="17.6" height="11.6" rx="1.7"/><path d="M8.6 19.6h6.8"/></svg></button></div>
        </div>
      </div>
    </div>
    <div class="pc-perso-fijo">
      <div class="pc-perso-previa" id="pc-perso-previa" role="img" aria-label="Vista previa del tablero"></div>
    </div>
    <div class="pc-editor pc-nombre-caja">
      <div class="pc-editor-cab">
        <span class="pc-etiqueta" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M20.5 12.5l-8 8-9-9V3.5H11zM7.5 7.5h.01"/></svg></span>
        <b>Nombre del tablero</b>
        <div class="pc-nombre-acciones">
          <div class="pc-modo pc-modo-mini pc-nombre-modo" role="group" aria-label="Apariencia del editor de nombre"><button type="button" data-modo="claro" aria-pressed="false" title="Claro" aria-label="Apariencia: Claro"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.1"/><path d="M12 3.2v2.1M12 18.7v2.1M3.2 12h2.1M18.7 12h2.1M5.9 5.9l1.5 1.5M16.6 16.6l1.5 1.5M18.1 5.9l-1.5 1.5M7.4 16.6l-1.5 1.5"/></svg></button><button type="button" data-modo="oscuro" aria-pressed="false" title="Oscuro" aria-label="Apariencia: Oscuro"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 13.1A8.3 8.3 0 1 1 11 3.2a6.6 6.6 0 0 0 9.8 9.9z"/></svg></button><button type="button" data-modo="sistema" aria-pressed="false" title="Como el sistema" aria-label="Apariencia: Como el sistema"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.2" y="4.8" width="17.6" height="11.6" rx="1.7"/><path d="M8.6 19.6h6.8"/></svg></button></div>
          <button class="pc-io-close pc-nombre-x" id="pc-nombre-x" type="button" aria-label="Cerrar la edición del nombre"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg></button>
        </div>
      </div>
      <div class="pc-nombre-fila">
        <input class="pc-nombre" id="pc-perso-nombre" type="text" maxlength="24" autocomplete="off" placeholder="Mi tablero 1">
        <button class="pc-check" id="pc-perso-check" type="button" aria-label="Confirmar el nombre del tablero" title="Confirmar el nombre"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 12.5l5 5 10-11"/></svg></button>
      </div>
      <p class="pc-pista" id="pc-perso-pista">Escribe un nombre y toca el visto verde para seguir.</p>
    </div>
    <div class="pc-perso-colores" id="pc-perso-colores">
    <div class="pc-editor">
      <div class="pc-editor-cab"><span class="pc-chip" id="pc-chip-l"></span><b>Casillas claras</b></div>
      <label class="pc-hexrow"><span>Hex</span><input class="pc-hex" id="pc-hex-l" type="text" spellcheck="false" autocomplete="off" maxlength="9" placeholder="EDE8D5"></label>
      <div id="pc-sl-l"></div>
    </div>
    <div class="pc-editor">
      <div class="pc-editor-cab"><span class="pc-chip" id="pc-chip-d"></span><b>Casillas oscuras</b></div>
      <label class="pc-hexrow"><span>Hex</span><input class="pc-hex" id="pc-hex-d" type="text" spellcheck="false" autocomplete="off" maxlength="9" placeholder="7A6248"></label>
      <div id="pc-sl-d"></div>
    </div>
    <div class="pc-perso-acciones">
      <button class="btn" id="pc-perso-guardar" type="button">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h11l3 3v15H5zm3 1v6h8V4zm-1 11h10v5H7z"/></svg>
        Guardar en mis tableros
      </button>
      <button class="btn" id="pc-perso-fav" type="button">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.6l2.6 5.3 5.8.85-4.2 4.1 1 5.75L12 16.9l-5.2 2.7 1-5.75-4.2-4.1 5.8-.85z"/></svg>
        Guardar como favorito
      </button>
      <button class="btn primary" id="pc-perso-usar" type="button">Usar sin guardar</button>
      <button class="btn" id="pc-perso-cerrar" type="button">Cerrar</button>
    </div>
      <button class="pc-velo-bloqueo" id="pc-velo-bloqueo" type="button" aria-label="Confirma primero el nombre del tablero"></button>
    </div>
  </div>
</div>

<div class="pc-conf-bg" id="pc-aviso-bg" role="dialog" aria-modal="true" aria-hidden="true" aria-label="Aviso">
  <div class="pc-conf-box">
    <h3 id="pc-aviso-titulo">Primero el nombre</h3>
    <p id="pc-aviso-texto">&mdash;</p>
    <div class="pc-conf-acts">
      <button class="btn primary" id="pc-aviso-ok" type="button">Entendido</button>
    </div>
  </div>
</div>

<div class="pc-conf-bg" id="pc-conf-bg" role="dialog" aria-modal="true" aria-hidden="true" aria-label="Confirmar tablero">
  <div class="pc-conf-box">
    <div class="pc-conf-mini" id="pc-conf-mini" aria-hidden="true"></div>
    <h3 id="pc-conf-titulo">&iquest;Usar este tablero?</h3>
    <p id="pc-conf-texto">&mdash;</p>
    <div class="pc-conf-acts">
      <button class="btn" id="pc-conf-no" type="button">Cancelar</button>
      <button class="btn primary" id="pc-conf-si" type="button">S&iacute;, usarlo</button>
    </div>
  </div>
</div>

<div class="pc-favs-bg pc-temas-bg" id="pc-favs-bg" role="dialog" aria-modal="true" aria-hidden="true" aria-label="Tableros favoritos">
  <div class="pc-temas-box">
    <div class="pc-temas-fijo">
    <div class="pc-temas-head">
      <div>
        <h3>Tus favoritos</h3>
        <p>Los tableros que marcaste con la estrella. Toca uno para usarlo.</p>
    </div>
      <button class="pc-io-close" id="pc-favs-x" type="button" aria-label="Cerrar">&#10005;</button>
    </div>
    </div>
    <div class="pc-temas-grid" id="pc-favs-grid"></div>
    <p class="pc-favs-vacio" id="pc-favs-vacio">Todavía no marcas ninguno. Toca la estrella de cualquier tablero y aparecerá aquí.</p>
  </div>
</div>

<div class="pc-temas-bg" id="pc-temas-bg" role="dialog" aria-modal="true" aria-hidden="true" aria-label="Tema del tablero">
  <div class="pc-temas-box">
    <div class="pc-temas-fijo">
    <div class="pc-temas-head">
      <div>
        <h3>Tema del tablero</h3>
        <p id="pc-temas-sub">Más de 100 tableros para elegir.</p>
      </div>
      <button class="pc-io-close" id="pc-temas-x" type="button" aria-label="Cerrar">&#10005;</button>
    </div>
      <div class="pc-temas-barra">
      <button class="pc-barra-btn" id="pc-favs-abrir" type="button" aria-haspopup="dialog">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.6l2.6 5.3 5.8.85-4.2 4.1 1 5.75L12 16.9l-5.2 2.7 1-5.75-4.2-4.1 5.8-.85z"/></svg>
        Favoritos <span class="pc-cuenta" id="pc-favs-n">0</span>
      </button>
        <button class="pc-barra-btn" id="pc-perso-abrir" type="button" aria-haspopup="dialog">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 100 18c1.4 0 2.2-.9 2.2-2 0-1-.7-1.7-1.6-1.7h-1c-2 0-3.4-1.2-3.4-3 0-2.4 2.2-4.3 5-4.3 3.2 0 5.6 2.1 5.6 5 0 3-2 5-2 5A9 9 0 0012 3zm-3.4 5.1a1.3 1.3 0 110 2.6 1.3 1.3 0 010-2.6zm7 0a1.3 1.3 0 110 2.6 1.3 1.3 0 010-2.6z"/></svg>
          Personalizado
        </button>
      <button class="pc-interruptor" id="pc-coords" type="button" role="switch" aria-checked="false">
        <span class="pc-riel" aria-hidden="true"><span class="pc-perilla"></span></span>
        Coordenadas en las casillas
      </button>
      <div class="pc-modo pc-modo-mini" role="group" aria-label="Apariencia"><button type="button" data-modo="claro" aria-pressed="false" title="Claro" aria-label="Apariencia: Claro"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.1"/><path d="M12 3.2v2.1M12 18.7v2.1M3.2 12h2.1M18.7 12h2.1M5.9 5.9l1.5 1.5M16.6 16.6l1.5 1.5M18.1 5.9l-1.5 1.5M7.4 16.6l-1.5 1.5"/></svg></button><button type="button" data-modo="oscuro" aria-pressed="false" title="Oscuro" aria-label="Apariencia: Oscuro"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 13.1A8.3 8.3 0 1 1 11 3.2a6.6 6.6 0 0 0 9.8 9.9z"/></svg></button><button type="button" data-modo="sistema" aria-pressed="false" title="Como el sistema" aria-label="Apariencia: Como el sistema"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.2" y="4.8" width="17.6" height="11.6" rx="1.7"/><path d="M8.6 19.6h6.8"/></svg></button></div>
    </div>
        <div class="pc-buscar">
          <svg class="pc-lupa" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.6"/><path d="M15.4 15.4L21 21"/></svg>
          <input id="pc-buscar" type="text" autocomplete="off" spellcheck="false" placeholder="Buscar tablero por nombre" aria-label="Buscar tablero por nombre">
          <button class="pc-buscar-x" id="pc-buscar-x" type="button" aria-label="Limpiar búsqueda" hidden>&#10005;</button>
        </div>
    </div>
    <div class="pc-temas-grid" id="pc-temas-grid"></div>
    <p class="pc-sin-resultado" id="pc-sin-resultado" style="display:none">Ningún tablero coincide con esa búsqueda.</p>
  </div>
</div>
`);

/* ---------- apariencia y tableros ---------- */
(function(){
  "use strict";
  var PC_JUGADA_UNICA = false;
  window.PC_JUGADA_UNICA = PC_JUGADA_UNICA;

  var raiz=document.documentElement;
  var PC_ID=window.PC_SECCION;
  var K_MODO='pc_modo', K_TAB='pc_tablero_'+PC_ID, K_FAV='pc_favs', K_CO='pc_coords', K_PER='pc_perso', K_MIOS='pc_mios';
  var mq=window.matchMedia('(prefers-color-scheme: dark)');
  var TEMAS_TABLERO=[{"k":"cielo","n":"Cielo","l":"#E9F1F6","d":"#7AA4BB"},{"k":"nogal","n":"Nogal","l":"#EFE1C6","d":"#7A6248"},{"k":"bosque","n":"Bosque","l":"#EEEED2","d":"#769656"},{"k":"marmol","n":"Mármol","l":"#EFF1EF","d":"#7F8C86"},{"k":"torneo","n":"Azul torneo","l":"#E7ECF4","d":"#6A85AC"},{"k":"cafe","n":"Café","l":"#F2E3CE","d":"#966742"},{"k":"pizarra","n":"Pizarra","l":"#E5E8E5","d":"#68766E"},{"k":"trigo","n":"Trigo","l":"#F6EAD0","d":"#BE9C5E"},{"k":"ebano","n":"Ébano","l":"#E2DFD7","d":"#474642"},{"k":"vino","n":"Vino","l":"#F1E3E1","d":"#8A4B4E"},{"k":"musgo","n":"Musgo","l":"#E9EFDF","d":"#6C8757"},{"k":"arena","n":"Arena","l":"#F3EBDB","d":"#AE8F6E"},{"k":"lavanda","n":"Lavanda","l":"#EEE9F3","d":"#8478A3"},{"k":"menta","n":"Menta","l":"#E6F1EB","d":"#6B9C88"},{"k":"cobre","n":"Cobre","l":"#F5E7D9","d":"#AC6D4A"},{"k":"tinta","n":"Tinta","l":"#DCE0E5","d":"#434D67"},{"k":"oliva","n":"Oliva","l":"#EDEDDB","d":"#858650"},{"k":"antiguo","n":"Rosa antiguo","l":"#F5E8E8","d":"#B27B7F"},{"k":"grafito","n":"Grafito","l":"#E8E8E8","d":"#565656"},{"k":"miel","n":"Miel","l":"#F8EFD5","d":"#C39646"},{"k":"marron","n":"Marrón clásico","l":"#F0D9B5","d":"#B58863"},{"k":"azul","n":"Azul clásico","l":"#DEE3E6","d":"#8CA2AD"},{"k":"amarillo","n":"Amarillo clásico","l":"#FFFFDD","d":"#86A666"},{"k":"lima","n":"Lima","l":"#F1F5D8","d":"#8FA84E"},{"k":"arce","n":"Arce","l":"#F7E2C0","d":"#C08552"},{"k":"roble","n":"Roble","l":"#EFD9B4","d":"#A97C50"},{"k":"caoba","n":"Caoba","l":"#EEDCC4","d":"#96543B"},{"k":"bambu","n":"Bambú","l":"#F3EED2","d":"#A6AB5E"},{"k":"oceano","n":"Océano","l":"#DBE9EF","d":"#4E7A93"},{"k":"acero","n":"Acero","l":"#E2E7EA","d":"#7C8B99"},{"k":"zafiro","n":"Zafiro","l":"#E3E9F5","d":"#56699E"},{"k":"jade","n":"Jade","l":"#E6EFE2","d":"#5E8C6A"},{"k":"esmeralda","n":"Esmeralda","l":"#E2EEE4","d":"#2F7A50"},{"k":"salvia","n":"Salvia","l":"#EBEFE5","d":"#8AA07C"},{"k":"pino","n":"Pino","l":"#E7EDE2","d":"#4F6E4A"},{"k":"terracota","n":"Terracota","l":"#F5E3D6","d":"#C2612F"},{"k":"granate","n":"Granate","l":"#F2E2E0","d":"#A63A3A"},{"k":"coral","n":"Coral","l":"#F7E6E1","d":"#C87A64"},{"k":"violeta","n":"Violeta","l":"#EAE4F5","d":"#6A55A8"},{"k":"ciruela","n":"Ciruela","l":"#EEE6EF","d":"#85618C"},{"k":"algodon","n":"Algodón","l":"#F7E7EE","d":"#C98BA5"},{"k":"perla","n":"Perla","l":"#F3F1EE","d":"#A89E93"},{"k":"aguamarina","n":"Aguamarina","l":"#E3F0EF","d":"#6FA5A0"},{"k":"niebla","n":"Niebla","l":"#EDEFF0","d":"#9DA8AE"},{"k":"turquesa","n":"Turquesa","l":"#E2F0F0","d":"#3F8F8F"},{"k":"petroleo","n":"Petróleo","l":"#DBE7E8","d":"#35646A"},{"k":"verdeagua","n":"Verde agua","l":"#E4F1EC","d":"#4FA07E"},{"k":"cobalto","n":"Cobalto","l":"#DEE6F4","d":"#3F5FA8"},{"k":"lila","n":"Lila","l":"#F1EBF7","d":"#A78BD0"},{"k":"espliego","n":"Espliego","l":"#EAE8F6","d":"#4F4C95"},{"k":"berenjena","n":"Berenjena","l":"#EDE6EE","d":"#6B3A72"},{"k":"fucsia","n":"Fucsia","l":"#F7E4EF","d":"#B45A8E"},{"k":"malva","n":"Malva","l":"#F3EAEF","d":"#B08FA4"},{"k":"cereza","n":"Cereza","l":"#F6E2E4","d":"#B03E5E"},{"k":"grana","n":"Grana","l":"#F1DEDE","d":"#8C2F2F"},{"k":"salmon","n":"Salmón","l":"#FAE9E1","d":"#DE9174"},{"k":"oxido","n":"Óxido","l":"#F3E3D6","d":"#9C5A2E"},{"k":"ambar","n":"Ámbar","l":"#FAEFD2","d":"#D89A2E"},{"k":"calabaza","n":"Calabaza","l":"#F9E9D4","d":"#DE7B2A"},{"k":"mostaza","n":"Mostaza","l":"#F7F0D2","d":"#C0A32A"},{"k":"selva","n":"Selva","l":"#E4EDDC","d":"#3E6B36"},{"k":"militar","n":"Militar","l":"#EAEBDD","d":"#6F7448"},{"k":"hierba","n":"Hierba","l":"#EBF2DD","d":"#6F9A38"},{"k":"helecho","n":"Helecho","l":"#E7F0E3","d":"#4C8452"},{"k":"lino","n":"Lino","l":"#F4F0E4","d":"#B4A583"},{"k":"caqui","n":"Caqui","l":"#F0EEE0","d":"#96925F"},{"k":"cedro","n":"Cedro","l":"#F5E7CE","d":"#A88238"},{"k":"laguna","n":"Laguna","l":"#E0EEF2","d":"#4E8CA8"},{"k":"bruma","n":"Bruma","l":"#EEF1F2","d":"#8794A0"},{"k":"camelia","n":"Camelia","l":"#F7E9E9","d":"#D09F9F"},{"k":"rosaceniza","n":"Rosa ceniza","l":"#F0E5E5","d":"#BA9797"},{"k":"rosapolvo","n":"Rosa polvo","l":"#F6E4E4","d":"#D08B8B"},{"k":"chicle","n":"Chicle","l":"#FDF3F3","d":"#EEB5B5"},{"k":"durazno","n":"Durazno","l":"#F7EEE9","d":"#D0B39F"},{"k":"arcillaclara","n":"Arcilla clara","l":"#F6EBE4","d":"#D0A78B"},{"k":"mango","n":"Mango","l":"#FDF7F3","d":"#EECBB5"},{"k":"vainilla","n":"Vainilla","l":"#F7F4E9","d":"#D0C69F"},{"k":"mostazaclara","n":"Mostaza clara","l":"#F6F3E4","d":"#D0C28B"},{"k":"limon","n":"Limón","l":"#F4F7E9","d":"#C6D09F"},{"k":"jazmin","n":"Jazmín","l":"#F9FBEF","d":"#D8E3AB"},{"k":"caquiclaro","n":"Caqui claro","l":"#EEF0E5","d":"#B3BA97"},{"k":"limapalida","n":"Lima pálida","l":"#F3F6E4","d":"#C2D08B"},{"k":"pistacho","n":"Pistacho","l":"#EEF7E9","d":"#B3D09F"},{"k":"apio","n":"Apio","l":"#F4FBEF","d":"#C1E3AB"},{"k":"musgoclaro","n":"Musgo claro","l":"#EBF6E4","d":"#A7D08B"},{"k":"mentaclara","n":"Menta clara","l":"#E9F7E9","d":"#9FD09F"},{"k":"espuma","n":"Espuma","l":"#EFFBEF","d":"#ABE3AB"},{"k":"salviaclara","n":"Salvia clara","l":"#E5F0E5","d":"#97BA97"},{"k":"mentapolvo","n":"Menta polvo","l":"#E4F6E4","d":"#8BD08B"},{"k":"verdeaguaclaro","n":"Verde agua claro","l":"#E9F7EE","d":"#9FD0B3"},{"k":"rocio","n":"Rocío","l":"#EFFBF4","d":"#ABE3C1"},{"k":"jadeclaro","n":"Jade claro","l":"#E5F0E9","d":"#97BAA5"},{"k":"verdepiscina","n":"Verde piscina","l":"#E4F6EB","d":"#8BD0A7"},{"k":"aguamarinaclara","n":"Aguamarina clara","l":"#E9F7F4","d":"#9FD0C6"},{"k":"petroleoclaro","n":"Petróleo claro","l":"#E5F0EE","d":"#97BAB3"},{"k":"celeste","n":"Celeste","l":"#E9F4F7","d":"#9FC6D0"},{"k":"celestenube","n":"Celeste nube","l":"#F3FBFD","d":"#B5E2EE"},{"k":"cielopalido","n":"Cielo pálido","l":"#E9EEF7","d":"#9FB3D0"},{"k":"denimclaro","n":"Denim claro","l":"#E4EBF6","d":"#8BA7D0"},{"k":"zafiroclaro","n":"Zafiro claro","l":"#F3F7FD","d":"#B5CBEE"},{"k":"hortensia","n":"Hortensia","l":"#E9E9F7","d":"#9F9FD0"},{"k":"pizarraclara","n":"Pizarra clara","l":"#E5E5F0","d":"#9797BA"},{"k":"lavandaazul","n":"Lavanda azul","l":"#E4E4F6","d":"#8B8BD0"},{"k":"azulbebe","n":"Azul bebé","l":"#F3F3FD","d":"#B5B5EE"},{"k":"espliegoclaro","n":"Espliego claro","l":"#F4EFFB","d":"#C1ABE3"},{"k":"glicina","n":"Glicina","l":"#F4E9F7","d":"#C69FD0"},{"k":"ciruelaclara","n":"Ciruela clara","l":"#EEE5F0","d":"#B397BA"},{"k":"lilapolvo","n":"Lila polvo","l":"#F3E4F6","d":"#C28BD0"},{"k":"lilanube","n":"Lila nube","l":"#FBF3FD","d":"#E2B5EE"},{"k":"lilapalido","n":"Lila pálido","l":"#FBEFF9","d":"#E3ABD8"},{"k":"ciclamenclaro","n":"Ciclamen claro","l":"#F6E4F3","d":"#D08BC2"},{"k":"cuarzorosa","n":"Cuarzo rosa","l":"#F7E9EE","d":"#D09FB3"},{"k":"fresaclara","n":"Fresa clara","l":"#FDF3F7","d":"#EEB5CB"},{"k":"marfil","n":"Marfil","l":"#F6F6F3","d":"#CDCAC1"},{"k":"humoclaro","n":"Humo claro","l":"#D4D5D9","d":"#A5A6AC"},{"k":"maderaveta","n":"Madera veteada","l":"#E8C89A","d":"#9A6A3E","t":"madera"},{"k":"lino","n":"Lino","l":"#EEEADC","d":"#B9AE93","t":"lino"},{"k":"pizarraveta","n":"Pizarra rayada","l":"#DDE0DE","d":"#5A6A66","t":"pizarra"},{"k":"cuadricula","n":"Cuadrícula","l":"#EFF3F6","d":"#B6C6D2","t":"cuadricula"},{"k":"tejido","n":"Tejido","l":"#EDE7DB","d":"#A78F72","t":"tejido"},{"k":"puntos","n":"Punteado","l":"#EDEFEA","d":"#9FB09C","t":"puntos"},{"k":"carbon","n":"Carbón","l":"#DEE1E4","d":"#3A4046"},{"k":"marino","n":"Marino","l":"#DDE3EF","d":"#2E4166"},{"k":"bosquehondo","n":"Bosque hondo","l":"#E3EBDD","d":"#2E5233"},{"k":"borgona","n":"Borgoña","l":"#EFE0E2","d":"#6E2233"},{"k":"chartreuse","n":"Chartreuse","l":"#F2F6D6","d":"#A3B62E"},{"k":"turquesahondo","n":"Turquesa hondo","l":"#DFEFEF","d":"#22706E"},{"k":"violetahondo","n":"Violeta hondo","l":"#E9E4F2","d":"#4B3A85"},{"k":"oxidohondo","n":"Óxido hondo","l":"#F1E2D6","d":"#7E3F1E"},{"k":"botella","n":"Verde botella","l":"#E4EEE6","d":"#1F5A46"},{"k":"acerohondo","n":"Acero hondo","l":"#DFE6EC","d":"#3C5A72"},{"k":"ciruelahondo","n":"Ciruela honda","l":"#EEE4EE","d":"#5A2C55"},{"k":"buganvilla","n":"Buganvilla","l":"#F1E1EA","d":"#8B2A62"},{"k":"grisazul","n":"Gris azulado","l":"#E4E9EE","d":"#5A6D80"},{"k":"rosaviejo","n":"Rosa viejo","l":"#F2E3E4","d":"#8E5A64"},{"k":"robleclaro","n":"Roble claro","l":"#EFDCBB","d":"#B98A52","t":"madera"},{"k":"nogaloscuro","n":"Nogal oscuro","l":"#E3CBA4","d":"#7B5330","t":"madera"},{"k":"cerezo","n":"Cerezo","l":"#F0D6C0","d":"#A85B3E","t":"madera"},{"k":"arcedorado","n":"Arce dorado","l":"#F6E6C3","d":"#C99A4E","t":"madera"},{"k":"wengue","n":"Wengué","l":"#DCC7AC","d":"#5E4530","t":"madera"},{"k":"tecarojiza","n":"Teca rojiza","l":"#EDD3B2","d":"#9C6134","t":"madera"},{"k":"fresnogris","n":"Fresno gris","l":"#E7DECB","d":"#9A8C74","t":"madera"},{"k":"maderaebano","n":"Madera ébano","l":"#D9CDBB","d":"#4A3B2C","t":"madera"},{"k":"linoazul","n":"Lino azul","l":"#E4EAF0","d":"#96A9BD","t":"lino"},{"k":"linoverde","n":"Lino verde","l":"#E7EEE3","d":"#9BB198","t":"lino"},{"k":"linorosa","n":"Lino rosa","l":"#F2E7E6","d":"#C0A0A0","t":"lino"},{"k":"linogris","n":"Lino gris","l":"#E9EAEA","d":"#A2A6A6","t":"lino"},{"k":"linoarena","n":"Lino arena","l":"#F3E9CF","d":"#C9AF7C","t":"lino"},{"k":"linocarbon","n":"Lino carbón","l":"#E2E2E0","d":"#7C7C78","t":"lino"},{"k":"linovioleta","n":"Lino violeta","l":"#EAE6F0","d":"#A69CBB","t":"lino"},{"k":"pizarraazul","n":"Pizarra azul","l":"#DFE5EA","d":"#566B7C","t":"pizarra"},{"k":"pizarraverde","n":"Pizarra verde","l":"#E0E7E1","d":"#4F6B58","t":"pizarra"},{"k":"pizarramorada","n":"Pizarra morada","l":"#E5E0EA","d":"#5E5270","t":"pizarra"},{"k":"pizarraparda","n":"Pizarra parda","l":"#E8E2DA","d":"#6B5C4C","t":"pizarra"},{"k":"pizarraroja","n":"Pizarra roja","l":"#EBDFDF","d":"#74484A","t":"pizarra"},{"k":"pizarrapalida","n":"Pizarra pálida","l":"#E9ECEE","d":"#8494A0","t":"pizarra"},{"k":"pizarranegra","n":"Pizarra negra","l":"#DEDEDE","d":"#3F4448","t":"pizarra"},{"k":"cuadriculaverde","n":"Cuadrícula verde","l":"#EFF5EF","d":"#B4CDB6","t":"cuadricula"},{"k":"cuadriculasepia","n":"Cuadrícula sepia","l":"#F5F0E4","d":"#CFC0A0","t":"cuadricula"},{"k":"cuadricularosa","n":"Cuadrícula rosa","l":"#F7EFF2","d":"#D6BCC6","t":"cuadricula"},{"k":"cuadriculagris","n":"Cuadrícula gris","l":"#EFF0F1","d":"#A9AFB4","t":"cuadricula"},{"k":"cuadriculaambar","n":"Cuadrícula ámbar","l":"#F7F1E0","d":"#D4C08A","t":"cuadricula"},{"k":"cuadriculamenta","n":"Cuadrícula menta","l":"#E8F6F2","d":"#93C8BC","t":"cuadricula"},{"k":"cuadriculalila","n":"Cuadrícula lila","l":"#F2EFF7","d":"#C3B8D4","t":"cuadricula"},{"k":"tejidorojo","n":"Tejido rojo","l":"#F0E3E0","d":"#A76A5E","t":"tejido"},{"k":"tejidoazul","n":"Tejido azul","l":"#E3E9F1","d":"#6E86A6","t":"tejido"},{"k":"tejidoverde","n":"Tejido verde","l":"#E6EDE3","d":"#7C9A72","t":"tejido"},{"k":"tejidomostaza","n":"Tejido mostaza","l":"#F3EDD8","d":"#BFA65E","t":"tejido"},{"k":"tejidogris","n":"Tejido gris","l":"#E8E9E9","d":"#8E9294","t":"tejido"},{"k":"tejidomorado","n":"Tejido morado","l":"#E9E4EE","d":"#8B7BA0","t":"tejido"},{"k":"tejidonegro","n":"Tejido negro","l":"#E0E0DE","d":"#55565A","t":"tejido"},{"k":"tejidoarena","n":"Tejido arena","l":"#F5EEDA","d":"#CDB47F","t":"tejido"},{"k":"puntosazul","n":"Puntos azul","l":"#E9EFF5","d":"#8FA9C0","t":"puntos"},{"k":"puntosrosa","n":"Puntos rosa","l":"#F6EBEF","d":"#C99BAD","t":"puntos"},{"k":"puntosverde","n":"Puntos verde","l":"#EAF1E9","d":"#92B08F","t":"puntos"},{"k":"puntosnaranja","n":"Puntos naranja","l":"#F7EBDF","d":"#C99668","t":"puntos"},{"k":"puntosmorado","n":"Puntos morado","l":"#EDE8F3","d":"#A192BC","t":"puntos"},{"k":"puntosgris","n":"Puntos gris","l":"#EDEEEE","d":"#A0A4A6","t":"puntos"},{"k":"puntosocre","n":"Puntos ocre","l":"#F4EEDC","d":"#C0AE7A","t":"puntos"},{"k":"puntoscrema","n":"Puntos crema","l":"#F6F0E2","d":"#CBBFA2","t":"puntos"},{"k":"periodico","n":"Periódico","l":"#E8D6BE","d":"#B8A996","t":"periodico"},{"k":"periodicoazul","n":"Periódico azul","l":"#DAE2F0","d":"#AFB2B9","t":"periodico"},{"k":"periodicoverde","n":"Periódico verde","l":"#DEEBD8","d":"#B2B8A8","t":"periodico"},{"k":"periodicorosa","n":"Periódico rosa","l":"#F3DFE1","d":"#C0B0AE","t":"periodico"},{"k":"periodicoocre","n":"Periódico ocre","l":"#F3ECC2","d":"#C0B999","t":"periodico"},{"k":"periodicogris","n":"Periódico gris","l":"#E4E4E2","d":"#B6B3AF","t":"periodico"},{"k":"anillo","n":"Anillo","l":"#E6ECF2","d":"#7C93A8","t":"anillo"},{"k":"rombo","n":"Rombo","l":"#E7F0E9","d":"#6D9B7E","t":"rombo"},{"k":"esquinas","n":"Esquinas","l":"#F2EADC","d":"#B79E7C","t":"esquinas"},{"k":"cruces","n":"Cruces","l":"#EDEAF4","d":"#8E85AE","t":"cruces"},{"k":"puntomedio","n":"Punto medio","l":"#F3E7E0","d":"#B0765F","t":"puntomedio"},{"k":"marco","n":"Marco","l":"#E9E9EA","d":"#6E7276","t":"marco"},{"k":"estrella","n":"Estrella","l":"#EFE6EE","d":"#8A6A8C","t":"estrella"},{"k":"vertice","n":"Vértice","l":"#EEEEE0","d":"#8C9060","t":"vertice"},{"k":"halo","n":"Halo","l":"#E2EFEF","d":"#5E9A99","t":"halo"},{"k":"degrade","n":"Degradé","l":"#F6EDD8","d":"#C4A05C","t":"degrade"},{"k":"hojas","n":"Hojas","l":"#E9F0E2","d":"#7FA06A","t":"hojas"},{"k":"granocafe","n":"Grano de café","l":"#F0E4D6","d":"#8E5E3C","t":"granocafe"},{"k":"olivo","n":"Rama de olivo","l":"#EFEFE0","d":"#8A9A6B","t":"olivo"},{"k":"fronda","n":"Fronda de helecho","l":"#E5EFE6","d":"#5C8A6A","t":"fronda"},{"k":"trebol","n":"Trébol","l":"#EAF2E4","d":"#6E9E58","t":"trebol"},{"k":"ginkgo","n":"Ginkgo","l":"#F5F1D8","d":"#C0B152","t":"ginkgo"},{"k":"espiga","n":"Espiga","l":"#F6EDD4","d":"#C9A458","t":"espiga"},{"k":"ramapino","n":"Rama de pino","l":"#E4ECE4","d":"#4E7458","t":"ramapino"},{"k":"semillas","n":"Semillas","l":"#F1E9DC","d":"#A98D6A","t":"semillas"},{"k":"loto","n":"Loto","l":"#F6E9EE","d":"#C58BA0","t":"loto"},{"k":"hojagrande","n":"Hoja grande","l":"#EAF1E4","d":"#7C9A6B","t":"hojagrande"},{"k":"pelota","n":"Pelota","l":"#EFF1F2","d":"#7E858A","t":"pelota"},{"k":"bicicleta","n":"Bicicleta","l":"#E6EDF2","d":"#6F8CA3","t":"bicicleta"},{"k":"patineta","n":"Patineta","l":"#F3E9E4","d":"#A8735C","t":"patineta"},{"k":"montanas","n":"Montañas","l":"#E7EEF1","d":"#5F8091","t":"montanas"},{"k":"ola","n":"Ola","l":"#E2F0F1","d":"#5C9AA0","t":"ola"},{"k":"palmera","n":"Palmera","l":"#EFF3E2","d":"#84A055","t":"palmera"},{"k":"avion","n":"Avión de papel","l":"#EDEFF5","d":"#7C86A6","t":"avion"},{"k":"corona","n":"Corona","l":"#F6EFD9","d":"#BFA050","t":"corona"},{"k":"torre","n":"Torre","l":"#EDE9E2","d":"#8B7F70","t":"torre"}];

  function galleta(k){
    try{ var m=document.cookie.match('(?:^|; )'+k+'=([^;]*)'); return m?decodeURIComponent(m[1]):null; }catch(e){ return null; }
  }
  function leer(k,d){
    var v=null;
    try{ v=localStorage.getItem(k); }catch(e){}
    if(!v) v=galleta(k);
    return v||d;
  }
  function guardar(k,v){
    try{ localStorage.setItem(k,v); }catch(e){}
    try{ document.cookie=k+'='+encodeURIComponent(v)+';path=/;max-age=63072000;SameSite=Lax'; }catch(e){}
  }

  function dosHex(n){ n=Math.max(0,Math.min(255,Math.round(n))); return (n<16?'0':'')+n.toString(16).toUpperCase(); }
  function aHex(c){ return '#'+dosHex(c.r)+dosHex(c.g)+dosHex(c.b); }
  function aTexto(c){
    if(c.a>=0.999) return aHex(c);
    return 'rgba('+Math.round(c.r)+','+Math.round(c.g)+','+Math.round(c.b)+','+(Math.round(c.a*100)/100)+')';
  }
  function leerColor(txt){
    if(!txt) return null;
    txt=String(txt).trim();
    var m=txt.match(/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:[\s,/]+([\d.%]+))?\s*\)$/i);
    if(m){
      var a=m[4]==null?1:(String(m[4]).indexOf('%')>=0?parseFloat(m[4])/100:parseFloat(m[4]));
      return {r:+m[1],g:+m[2],b:+m[3],a:isNaN(a)?1:Math.max(0,Math.min(1,a))};
    }
    var h=txt.replace(/^#/,'');
    if(!/^[0-9a-fA-F]+$/.test(h)) return null;
    if(h.length===3) h=h[0]+h[0]+h[1]+h[1]+h[2]+h[2];
    if(h.length===4) h=h[0]+h[0]+h[1]+h[1]+h[2]+h[2]+h[3]+h[3];
    if(h.length===6) return {r:parseInt(h.slice(0,2),16),g:parseInt(h.slice(2,4),16),b:parseInt(h.slice(4,6),16),a:1};
    if(h.length===8) return {r:parseInt(h.slice(0,2),16),g:parseInt(h.slice(2,4),16),b:parseInt(h.slice(4,6),16),a:parseInt(h.slice(6,8),16)/255};
    return null;
  }
  function sobre(c,f){
    var a=(c.a==null?1:c.a);
    return {r:c.r*a+f.r*(1-a), g:c.g*a+f.g*(1-a), b:c.b*a+f.b*(1-a), a:1};
  }
  function lum(c){
    function g(v){ v/=255; return v<=0.04045? v/12.92 : Math.pow((v+0.055)/1.055,2.4); }
    return 0.2126*g(c.r)+0.7152*g(c.g)+0.0722*g(c.b);
  }
  function contraste(a,b){
    var la=lum(a), lb=lum(b), hi=Math.max(la,lb), lo=Math.min(la,lb);
    return (hi+0.05)/(lo+0.05);
  }
  function mezcla(a,b,t){ return {r:a.r+(b.r-a.r)*t, g:a.g+(b.g-a.g)*t, b:a.b+(b.b-a.b)*t, a:1}; }
  var NEGRO={r:0,g:0,b:0,a:1}, BLANCO={r:255,g:255,b:255,a:1};
  function coordPara(fondo,otro){
    var pasos=[[NEGRO,0.30],[BLANCO,0.35],[NEGRO,0.45],[BLANCO,0.55],[NEGRO,0.62],
               [BLANCO,0.75],[NEGRO,0.80],[BLANCO,0.92],[NEGRO,1],[BLANCO,1]];
    for(var i=0;i<pasos.length;i++){
      var c=mezcla(otro,pasos[i][0],pasos[i][1]);
      if(contraste(c,fondo)>=3.2) return aHex(c);
    }
    return '#000000';
  }
  function tonoCalido(c){
    var r=c.r/255,g=c.g/255,b=c.b/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),h=0;
    if(mx===mn) return false;
    var d=mx-mn;
    if(mx===r) h=((g-b)/d)%6; else if(mx===g) h=(b-r)/d+2; else h=(r-g)/d+4;
    h*=60; if(h<0) h+=360;
    return h>=20 && h<=70;
  }
  function fondoDelTablero(){
    var v='';
    try{ v=getComputedStyle(raiz).getPropertyValue('--panel'); }catch(e){}
    return leerColor(v) || {r:23,g:30,b:26,a:1};
  }
  var TINTA_PAPEL={r:84,g:75,b:66,a:1};
  function acentoTexto(base,fondo,hacia){
    for(var i=0;i<9;i++){
      var c=mezcla(base,hacia,i*0.1);
      if(contraste(c,fondo)>=4.5) return aHex(c);
    }
    return aHex(mezcla(base,hacia,0.8));
  }
  function plano(c){ return sobre(c,BLANCO); }
  function paqueteEfectivo(cl,cd,trama){
    var el=plano(cl), ed=plano(cd);
    var esPapel = trama==='periodico';
    var hl = esPapel ? 'rgba(201,201,106,.55)' : (tonoCalido(ed) ? 'rgba(58,96,208,.32)' : 'rgba(255,206,61,.46)');
    var co1, co2;
    if(esPapel){ co1=co2=coordPara(el,TINTA_PAPEL); }
    else { co1=coordPara(el,ed); co2=coordPara(ed,el); }
    var acen=aHex(ed), tinta=aHex(el);
    for(var q=0;q<10;q++){
      var pru=mezcla(ed,NEGRO,q*0.08);
      if(contraste(el,pru)>=4.6){ acen=aHex(pru); break; }
      if(q===9){ acen=aHex(mezcla(ed,NEGRO,0.72)); tinta='#FFFFFF'; }
    }
    var halo = aHex(mezcla(el,BLANCO,0.45));
    var atc=acentoTexto(ed,BLANCO,NEGRO);
    var ato=acentoTexto(ed,{r:33,g:43,b:37,a:1},BLANCO);
    var marco=aHex(mezcla(el,ed,0.14));
    return [aHex(el),aHex(ed),co1,co2,hl,(trama||''),acen,tinta,halo,atc,ato,marco].join('|');
  }

  var modo=leer(K_MODO,'sistema');
  if(['claro','oscuro','sistema'].indexOf(modo)<0) modo='sistema';
  var tema=leer(K_TAB,'cielo');
  var perso=leer(K_PER,'');
  if(tema==='personalizado' && perso.split('|').length!==5) tema='cielo';
  var coords=leer(K_CO,'no')==='si';

  var mios=[];
  try{
    var jm=JSON.parse(leer(K_MIOS,'[]'));
    if(jm && jm.length) mios=jm.filter(function(t){ return t && t.k && t.l && t.d; });
  }catch(e){ mios=[]; }
  function todos(){ return mios.concat(TEMAS_TABLERO); }
  function temaPorClave(k){
    var L=todos();
    for(var i=0;i<L.length;i++) if(L[i].k===k) return L[i];
    return null;
  }

  var favs=[];
  var crudo=leer(K_FAV,'');
  if(crudo) favs=crudo.split(',').filter(function(k){ return !!temaPorClave(k); });

  if(tema!=='personalizado' && !temaPorClave(tema)) tema='cielo';

  function migrarTablero(t){
    if(!t || (String(t.l).indexOf('rgba')<0 && String(t.d).indexOf('rgba')<0)) return false;
    var cl=leerColor(t.l), cd=leerColor(t.d);
    if(!cl||!cd) return false;
    var p=paqueteEfectivo(cl,cd,t.t).split('|');
    t.l=p[0]; t.d=p[1]; t.cl=p[2]; t.cd=p[3]; t.hl=p[4];
    t.ac=p[6]; t.ai=p[7]; t.halo=p[8]; t.atc=p[9]; t.ato=p[10]; t.marco=p[11];
    return true;
  }
  (function(){
    var cambio=false, i;
    for(i=0;i<mios.length;i++) if(migrarTablero(mios[i])) cambio=true;
    if(cambio) guardar(K_MIOS, JSON.stringify(mios));
    if(perso && perso.indexOf('rgba')>=0){
      var a=perso.split('|'), c1=leerColor(a[0]), c2=leerColor(a[1]);
      if(c1&&c2){ perso=paqueteEfectivo(c1,c2,a[5]||''); guardar(K_PER,perso); }
    }
  })();

  function esFav(k){ return favs.indexOf(k)>=0; }
  function persoComoTema(){
    var a=perso.split('|');
    return {k:'personalizado', n:'Personalizado', l:(a[0]||'#EDE8D5'), d:(a[1]||'#7A6248'), t:(a[5]||'')};
  }

  function aplicarModo(){
    var porFondo=!!(window.C17Fondos&&C17Fondos.pideOscuro()); /* un fondo oscuro lleva la app a oscuro (c17/fondos.js) */
    var oscuro = porFondo || modo==='oscuro' || (modo==='sistema' && mq.matches);
    raiz.setAttribute('data-modo', oscuro?'oscuro':'claro');
    var bs=document.querySelectorAll('.pc-modo button'),i;
    for(i=0;i<bs.length;i++) bs[i].setAttribute('aria-pressed', String(bs[i].getAttribute('data-modo')===(porFondo?'oscuro':modo)));
    var m=document.querySelector('meta[name="theme-color"]');
    if(m) m.setAttribute('content', oscuro?'#0F1411':'#EEF1EB');
    try{
      if(typeof exAplicarTema==='function'){
        guardar(PC_ID==='3'?'aa_explain_theme':'wp_explain_theme', oscuro?'dark':'light');
        exAplicarTema(oscuro?'dark':'light');
      }
    }catch(e){}
  }
  var VARS=['--light','--dark','--coord-l','--coord-d','--hl'];
  var EXTRA=['--acento-tema','--acento-ink','--halo','--acento-txt-cla','--acento-txt-osc','--marco-tema'];
  function ponerPaleta(v,trama,ac,ai,halo,atc,ato,marco){
    var i;
    for(i=0;i<VARS.length;i++) raiz.style.setProperty(VARS[i], v[i]);
    raiz.style.setProperty('--acento-tema', ac||v[1]);
    raiz.style.setProperty('--acento-ink', ai||'#FFFFFF');
    if(halo) raiz.style.setProperty('--halo', halo); else raiz.style.removeProperty('--halo');
    if(atc) raiz.style.setProperty('--acento-txt-cla', atc); else raiz.style.removeProperty('--acento-txt-cla');
    if(ato) raiz.style.setProperty('--acento-txt-osc', ato); else raiz.style.removeProperty('--acento-txt-osc');
    if(marco) raiz.style.setProperty('--marco-tema', marco); else raiz.style.removeProperty('--marco-tema');
    return trama||'';
  }
  function aplicarTema(){
    var i, nombre='', trama='';
    var t=temaPorClave(tema);
    if(tema==='personalizado'){
      var a=perso.split('|');
      trama=ponerPaleta(a,a[5],a[6],a[7],a[8],a[9],a[10],a[11]);
      nombre='Personalizado';
    }else if(t && t.mio){
      trama=ponerPaleta([t.l,t.d,t.cl,t.cd,t.hl],t.t,t.ac,t.ai,t.halo,t.atc,t.ato,t.marco);
      nombre=t.n;
    }else{
      for(i=0;i<VARS.length;i++) raiz.style.removeProperty(VARS[i]);
      for(i=0;i<EXTRA.length;i++) raiz.style.removeProperty(EXTRA[i]);
      nombre = t? t.n : '';
      trama = (t && t.t) ? t.t : '';
    }
    raiz.setAttribute('data-tablero',tema);
    if(trama) raiz.setAttribute('data-trama',trama); else raiz.removeAttribute('data-trama');
    var n=document.getElementById('pc-tablero-nombre');
    if(n) n.textContent=nombre;
    var bs=document.querySelectorAll('.pc-tema');
    for(i=0;i<bs.length;i++) bs[i].setAttribute('aria-pressed', String(bs[i].getAttribute('data-tema')===tema));
  }
  function aplicarCoords(){
    if(coords) raiz.setAttribute('data-coords','si'); else raiz.removeAttribute('data-coords');
    var s=document.getElementById('pc-coords');
    if(s) s.setAttribute('aria-checked', coords?'true':'false');
  }

  var cajaTemas=document.getElementById('pc-temas-bg');
  var cajaFavs=document.getElementById('pc-favs-bg');
  var cajaPerso=document.getElementById('pc-perso-bg');
  var cajaConf=document.getElementById('pc-conf-bg');
  function abrir(c){ if(c){c.classList.add('open');c.setAttribute('aria-hidden','false');} }
  function cerrar(c){ if(c){c.classList.remove('open');c.setAttribute('aria-hidden','true');} }

  var pendiente=null;
  function pedirTablero(t,recienGuardado){
    pendiente=t;
    var mini=document.getElementById('pc-conf-mini');
    if(mini){
      mini.style.setProperty('--l',t.l); mini.style.setProperty('--d',t.d);
      if(t.k==='periodico') mini.classList.add('periodico'); else mini.classList.remove('periodico');
      if(t.t) mini.setAttribute('data-trama',t.t); else mini.removeAttribute('data-trama');
    }
    var tit=document.getElementById('pc-conf-titulo');
    var txt=document.getElementById('pc-conf-texto');
    var no=document.getElementById('pc-conf-no');
    if(tit) tit.textContent = recienGuardado? 'Tablero guardado' : '\u00bfUsar este tablero?';
    if(no) no.textContent = recienGuardado? 'Solo guardarlo' : 'Cancelar';
    if(txt){
      while(txt.firstChild) txt.removeChild(txt.firstChild);
      txt.appendChild(document.createTextNode(recienGuardado? 'Guard\u00e9 ':'Vas a cambiar el tablero a '));
      var b=document.createElement('b'); b.textContent=t.n; txt.appendChild(b);
      txt.appendChild(document.createTextNode(recienGuardado? '. \u00bfQuieres usarlo ahora?' : '.'));
    }
    abrir(cajaConf);
  }
  function usarTablero(k){
    tema=k; guardar(K_TAB,tema); aplicarTema();
  }

  function celda(t){
    var caja=document.createElement('div');
    caja.className='pc-tema-caja';
    var b=document.createElement('button');
    b.type='button'; b.className='pc-tema';
    b.setAttribute('data-tema',t.k);
    b.setAttribute('aria-pressed', String(t.k===tema));
    b.style.setProperty('--l',t.l); b.style.setProperty('--d',t.d);
    if(t.t) b.setAttribute('data-trama',t.t);
    caja.setAttribute('data-tema-caja',t.k);
    var mini=document.createElement('i'); mini.setAttribute('aria-hidden','true');
    var nb=document.createElement('b'); nb.textContent=t.n;
    b.appendChild(mini); b.appendChild(nb);
    b.onclick=function(){ pedirTablero(t); };
    var est=document.createElement('button');
    est.type='button'; est.className='pc-fav';
    est.setAttribute('data-fav',t.k);
    est.setAttribute('aria-pressed', String(esFav(t.k)));
    est.setAttribute('aria-label','Marcar '+t.n+' como favorito');
    est.setAttribute('title','Favorito');
    est.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.6l2.6 5.3 5.8.85-4.2 4.1 1 5.75L12 16.9l-5.2 2.7 1-5.75-4.2-4.1 5.8-.85z"/></svg>';
    est.onclick=function(ev){ ev.preventDefault(); ev.stopPropagation(); alternarFav(t.k); };
    var lap=document.createElement('button');
    lap.type='button'; lap.className='pc-lapiz';
    lap.setAttribute('aria-label','Editar los colores de '+t.n);
    lap.setAttribute('title','Editar a partir de este');
    lap.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19.5 8.5a2.1 2.1 0 0 0-3-3L5 17z"/><path d="M14.5 6.5l3 3"/></svg>';
    lap.onclick=function(ev){ ev.preventDefault(); ev.stopPropagation(); abrirPerso(t); };
    caja.appendChild(b); caja.appendChild(est); caja.appendChild(lap);
    return caja;
  }
  function alternarFav(k){
    var i=favs.indexOf(k), ahora;
    if(i>=0){ favs.splice(i,1); ahora=false; } else { favs.push(k); ahora=true; }
    guardar(K_FAV, favs.join(','));
    var bs=document.querySelectorAll('.pc-fav[data-fav="'+k+'"]'),j;
    for(j=0;j<bs.length;j++){
      bs[j].setAttribute('aria-pressed', String(ahora));
      if(ahora){ bs[j].classList.remove('marcando'); void bs[j].offsetWidth; bs[j].classList.add('marcando'); }
    }
    pintarCuenta();
    if(cajaFavs && cajaFavs.classList.contains('open')) pintarFavs();
  }
  function pintarCuenta(){
    var n=document.getElementById('pc-favs-n');
    if(n) n.textContent=String(favs.length);
  }
  function pintarFavs(){
    var g=document.getElementById('pc-favs-grid'), vacio=document.getElementById('pc-favs-vacio');
    if(!g) return;
    while(g.firstChild) g.removeChild(g.firstChild);
    var L=todos();
    for(var i=0;i<L.length;i++) if(esFav(L[i].k)) g.appendChild(celda(L[i]));
    if(vacio) vacio.style.display = favs.length? 'none':'block';
  }

  var borrador={l:{r:237,g:232,b:213,a:1}, d:{r:122,g:98,b:72,a:1}, trama:''};
  var CANALES=[['r','R',255],['g','G',255],['b','B',255],['a','A',100]];
  function pistaDe(cara,canal){
    var c=borrador[cara], base;
    if(canal==='a'){
      return 'linear-gradient(90deg,rgba('+Math.round(c.r)+','+Math.round(c.g)+','+Math.round(c.b)+',0),rgb('+Math.round(c.r)+','+Math.round(c.g)+','+Math.round(c.b)+'))';
    }
    var a=Object.assign({},c), b2=Object.assign({},c);
    a[canal]=0; b2[canal]=255;
    return 'linear-gradient(90deg,rgb('+Math.round(a.r)+','+Math.round(a.g)+','+Math.round(a.b)+'),rgb('+Math.round(b2.r)+','+Math.round(b2.g)+','+Math.round(b2.b)+'))';
  }
  function construirSliders(cara){
    var cont=document.getElementById('pc-sl-'+cara);
    if(!cont) return;
    while(cont.firstChild) cont.removeChild(cont.firstChild);
    for(var i=0;i<CANALES.length;i++){
      (function(canal,etiqueta,tope){
        var fila=document.createElement('div'); fila.className='pc-fila';
        var et=document.createElement('i'); et.textContent=etiqueta;
        var sl=document.createElement('input');
        sl.type='range'; sl.className='pc-slider'; sl.min='0'; sl.max=String(tope); sl.step='1';
        sl.setAttribute('aria-label', etiqueta+' de las casillas '+(cara==='l'?'claras':'oscuras'));
        var val=document.createElement('u');
        function refrescar(){
          var v = canal==='a' ? Math.round(borrador[cara].a*100) : Math.round(borrador[cara][canal]);
          sl.value=String(v);
          val.textContent = canal==='a' ? v+'%' : String(v);
          sl.style.setProperty('--pista', pistaDe(cara,canal));
        }
        function fijarDesde(cx){
          var r=sl.getBoundingClientRect();
          if(!r.width) return;
          var t=(cx-r.left)/r.width;
          t = t<0?0:(t>1?1:t);
          var v=Math.round(t*tope);
          if(canal==='a') borrador[cara].a=v/100; else borrador[cara][canal]=v;
          refrescarEditor(cara);
        }
        sl.oninput=function(){
          var v=parseInt(sl.value,10)||0;
          if(canal==='a') borrador[cara].a=v/100; else borrador[cara][canal]=v;
          refrescarEditor(cara);
        };
        if(window.PointerEvent){
          sl.addEventListener('pointerdown',function(ev){
            ev.preventDefault();
            try{ sl.setPointerCapture(ev.pointerId); }catch(err){}
            fijarDesde(ev.clientX);
          });
          sl.addEventListener('pointermove',function(ev){
            var agarrado=false;
            try{ agarrado=sl.hasPointerCapture(ev.pointerId); }catch(err){}
            if(agarrado) fijarDesde(ev.clientX);
          });
          var soltar=function(ev){ try{ sl.releasePointerCapture(ev.pointerId); }catch(err){} };
          sl.addEventListener('pointerup',soltar);
          sl.addEventListener('pointercancel',soltar);
        }
        fila.appendChild(et); fila.appendChild(sl); fila.appendChild(val);
        cont.appendChild(fila);
        cont['ref_'+canal]=refrescar;
        refrescar();
      })(CANALES[i][0],CANALES[i][1],CANALES[i][2]);
    }
  }
  function refrescarEditor(cara){
    var cont=document.getElementById('pc-sl-'+cara);
    if(cont) for(var i=0;i<CANALES.length;i++){ var f=cont['ref_'+CANALES[i][0]]; if(f) f(); }
    var chip=document.getElementById('pc-chip-'+cara);
    if(chip) chip.style.background=aHex(plano(borrador[cara]));
    var hx=document.getElementById('pc-hex-'+cara);
    if(hx && document.activeElement!==hx){ hx.value=aHex(plano(borrador[cara])).replace('#',''); hx.classList.remove('mal'); }
    pintarPrevia();
  }
  function pintarPrevia(){
    var p=document.getElementById('pc-perso-previa');
    if(!p) return;
    if(!p.childNodes.length){
      for(var i=0;i<16;i++){
        var celdaP=document.createElement('span');
        celdaP.className = ((Math.floor(i/4)+i%4)%2===0)?'l':'d';
        p.appendChild(celdaP);
      }
      try{
        if(typeof PIECES!=='undefined'){
          p.childNodes[5].innerHTML=PIECES['wK'];
          p.childNodes[10].innerHTML=PIECES['bN'];
        }
      }catch(e){}
    }
    if(borrador.trama){ p.setAttribute('data-trama',borrador.trama); } else { p.removeAttribute('data-trama'); }
    p.style.setProperty('--light', aHex(plano(borrador.l)));
    p.style.setProperty('--dark', aHex(plano(borrador.d)));
    var papel = borrador.trama==='periodico';
    for(var j=0;j<16;j++){
      var fila=Math.floor(j/4), col=j%4, claro=((fila+col)%2===0);
      p.childNodes[j].style.backgroundColor = aHex(plano((claro||papel)? borrador.l : borrador.d));
    }
  }
  var nombreOk=false;
  function pista(msg,clase){
    var p=document.getElementById('pc-perso-pista');
    if(!p) return;
    p.textContent=msg;
    p.className='pc-pista'+(clase?' '+clase:'');
  }
  function nombreExiste(n){
    var q=normaliza(n), L=todos();
    for(var i=0;i<L.length;i++) if(normaliza(L[i].n)===q) return true;
    return false;
  }
  function nombrePropuesto(origen){
    var base='';
    if(origen && typeof origen==='object' && origen.n) base=String(origen.n).trim();
    if(!base && tema && tema!=='personalizado'){
      var actual=temaPorClave(tema);
      if(actual && actual.n) base=String(actual.n).trim();
    }
    base=base.replace(/\s+\d+\s*$/,'').trim();
    if(!base || normaliza(base)==='personalizado') base='Mi tablero';
    var i=1, n;
    do{ n=base+' '+i; i++; }while(nombreExiste(n) && i<400);
    return n;
  }
  function bloquearColores(b){
    var c=document.getElementById('pc-perso-colores');
    if(c) c.classList.toggle('bloqueado',b);
    var k=document.getElementById('pc-perso-check');
    if(k) k.classList.toggle('listo',!b);
    nombreOk=!b;
  }
  function confirmarNombre(){
    var campo=document.getElementById('pc-perso-nombre');
    if(!campo) return;
    var n=String(campo.value||'').trim();
    if(!n){ n=campo.placeholder||''; campo.value=n; }
    if(!n){ pista('Escribe un nombre para el tablero.','mal'); campo.focus(); return; }
    if(nombreExiste(n)){
      pista('Ya existe un tablero llamado \u00ab'+n+'\u00bb. Elige otro nombre.','mal');
      campo.focus();
      return;
    }
    try{ campo.blur(); }catch(e){}
    if(cajaPerso) cajaPerso.classList.remove('escribiendo');
    pista('Nombre libre. Ya puedes elegir los colores.','bien');
    bloquearColores(false);
  }
  function abrirPerso(origen){
    var base = origen || (tema==='personalizado' ? persoComoTema() : (temaPorClave(tema)||{l:'#EDE8D5',d:'#7A6248'}));
    borrador.l = leerColor(base.l) || {r:237,g:232,b:213,a:1};
    borrador.d = leerColor(base.d) || {r:122,g:98,b:72,a:1};
    borrador.trama = base.t || '';
    var campo=document.getElementById('pc-perso-nombre');
    if(campo){ var sugerido=nombrePropuesto(origen); campo.value=sugerido; campo.placeholder=sugerido; campo._nombreSugerido=true; }
    pista('Escribe un nombre y toca el visto verde para seguir.','');
    bloquearColores(true);
    construirSliders('l'); construirSliders('d');
    refrescarEditor('l'); refrescarEditor('d');
    if(cajaPerso) cajaPerso.classList.remove('escribiendo');
    abrir(cajaPerso);
  }
  function conectarHex(cara){
    var hx=document.getElementById('pc-hex-'+cara);
    if(!hx) return;
    hx.oninput=function(){
      var c=leerColor(hx.value);
      if(c){
        hx.classList.remove('mal');
        c.a=1;
        borrador[cara]=c;
        var chip=document.getElementById('pc-chip-'+cara);
        if(chip) chip.style.background=aHex(c);
        var cont=document.getElementById('pc-sl-'+cara);
        if(cont) for(var i=0;i<CANALES.length;i++){ var f=cont['ref_'+CANALES[i][0]]; if(f) f(); }
        pintarPrevia();
      }else{
        hx.classList.add('mal');
      }
    };
    hx.onblur=function(){ hx.classList.remove('mal'); refrescarEditor(cara); };
  }

  var filtro='';
  function normaliza(t){
    t=String(t==null?'':t);
    try{ t=t.normalize('NFD').replace(/[\u0300-\u036f]/g,''); }catch(e){}
    return t.toLowerCase().trim();
  }
  function pintarRejilla(){
    var g=document.getElementById('pc-temas-grid');
    if(!g) return;
    while(g.firstChild) g.removeChild(g.firstChild);
    var L=todos(), q=normaliza(filtro), vistos=0, i;
    for(i=0;i<L.length;i++){
      if(!q || normaliza(L[i].n).indexOf(q)>=0){ g.appendChild(celda(L[i])); vistos++; }
    }
    var sub=document.getElementById('pc-temas-sub');
    if(sub){
      if(!q) sub.textContent='M\u00e1s de 100 tableros para elegir.';
      else sub.textContent=vistos+(vistos===1?' tablero coincide':' tableros coinciden')+' con \u201c'+filtro.trim()+'\u201d.';
    }
    var nada=document.getElementById('pc-sin-resultado');
    if(nada) nada.style.display=(q && !vistos)?'block':'none';
    var lx=document.getElementById('pc-buscar-x');
    if(lx) lx.hidden = !filtro;
  }
  pintarRejilla();

  function guardarMio(comoFavorito){
    var campo=document.getElementById('pc-perso-nombre');
    var n=campo? String(campo.value||'').trim() : '';
    if(!n) n=nombrePropuesto();
    var p=paqueteEfectivo(borrador.l,borrador.d,borrador.trama).split('|');
    var t={k:'mio'+Date.now().toString(36), n:n, l:p[0], d:p[1], cl:p[2], cd:p[3], hl:p[4],
           t:(p[5]||undefined), ac:p[6], ai:p[7], halo:p[8], atc:p[9], ato:p[10], marco:p[11], mio:true};
    mios.push(t);
    guardar(K_MIOS, JSON.stringify(mios));
    if(comoFavorito && favs.indexOf(t.k)<0){ favs.push(t.k); guardar(K_FAV, favs.join(',')); }
    pintarRejilla(); pintarCuenta();
    if(campo) campo.value='';
    cerrarPersoSeguro();
    pedirTablero(t,true);
  }

  var modos=document.querySelectorAll('.pc-modo button');
  for(var k=0;k<modos.length;k++){
    (function(b){
      function accion(){ if(window.C17Fondos)C17Fondos.soltarModo(); modo=b.getAttribute('data-modo'); guardar(K_MODO,modo); aplicarModo(); }
      b.addEventListener('pointerdown',function(ev){ ev.preventDefault(); b._tocado=true; accion(); });
      b.addEventListener('click',function(ev){
        ev.preventDefault();
        if(b._tocado){ b._tocado=false; return; }
        accion();
      });
    })(modos[k]);
  }
  var btnTab=document.getElementById('pc-tablero-btn');
  if(btnTab) btnTab.onclick=function(){ abrir(cajaTemas); };
  var x=document.getElementById('pc-temas-x');
  if(x) x.onclick=function(){ cerrar(cajaTemas); };
  if(cajaTemas) cajaTemas.onclick=function(e){ if(e.target===cajaTemas) cerrar(cajaTemas); };
  var fa=document.getElementById('pc-favs-abrir');
  if(fa) fa.onclick=function(){ pintarFavs(); abrir(cajaFavs); };
  var fx=document.getElementById('pc-favs-x');
  if(fx) fx.onclick=function(){ cerrar(cajaFavs); };
  if(cajaFavs) cajaFavs.onclick=function(e){ if(e.target===cajaFavs) cerrar(cajaFavs); };
  var pa=document.getElementById('pc-perso-abrir');
  if(pa) pa.onclick=function(){ abrirPerso(); };
  function cerrarPersoSeguro(){
    var campo=document.getElementById('pc-perso-nombre');
    try{ if(campo) campo.blur(); }catch(e){}
    if(cajaPerso) cajaPerso.classList.remove('escribiendo');
    cerrar(cajaPerso);
  }
  var px=document.getElementById('pc-perso-x');
  if(px){
    px.addEventListener('pointerdown',function(ev){ ev.preventDefault(); px._tocado=true; cerrarPersoSeguro(); });
    px.addEventListener('click',function(ev){
      ev.preventDefault();
      if(px._tocado){ px._tocado=false; return; }
      cerrarPersoSeguro();
    });
  }
  function cerrarEdicionNombre(){
    var campo=document.getElementById('pc-perso-nombre');
    try{ if(campo) campo.blur(); }catch(e){}
    if(cajaPerso) cajaPerso.classList.remove('escribiendo');
  }
  var nx=document.getElementById('pc-nombre-x');
  if(nx){
    nx.addEventListener('pointerdown',function(ev){ ev.preventDefault(); nx._tocado=true; cerrarEdicionNombre(); });
    nx.addEventListener('click',function(ev){
      ev.preventDefault();
      if(nx._tocado){ nx._tocado=false; return; }
      cerrarEdicionNombre();
    });
  }
  var pc2=document.getElementById('pc-perso-cerrar');
  if(pc2) pc2.onclick=cerrarPersoSeguro;
  if(cajaPerso) cajaPerso.onclick=function(e){ e.stopPropagation(); };
  var chk=document.getElementById('pc-perso-check');
  if(chk){
    chk.addEventListener('pointerdown',function(ev){
      ev.preventDefault();
      chk._tocado=true;
      confirmarNombre();
    });
    chk.addEventListener('click',function(ev){
      ev.preventDefault();
      if(chk._tocado){ chk._tocado=false; return; }
      confirmarNombre();
    });
  }
  var campoN=document.getElementById('pc-perso-nombre');
  if(campoN){
    campoN.onfocus=function(){ if(cajaPerso) cajaPerso.classList.add('escribiendo'); };
    campoN.onblur=function(){  };
    campoN.oninput=function(){
      campoN._nombreSugerido=false;
      if(nombreOk){ bloquearColores(true); pista('Toca el visto verde para confirmar el nombre nuevo.',''); }
    };
    campoN.onkeydown=function(e){ if(e.key==='Enter'){ e.preventDefault(); confirmarNombre(); } };
  }
  var velo=document.getElementById('pc-velo-bloqueo');
  var cajaAviso=document.getElementById('pc-aviso-bg');
  if(velo) velo.onclick=function(){
    var t=document.getElementById('pc-aviso-texto');
    if(t) t.textContent='Escribe el nombre del tablero y toca el visto verde de la derecha. Despu\u00e9s podr\u00e1s elegir los colores.';
    abrir(cajaAviso);
  };
  var aok=document.getElementById('pc-aviso-ok');
  if(aok) aok.onclick=function(){ cerrar(cajaAviso); var c=document.getElementById('pc-perso-nombre'); if(c) c.focus(); };
  if(cajaAviso) cajaAviso.onclick=function(e){ if(e.target===cajaAviso) cerrar(cajaAviso); };

  try{ if(window.parent && window.parent!==window) raiz.setAttribute('data-enmarcado','si'); }catch(e){}
  try{ if(window.__esAndroid) raiz.setAttribute('data-android','si'); }catch(e){}
  var barraSup=document.querySelector('.topbar');
  if(barraSup){
    var mirarBarra=function(){
      /* durante la persiana manda aplicarBanner (el encabezado sigue dibujado mientras se pliega) */
      if(raiz.hasAttribute('data-barra-anim')) return;
      var oculta=false;
      try{ oculta=getComputedStyle(barraSup).display==='none'; }catch(e){}
      raiz.setAttribute('data-barra', oculta?'oculta':'visible');
    };
    mirarBarra();
    if(window.MutationObserver) new MutationObserver(mirarBarra).observe(barraSup,{attributes:true,attributeFilter:['style','class']});
  }

  var pg=document.getElementById('pc-perso-guardar');
  if(pg) pg.onclick=function(){ guardarMio(false); };
  var pf=document.getElementById('pc-perso-fav');
  if(pf) pf.onclick=function(){ guardarMio(true); };
  var pu=document.getElementById('pc-perso-usar');
  if(pu) pu.onclick=function(){
    perso=paqueteEfectivo(borrador.l,borrador.d,borrador.trama);
    guardar(K_PER,perso);
    usarTablero('personalizado');
    cerrarPersoSeguro(); cerrar(cajaFavs); cerrar(cajaTemas);
  };
  var cs=document.getElementById('pc-conf-si');
  if(cs) cs.onclick=function(){
    if(pendiente) usarTablero(pendiente.k);
    pendiente=null;
    cerrar(cajaConf); cerrar(cajaFavs); cerrar(cajaTemas);
  };
  var cn=document.getElementById('pc-conf-no');
  if(cn) cn.onclick=function(){ pendiente=null; cerrar(cajaConf); };
  if(cajaConf) cajaConf.onclick=function(e){ if(e.target===cajaConf){ pendiente=null; cerrar(cajaConf); } };
  conectarHex('l'); conectarHex('d');
  var busc=document.getElementById('pc-buscar');
  if(busc) busc.oninput=function(){ filtro=busc.value; pintarRejilla(); };
  var buscx=document.getElementById('pc-buscar-x');
  if(buscx) buscx.onclick=function(){ filtro=''; if(busc){ busc.value=''; busc.focus(); } pintarRejilla(); };
  var sw=document.getElementById('pc-coords');
  if(sw) sw.onclick=function(){ coords=!coords; guardar(K_CO, coords?'si':'no'); aplicarCoords(); };
  document.addEventListener('keydown',function(e){
    if(e.key!=='Escape') return;
    if(cajaConf && cajaConf.classList.contains('open')){ pendiente=null; cerrar(cajaConf); return; }
    if(cajaPerso && cajaPerso.classList.contains('open')){ return; }
    if(cajaFavs && cajaFavs.classList.contains('open')){ cerrar(cajaFavs); return; }
    cerrar(cajaTemas);
  });

  if(mq.addEventListener) mq.addEventListener('change',function(){ if(modo==='sistema') aplicarModo(); });
  else if(mq.addListener) mq.addListener(function(){ if(modo==='sistema') aplicarModo(); });

  window.addEventListener('storage',function(e){
    if(!e || !e.key) return;
    if(e.key===K_MODO||e.key==='c17_fondo_oscuro'){ modo=leer(K_MODO,'sistema'); aplicarModo(); }
    if(e.key===K_TAB){ tema=leer(K_TAB,'cielo'); aplicarTema(); }
    if(e.key===K_PER){ perso=leer(K_PER,''); if(tema==='personalizado') aplicarTema(); }
    if(e.key===K_MIOS){
      try{ var jm2=JSON.parse(leer(K_MIOS,'[]')); mios = (jm2&&jm2.length)? jm2.filter(function(t){return t&&t.k&&t.l&&t.d}) : []; }catch(e2){ mios=[]; }
      pintarRejilla(); aplicarTema();
    }
    if(e.key===K_CO){ coords=leer(K_CO,'no')==='si'; aplicarCoords(); }
    if(e.key===K_FAV){
      var c=leer(K_FAV,'');
      favs = c? c.split(','):[];
      var bs=document.querySelectorAll('.pc-fav'),j;
      for(j=0;j<bs.length;j++) bs[j].setAttribute('aria-pressed', String(esFav(bs[j].getAttribute('data-fav'))));
      pintarCuenta();
    }
  });

  pintarCuenta();
  aplicarModo(); aplicarTema(); aplicarCoords();
})();

/* ---------- navegación en el teléfono ---------- */
(function(){
  var mq=window.matchMedia('(max-width: 700px)');
  function aplicarNavegacionMovil(){
    var anterior=document.getElementById('b-prev-top');
    var siguiente=document.getElementById('b-next-top');
    var filaSuperior=anterior&&anterior.parentElement;
    /* Aprende tiene su propia fila de navegación */
    if(document.getElementById('pc-mando'))return; /* PC1 y PC2: pc-mando.js */
    var reiniciar=window.PC_SECCION==='3'?null:document.getElementById('b-reset');
    var filaInferior=reiniciar&&reiniciar.parentElement;
    if(!anterior||!siguiente||!filaInferior)return;

    if(anterior.dataset.pcEstiloOriginal===undefined) anterior.dataset.pcEstiloOriginal=anterior.getAttribute('style')||'';
    if(siguiente.dataset.pcEstiloOriginal===undefined) siguiente.dataset.pcEstiloOriginal=siguiente.getAttribute('style')||'';

    if(mq.matches){
      var fila=document.getElementById('pc-mobile-exercise-nav');
      if(!fila){
        fila=document.createElement('div');
        fila.id='pc-mobile-exercise-nav';
        fila.style.cssText='display:flex;align-items:center;justify-content:flex-end;gap:.55rem;width:100%;max-width:620px;margin:.7rem auto 0;';
        filaInferior.parentNode.insertBefore(fila,filaInferior);
      }
      if(anterior.parentNode!==fila) fila.appendChild(anterior);
      if(siguiente.parentNode!==fila) fila.appendChild(siguiente);
      if(filaSuperior&&filaSuperior!==fila) filaSuperior.style.display='none';

      [anterior,siguiente].forEach(function(b){
        b.style.display='flex';
        b.style.alignItems='center';
        b.style.justifyContent='center';
        b.style.flex='0 0 98px';
        b.style.width='98px';
        b.style.minWidth='98px';
        b.style.height='48px';
        b.style.minHeight='48px';
        b.style.padding='0 .85rem';
        b.style.fontSize='1rem';
        b.style.fontWeight='650';
        b.style.lineHeight='1';
        b.style.touchAction='manipulation';
      });
    }else{
      var fila=document.getElementById('pc-mobile-exercise-nav');
      var destino=document.querySelector('.boardhead-right');
      if(destino){
        destino.appendChild(anterior);
        destino.appendChild(siguiente);
        destino.style.display='';
      }
      anterior.setAttribute('style',anterior.dataset.pcEstiloOriginal||'');
      siguiente.setAttribute('style',siguiente.dataset.pcEstiloOriginal||'');
      if(fila)fila.remove();
    }
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',aplicarNavegacionMovil,{once:true});
  else aplicarNavegacionMovil();
  if(mq.addEventListener)mq.addEventListener('change',aplicarNavegacionMovil);
  else if(mq.addListener)mq.addListener(aplicarNavegacionMovil);
})();

/* ---------- copias de seguridad ---------- */
(function(){
'use strict';
const MAGIC='PC-de-LuisA3-backup';
const FORMAT_VERSION=2;
const APRENDE=window.PC_SECCION==='3';
const PAGE_PREFIX=(APRENDE?'aa':'pc')+'_backup_page_state_v2:';
const PENDING_KEY='__pc_backup_pending_v3';
const RESTORE_UI_KEY='__pc_backup_restore_ui_v3';
const RESTORE_NOTICE_KEY='__pc_backup_restore_notice_v3';
const RESTORE_ERROR_KEY='__pc_backup_restore_error_v3';
const VALID_PAGES=new Set(['index1.html','index2.html','index3.html']);
function isAppKey(key){return typeof key==='string'&&(key.startsWith('wp_')||key.startsWith('wp2_')||key.startsWith('pc_')||key.startsWith('aa_'));}
function currentFile(){const p=location.pathname.split('/').pop()||'index1.html';try{return decodeURIComponent(p).toLowerCase();}catch(e){return p.toLowerCase();}}
function appDirectory(){const p=location.pathname;return p.slice(0,p.lastIndexOf('/')+1)||'/';}
function plainObject(v){return !!v&&typeof v==='object'&&!Array.isArray(v);}
function safeDecode(v){try{return decodeURIComponent(v);}catch(e){return v;}}
function fnv1a(text){let h=0x811c9dc5;for(let i=0;i<text.length;i++){h^=text.charCodeAt(i);h=Math.imul(h,0x01000193);}return ('00000000'+(h>>>0).toString(16)).slice(-8);}
function captureStorage(storage){const out=Object.create(null);try{for(let i=0;i<storage.length;i++){const k=storage.key(i);if(isAppKey(k))out[k]=storage.getItem(k);}}catch(e){}return out;}
function captureCookies(){const out=Object.create(null);try{if(!document.cookie)return out;document.cookie.split(/;\s*/).forEach(part=>{if(!part)return;const i=part.indexOf('=');const n=safeDecode(i>=0?part.slice(0,i):part);const v=safeDecode(i>=0?part.slice(i+1):'');if(isAppKey(n))out[n]=v;});}catch(e){}return out;}
function fnState(){
  const out={};
  try{
    if(typeof state!=='undefined'&&state&&typeof state==='object'){
      if(Number.isFinite(Number(state.i)))out.stateIndex=Number(state.i);
      if(state.orient==='w'||state.orient==='b')out.orient=state.orient;
      if(typeof state.filter==='string')out.filterState=state.filter;
      if(typeof state.histTodo==='boolean')out.histTodo=state.histTodo;
    }
  }catch(e){}
  const filter=document.querySelector('.fbtn.active[data-f]');if(filter)out.filter=filter.getAttribute('data-f');
  const active=document.querySelector('.tab.active,.gtab.active');
  if(active){out.activeControl={id:active.id||'',attrs:{}};['data-v','data-view','data-tab','data-target'].forEach(a=>{if(active.hasAttribute(a))out.activeControl.attrs[a]=active.getAttribute(a);});}
  const view=document.querySelector('.view.active[id]');if(view)out.activeViewId=view.id;
  return out;
}
function currentExerciseNumber(){
  try{if(typeof curr==='function'){const p=curr();if(p&&Number.isFinite(Number(p.n)))return Number(p.n);}}catch(e){}
  try{const k=APRENDE?'aa_sin_numero':currentFile()==='index2.html'?'wp2_ultimo':'wp_ultimo';const n=Number(localStorage.getItem(k));if(Number.isFinite(n)&&n>0)return n;}catch(e){}
  const el=document.querySelector('.exno');if(el){const m=(el.textContent||'').match(/\d+/);if(m)return Number(m[0]);}
  return null;
}
function readPageState(file=currentFile()){try{const raw=localStorage.getItem(PAGE_PREFIX+file);return raw?JSON.parse(raw):null;}catch(e){return null;}}
function importing(){try{return !!window.__pcBackupImporting||!!sessionStorage.getItem(PENDING_KEY);}catch(e){return !!window.__pcBackupImporting;}}
function capturePageState(){
  if(importing())return readPageState();
  const file=currentFile();if(!VALID_PAGES.has(file))return null;
  const snap={file,lastExercise:currentExerciseNumber(),runtime:fnState(),savedAt:new Date().toISOString()};
  try{localStorage.setItem(PAGE_PREFIX+file,JSON.stringify(snap));}catch(e){}
  return snap;
}
function sameControl(el,desc){if(!el||!desc)return false;if(desc.id&&el.id===desc.id)return true;const attrs=desc.attrs||{};const names=Object.keys(attrs);return names.length>0&&names.every(a=>el.getAttribute(a)===attrs[a]);}
function findControl(desc){if(!desc)return null;if(desc.id){const el=document.getElementById(desc.id);if(el)return el;}return Array.from(document.querySelectorAll('.tab,.gtab')).find(el=>sameControl(el,desc))||null;}
function currentOrient(){try{if(typeof state!=='undefined'&&state&&(state.orient==='w'||state.orient==='b'))return state.orient;}catch(e){}return null;}
function applyPageState(){
  const snap=readPageState();if(!snap||!snap.runtime)return;const rt=snap.runtime;
  try{if(rt.filter!=null){const f=Array.from(document.querySelectorAll('.fbtn[data-f]')).find(el=>el.getAttribute('data-f')===String(rt.filter));if(f&&!f.classList.contains('active')){const n=currentExerciseNumber();f.click();if(n&&typeof jumpToNumber==='function'&&curr()&&curr().n!==n)jumpToNumber(n);}}}catch(e){}
  try{if(rt.activeControl){const c=findControl(rt.activeControl);if(c&&!c.classList.contains('active'))c.click();}}catch(e){}
  try{if((rt.orient==='w'||rt.orient==='b')){const now=currentOrient();const b=document.getElementById('b-flip');if(now&&now!==rt.orient&&b)b.click();}}catch(e){}
}
function captureUi(){
  const inputs=[];document.querySelectorAll('input[id],select[id],textarea[id]').forEach(el=>{if(el.id==='pc-backup-file'||(el.tagName==='INPUT'&&el.type==='file'))return;inputs.push({id:el.id,value:el.value,checked:('checked'in el)?!!el.checked:null,selectedIndex:('selectedIndex'in el)?el.selectedIndex:null});});
  const details=[];document.querySelectorAll('details[id]').forEach(el=>details.push({id:el.id,open:!!el.open}));
  return {scrollX:window.scrollX||0,scrollY:window.scrollY||0,inputs,details};
}
function restoreUi(ui){
  if(!ui||typeof ui!=='object')return;
  (ui.inputs||[]).forEach(s=>{const el=document.getElementById(s.id);if(!el||(el.tagName==='INPUT'&&el.type==='file'))return;try{if(s.value!=null)el.value=s.value;if(s.checked!==null&&'checked'in el)el.checked=!!s.checked;if(s.selectedIndex!==null&&'selectedIndex'in el&&Number.isInteger(s.selectedIndex))el.selectedIndex=s.selectedIndex;}catch(e){}});
  (ui.details||[]).forEach(s=>{if(s.id==='expl')return;const el=document.getElementById(s.id);if(el&&el.tagName==='DETAILS')el.open=!!s.open;});
  requestAnimationFrame(()=>requestAnimationFrame(()=>window.scrollTo(Number(ui.scrollX)||0,Number(ui.scrollY)||0)));
}
function makeEnvelope(payload){return {magic:MAGIC,formatVersion:FORMAT_VERSION,checksum:fnv1a(JSON.stringify(payload)),payload};}
function buildBackup(){
  const currentPageState=capturePageState();
  const payload={app:'PC de Luis A3',backupImplementation:3,exportedAt:new Date().toISOString(),page:{file:currentFile(),search:location.search||'',hash:location.hash||''},storage:{local:captureStorage(localStorage),session:captureStorage(sessionStorage)},cookies:captureCookies(),currentPageState,ui:captureUi()};
  return makeEnvelope(payload);
}
function validateEnvelope(env){
  if(!plainObject(env)||env.magic!==MAGIC||env.formatVersion!==FORMAT_VERSION||!plainObject(env.payload))throw new Error('El archivo no es una copia compatible del Método PC1 y PC2.');
  if(env.checksum!==fnv1a(JSON.stringify(env.payload)))throw new Error('La copia está dañada o fue modificada.');
  const p=env.payload;
  if(!plainObject(p.storage)||!plainObject(p.storage.local)||!plainObject(p.storage.session)||!plainObject(p.cookies))throw new Error('La estructura de la copia no es válida.');
  for(const group of [p.storage.local,p.storage.session,p.cookies])for(const [k,v]of Object.entries(group)){if(!isAppKey(k)||(typeof v!=='string'&&typeof v!=='number'&&typeof v!=='boolean'))throw new Error('La copia contiene datos no válidos.');}
  if(!plainObject(p.page)||!VALID_PAGES.has(String(p.page.file||'').toLowerCase()))throw new Error('La copia no identifica un index válido.');
  return p;
}
function notify(kind,msg){try{if(typeof setStatus==='function'){setStatus(kind,msg);return;}}catch(e){}if(kind==='no')window.alert(msg);}
function askRestore(callback){const msg='¿Importar esta copia? Se reemplazarán el progreso y la configuración actuales por los de la copia.';try{if(typeof pedirConfirmacion==='function'){pedirConfirmacion(msg,callback);return;}}catch(e){}if(window.confirm(msg))callback();}
function stageImport(env){
  const payload=validateEnvelope(env);
  try{
    sessionStorage.setItem(PENDING_KEY,JSON.stringify(env));
    window.__pcBackupImporting=true;
  }catch(e){notify('no','No se pudo preparar la importación. '+(e&&e.message?e.message:''));return;}
  const target=APRENDE?currentFile():String(payload.page.file).toLowerCase();
  const search=typeof payload.page.search==='string'?payload.page.search:'';
  const hash=typeof payload.page.hash==='string'?payload.page.hash:'';
  const next=appDirectory()+target+search+hash;
  if(location.pathname===appDirectory()+target&&location.search===search&&location.hash===hash)location.reload();else location.assign(next);
}
function exportBackup(){
  try{const env=buildBackup();const blob=new Blob([JSON.stringify(env,null,2)],{type:'application/json'});const a=document.createElement('a');const stamp=new Date().toISOString().replace(/[:.]/g,'-');a.href=URL.createObjectURL(blob);a.download='PC-de-LuisA3-copia-'+stamp+'.json';document.body.appendChild(a);a.click();const href=a.href;a.remove();setTimeout(()=>URL.revokeObjectURL(href),0);notify('ok','Copia de seguridad exportada.');}catch(e){notify('no','No se pudo exportar la copia. '+(e&&e.message?e.message:''));}
}
async function importSelectedFile(file){
  if(!file)return;
  try{if(file.size>25*1024*1024)throw new Error('El archivo es demasiado grande.');const env=JSON.parse(await file.text());validateEnvelope(env);askRestore(()=>stageImport(env));}catch(e){notify('no','No se pudo leer la copia. '+(e&&e.message?e.message:''));}
}
function restorePendingUi(){
  try{const raw=sessionStorage.getItem(RESTORE_UI_KEY);if(!raw)return;const data=JSON.parse(raw);if(!data||data.file!==currentFile())return;sessionStorage.removeItem(RESTORE_UI_KEY);restoreUi(data.ui);}catch(e){try{sessionStorage.removeItem(RESTORE_UI_KEY);}catch(x){}}
}
function showPendingMessages(){
  try{const err=sessionStorage.getItem(RESTORE_ERROR_KEY);if(err){sessionStorage.removeItem(RESTORE_ERROR_KEY);setTimeout(()=>notify('no',err),0);return;}const msg=sessionStorage.getItem(RESTORE_NOTICE_KEY);if(msg){sessionStorage.removeItem(RESTORE_NOTICE_KEY);setTimeout(()=>notify('ok',msg),0);}}catch(e){}
}
let snapshotTimer=null;function scheduleSnapshot(){clearTimeout(snapshotTimer);snapshotTimer=setTimeout(capturePageState,120);}
function setup(){
  const exp=document.getElementById('b-backup-export'),imp=document.getElementById('b-backup-import'),input=document.getElementById('pc-backup-file');if(!exp||!imp||!input)return;
  try{sessionStorage.removeItem('__pc_backup_restore_ui_v2');sessionStorage.removeItem('__pc_backup_restore_notice_v2');}catch(e){}
  capturePageState();applyPageState();restorePendingUi();showPendingMessages();
  exp.addEventListener('click',exportBackup);imp.addEventListener('click',()=>{input.value='';input.click();});input.addEventListener('change',()=>{const f=input.files&&input.files[0];importSelectedFile(f);});
  window.addEventListener('pagehide',capturePageState);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')capturePageState();});document.addEventListener('click',scheduleSnapshot,true);document.addEventListener('keyup',scheduleSnapshot,true);document.addEventListener('change',scheduleSnapshot,true);
}
window.PCBackupTools=Object.freeze({makeEnvelope,validateEnvelope,checksum:fnv1a,isAppKey,buildBackup,stageImport,capturePageState});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup,{once:true});else setup();
})();
