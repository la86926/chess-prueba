/* Chess de L · Finales de peones. Mismo formato que aperturas-datos.js (explicado allí), con estas diferencias:
   t  'g' se gana, 's' se salva (tablas) · y  de quién es la idea: 'w' o 'b' (el tablero se ve desde ese lado) · F  posición de partida
   o, f, c  la clave, cuándo sirve y cuidado: [texto, señales, media jugada (0 si no se pone), posición propia si es otra]
   x, k  llevan su propia F si salen de otra posición · l  otras posiciones: [nombre, jugadas, idea, notas, posición propia si es otra]
   Señales nuevas: #a5d8 cuadrado del peón: primero la diagonal y de ella los lados (-# del rival) · ?a4e8 lo traza la persona con el dedo · =e5e7 los reyes frente a frente
   Comprobar después de cada cambio: python3 tools/finales/validar.py --motor RUTA_DE_STOCKFISH */
window.FINALES=[
{id:'cuadrado',t:'g',y:'w',g:'Rey y peón',n:'La regla del cuadrado',e:'Básico',q:1,i:'Mira de un vistazo si el rey alcanza al peón.',v:'fByhSvM87eA',
F:'8/8/8/5k2/P7/8/8/7K w',r:'El peón corre solo',m:`a5 | Se adelanta, y el rey negro queda fuera del cuadrado. | #a5d8
Ke6 | Corre, pero sigue fuera.
a6 | Con cada paso el cuadrado se hace más chico. | #a6c8
Kd7
a7 | Falta un paso y el rey aún no entra. | #a7b8
Kc7
a8=Q | Corona sin ayuda del rey blanco.`,
o:[['Traza con el dedo la diagonal del peón, hasta la última fila.','?a4e8'],['De esa diagonal salen los cuatro lados: ya tienes el cuadrado.','#a4e8'],['Si al rey rival le toca y no puede entrar, el peón corona.','a4a5 #a5d8']],
f:[['Sirve cuando el peón corre sin nadie que lo ayude.','#a4e8 *a4'],['Te ahorra contar jugada por jugada.','a4a5 #a5d8']],
c:[['Si les toca a las negras, el rey entra en e5 y alcanza al peón.','-f5e5 #a4e8'],['Desde su casilla inicial el peón da un paso doble: cuenta como si estuviera en la tercera fila.','a2a4 #a3f8',0,'8/8/8/8/6k1/8/P7/7K w']],
x:{n:'Perder una jugada',a:'',i:'El peón tiene que correr ya.',m:`Kg2?? | Acercar el rey regala la jugada que faltaba.
Ke5 | Ya está dentro del cuadrado. | #a4e8
a5
Kd6
a6
Kc7
a7
Kb7 | Llega justo a tiempo. | -b7a7`,z:'Mejor: avanzar el peón enseguida.'},
k:{n:'Su propio peón le estorba',F:'8/8/8/3p4/8/P4k2/8/4K3 w',a:'',i:'El rey negro está cerca, pero mira la diagonal que necesita.',m:`a4! | El camino más corto pasa por d5, y ahí está su peón. | #a4e8 !d5
Ke4
a5
Ke5 | Tiene que dar un rodeo.
a6
Kd6
a7
Kc7
a8=Q | Corona por una jugada.`,z:'Antes de contar, busca qué hay en el camino del rey.'},
l:[['El rey ya está dentro','Ke5 a5 Kd6 a6 Kc6 a7 Kb7','Si les toca a las negras, entran a tiempo y son tablas.',{},'8/8/8/5k2/P7/8/8/7K b'],['Desde la casilla inicial','a4 Kf5 a5 Ke5 a6 Kd5 a7 Kc6 a8=Q+','El paso doble deja al rey fuera del cuadrado.',{},'8/8/8/8/6k1/8/P7/7K w']]},

{id:'casillas-clave',t:'g',y:'w',g:'Rey y peón',n:'Las casillas clave',e:'Básico',q:1,i:'Si tu rey pisa una de ellas, el peón corona.',v:'vLH6swCefeA',
F:'4k3/8/8/4K3/4P3/8/8/8 w',r:'El rey va delante',m:`Ke6 | Pisa una casilla clave. | *d6 *e6 *f6
Kd8
Kf7 | Ahora cuida todo el camino del peón. | f7e7 f7e8
Kd7
e5 | Recién ahora avanza el peón.
Kd8
e6
Kc7
e7
Kc6
e8=Q+ | Dama y partida ganada.`,
o:[['El peón tiene tres casillas clave: dos filas por delante.','*d6 *e6 *f6'],['Primero llega el rey; después avanza el peón.','e5e6 e4e5']],
f:[['No importa a quién le toque: si el rey llega, se gana.','e5e6 *e6'],['Con el peón en la quinta fila son seis casillas.','*d6 *e6 *f6 *d7 *e7 *f7',0,'4k3/8/8/3KP3/8/8/8/8 w']],
c:[['Si el rey se queda atrás del peón, el rival le tapa el paso.','!e6 -e8e7'],['El peón de torre solo tiene dos casillas clave, y muy cerca de la esquina.','*b7 *b8',0,'8/8/1k6/8/P7/1K6/8/8 w']],
x:{n:'Dar un paso al lado',a:'',i:'Las blancas pueden entrar en e6 ahora mismo.',m:`Kd5?? | Deja pasar la oportunidad.
Kd7 | El rey negro se pone enfrente y ya no hay entrada. | =d5d7 !d6 !e6
e5
Ke7
e6
Ke8
Kd6
Kd8
e7+
Ke8
Ke6 | Ahogado: tablas.`,z:'Mejor: Re6, Rd6 o Rf6.'},
k:{n:'Rodear al rey',F:'3k4/8/3K4/8/3P4/8/8/8 w',a:'',i:'El rey negro parece bien plantado.',m:`Ke6! | Da un paso al costado, siempre en la sexta fila. | *c6 *d6 *e6
Ke8
d5 | Gasta una jugada del peón.
Kd8
Kd6! | Vuelve a quedar enfrente y les toca a ellas. | =d6d8
Ke8
Kc7
Ke7
d6+
Ke6
d7
Ke5
d8=Q`,z:'El rey delante y el peón guardando una jugada: así se gana.'},
l:[['Rey en la sexta fila','Kd6 Kd8 e6 Ke8 e7 Kf7 Kd7 Kf6 e8=Q','Con el rey en la sexta y delante del peón se gana aunque te toque.',{},'4k3/8/4K3/4P3/8/8/8/8 w'],['El peón de torre no alcanza','Kb5 Kb7 a5 Ka7 a6 Ka8 Kb6 Kb8 a7+ Ka8 Ka6','El rey negro llega a la esquina y termina ahogado.',{},'8/2k5/8/K7/P7/8/8/8 w']]},

{id:'oposicion',t:'g',y:'w',g:'Rey y peón',n:'La oposición',e:'Básico',q:1,i:'Dos reyes frente a frente: el que mueve pierde terreno.',v:'qxG5UQAtJLM',
F:'8/4k3/8/4K3/4P3/8/8/8 b',r:'Les toca a las negras',m:`Kd7 | Tiene que apartarse a un lado.
Kf6 | El rey blanco entra por el otro. | *f6
Ke8
Ke6 | Otra vez frente a frente, y les toca a las negras. | =e6e8
Kd8
Kf7
Kd7
e5
Kd8
e6
Kc7
e7
Kd6
e8=Q | Corona.`,
o:[['Los reyes se miran con una casilla en medio.','=e5e7 *e6'],['Tiene la oposición quien NO debe mover.','=e5e7']],
f:[['Sirve para que tu rey avance y pise las casillas clave.','*d6 *e6 *f6'],['También funciona en una fila, de lado a lado.','=c5e5',0,'8/8/8/2K1k3/8/8/8/8 b']],
c:[['Cuenta antes de acercarte: si te toca a ti, la pierdes.','=e5e7',0,'8/4k3/8/4K3/4P3/8/8/8 w'],['Con tres o cinco casillas en medio la regla es la misma.','=e1e5',0,'8/8/8/4k3/8/8/8/4K3 b']],
x:{n:'Acercarse mal',F:'8/8/4k3/8/8/3KP3/8/8 w',a:'',i:'El rey quiere avanzar. ¿Por dónde?',m:`Kd4?? | Se pone al lado, no enfrente.
Kd6 | Ahora la oposición es de las negras. | =d4d6
e4
Ke6
e5
Ke7
Kd5
Kd7
e6+
Ke7
Ke5
Ke8 | El rey negro sabe volver y son tablas.`,z:'Mejor: Re4, frente a frente.'},
k:{n:'Oposición a distancia',F:'8/4k3/8/8/8/8/4PK2/8 w',a:'',i:'Los reyes están lejos, pero ya se puede tomar.',m:`Ke3! | Tres casillas en medio: también es oposición. | =e3e7
Kd6
Kf4 | Avanza por el lado libre.
Ke6
Ke4 | Y la oposición de cerca. | =e4e6
Kd6
Kf5
Ke7
Ke5 | Con el peón aún en e2, el final está ganado. | =e5e7 *d5 *e5 *f5`,z:'Con una, tres o cinco casillas en medio, si le toca al rival, la oposición es tuya.'},
l:[['Si les toca a las blancas','Kd5 Kd7 e5 Ke7 e6 Ke8 Kd6 Kd8 e7+ Ke8 Ke6','La misma posición, pero ahora son tablas.',{},'8/4k3/8/4K3/4P3/8/8/8 w'],['Si el rey sale por el otro lado','Kf7 Kd6 Ke8 Ke6 Kf8 Kd7 Kf7 e5','Se entra siempre por el lado contrario.']]},

{id:'tiempo-reserva',t:'g',y:'w',g:'Rey y peón',n:'La jugada de reserva',e:'Básico',q:2,i:'Un paso del peón para pasarle el turno al rival.',
F:'8/4k3/8/4K3/8/4P3/8/8 w',r:'Pasar el turno',m:`e4! | El peón gasta la jugada y ahora les toca a las negras. | =e5e7
Kd7
Kf6 | El rey entra. | *f6
Ke8
Ke6 | Frente a frente otra vez. | =e6e8
Kd8
Kf7
Kd7
e5
Kd8
e6
Kc7
e7
Kd6
e8=Q`,
o:[['Si te toca y no quieres mover el rey, mueve el peón.','e3e4 =e5e7'],['El peón atrás es una jugada guardada.','*e4']],
f:[['Con el rey delante del peón, casi siempre alcanza una sola.','e3e4'],['Un peón en su casilla inicial guarda dos: un paso o dos pasos.','e2e3 e2e4',0,'8/4k3/8/4K3/8/8/4P3/8 w']],
c:[['No la gastes antes de necesitarla.','!e4'],['El rival también puede tener jugadas de reserva: cuéntalas.','-a6a5 a2a3',0,'8/8/p7/3Kp3/4Pk2/8/P7/8 w']],
x:{n:'Avanzar el peón muy pronto',F:'8/4k3/8/8/4K3/8/4P3/8 w',a:'',i:'El rey todavía puede avanzar.',m:`e3?? | Gasta la reserva sin motivo.
Ke6 | Frente a frente, y a las blancas ya no les queda otra. | =e4e6
Kd4
Kd6
e4
Ke6
e5
Ke7
Kd5
Kd7
e6+
Ke7
Ke5
Ke8 | Tablas.`,z:'Mejor: Re5 o Rd5, y guardar el peón.'},
k:{n:'Un paso o dos',F:'8/8/p7/3Kp3/4Pk2/8/P7/8 w',a:'',i:'Quien mueva el rey pierde su peón. Todo depende de los otros dos.',m:`a3!! | Un solo paso. Con dos se perdería.
a5
a4 | A las negras se les acabaron las jugadas. | -f4g5
Kg5
Kxe5 | Cae el peón.
Kg6
Kd6
Kf6
e5+
Kf7
Kd7`,z:'Cuenta las jugadas de reserva de los dos antes de tocar un peón.'},
l:[['Dos pasos y se pierde','a4 a5 Kd6 Kxe4','Ahora les toca a las blancas y pierden su peón.',{},'8/8/p7/3Kp3/4Pk2/8/P7/8 w'],['Con dos jugadas guardadas','e3 Kd6 Kf5 Ke7 Ke5 Kd7 Kf6 Kd6 e4 Kd7 e5','El peón de e2 todavía puede esperar.',{},'8/8/4k3/8/4K3/8/4P3/8 w']]},

{id:'cerrar-paso',t:'g',y:'w',g:'El rey trabaja',n:'Cerrar el paso',e:'Con el rey',q:2,i:'Ir hacia el peón y, de camino, estorbar al otro rey.',
F:'8/p7/P3K3/8/8/2k5/8/8 w',r:'El camino que estorba',m:`Kd5! | Va hacia a7 y además le cierra el paso al rey negro. | >d5c6b7 !d4 !c4
Kb4
Kc6 | Sigue en medio. | c6b5 c6c5
Ka5
Kb7
Kb5
Kxa7 | Cae el peón.
Kc6
Kb8 | Y el rey sale a tiempo de la esquina.
Kb6
a7
Kc6
a8=Q+`,
o:[['El rey camina igual de rápido en diagonal que en línea recta.','>e6d5c6b7'],['Elige el camino que más moleste al otro rey.','>e6d5c6b7 !d4 !c4']],
f:[['Cuando los dos reyes corren hacia el mismo lado.','>e6d5c6b7 ->c3d4e5d6'],['También para llegar a un peón rival antes de que lo defiendan.','*b7']],
c:[['Después de comer, tu rey debe poder salir de la esquina.','!a8 !a7'],['Si el rey negro llega a c7, te encierra.','!c7 ->c3d4e5d6c7']],
x:{n:'El camino recto',a:'',i:'Ir por la sexta fila parece lo mismo.',m:`Kd6?? | Llega igual de rápido, pero no estorba.
Kd4 | El rey negro pasa. | ->d4e5d6c7
Kc6
Ke5
Kb7
Kd6
Kxa7
Kc7 | El rey blanco quedó encerrado. | -c7b7 !b8
Ka8
Kc8
a7
Kc7 | Ahogado: tablas.`,z:'Mejor: Rd5.'},
l:[['Si el rey va por el centro','Kd5 Kd3 Kc6 Kd4 Kb7 Kc5 Kxa7 Kc6 Kb8 Kd7 a7 Kd8 a8=Q','Llega una jugada tarde a c7.']]},

{id:'quien-mueve-pierde',t:'g',y:'w',g:'El rey trabaja',n:'Quien mueve pierde',e:'Con el rey',q:2,i:'Dos peones bloqueados y nadie quiere mover el rey.',
F:'8/2K5/8/4p3/4P1k1/8/8/8 w',r:'Llegar primero a la espera',m:`Kd6 | Se acerca sin entrar todavía en d5.
Kf4 | Ataca e4. | -f4e4
Kd5 | Ahora sí. Les toca a las negras y deben soltar e5. | d5e5 d5e4
Kg5
Kxe5 | Cae el peón.
Kg6
Ke6
Kg7
Ke7
Kg6
e5
Kf5
e6`,
o:[['Desde d5 el rey ataca e5 y cuida e4 a la vez.','c7d6 *d5'],['El rey negro hace lo mismo desde f4.','-g4f4 !f4']],
f:[['Con los peones frente a frente y los reyes cerca.','*d5 !f4'],['Llega a la casilla de espera justo cuando el rival ya está en la suya.','*d6 *d5']],
c:[['Si entras primero en d5, te toca mover a ti y pierdes.','!d5'],['Calcula quién se queda sin jugadas antes de acercarte.','!f4 *d5']],
x:{n:'Entrar por el lado equivocado',a:'',i:'Las blancas tienen una sola casilla buena.',m:`Kc6?? | Está a un paso de d5, pero es la mala.
Kf3 | Las negras esperan.
Kd5
Kf4 | Les toca a las blancas y el peón se pierde. | -f4e4 -f4e5
Kc4
Kxe4
Kc3
Kf3 | El peón negro corona.`,z:'Mejor: Rd6.'},
k:{n:'Las dos entradas',F:'8/3K4/8/4p3/4P1k1/8/8/8 w',a:'',i:'Desde d7 hay dos casillas que tocan d5 y atacan e5.',m:`Ke6! | Ataca e5 y puede pasar a d5. | e6e5 e6d5
Kf4
Kd5 | Justo a tiempo. | d5e5 d5e4
Kg4
Kxe5`,z:'Rd6 también gana: lo importante es entrar en d5 después que ellas en f4.'},
l:[['Si las negras esperan','Kd6 Kf3 Kxe5','Si el rey negro no ataca e4, se come gratis.']]},

{id:'triangulacion',t:'g',y:'w',g:'El rey trabaja',n:'La triangulación',e:'Con el rey',q:3,i:'Dar una vuelta con el rey para que le toque al rival.',
F:'2k5/8/p1P5/P2K4/8/8/8/8 w',r:'Tres jugadas en vez de dos',m:`Kc4 | Empieza la vuelta: tres pasos para volver a d5. | >c4d4d5
Kd8
Kd4
Kc8 | El rey negro solo tiene dos casillas para esperar. | -c8d8
Kd5 | La misma posición, pero ahora les toca a las negras. | *d6 *c5
Kc7
Kc5 | Y el rey entra. | c5b6 *b6
Kc8
Kb6
Kb8
Kxa6 | Cae el peón y el final está ganado.`,
o:[['Tu rey da la vuelta en triángulo: d5, c4, d4 y otra vez d5.','>d5c4d4d5'],['El otro rey solo puede ir y venir, y pierde el turno.','-c8d8']],
f:[['Cuando tu rey tiene más espacio que el rival.','*c4 *d4 *d5'],['Cuando la posición se gana si le toca al otro.','d5c5 d5d6']],
c:[['No sirve si el rival también puede dar la vuelta.','->c8d8c7'],['Un avance apurado del peón deja al rey negro ahogado.','!c7']],
x:{n:'Empujar antes de tiempo',a:'Kd6 Kd8',i:'El peón parece listo para coronar.',m:`c7+?? | Regala la victoria.
Kc8
Kc6 | Ahogado: tablas.`,z:'Mejor: volver a d5 y dar la vuelta.'},
l:[['Si les toca a las negras','Kd8 Kd6 Kc8 c7 Kb7 Kd7 Ka8 c8=Q+','Así de fácil es cuando deben mover ellas.',{},'2k5/8/p1P5/P2K4/8/8/8/8 b']]},

{id:'pasado-alejado',t:'g',y:'w',g:'Peones pasados',n:'El peón pasado alejado',e:'Con más peones',q:2,i:'Un peón lejos sirve de anzuelo.',v:'pBFXqGw75pU',
F:'8/8/k5pp/P7/2K3PP/8/8/8 w',r:'El anzuelo',m:`Kd5 | Deja el peón y va al otro lado. | >d5e6f6
Kxa5 | El rey negro tuvo que ir a comerlo.
Ke6
Kb5
Kf6
Kc5
Kxg6 | Ahora comen las blancas.
Kd5
Kxh6
Ke5
Kg6 | Y los dos peones coronan solos. | g4g5 h4h5`,
o:[['El peón de a5 aleja al rey negro.','-a6a5 !a5'],['Mientras tanto tu rey come al otro lado.','>c4d5e6f6']],
f:[['Con peones en los dos lados del tablero.','*a5 *g4 *h4'],['Cuanto más lejos está el peón pasado, mejor.','*a5']],
c:[['No lo defiendas a toda costa: su trabajo es entregarse.','!a5'],['No cambies peones hasta quedarte solo con uno de torre.','!h4']],
x:{n:'Quedarse con el peón de torre',a:'',i:'Avanzar un peón más parece ganar espacio.',m:`h5?? | Los peones se cambian y queda uno solo, el de la orilla.
gxh5
gxh5
Kxa5
Kd5
Kb6
Ke6
Kc7
Kf6
Kd7
Kg6
Ke7
Kxh6
Kf7 | El rey negro llega a la esquina y son tablas.`,z:'Mejor: ir con el rey y dejar los peones quietos.'},
l:[['Si el rey negro no come','Kd5 Kb7 Ke6 Ka6 Kf6 Kxa5 Kxg6','Es lo mismo: siempre llega tarde.'],['Con tres peones por lado','Ke5 Kb5 Kd6 Kxa5 Ke7 f5 Kf7 Kb5 Kxg7','El rey blanco entra por el centro.',{},'8/5ppp/2k5/P7/3K4/8/5PPP/8 w']]},

{id:'pasado-protegido',t:'g',y:'w',g:'Peones pasados',n:'El peón pasado protegido',e:'Con más peones',q:2,i:'Un peón cuida al otro y el rey queda libre.',v:'EQt7IfuWH9w',
F:'8/2k5/8/1pP2p2/1P3P2/5K2/8/8 w',r:'El rey libre',m:`Kg3 | El peón de c5 se cuida solo. El rey va por f5. | >g3h4g5 b4c5
Kd7
Kh4
Ke6
Kg5 | Ataca f5. | g5f5
Ke7
Kxf5 | Ganó un peón.
Kf7
Ke5
Ke7
f5 | Y ahora hay dos peones pasados.
Kd7
f6`,
o:[['El peón de b4 defiende al de c5: no hace falta el rey.','b4c5 *c5'],['El rey negro no puede alejarse, porque c5 corre.','#c5f8']],
f:[['Cuando el rey rival está atado y el tuyo no.','>f3g3h4g5'],['Sirve para ganar o para defenderse: siempre está ahí.','*c5']],
c:[['No lo avances si se queda sin su defensor.','!c6'],['Cuida la base de la cadena: si cae b4, cae todo.','!b4']],
x:{n:'Avanzarlo sin ayuda',a:'',i:'El peón está a tres pasos de coronar.',m:`c6?? | Se aleja de su defensor.
Kxc6 | Y se pierde.
Ke3
Kd5
Kd3 | Ya no hay forma de ganar. | =d3d5`,z:'Mejor: dejarlo en c5 y mover el rey.'},
k:{n:'El rey negro sale del cuadrado',F:'8/8/8/1pPk1p2/1P3PK1/8/8/8 w',a:'Kxf5 Kc4',i:'Las negras van por la base de la cadena.',m:`c6!! | Ahora sí: el rey negro está demasiado lejos.
Kxb4
c7
Ka3
c8=Q | Corona primero.`,z:'El peón protegido espera hasta que el rey rival se aleja.'},
l:[['Si atacan el peón de b4','Kg3 Kc6 Kh4 Kd5 Kg5 Kc4 c6 Kxb4 c7 Ka3 c8=Q','El peón pasado corre en cuanto el rey se va.']]},

{id:'dos-pasados',t:'g',y:'w',g:'Peones pasados',n:'Dos peones contra el rey',e:'Con más peones',q:1,i:'Se cuidan entre ellos hasta que llega tu rey.',v:'abslH5qKYSg',
F:'8/8/8/1P6/2P5/3k4/8/7K b',r:'Los peones unidos',m:`Kxc4 | Come el de atrás…
b6 | …y el de adelante corre. | #b6d8
Kc5
b7
Kc6
b8=Q | Nadie lo alcanza.`,
o:[['El peón de atrás cuida al de adelante.','c4b5 *b5'],['Si el rey come el de atrás, el otro corona.','b5b6 !c4']],
f:[['El rey tiene todo el tiempo del mundo para llegar.','>h1g2f3e4'],['Funciona aunque tu rey esté muy lejos.','c4b5']],
c:[['No avances el que cuida: primero acerca el rey.','!c5'],['Al final, cuidado con ahogar al rey en la esquina.','!a8',0,'k7/8/1PP5/8/8/8/8/K7 w']],
x:{n:'Avanzar el que cuida',F:'8/8/1k6/1P6/2P5/8/8/7K w',a:'',i:'El rey blanco está lejos y dan ganas de empujar.',m:`c5+?? | Deja a los dos sin defensa.
Kxb5 | Come uno y luego el otro. | -b5c5
Kg2
Kxc5 | Tablas.`,z:'Mejor: traer el rey con calma.'},
k:{n:'Los dos en la sexta',F:'2k5/8/1P1P4/8/8/8/8/7K b',a:'Kd7',i:'No están juntos, pero ya están muy avanzados.',m:`b7! | El rey no puede con los dos. | b7b8 *d6
Kxd6
b8=Q+ | Come uno y corona el otro.`,z:'Con dos peones separados en la sexta fila, el rey solo no alcanza.'},
l:[['Separados por una columna','c6 Kc5 c7 Kb5 c8=Q','Si atacan uno, corre el otro.',{},'8/8/8/P1P5/3k4/8/8/7K w'],['Con el rey al lado','Kg2 Kc5 Kf3 Kb6 Ke4 Kc5 Ke5 Kb6 Kd6 Kb7 c5','Con el rey cerca, los peones avanzan juntos.',{},'8/8/1k6/1P6/2P5/8/8/7K w']]},

{id:'ruptura',t:'g',y:'w',g:'Peones pasados',n:'La ruptura',e:'Con más peones',q:3,i:'Entregar dos peones para que corone el tercero.',v:'RwElKZXZkQ4',
F:'8/ppp5/8/PPP5/6k1/8/8/6K1 w',r:'Tres contra tres',m:`b6!! | Se entrega en el medio. | b6a7 b6c7
cxb6
a6! | El segundo regalo. | a6b7
bxa6
c6 | Y el tercero ya no tiene a nadie delante. | c6c7 #c6e8
Kf5
c7
Ke6
c8=Q+ | Corona.`,
o:[['Primero avanza el del medio.','b5b6 *b6'],['Después, el peón del lado contrario al que tomó.','*a6 *c6']],
f:[['Con tus peones en la quinta fila y los rivales sin mover.','*a5 *b5 *c5'],['Con el rey rival lejos: no debe llegar a tiempo.','#c5f8 !g4']],
c:[['Si les toca a las negras, b6 lo impide todo.','-b7b6 !b6'],['Cuenta antes: entregas dos peones y no hay vuelta atrás.','!b6']],
x:{n:'Dejar pasar el momento',a:'',i:'Las blancas pueden romper ya.',m:`Kf2?? | Una jugada cualquiera.
b6 | Se acabó la ruptura. | -b6a5 -b6c5
axb6
axb6
cxb6
cxb6 | Y la ventaja desaparece.`,z:'Mejor: b6 enseguida.'},
k:{n:'Con tres contra dos',F:'8/1pp5/8/P1PP4/6k1/8/8/6K1 w',a:'',i:'Aquí también hay un golpe.',m:`d6! | Obliga a abrir la columna. | d6c7
cxd6
c6! | Aleja al otro. | c6b7
bxc6
a6 | Nadie lo frena. | a6a7 #a6c8
Kf5
a7
Ke6
a8=Q`,z:'La idea es la misma: despejar el camino de un peón.'},
l:[['Si toman con el otro peón','b6 axb6 c6 bxc6 a6 Kf5 a7 Ke6 a8=Q','El dibujo se repite al revés.'],['Si no toman','b6 Kf5 bxc7 Ke6 c8=Q+','Entonces el del medio come y corona.']]},

{id:'carrera',t:'g',y:'w',g:'Peones pasados',n:'La carrera de peones',e:'Con más peones',q:2,i:'Los dos corren: importa dónde corona cada uno.',v:'HoWcLcpaVP0',
F:'8/8/8/P7/1K3k1p/8/8/8 w',r:'La diagonal larga',m:`a6 | Corre. | a6a7
h3
a7
h2
a8=Q | Desde a8 la dama cuida h1. | a8h1 !h1
Kg3
Qh1 | Se pone delante y el peón no pasa. | h1h2
Kg4
Qxh2`,
o:[['Cuenta los pasos: el blanco necesita tres y el negro también.','a5a6 -h4h3'],['Mira si tu dama nueva controla la casilla del rival.','*a8 !h1']],
f:[['Un peón de a corona en a8 y desde ahí vigila h1.','*a8 !h1'],['Coronar con jaque vale una jugada entera.','*a8']],
c:[['En una carrera, mover el rey casi siempre pierde.','!b4'],['Fíjate en qué casilla queda cada rey al coronar.','!f4']],
x:{n:'Mover el rey',a:'',i:'Una sola jugada decide la carrera.',m:`Kc5?? | Pierde el paso.
h3
a6
h2
a7
h1=Q | Ahora son ellas las que vigilan a8. | -h1a8 !a8`,z:'Mejor: a6 sin pensarlo.'},
k:{n:'Jaque que gana la dama',F:'8/P7/8/4k3/8/7K/4p3/8 w',a:'',i:'Los dos coronan a la vez. ¿Tablas?',m:`a8=Q
e1=Q
Qe8+!! | Jaque, y detrás del rey está la dama. | e8e5 ~e8e1
Kd4
Qxe1 | Dama ganada.`,z:'Antes de correr, mira en qué línea quedarán su rey y su dama.'},
l:[['Un peón de b','b6 h3 b7 Kf3 b8=Q Kg2 Qa8+ Kg1 Qg8+ Kf2 Qd5','No vigila h1, pero gana con jaques.',{},'8/8/8/1P6/1K3k1p/8/8/8 w']]},

{id:'recto-atras',t:'s',y:'b',g:'Rey y peón',n:'Retroceder en línea recta',e:'Básico',q:1,i:'El rey solo se salva si sabe por dónde volver.',v:'XulIsrexWqk',
F:'8/8/8/4k3/4P3/4K3/8/8 b',r:'Siempre delante del peón',m:`Ke6 | Vuelve en línea recta. | e6e7
Kf4
Kf6 | Frente a frente. | =f4f6
e5+
Ke6
Ke4
Ke7! | Otra vez recto hacia atrás.
Kd5
Kd7 | Y otra vez enfrente. | =d5d7
e6+
Ke7
Ke5
Ke8! | La casilla de siempre: delante del peón. | *e8
Kd6
Kd8
e7+
Ke8
Ke6 | Ahogado: tablas.`,
o:[['Cuando el peón te echa, vuelve por la misma columna.','e5e6 *e6'],['Cuando el rey rival avanza, ponte enfrente.','*e6 *e7 *e8']],
f:[['Con cualquier peón, menos cuando el rey rival ya está en la sexta fila.','*e6'],['La meta es llegar a ahogado o a la oposición.','*e8',0,'4k3/4P3/4K3/8/8/8/8/8 b']],
c:[['Retroceder en diagonal pierde.','!d8 !f8',0,'8/4k3/4P3/4K3/8/8/8/8 b'],['No te alejes del camino del peón.','!e8']],
x:{n:'Volver por el costado',a:'Ke6 Kf4 Kf6 e5+ Ke6 Ke4 Ke7 Kd5 Kd7 e6+ Ke7 Ke5',i:'Solo hay una casilla buena.',m:`Kd8?? | Se aparta de la columna.
Kd6 | Ahora la oposición es blanca. | =d6d8
Ke8
e7
Kf7
Kd7 | Y el peón corona. | -e7e8`,z:'Mejor: Re8, recto hacia atrás.'},
k:{n:'Mirar hacia dónde irá',F:'8/3k4/8/8/8/3KP3/8/8 b',a:'',i:'Las blancas amenazan llegar a una casilla clave.',m:`Ke7! | No avanza: espera para poder contestar.
Ke4
Ke6 | Toma la oposición. | =e4e6
Kd4
Kd6 | Y la mantiene. | =d4d6
e4
Ke6`,z:'Elige la casilla desde la que puedas ponerte enfrente.'},
l:[['Si el rey va por el otro lado','Ke6 Kd4 Kd6 e5+ Ke6 Ke4 Ke7 Kf5 Kf7 e6+ Ke7 Ke5 Ke8','Todo es igual, pero al revés.']]},

{id:'peon-torre',t:'s',y:'b',g:'Rey y peón',n:'El peón de torre',e:'Básico',q:1,i:'Llega a la esquina y nadie te saca.',v:'G3R9CrRAE2o',
F:'8/8/4k3/1K6/P7/8/8/8 b',r:'Correr a la esquina',m:`Kd7! | La única: va hacia c8 y b8. | >d7c8b8
Kb6
Kc8 | Ya controla la salida. | c8b8 c8b7
a5
Kb8
a6
Ka8 | En la esquina no hay cómo echarlo. | *a8
a7 | Ahogado: tablas.`,
o:[['Con un peón de a o de h, la esquina salva.','*a8 *b8'],['No hace falta estar delante: basta con llegar a c8.','*c8 >e6d7c8']],
f:[['Solo con los peones de las orillas.','!a4'],['También sirve si encierras al rey blanco en la esquina.','*c7 *c8',0,'8/K1k5/8/P7/8/8/8/8 b']],
c:[['Si el rey blanco llega a b7, ya no hay defensa.','!b7'],['Cuenta bien: un paso en falso y se pierde.','!d6 !e7']],
x:{n:'Tomar otro camino',a:'',i:'Parece que cualquier jugada acerca al rey.',m:`Kd6?? | Va por la fila equivocada.
Kb6 | El rey blanco le cierra el paso. | !c7
Kd7
Kb7 | Y domina la esquina. | -b7a8 -b7b8
Kd6
a5
Kd7
a6
Kd6
a7
Kd7
a8=Q`,z:'Mejor: Rd7.'},
k:{n:'Encerrar al rey blanco',a:'Kd7 Ka6',i:'Las blancas quieren esconderse delante del peón.',m:`Kc7! | Lo encierra. | c7b8 c7b7
Ka7
Kc8
a5
Kc7
a6
Kc8
Ka8
Kc7
a7
Kc8 | Ahora el ahogado es el rey blanco: tablas.`,z:'Desde c7 y c8 el rey blanco no sale nunca.'},
l:[['El rey en la esquina','Kd7 Kb6 Kc8 Kc6 Kb8 a5 Ka8 a6 Kb8 a7+ Kxa7','Espera entre a8 y b8; si el peón se adelanta, se lo come.']]},

{id:'encerrar-rey',t:'s',y:'b',g:'El rey trabaja',n:'Encerrar al rey rival',e:'Con el rey',q:2,i:'Pierdes el peón, pero su rey no puede salir.',
F:'8/p7/P2K4/8/8/2k5/8/8 b',r:'Llegar a c7',m:`Kd4! | No va hacia el peón: va hacia c7. | >d4e5d6c7
Kc6
Ke5 | Rodea al rey blanco.
Kb7
Kd6
Kxa7 | Se lo comen…
Kc7! | …y el rey blanco queda preso. | c7b7 c7b8
Ka8
Kc8
a7
Kc7 | Ahogado: tablas.`,
o:[['El peón de a7 ya está perdido: olvídalo.','!a7'],['La meta es c7, la puerta de la esquina.','*c7 >c3d4e5d6c7']],
f:[['Solo con peones de las orillas.','!a6'],['Cuando tu rey llega a c7 justo después de que coman.','*c7']],
c:[['Ir a defender el peón pierde tiempo.','!b5'],['Si el rey blanco está en d5, ya no puedes pasar.','!d5 !d4']],
x:{n:'Ir por el peón',a:'',i:'Atacar a6 parece lo natural.',m:`Kb4?? | Va por el lado equivocado.
Kc6 | Le cierran el paso. | -c6b5 -c6c5
Ka5
Kb7
Kb5
Kxa7
Kc6
Kb8 | El rey blanco sale y el peón corona. | -a6a7`,z:'Mejor: Rd4, camino de c7.'},
l:[['Si el rey blanco elige otra ruta','Kd4 Kd7 Kd5 Kc7 Kc5 Kb7 Kd6 Kxa7 Kc7','La puerta se cierra igual.']]},

{id:'reti',t:'s',y:'w',g:'El rey trabaja',n:'La maniobra de Réti',e:'Con el rey',q:3,i:'Un rey que persigue dos cosas a la vez.',
F:'7K/8/k1P5/7p/8/8/8/8 w',r:'Estudio de Réti, 1921',m:`Kg7! | Parece lejísimos de todo. | #h5d1 !h5
h4
Kf6! | Se acerca a los dos peones a la vez. | >f6e6d7 >f6g5h4
Kb6 | Las negras van a comer c6.
Ke5! | Amenaza ir con su peón y también alcanzar al otro. | e5d6 e5f4
h3
Kd6 | Ahora ayuda al suyo. | d6c7
h2
c7
Kb7
Kd7
h1=Q
c8=Q+ | Los dos tienen dama: tablas.`,
o:[['En diagonal, el rey avanza hacia los dos lados a la vez.','>h8g7f6e5'],['Una amenaza se puede parar; dos, no.','*c6 !h5']],
f:[['Cuando te falta un paso para entrar en el cuadrado.','#h5d1'],['Cuando tienes un peón propio que también corre.','c6c7']],
c:[['Ir recto detrás del peón pierde.','!h7'],['Avanzar tu peón demasiado pronto también.','!c7']],
x:{n:'Perseguir en línea recta',a:'',i:'El peón de h5 está a la vista.',m:`Kh7?? | Va detrás, y solo detrás.
h4
Kg6
h3
Kg5
h2
Kg4
h1=Q | El peón corona.`,z:'Mejor: Rg7, por la diagonal.'},
k:{n:'Si el peón no se detiene',a:'Kg7 h4 Kf6 h3',i:'Las negras corren sin mirar el otro lado.',m:`Ke7! | Ya no hace falta perseguir a nadie. | >e7d7 c6c7
h2
c7
Kb7
Kd7 | El peón también corona. | c7c8
h1=Q
c8=Q+`,z:'El rey llega a tiempo para uno de los dos.'},
l:[['Si comen el peón','Kg7 h4 Kf6 Kb6 Ke5 Kxc6 Kf4 h3 Kg3 h2 Kxh2','Entonces el rey entra en el cuadrado y alcanza al peón.']]},

{id:'ahogado',t:'s',y:'b',g:'Recursos',n:'El recurso del ahogado',e:'Sorpresa',q:2,i:'Regala tu último peón y quédate sin jugadas.',
F:'8/8/8/5KPk/6p1/8/7P/8 b',r:'Entregarlo todo',m:`g3!! | El último peón se entrega. | g3h2 !h2
hxg3 | Si lo comen, el rey negro no tiene jugadas: tablas. | *h5`,
o:[['Tu rey ya no se puede mover: solo falta quedarte sin peones.','!h4 *h5'],['Regala el peón de forma que tengan que comerlo.','g4g3']],
f:[['Cuando tu rey está en la orilla y encerrado.','*h5'],['Si no comen, tu peón corona.','g4g3']],
c:[['Comprueba que no te quede ninguna otra jugada.','!h4'],['El rival también puede usarlo contra ti cuando vas ganando.','!h5']],
x:{n:'Mover el rey',a:'',i:'Hay otra jugada legal, pero…',m:`Kh4?? | …el rey sale de su refugio.
g6
g3
hxg3+
Kxg3
g7
Kf2
g8=Q | Corona y se acabó.`,z:'Mejor: entregar el peón en g3.'},
k:{n:'Comer también ahoga',F:'5K1k/7p/6P1/7P/8/8/8/8 b',a:'',i:'El rey negro está en la esquina.',m:`hxg6! | Come y no deja nada más que mover.
hxg6 | Ahogado: tablas.`,z:'Después de cada cambio, mira si al rey le quedan casillas.'},
l:[['Si no lo comen','g3 g6 g2 g7 g1=Q g8=Q Qxg8','Las negras coronan antes y hasta ganan.']]},

{id:'oposicion-lejana',t:'s',y:'b',g:'Recursos',n:'Esperar en la casilla justa',e:'Sorpresa',q:3,i:'A veces lo mejor es no acercarse.',
F:'3k4/8/8/8/3KP3/8/8/8 b',r:'El paso de costado',m:`Ke8! | La única. Desde aquí puede contestar a todo. | e8d7 e8e7 e8f7
Kd5
Kd7 | Enfrente. | =d5d7
Ke5
Ke7 | Y otra vez enfrente. | =e5e7
Kf5
Kf7
e5
Ke7
e6
Ke8
Kf6
Kf8
e7+
Ke8
Ke6 | Ahogado: tablas.`,
o:[['No corras hacia el peón: espera a ver qué hace el rey blanco.','*e8'],['Contesta a cada paso poniéndote enfrente.','*d7 *e7 *f7']],
f:[['Cuando el rey blanco aún no pisa una casilla clave.','!d6 !e6 !f6'],['Cuando tu rey está en la última fila, con tiempo.','*e8']],
c:[['Acercarte por el centro entrega la oposición.','!d7'],['Mira siempre qué pasa si te toca mover otra vez.','!e7']],
x:{n:'Acercarse demasiado',a:'',i:'Rd7 parece más activa.',m:`Kd7?? | Se acerca antes de tiempo.
Kd5 | La oposición es blanca y les toca a las negras. | =d5d7
Ke7
Ke5
Kd7
Kf6 | El rey blanco ya pisa una casilla clave. | !f6
Ke8
Ke6
Kd8
Kf7`,z:'Mejor: Re8.'},
l:[['Si avanzan el peón','Ke8 e5 Ke7 Kd5 Kd7 e6+ Ke7 Ke5 Ke8 Kd6 Kd8','Vuelve por la columna y son tablas.']]}
];
