/* Chess de L · Partidas: el porqué de las jugadas que lo merecen.
   id de la partida: {número de media jugada: texto}. El 0 se lee antes de empezar. Lo que se entiende mirando el tablero no lleva texto.
   Comprobar: node tools/partidas/validar.cjs */
window.PARTIDAS_TEXTOS={
  'levitsky-marshall-1912':{
    0:'Marshall acepta un peón débil a cambio de piezas activas. Todas terminarán frente al rey blanco.',
    6:'No se queda defendiendo d5: ataca el centro. Quedará un peón solo, pero sus piezas tendrán caminos libres.',
    15:'Ataca al caballo que defiende d5.',
    18:'No recupera c5 todavía: primero cuida d5. El peón de c5 no puede escapar.',
    22:'Toma con el peón de f: sostiene d5 y le abre la columna a la torre. Por ahí vendrá el ataque.',
    28:'Ata al caballo de c3 contra la dama.',
    30:'Toma con la torre, no con el peón: así puede pasar a g6 o h6, frente al rey.',
    32:'Suma la dama contra c3, que ya estaba atado.',
    36:'Gana un peón y mete la dama en el campo blanco.',
    37:'La torre no se puede tomar: si el peón deja e6, la dama entra en e8 con jaque y no hay defensa.',
    38:'Ataca a la dama y mira f3 y e2, las dos casillas junto al rey. Será la pieza clave.',
    40:'Salva la torre atacada y pone dos en la misma columna.',
    42:'Echa a la dama y, detrás de ella, apunta al alfil de h3.',
    44:'Si el peón toma la torre, Cf3+ ataca al rey y a la dama a la vez.',
    45:'Ataca a la dama negra. Parece que las blancas ya podrán tomar la torre.',
    46:'Se puede tomar de tres maneras y ninguna sirve: con un peón, Ce2 lleva al mate; con la dama, Ce2+ gana una pieza.'
  }
};
