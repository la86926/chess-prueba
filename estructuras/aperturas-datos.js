/* Chess de L · Aperturas y defensas: una línea principal explicada, ideas, un error, un truco y otras líneas.
   Comprobar después de cada cambio: python3 tools/aperturas/validar.py  (con --motor RUTA también repasa errores y trucos con Stockfish)
   id · t  'w' apertura de las blancas, 'b' defensa de las negras (el tablero se ve desde ese lado) · g  grupo de la lista
   n  nombre · p  media jugada en que ya se reconoce · e  estilo · q  nivel (1 a 3) · i  idea en una línea · v  video en español
   r  nombre de la línea principal · m  línea principal, una jugada por renglón:  jugada | explicación | señales
   o, f, c  objetivo, puntos fuertes y puntos débiles: [texto, señales, media jugada (si no es la posición final)]
   x, k  error y truco: {n nombre, a jugadas previas, i presentación, m jugadas (con !, !!, ?, ??), z final}
   l  otras líneas: [nombre, jugadas, idea, {media jugada:'explicación | señales'} si hace falta]
   Señales: e2e4 flecha · -e2e4 flecha del rival · ~g2d5 mira a través de otras piezas (-~ rival) · /c8h3 camino libre, sin punta de flecha · >b1d2f1 la pieza recorre el camino (-> rival) · *e4 casilla propia · !f7 casilla débil */
window.APERTURAS=[
{id:'italiana',t:'w',g:'Con 1.e4',n:'Apertura Italiana',p:5,e:'Natural',q:1,i:'Piezas fuera, rey seguro y la mira puesta en f7.',v:'4wZQ6p-WV1M',
r:'Giuoco Pianissimo',m:`e4 | Ocupa el centro y abre paso al alfil y a la dama. | *e4 /f1c4 /d1h5
e5 | Las negras reclaman su parte del centro. | *e5
Nf3 | Saca una pieza y obliga a responder: ataca e5. | f3e5
Nc6 | Defiende e5 con una pieza que igual tenía que salir. | c6e5
Bc4 | Apunta a f7: solo el rey cuida ese peón. | c4f7
Bc5 | Mira a f2, el mismo punto débil del otro lado. | c5f2
c3 | Prepara d4: si cambian ahí, otro peón ocupará el centro. | >d2d4 c3d4
Nf6 | Ataca e4 para no dejarles tiempo de jugar d4. | f6e4 !d4
d3 | Primero cuida e4. El avance d4 queda para después. | d3e4 *d4
d6 | Cuida e5 y le abre paso al alfil de c8. | d6e5 /c8g4
O-O
O-O | Los dos reyes a salvo. Ahora empieza la lucha por d4. | *d4`,
o:[['Presionar f7 desde el principio.','c4f7 !f7'],['Avanzar a d4 en buen momento y dominar el centro.','>d3d4 *d4 *e4'],['Llevar el caballo de b1 por d2 hacia el rey negro.','>b1d2']],
f:[['Las piezas salen rápido y a casillas naturales.','c4f7 f3e5 *g1'],['El alfil y el caballo se unen contra el rey.','c4f7 >f3g5']],
c:[['El avance d5 de las negras ataca el alfil y libera su juego.','-d6d5 !c4'],['El alfil puede ser perseguido por el caballo.','->c6a5 !c4']],
x:{n:'El peón envenenado',a:'e4 e5 Nf3 Nc6 Bc4 Nd4',i:'Las negras dejan e5 sin defensa. Es un cebo.',m:`Nxe5?? | Gana un peón, pero e5 era un cebo: deja sin cuidado g2. | !g2
Qg5! | Ataca caballo y g2 a la vez: no se pueden cuidar los dos. | g5e5 g5g2
Nxf7 | Ataca dama y torre, pero las negras llegan antes al rey. | f7g5 f7h8
Qxg2 | Ataca la torre, y e4 será el siguiente. | g2h1 g2e4
Rf1
Qxe4+ | El rey no puede huir: lo encierran sus propias piezas. | e4e1
Be2
Nf3# | Mate: el alfil está clavado y no puede tomar el caballo. | f3e1 ~e4e1`,z:'Mejor: cambiar el caballo de d4.'},
k:{n:'El mate de Légal',a:'e4 e5 Nf3 Nc6 Bc4 d6 Nc3 Bg4 h3 Bh5',i:'El caballo de f3 parece clavado delante de la dama.',m:`Nxe5!! | Deja la dama porque el rey negro no tendrá salida. | !f7
Bxd1? | Si toman la dama, llega el mate en dos jugadas.
Bxf7+ | Saca al rey de su casa. | f7e8 >e8e7
Ke7
Nd5# | Tres piezas pequeñas cubren todas las salidas del rey. | d5e7`,z:'Si comen el caballo, la dama toma en h5 y las blancas ganan un peón.'},
l:[['Gambito Evans','e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4','Regala un peón para ganar tiempo y abrir el centro.'],['Giuoco Piano, Gambito Greco','e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+','Las blancas ocupan todo el centro de golpe.'],['Defensa Húngara','e4 e5 Nf3 Nc6 Bc4 Be7','Las negras evitan líos con un alfil modesto.']]},

{id:'espanola',t:'w',g:'Con 1.e4',n:'Apertura Española',p:5,e:'Estratégica',q:2,i:'Presiona al caballo que defiende e5 y no suelta.',v:'96T4E1xQfhc',
r:'Española Cerrada',m:`e4
e5
Nf3
Nc6
Bb5 | Presiona al caballo que cuida e5: es una amenaza a largo plazo. | b5c6 c6e5
a6 | Pregunta ya. Tomar e5 no gana un peón: la dama negra lo recupera por d4. | a6b5 *d4
Ba4 | Se retira sin soltar la presión. | a4c6
Nf6 | Contraataca en e4. | f6e4
O-O | No cuida e4: si lo toman, la columna e se abre contra el rey negro. | !e4 !e8
Be7
Re1 | Ahora sí cuida e4, y amenaza tomar en c6 y después en e5. | e1e4 a4c6
b5 | Echa al alfil antes de que se cumpla la amenaza. | b5a4
Bb3 | Cambia de blanco: ahora mira a f7. | b3f7
d6 | Cuida e5 y le abre paso al alfil de c8. | d6e5 /c8h3
c3 | Prepara d4 y le da al alfil una casa en c2. | >d2d4 >b3c2
O-O
h3 | Evita Ag4, que quitaría al caballo que apoya d4. | c8g4 !g4 f3d4`,
o:[['Llegar a d4 con todo preparado.','>d2d4 c3d4'],['Mantener la mira en f7 y e5.','b3f7 f3e5 !f7']],
f:[['La presión dura muchas jugadas.','f3e5 b3f7'],['Hay planes en todo el tablero.','>a2a4 >d2d4']],
c:[['El alfil blanco ya gastó tres jugadas.','>f1b5a4b3'],['Las negras ganan espacio en el flanco de dama.','->c6a5 -c7c5 !b3']],
x:{n:'El Arca de Noé',a:'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 d4 b5 Bb3 Nxd4 Nxd4 exd4',i:'El peón de d4 parece gratis.',m:`Qxd4?? | Gana un peón, pero la dama deja que los peones corran con ventaja. | !b3
c5 | Ataca la dama: cada paso del peón gana tiempo. | c5d4
Qd5
Be6 | Otra vez la dama. | e6d5
Qc6+
Bd7
Qd5
c4 | El alfil quedó encerrado por los peones. | c4b3 !b3`,z:'Mejor: jugar c3 y seguir con el centro abierto.'},
k:{n:'Jaque a la descubierta',a:'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 Re1 Nd6',i:'Las negras comieron en e4 y ahora atacan el alfil.',m:`Nxe5!! | Deja el alfil: la columna e, con el rey negro delante, vale más. | ~e1e8
Nxb5? | Si lo toman, el caballo de e5 se aparta con jaque. | e1e5
Nxc6+ | Jaque de la torre, y el caballo ataca la dama: solo hay tiempo para una cosa. | e1e8 c6d8
Be7
Nxd8 | Dama ganada.`,z:'Si juegan Ae7, la partida sigue pareja.'},
l:[['Defensa Berlinesa','e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8','Sin damas y muy sólida. Le dicen el Muro de Berlín.'],['Variante del Cambio','e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 O-O','Dobla los peones negros y busca un buen final.'],['Ataque Marshall','e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O c3 d5','Las negras dan un peón para atacar al rey.'],['Variante Abierta','e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Nxe4 d4 b5 Bb3 d5 dxe5 Be6','Piezas activas para los dos.']]},

{id:'escocesa',t:'w',g:'Con 1.e4',n:'Apertura Escocesa',p:5,e:'Directa',q:1,i:'Abre el centro en la tercera jugada.',v:'P6tPEakm6FY',
r:'Variante Mieses',m:`e4
e5
Nf3
Nc6
d4 | Abre el centro enseguida, antes de que las negras se organicen. | d4e5
exd4
Nxd4 | El caballo manda desde el centro. | *d4
Nf6 | Ataca e4 y obliga a decidir. | f6e4
Nxc6 | Cambia antes de avanzar: así e5 llega con ataque. | >e4e5
bxc6 | Toma hacia el centro para poder jugar d5. | >d7d5
e5 | Gana espacio y echa al caballo. | e5f6
Qe7 | Contesta con otro ataque: el peón está clavado delante de su rey. | e7e5 ~e7e1
Qe2 | Lo cuida, aunque estorbe al alfil de f1. | e2e5 !f1
Nd5
c4 | Vuelve a echar al caballo antes de que se instale. | c4d5`,
o:[['Abrir líneas pronto para todas las piezas.','c1g5 f1b5 d1d4',7],['Ganar espacio con el peón de e5.','*e5 e5f6 e5d6']],
f:[['Se aprende rápido porque hay menos teoría que en la Española.','*d4 *e4',7],['El peón de e5 le quita casillas al rival.','e5f6 e5d6 !f6 !d6']],
c:[['El peón de e5 puede quedar débil.','-e7e5 !e5'],['La dama en e2 encierra un rato al alfil.','!f1 !e2']],
x:{n:'Un salto apurado',a:'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6',i:'Cb5 amenaza c7 y tienta mucho.',m:`Nb5? | Ataca c7, pero deja de cuidar el centro. | b5c7 !e3
Bxe3 | Cambia el alfil que tapaba al rey. | *e3
fxe3
Qh4+ | Jaque, y e4 queda sin defensa. | h4e1 h4e4
g3
Qxe4 | Ahora también cae el ataque a la torre. | e4h1`,z:'Mejor: jugar c3 y sostener el centro.'},
k:{n:'El alfil que vuelve',a:'e4 e5 Nf3 Nc6 d4 exd4 Bc4 Bc5 c3 dxc3',i:'Las negras comieron otro peón y descuidaron f7.',m:`Bxf7+!! | Entrega el alfil para que el rey quede en la línea de la dama. | f7e8 >d1d5
Kxf7
Qd5+ | Ataca al rey y al alfil de c5 a la vez. | d5f7 d5c5
Kf8
Qxc5+ | Recupera la pieza, y el rey negro ya no puede enrocar. | !f8`,z:'Mejor para las negras: Cf6 en vez de comer en c3.'},
l:[['Variante Clásica','e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6 c3 Nge7','Las negras presionan el caballo de d4.'],['Cuatro Caballos Escocesa','e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nc3 Bb4 Nxc6 bxc6 Bd3','Más tranquila y equilibrada.'],['Gambito Escocés','e4 e5 Nf3 Nc6 d4 exd4 Bc4','No recupera el peón porque prefiere atacar f7.']]},

{id:'cuatro-caballos',t:'w',g:'Con 1.e4',n:'Cuatro Caballos',p:6,e:'Segura',q:1,i:'Todos los caballos fuera antes que nada.',v:'qOgXB6mDPvQ',
r:'Variante Española',m:`e4
e5
Nf3
Nc6
Nc3 | Cuida e4 antes de atacar nada. | c3e4
Nf6 | Los cuatro caballos ya están en juego. | f6e4
Bb5 | Presiona al caballo que cuida e5. | b5c6 c6e5
Bb4 | Copian la idea: presionan al que cuida e4. | b4c3 c3e4
O-O
O-O
d3 | Asegura e4 y abre paso al alfil. | d3e4 /c1g5
d6 | También asegura e5. | d6e5
Bg5 | Ata al caballo delante de la dama: amenaza saltar a d5. | g5f6 ~g5d8 >c3d5`,
o:[['Sacar todo y enrocar antes de atacar.','*g1 *c3 *f3'],['Aprovechar la clavada con otro caballo.','g5f6 >c3d5']],
f:[['Muy segura y buena para empezar.','*g1 *f2 *e4'],['La clavada de g5 molesta mucho.','g5f6 !d8']],
c:[['Es muy simétrica y las negras igualan con facilidad.','!c6 !f6 -b4c3'],['Pueden doblarte los peones de la columna c.','-b4c3 !c3']],
x:{n:'El tenedor del centro',a:'e4 e5 Nf3 Nc6 Nc3 Nf6',i:'Ac4 parece natural, pero permite un golpe.',m:`Bc4?! | Deja el alfil a tiro de un peón. | !c4 !e4
Nxe4! | Dan el caballo un momento, porque ven lo que viene después. | >d7d5
Nxe4
d5 | El peón ataca dos piezas: una de las dos se recupera. | d5c4 d5e4
Bd3
dxe4
Bxe4 | Igualdad, pero las blancas perdieron la iniciativa y su centro. | *d5`,z:'Mejor: Ab5 o d4.'},
k:{n:'El mismo tenedor, a tu favor',a:'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bc5 O-O O-O',i:'El alfil de c5 y el caballo están a tiro de un peón.',m:`Nxe5!! | Da el caballo un momento: sus dos piezas quedarán a tiro de un peón. | >d2d4
Nxe5
d4 | Ataca el alfil y el caballo. | d4c5 d4e5
Bd6
f4 | En vez de tomar el alfil, el centro avanza en fila. | f4e5
Nc6
e5 | Otra vez dos piezas a tiro: recupera una y manda en el centro. | e5d6 e5f6`},
l:[['Cuatro Caballos Escocesa','e4 e5 Nf3 Nc6 Nc3 Nf6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 d5','Abre el centro y da más vida a la partida.'],['Variante Rubinstein','e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Nd4','Las negras dejan e5 para tener piezas activas.'],['Gambito Halloween','e4 e5 Nf3 Nc6 Nc3 Nf6 Nxe5 Nxe5 d4','Da un caballo por el centro. Divertido y arriesgado.']]},

{id:'vienesa',t:'w',g:'Con 1.e4',n:'Apertura Vienesa',p:3,e:'Ataque',q:2,i:'Guarda f4 para atacar con el peón.',v:'OAEK7N7GBX4',
r:'Gambito Vienés, variante Breyer',m:`e4
e5
Nc3 | Cuida e4 y, a diferencia de Cf3, deja libre el peón de f. | c3e4 >f2f4
Nf6 | Ataca e4 a través del centro. | f6e4
f4 | Ataca e5 para abrir la columna f. | f4e5
d5 | La mejor respuesta a un ataque por el lado: golpear el centro. | d5e4
fxe5
Nxe4 | El caballo se instala en el centro y tapa la columna e. | *e4
Nf3 | Evita Dh4+ y prepara el enroque. | f3h4 /d8h4
Be7
d4 | Sostiene e5, que le quita f6 a las negras. | d4e5 e5f6
O-O
Bd3 | Ataca al caballo de e4, la mejor pieza negra. | d3e4`,
o:[['Enrocar y usar la columna f.','>e1g1 *f1'],['Echar o cambiar el caballo de e4.','d3e4 c3e4']],
f:[['El peón de e5 quita la casilla f6.','e5f6 !f6'],['Al principio la dama y el peón de f están libres.','d1h5 >f2f4',3]],
c:[['Mover el peón de f abre caminos hacia tu rey.','!f2 !e1 !g1'],['El caballo negro en e4 molesta.','-e4c3 !e4']],
x:{n:'El sacrificio que no funciona',a:'e4 e5 Nc3 Nf6 Bc4 Nxe4',i:'Dan ganas de sacar al rey con el alfil.',m:`Bxf7+? | Cambia el alfil por un peón y un rey sin enroque, pero nadie más ataca. | f7e8
Kxf7
Nxe4
d5 | Las negras tienen el centro, los dos alfiles y ninguna amenaza encima. | d5e4 *d5 *e5`,z:'Mejor: Dh5, que amenaza mate en f7.'},
k:{n:'El caballo en c7',a:'e4 e5 Nc3 Nf6 f4 exf4 e5 Qe7 Qe2 Ng8 Nf3 d6',i:'La dama negra está frente a la blanca y nadie salió a jugar.',m:`Nd5! | Ataca la dama y mira a c7. | d5e7 d5c7
Qd8
Nxc7+!! | Obliga a la dama a dejar d8, junto a su rey. | c7e8
Qxc7
exd6+ | Jaque de la dama, y el peón ataca a la otra. | e2e8 d6c7
Qe7 | Tapa el jaque, pero queda a tiro del peón. | d6e7
dxe7 | Dama ganada.`,z:'Por eso, ante f4, las negras responden d5.'},
l:[['Variante del Alfil','e4 e5 Nc3 Nf6 Bc4 Nc6 d3','Tranquila, parecida a la Italiana.'],['Frankenstein-Drácula','e4 e5 Nc3 Nf6 Bc4 Nxe4 Qh5 Nd6 Bb3 Nc6 Nb5 g6 Qf3 f5 Qd5 Qe7 Nxc7+ Kd8 Nxa8','Las negras dan una torre por un ataque feroz.'],['Gambito Vienés con Cc6','e4 e5 Nc3 Nc6 f4 exf4 Nf3','Se parece mucho al Gambito de Rey.']]},

{id:'gambito-de-rey',t:'w',g:'Con 1.e4',n:'Gambito de Rey',p:3,e:'Ataque',q:3,i:'Da un peón para abrir la columna f.',v:'fpSd3ifWpN4',
r:'Gambito Kieseritzky',m:`e4
e5
f4 | Ofrece un peón para quitar el de e5 y abrir la columna f. | f4e5
exf4 | Aceptar es lo más crítico: el peón de más hay que ganárselo. | *f4
Nf3 | Evita el jaque en h4 y apoya d4. | f3h4 /d8h4 >d2d4
g5 | Cuida el peón de más y amenaza g4. | g5f4 >g5g4
h4 | Rompe la cadena antes de que se consolide. | h4g5
g4 | Echa al caballo, pero deja débil a f4. | g4f3 !f4
Ne5 | Salta al centro: ataca g4 y f7. | e5g4 e5f7
Nf6 | Cuida g4 y ataca e4. | f6g4 f6e4
Bc4 | Suma otra pieza contra f7. | c4f7 e5f7
d5 | Entrega un peón para cerrar la diagonal. | d5c4
exd5
Bd6 | Cuida f4 y ataca al caballo. | d6e5 ~d6f4
d4 | El alfil de c1 ya mira a f4. | c1f4 d4e5`,
o:[['Recuperar el peón de f4.','c1f4 !f4'],['Atacar f7 antes de que el rey se esconda.','e5f7 c4f7 !f7',11]],
f:[['Partidas abiertas y con ataque inmediato.','e5f7 c1f4'],['El centro queda en manos blancas.','*d4 *e5 *d5']],
c:[['Tu propio rey queda al descubierto.','!e1 !f2 !g1'],['Si el ataque no llega, falta un peón.','!f4']],
x:{n:'El jaque en h4',a:'e4 e5 f4 Bc5',i:'Las negras no aceptan el gambito. ¿Comer en e5?',m:`fxe5?? | Gana un peón, pero abre la diagonal hacia su propio rey. | /d8h4 !e1
Qh4+ | Tapar con g3 no alcanza, porque la dama entra en e4. | h4e1 h4e4
g3
Qxe4+ | Jaque, y la torre de h1 está en la misma línea. | e4e1 e4h1
Qe2
Qxh1 | Torre perdida.`,z:'Mejor: primero Cf3.'},
k:{n:'Castigo a f6',a:'e4 e5 f4 exf4 Nf3 g5 Bc4 f6',i:'Con f6 las negras debilitan todo alrededor del rey.',m:`Nxg5!! | Da el caballo para que la dama entre por h5. | /d1h5 !e8
fxg5
Qh5+ | El peón de f ya no puede tapar, y el rey tiene que salir. | h5e8
Ke7
Qf7+ | Lo empuja hacia el centro. | f7e7
Kd6
Qd5+ | Repite el jaque para cambiar de casilla sin perder tiempo. | d5d6
Ke7
Qe5# | Mate: sus propias piezas le quitan las salidas. | e5e7`,z:'Mejor para las negras: Ag7.'},
l:[['Gambito del Alfil','e4 e5 f4 exf4 Bc4 Qh4+ Kf1','El rey se mueve, pero la dama negra perderá tiempo.'],['Gambito Muzio','e4 e5 f4 exf4 Nf3 g5 Bc4 g4 O-O gxf3 Qxf3','Da el caballo por un ataque enorme.'],['Contragambito Falkbeer','e4 e5 f4 d5 exd5 e4','Las negras responden con otro gambito.'],['Rehusado, variante Clásica','e4 e5 f4 Bc5 Nf3 d6','Las negras no aceptan y miran a g1.']]},

{id:'gambito-danes',t:'w',g:'Con 1.e4',n:'Gambito Danés',p:5,e:'Ataque',q:2,i:'Dos peones a cambio de dos alfiles furiosos.',v:'66G1V99QNNE',
r:'Defensa Schlechter',m:`e4
e5
d4 | Abre el centro enseguida. | d4e5
exd4
c3 | Ofrece otro peón para sacar las piezas más rápido. | c3d4
dxc3
Bc4 | Y uno más: el alfil sale y mira f7. | c4f7
cxb2
Bxb2 | Dos peones menos, pero los dos alfiles apuntan al rey negro. | c4f7 ~b2h8
d5 | Las negras devuelven un peón para poder respirar. | d5c4 /c8h3
Bxd5
Nf6 | Ataca al alfil y saca una pieza. | f6d5
Bxf7+ | Aparta al rey para dejar sola a la dama. | f7e8 d1d8
Kxf7
Qxd8 | La gana, pero solo por un momento.
Bb4+ | Jaque, y descubre la torre contra la dama. | b4e1 h8d8
Qd2 | La mejor forma de devolverla. | b4d2
Bxd2+
Nxd2 | Igualdad: quedó un final parejo.`,
o:[['Entregar peones para abrir dos diagonales.','c4f7 b2g7',9],['Sacar todo y enrocar mientras el rival come.','>g1f3 >b1c3 b2g7',9]],
f:[['Las negras no han sacado ninguna pieza.','!b8 !g8 !f8 !c8',9],['Es fácil de recordar y sorprende.','c4f7 b2g7',9]],
c:[['Son dos peones menos, así que hay que atacar.','!c2 !a2',9],['Con d5 las negras se liberan.','-d7d5 !c4',9]],
x:{n:'Olvidar el alfil',a:'e4 e5 d4 exd4 c3 dxc3 Bc4 cxb2 Bxb2 d5',i:'El peón de d5 ataca el alfil.',m:`e5?? | Avanzar deja el alfil perdido. | d5c4
dxc4 | Y además abre la columna: se cambian las damas y no hay ataque. | d8d1
Qxd8+
Kxd8 | Las negras quedan con una pieza y un peón de más.`,z:'Mejor: comer en d5 con el alfil.'},
k:{n:'La dama golosa',a:'e4 e5 d4 exd4 c3 dxc3 Bc4 cxb2 Bxb2 Qg5 Nf3 Qxg2',i:'La dama negra salió sola a comer.',m:`Rg1 | Gana un tiempo contra la dama. | g1g2
Qh3
Bxf7+!! | Atrae al rey a una casilla que el caballo puede atacar. | f3g5 !f7
Kxf7
Ng5+ | Rey y dama a la vez. | g5f7 g5h3
Ke8
Nxh3 | Dama ganada.`},
l:[['Rehusado, defensa Sörensen','e4 e5 d4 exd4 c3 d5 exd5 Qxd5 cxd4','Las negras no aceptan y sacan la dama.'],['Apertura del Centro','e4 e5 d4 exd4 Qxd4 Nc6 Qe3','Recupera el peón con la dama, sin gambito.'],['Gambito Göring','e4 e5 Nf3 Nc6 d4 exd4 c3 dxc3 Nxc3','El mismo gambito con un solo peón.']]},

{id:'gambito-de-dama',t:'w',g:'Con 1.d4',n:'Gambito de Dama',p:3,e:'Clásica',q:2,i:'Ofrece el peón de c para quedarse con el centro.',v:'hq0lQiwCNTs',
r:'Defensa Tartakower',m:`d4 | Ocupa el centro con un peón que la dama ya cuida. | d1d4 *d4 *e5
d5 | Impide que las blancas jueguen e4. | d5e4
c4 | Ataca d5 desde el lado: si toman, las blancas podrán jugar e4. | c4d5 >e2e4
e6 | Sostiene d5, aunque encierra al alfil de c8. | e6d5 !c8
Nc3 | Segundo atacante de d5. | c3d5 c4d5
Nf6 | Segundo defensor de d5. | f6d5
Bg5 | Ata al caballo que cuida d5. | g5f6 ~g5d8
Be7 | Lo libera: si toman en f6, ya hay otra pieza para recuperar. | e7f6
e3 | Le abre paso al alfil de f1. | f1c4
O-O
Nf3
h6 | Pregunta al alfil y le da aire al rey. | h6g5 *h7
Bh4
b6 | El alfil encerrado saldrá por b7. | >c8b7`,
o:[['Cambiar en d5 y quedarse con más centro.','c4d5 c3d5'],['Poner una torre en la columna c.','>a1c1 *c1']],
f:[['Más espacio con muy poco riesgo.','*c4 *d4'],['Casi siempre recupera el peón, así que no es un gambito de verdad.','*c4',3]],
c:[['Las negras son muy sólidas.','-e6d5 -f6d5'],['El punto b2 queda sin alfil.','!b2']],
x:{n:'La clavada que no era',a:'d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 cxd5 exd5',i:'El caballo de f6 parece clavado. ¿Comer en d5?',m:`Nxd5?? | El caballo de f6 parece atado, así que d5 parece gratis. | ~g5d8
Nxd5! | Se mueve igual: después hay un jaque que recupera la dama. | /f8b4
Bxd8
Bb4+ | La única defensa es poner la dama en medio. | b4e1 >d1d2
Qd2
Bxd2+
Kxd2
Kxd8 | Las negras tienen una pieza de más.`,z:'Mejor: e3. Se llama la trampa del Elefante.'},
k:{n:'Peón servido',a:'d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Bf5',i:'El alfil negro salió pronto y d5 quedó flojo.',m:`Bxf6! | Quita al caballo que cuidaba d5. | c3d5
Qxf6
Nxd5 | Gana el peón y ataca la dama y c7. | d5f6 d5c7
Qd8
Nc3 | Vuelve a casa con el peón en el bolsillo.`},
l:[['Variante del Cambio','d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Be7 e3 c6 Bd3 O-O Qc2','Aclara el centro y ataca en el flanco de dama.'],['Contragambito Albin','d4 d5 c4 e5 dxe5 d4','Las negras dan un peón por espacio.'],['Variante Vienesa','d4 d5 c4 e6 Nf3 Nf6 Nc3 dxc4 e4 Bb4 Bg5','Es aguda, porque todos los peones centrales chocan.']]},

{id:'londres',t:'w',g:'Con 1.d4',n:'Sistema Londres',p:3,e:'Sistema',q:1,i:'El mismo esquema contra casi todo.',v:'lvf0HZHf8wk',
r:'Londres con c5',m:`d4
d5
Bf4 | Sale antes de que e3 le cierre el paso. | *f4 !e3
Nf6
e3 | Refuerza d4. | e3d4
c5 | Golpea el centro por el lado. | c5d4
c3 | Arma la pirámide: si cambian en d4, otro peón ocupará su lugar. | c3d4 e3d4
Nc6
Nd2 | Va a d2 y no a c3 para dejar pasar al peón de c. | !c3
e6
Ngf3 | Mira e5, la casilla que las blancas quieren ocupar. | f3e5 f4e5
Bd6 | Quiere cambiar al mejor alfil blanco. | d6f4
Bg3 | Si cambian aquí, se abre la columna h para la torre. | h2g3 !h7
O-O
Bd3 | Apunta a h7, junto al rey. | d3h7`,
o:[['Instalar un caballo en e5.','>f3e5 *e5'],['Atacar h7 con alfil y dama.','d3h7 !h7']],
f:[['Se juega casi igual siempre.','*c3 *d4 *e3 *g3'],['El alfil sale antes de que e3 lo encierre.','>c1f4',3]],
c:[['El peón de b2 queda sin defensa.','-d8b6 !b2'],['Presiona menos que otras aperturas.','-c5d4']],
x:{n:'La dama sale muy pronto',a:'d4 Nf6 Bf4 c5 e3 cxd4',i:'Hay que recuperar el peón. ¿Con qué pieza?',m:`Qxd4? | Recupera el peón, pero la dama queda expuesta. | !d4
Nc6 | Saca una pieza ganando tiempo. | c6d4
Qd1
e5 | Y otra vez, ahora contra el alfil. | e5f4 !f4`,z:'Mejor: comer con el peón de e3.'},
k:{n:'El salto a c7',a:'d4 d5 Bf4 c5 e3 Qb6 Nc3 Qxb2',i:'La dama negra comió en b2.',m:`Nxd5! | Deja b2 porque c7 vale más. | d5c7 f4c7
Nf6
Rb1 | Primero aleja a la dama. | b1b2
Qxa2
Nc7+ | Rey y torre a la vez. | c7e8 c7a8
Kd8
Nxa8 | Torre ganada.`},
l:[['Londres contra la India de Rey','d4 Nf6 Bf4 g6 e3 Bg7 Nf3 O-O Be2 d6 h3','Contra el esquema de India de Rey.'],['Sistema Rapport-Jobava','d4 d5 Nc3 Nf6 Bf4','Con el caballo en c3, más agresivo.'],['Londres Acelerado contra Db6','d4 d5 Bf4 c5 e3 Nc6 c3 Qb6 Qb3','La forma segura de cuidar b2.']]},

{id:'catalana',t:'w',g:'Con 1.d4',n:'Apertura Catalana',p:5,e:'Posicional',q:3,i:'Un alfil en g2 que manda en toda la diagonal.',v:'Ge6ji3GCYSc',
r:'Catalana Abierta, línea clásica',m:`d4
Nf6
c4
e6
g3 | El alfil irá a g2, a presionar el centro desde lejos. | >f1g2
d5
Bg2 | Mira d5, y más allá, b7 y a8. | g2d5 ~g2b7
Be7
Nf3
O-O
O-O
dxc4 | Aceptan el peón, pero le abren la diagonal al alfil. | ~g2b7 !c4
Qc2 | Va a recuperarlo sin prisa. | c2c4
a6 | Prepara b5 para cuidar c4 o ganar tiempo. | >b7b5
Qxc4
b5 | Ataca la dama y despeja b7. | b5c4 >c8b7
Qc2
Bb7 | Oponen su alfil: era la mejor pieza blanca. | b7f3 ~b7g2`,
o:[['Abrir la diagonal del alfil.','>f3e5 ~g2b7'],['Presionar la columna c.','c2c7 !c7']],
f:[['El rey blanco está muy seguro.','*g1 *g2'],['La presión dura hasta el final de la partida.','c2c7']],
c:[['El peón de c4 queda en el aire un rato.','!c4 -d5c4',11],['Exige paciencia porque no hay ataque rápido.','']],
x:{n:'Comer y quedar clavado',a:'d4 Nf6 c4 e6 g3 c5 Nf3 cxd4 Nxd4 d5 Bg2 e5 Nf3 d4',i:'El peón de e5 está suelto.',m:`Nxe5?? | Toma un peón y no ve el jaque que viene. | /d8a5
Qa5+ | Ataca al rey y al caballo a la vez. | a5e1 a5e5
b4
Bxb4+
Nd2
Qxe5 | Caballo perdido.`,z:'Mejor: enrocar.'},
k:{n:'La diagonal abierta',a:'d4 Nf6 c4 e6 g3 d5 Bg2 dxc4 Nf3 b5 a4 c6 axb5 cxb5',i:'Las negras quieren quedarse con el peón de c4.',m:`Ne5!! | Al apartarse, el alfil mira a la torre de a8. | g2a8 !a8
Nd5 | Hay que tapar la diagonal. | *d5
Nc3 | Otra pieza contra d5 y b5: no se pueden cuidar los dos. | c3d5 c3b5`,z:'Las blancas recuperan el peón y quedan mejor.'},
l:[['Catalana Cerrada','d4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O c6 Qc2 Nbd7','Las negras sostienen d5 y esperan.'],['Catalana con Ab4+','d4 Nf6 c4 e6 g3 Bb4+ Bd2 Be7 Bg2 d5','El jaque descoloca el alfil blanco.'],['Catalana Abierta con a4','d4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O dxc4 Qc2 a6 a4','Impide b5 antes de recuperar el peón.']]},

{id:'inglesa',t:'w',g:'Otras primeras jugadas',n:'Apertura Inglesa',p:1,e:'Flexible',q:2,i:'Controla d5 desde el lado, sin mostrar el plan.',v:'it1PtOlqlEw',
r:'Cuatro Caballos con fianchetto',m:`c4 | Controla d5 sin poner un peón en el centro. | c4d5
e5 | Las negras sí lo ocupan. | *e5
Nc3 | Refuerza d5. | c3d5
Nf6 | Pelea por la misma casilla. | f6d5
Nf3 | Ataca e5. | f3e5
Nc6
g3 | El alfil irá a g2, a mirar d5. | >f1g2 *d5
d5 | Las negras abren el centro antes de que el alfil llegue. | d5c4
cxd5
Nxd5
Bg2 | Ataca d5 a lo largo de toda la diagonal. | ~g2d5
Nb6 | Sale de la diagonal antes de que lo ataquen dos piezas. | !d5
O-O
Be7
d3
O-O | Es una Siciliana con los colores cambiados, y las blancas van una jugada adelante.`,
o:[['Dominar la gran diagonal.','>f3d2 ~g2b7'],['Avanzar en el flanco de dama.','>a2a3 >b2b4 >a1b1']],
f:[['Muy flexible, puede pasar a otras aperturas.','c4d5',1],['El alfil de g2 defiende y ataca.','*g1 *g2']],
c:[['Cede el centro al principio.','!d4 -c6d4 -e5d4'],['Hay que conocer muchos esquemas.','']],
x:{n:'El caballo sin casa',a:'c4 e5 Nf3 e4',i:'El peón ataca el caballo. ¿Adónde va?',m:`Ne5?? | Se mete en territorio rival, sin vuelta atrás. | !e5
d6 | Lo ataca, y ninguna casilla es segura. | d6e5
Qa4+
c6 | Tapa el jaque, y el caballo sigue atacado. | d6e5 !e5`,z:'Mejor: Cd4.'},
k:{n:'El golpe en e5',a:'c4 e5 Nc3 Nf6 Nf3 Nc6 g3 d5 cxd5 Nxd5 Bg2 Be7',i:'El caballo de d5 y el de c6 están en la mira del alfil.',m:`Nxe5!! | Da el caballo un momento: d5 quedará sin otro defensor que la dama. | g2d5 e5c6
Nxc3
Bxc6+ | Jaque antes de recuperar: así no pierde tiempo. | c6e8
bxc6
dxc3 | Un peón de más, y los peones negros quedaron rotos. | !c6 !c7`,z:'Si comen el caballo de e5, el alfil toma en d5.'},
l:[['Inglesa simétrica','c4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7','Los dos hacen lo mismo.'],['Sistema Botvinnik','c4 e5 Nc3 Nc6 g3 g6 Bg2 Bg7 e4 d6 Nge2','Un bloque de peones en c4 y e4.'],['Cuatro Caballos con Ab4','c4 e5 Nc3 Nf6 Nf3 Nc6 g3 Bb4','Las negras presionan el caballo de c3.']]},

{id:'reti',t:'w',g:'Otras primeras jugadas',n:'Apertura Réti',p:3,e:'Flexible',q:3,i:'Ataca el centro desde lejos con las piezas.',v:'Uk8gmgsytlc',
r:'Neocatalana rehusada',m:`Nf3 | Impide e5 y no muestra todavía su plan. | f3e5 f3d4
d5 | Ocupan el centro. | *d5
c4 | Golpea d5 desde el lado. | c4d5
e6 | Lo sostiene. | e6d5
g3
Nf6
Bg2 | Primer alfil en una diagonal larga, contra d5. | ~g2d5
Be7
O-O
O-O
b3 | Prepara el segundo, en la otra diagonal larga. | >c1b2
c5 | Las negras toman espacio. | c5d4
Bb2 | Los dos alfiles cruzan el centro sin haberlo ocupado. | b2f6 ~g2d5
Nc6
e3`,
o:[['Controlar el centro con los dos alfiles.','b2f6 c4d5 *d4 *e5'],['Romper con d4 cuando convenga.','>d2d4']],
f:[['El rey se pone a salvo muy pronto.','*g1 *g2'],['Puede pasar a la Catalana o a la Inglesa.','*c4 *g2']],
c:[['Las negras pueden ganar espacio con d4.','-d5d4 !d4'],['El juego es lento.','']],
x:{n:'Contar mal',a:'Nf3 d5 c4 d4 g3 Nc6 Bg2 e5',i:'Parece que un jaque en a4 recupera la pieza.',m:`Nxe5?? | Cuenta con un jaque en a4 para recuperar la pieza. | /d1a4
Nxe5
Qa4+ | Ataca al rey, pero no al caballo de e5. | a4e8
Bd7 | Tapa el jaque atacando la dama: no hay tiempo de recuperar nada. | d7a4`,z:'Mejor: d3 y enrocar.'},
k:{n:'El caballo se aparta',a:'Nf3 d5 c4 dxc4 e3 b5 a4 c6 axb5 cxb5',i:'Las negras se aferran al peón de c4.',m:`Nd4! | Ataca b5 y abre la diagonal de la dama. | d4b5 >d1f3 !a8
a6
Qf3 | La torre de a8 no tiene quién la cuide. | f3a8
Ra7
Nxb5 | Recupera el peón y vuelve a molestar a la torre. | b5a7`},
l:[['Variante del Avance','Nf3 d5 c4 d4 g3 Nc6 Bg2 e5 d3','Una Benoni con los colores cambiados.'],['Ataque Indio de Rey','Nf3 d5 g3 Nf6 Bg2 e6 O-O Be7 d3 O-O Nbd2','El rey enroca primero y luego llega e4.'],['Réti aceptada','Nf3 d5 c4 dxc4 e3 Nf6 Bxc4 e6','Se recupera el peón sin problemas.']]},

{id:'siciliana',t:'b',g:'Contra 1.e4',n:'Defensa Siciliana',p:2,e:'Combativa',q:3,i:'Lucha por d4 desde el lado y evita la simetría.',v:'KlsHegOIeTI',
r:'Najdorf, Ataque Inglés',m:`e4
c5 | Pelea por d4 con un peón del lado, no del centro. | c5d4
Nf3
d6 | Impide e5 y abre paso al alfil de c8. | d6e5 /c8g4
d4
cxd4 | Cambia un peón del lado por uno del centro. | *d7 *e7
Nxd4
Nf6 | Ataca e4 para que el caballo tape al peón de c. | f6e4 >b1c3
Nc3
a6 | La Najdorf: nada podrá saltar a b5, y prepara b5. | a6b5
Be3 | Prepara Dd2 y el enroque largo. | >d1d2 >e1c1
e5 | Gana espacio y echa al caballo, a cambio de dejar d5 débil. | e5d4 !d5
Nb3
Be6 | Por eso el alfil vigila d5. | e6d5 e6c4`,
o:[['Presionar por la columna c.','>b8d7 *c8'],['Avanzar peones en el flanco de dama.','>b7b5b4']],
f:[['Dos peones centrales contra uno.','*d6 *e5 !e4'],['La columna c queda abierta para la torre.','*c8 *c7']],
c:[['La casilla d5 puede ser un hueco.','-c3d5 !d5'],['Las blancas atacan rápido a tu rey.','->f2f3 ->g2g4 !g8']],
x:{n:'Salto antes de tiempo',a:'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3',i:'En el Dragón tienta atacar el alfil de e3.',m:`Ng4?? | Ataca el alfil, pero el rey todavía está en el centro. | g4e3 !e8
Bb5+ | Obliga a tapar con el alfil que cuidaba al caballo. | b5e8 >c8d7
Bd7
Qxg4 | El alfil de d7 está clavado: no puede recuperar. | b5d7 !d7`,z:'Mejor: Ag7 y enrocar.'},
k:{n:'La trampa siberiana',a:'e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 e6 Bc4 Qc7 O-O Nf6 Qe2 Ng4',i:'La dama negra apunta a h2. Las blancas echan al caballo.',m:`h3?? | Echa al caballo, que es justo lo que las negras esperaban. | h3g4
Nd4!! | Ataca la dama y al caballo que cuida h2. | d4e2 d4f3 c7h2
Nxd4
Qh2# | Sin el caballo de f3, nadie cuidaba h2. | h2g1 *f3`,z:'Mejor para las blancas: Cb5.'},
l:[['Variante Dragón','e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7','El alfil de g7 domina la gran diagonal.'],['Variante Sveshnikov','e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6','Cede d5 a cambio de mucha actividad.'],['Variante Scheveningen','e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 e6','Un centro pequeño y flexible.'],['Variante Alapin','e4 c5 c3','Las blancas quieren d4 con dos peones.'],['Siciliana Cerrada','e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 d6','Sin abrir el centro.']]},

{id:'francesa',t:'b',g:'Contra 1.e4',n:'Defensa Francesa',p:2,e:'Sólida',q:2,i:'Aguanta el centro blanco y luego lo derriba.',v:'qlfKMMCceKM',
r:'Variante Winawer',m:`e4
e6 | Prepara d5 con apoyo. El precio: encierra al alfil de c8. | >d7d5 !c8
d4
d5 | Ataca e4. | d5e4
Nc3 | Lo cuida sin cerrar el juego. | c3e4
Bb4 | Ata al caballo que cuida e4. | b4c3 ~b4e1
e5 | Gana espacio y le quita f6 al caballo negro. | e5f6
c5 | Golpea la base: d4 es lo que sostiene a e5. | c5d4 !d4
a3 | Obliga al alfil a decidir. | a3b4
Bxc3+ | Da el alfil para estropear los peones blancos. | c3e1
bxc3 | A cambio, las casillas oscuras negras quedan sin su alfil. | !d6 !g7
Ne7 | Va a e7 porque f6 está cubierta. Luego irá a f5. | e5f6 >e7f5`,
o:[['Atacar d4, la base de la cadena.','c5d4 >b8c6 !d4'],['Abrir el juego en el flanco de dama.','>d8a5 !c3 !a3'],['Romper también con f6.','>f7f6 !e5']],
f:[['Un centro de roca.','*d5 *e6'],['El plan está claro, todo contra d4.','c5d4 !d4']],
c:[['El alfil de c8 queda encerrado.','!c8 !e6'],['Menos espacio para tu rey.','-d1g4 !g7']],
x:{n:'El peón de d4 con sorpresa',a:'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Bd3 cxd4 cxd4',i:'Hay dos atacantes sobre d4 y un defensor. ¿Comer?',m:`Nxd4?? | Cuenta atacantes, pero no mira los jaques. | !e8
Nxd4
Qxd4
Bb5+ | Jaque, y descubre a la dama contra la otra. | b5e8 d1d4
Bd7
Qxd4 | Dama perdida por no preguntar qué jaque había.`,z:'Mejor: primero Ad7, y entonces d4 sí cae.'},
k:{n:'La dama entra en b2',a:'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Be2 cxd4 cxd4 Nh6',i:'Las blancas quieren doblar tus peones.',m:`Bxh6 | Dobla los peones, pero el alfil deja solo a b2. | b6b2
Qxb2!! | No toma la pieza: ataca algo que vale más. | b2a1
Be3? | Salva el alfil, y la torre se queda sin salida. | !a1
Qxa1 | …y pierde la torre.`,z:'Mejor para las blancas: Cbd2 y devolver el alfil.'},
l:[['Variante del Avance','e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6','Todo gira alrededor de d4.'],['Variante Tarrasch','e4 e6 d4 d5 Nd2 Nf6 e5 Nfd7','El caballo en d2 evita la clavada.'],['Variante Clásica','e4 e6 d4 d5 Nc3 Nf6 Bg5 Be7','Las negras deshacen la clavada.'],['Variante del Cambio','e4 e6 d4 d5 exd5 exd5','Es simétrica y el alfil de c8 queda libre.']]},

{id:'caro-kann',t:'b',g:'Contra 1.e4',n:'Defensa Caro-Kann',p:2,e:'Sólida',q:1,i:'Como la Francesa, pero sin encerrar el alfil.',v:'C0Voll2z-tM',
r:'Avance, Botvinnik-Carls',m:`e4
c6 | Prepara d5: si las blancas cambian ahí, otro peón ocupará su lugar en el centro. | >d7d5
d4
d5 | Ataca e4 y obliga a decidir: avanzar, cambiar o defender. | d5e4
e5 | Avanza para ganar espacio y quitarle f6 al caballo. | -e5d6 -e5f6
c5 | Gasta otra jugada con el mismo peón porque d4 es lo que sostiene a e5. | c5d4 !d4
Nf3 | Defiende d4 y e5 a la vez. | -f3d4 -f3e5
Bg4 | Ata a ese defensor. Y sale ahora, antes de que e6 le cierre el paso. | ~g4d1 !f3 *e6
dxc5 | Gana un peón, pero e5 se queda sin el apoyo de d4. | !e5
Nc6 | No corre a recuperar c5: ataca e5, que ahora es el punto débil. | c6e5
c3 | Prepara b4 para quedarse con el peón de c5. | -b2b4
e6 | Abre el alfil que ataca c5. Ya no encierra al otro, que está fuera. | f8c5
Be3 | Defiende c5: quiere conservar el peón de más. | -e3c5
a6 | Tomar ya en e5 falla: Da4+, y tapar con la dama pierde por Ab5. Con a6 esa casilla queda cuidada. | a6b5 c6e5 *a4
Nbd2 | Apoya al caballo de f3, que estaba atado. | -d2f3
Nxe5 | Ahora sí: recupera el peón y queda con dos peones en el centro. | *e5`,
o:[['Golpear el centro ya en la tercera jugada.','c5d4 !d4',6],['Clavar el caballo que cuida el centro.','~g4d1 !f3',8],['Recuperar los peones de e5 y c5.','f8c5 *e5 !c5']],
f:[['El alfil sale antes de cerrar con e6.','g4f3 *g4 *e6',8],['Tienes dos peones en el centro; las blancas, ninguno.','e6d5 *d5 *e6']],
c:[['El peón de c gasta dos jugadas para llegar a c5.','>c7c6c5',6],['Las blancas pueden avanzar en el lado de la dama.','-b2b4'],['El rey sigue en el centro, cuidado con Da4+.','-d1a4 !e8']],
x:{n:'Tomar en e5 antes de tiempo',a:'e4 c6 d4 d5 e5 c5 Nf3 Bg4 dxc5 Nc6 c3 e6 Be3',i:'El peón de e5 parece libre. ¿Lo tomas ya?',m:`Nxe5?? | Todavía no: b5 está sin cuidar. | !b5
Qa4+! | Jaque y ataque al alfil. Si tapan con Dd7, Ab5 gana la dama. | -a4e8 -a4g4
Nc6 | Tapa el jaque, pero deja solo al alfil. | !g4
Qxg4 | Las blancas se llevan el alfil. | !g4`,z:'Mejor: primero a6. Así, tras Da4+, puedes tapar con Dd7.'},
k:{n:'Doble ataque con d4',a:'e4 c6 d4 d5 e5 c5 Nf3 Bg4 dxc5 Nc6 Be3 e6',i:'Las blancas quieren sacar el otro caballo.',m:`Nc3? | Parece natural, pero deja dos piezas al alcance del mismo peón. | !c3 !e3
d4! | Ataca caballo y alfil a la vez: solo una podrá salvarse. | d4c3 d4e3
Nxd4? | Si toman, el caballo deja de tapar a su dama. | !d1
Bxd1 | Por eso estaba atado: cae la dama. | *d1
Rxd1`,z:'Aunque no lo tomen, las blancas pierden una pieza.'},
l:[['Avance, variante Short','e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 Nd7 O-O Ne7 Nbd2 h6 Nb3 g5','Gana espacio y prepara Cg6 contra e5.',{6:'Es la más jugada. El alfil sale antes de cerrar con e6. | f5c2 *e6',8:'Ahora sí, con el alfil ya fuera. | e6d5',10:'Mira a e5 y apoya el golpe c5. | d7e5 d7c5',12:'Deja libre el camino a g6. | >e7g6',14:'Le abre una casa al alfil en h7. | *h7',15:'Las blancas frenan c5. | -b3c5'}],['Avance Short con c5','e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5 Be3 cxd4 Nxd4 Ne7','Golpea el centro enseguida.'],['Avance, variante Tal: trampa','e4 c6 d4 d5 e5 Bf5 h4 e6 g4 Be4 f3 Bg6 h5','¡Cuidado! Con e6 el alfil queda atrapado. Mejor es h5.'],['Variante Clásica','e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 h4 h6 Nf3 Nd7','El alfil sale con ganancia de tiempo y se guarda en h7.'],['Variante del Cambio','e4 c6 d4 d5 exd5 cxd5 Bd3 Nc6 c3 Nf6','Juego simple y parejo.'],['Ataque Panov','e4 c6 d4 d5 exd5 cxd5 c4 Nf6 Nc3','Las blancas buscan piezas activas.'],['Variante Fantasía: truco','e4 c6 d4 d5 f3 dxe4 fxe4 e5 dxe5 Qh4+ g3 Qxe4+ Qe2 Qxh1','Si toman en e5, la dama entra con jaque y gana la torre.'],['Variante Karpov: trampa de mate','e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nd7 Qe2 Ngf6 Nd6#','¡Cuidado! El peón de e7 está clavado y es mate.']]},

{id:'escandinava',t:'b',g:'Contra 1.e4',n:'Defensa Escandinava',p:2,e:'Directa',q:1,i:'Ataca e4 en la primera jugada.',v:'U6ykjD2-g5E',
r:'Variante Mieses',m:`e4
d5 | Golpea e4 de inmediato. | d5e4
exd5
Qxd5 | Recupera el peón, aunque la dama sale temprano. | !d5
Nc3 | Las blancas ganan un tiempo. | c3d5
Qa5 | Se queda activa: mira al caballo y no estorba a sus piezas. | a5c3
d4
Nf6 | Controla e4 y d5. | f6e4 f6d5
Nf3
c6 | Le deja una retirada a la dama y cuida d5. | >a5c7 c6d5
Bc4
Bf5 | Sale antes de que e6 lo encierre. | f5c2 *e6
Bd2 | Se pone detrás del caballo: amenaza moverlo y atacar la dama. | ~d2a5
e6 | Estructura firme, y el alfil ya está fuera. | c6d5 e6d5`,
o:[['Montar la barrera c6 y e6.','*c6 *e6 e6d5'],['Sacar las piezas sin complicarse.','>b8d7 >f8e7 *g8']],
f:[['Pocas líneas que memorizar.','d5e4',2],['El alfil de c8 sale con facilidad.','>c8f5',12]],
c:[['La dama sale pronto y pierde un tiempo.','-c3d5 !d5',5],['Cuidado con los descubiertos sobre la dama.','->c3d5 !a5']],
x:{n:'La dama en c6',a:'e4 d5 exd5 Qxd5 Nc3',i:'La dama tiene que irse. ¿A c6?',m:`Qc6?? | Queda delante de su rey, en la misma diagonal. | !c6 !e8
Bb5! | La clava: si se aparta, el rey queda en jaque. | b5c6 ~b5e8
Qxb5
Nxb5 | Dama por alfil.`,z:'Mejor: Da5, Dd6 o Dd8.'},
k:{n:'El tenedor en c2',a:'e4 d5 exd5 Nf6 d4 Nxd5 c4 Nb4 Qa4+ N8c6',i:'El caballo de c6 tapa el jaque y parece clavado.',m:`d5? | Atacan al caballo que creen clavado. | d5c6
b5!! | Entrega un peón para que la dama deje de cuidar c2. | b5a4 !c2
Qxb5
Nc2+ | Rey y torre a la vez. | c2e1 c2a1
Kd1
Nxa1 | Torre ganada.`,z:'Mejor para las blancas: a3.'},
l:[['Defensa Gubinsky-Melts (Dd6)','e4 d5 exd5 Qxd5 Nc3 Qd6 d4 Nf6','La dama se queda más cerca del centro.'],['Variante Valenciana (Dd8)','e4 d5 exd5 Qxd5 Nc3 Qd8','La retirada más prudente.'],['Escandinava Moderna, Marshall','e4 d5 exd5 Nf6 d4 Nxd5','Recupera el peón con el caballo.'],['Gambito Islandés','e4 d5 exd5 Nf6 c4 e6','Da un peón por rapidez.']]},

{id:'petrov',t:'b',g:'Contra 1.e4',n:'Defensa Petrov',p:4,e:'Sólida',q:2,i:'No defiende e5 y ataca e4.',v:'q90ZvU_JeOw',
r:'Ataque Clásico, Mason-Showalter',m:`e4
e5
Nf3
Nf6 | En vez de cuidar e5, ataca e4. | f6e4
Nxe5 | Toman primero, pero ese caballo tendrá que irse. | !e5
d6 | Antes de tomar en e4 hay que echarlo; si no, la columna e castiga. | d6e5
Nf3
Nxe4 | Ahora sí recupera el peón sin peligro. | *e4
d4
d5 | Sostiene al caballo del centro. | d5e4
Bd3 | Lo ataca. | d3e4
Nc6 | Saca una pieza y mira d4. | c6d4
O-O
Be7 | Tapa la columna e antes de enrocar. | >e8g8 *e7`,
o:[['Mantener el caballo en e4.','d5e4 >f7f5'],['Sacar todo y presionar d4.','c6d4 >c8g4']],
f:[['Muy difícil de atacar.','*d5 *e4'],['Las piezas tienen buenas casillas.','c6d4 >e8g8']],
c:[['Las blancas pueden echar al caballo con c4 y Te1.','->f1e1 ->c2c4 !e4'],['Suele llevar a partidas parejas.','']],
x:{n:'Copiar demasiado',a:'e4 e5 Nf3 Nf6 Nxe5 Nxe4 Qe2',i:'La dama ataca el caballo de e4.',m:`Nf6?? | El caballo huye y deja la columna abierta. | ~e2e8
Nc6+ | Jaque de la dama, y el caballo ataca a la otra. | e2e8 c6d8`,z:'Mejor: en la tercera jugada, d6 antes de comer en e4.'},
k:{n:'El Gambito Stafford',a:'e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 d3 Bc5',i:'Las negras dieron un peón. Las blancas clavan el caballo.',m:`Bg5?? | Clava al caballo, o eso parece. | g5f6 ~g5d8
Nxe4!! | Deja la dama: f2 vale más. | e4f2 c5f2
Bxd8
Bxf2+ | El rey solo tiene una casilla. | f2e1 >e1e2
Ke2
Bg4# | Tres piezas pequeñas cubren todas las salidas. | g4e2`,z:'Mejor para las blancas: Ae2. Es un truco, no una defensa segura.'},
l:[['Ataque Clásico, Marshall','e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Bd6 O-O O-O c4 c6','Los dos alfiles apuntan al rey contrario.'],['Ataque Nimzowitsch','e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Nc3 Nxc3 dxc3','Las blancas enrocan largo y atacan.'],['Ataque Steinitz','e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 d5 Nxe5','Abre el centro en la tercera jugada.']]},

{id:'philidor',t:'b',g:'Contra 1.e4',n:'Defensa Philidor',p:4,e:'Resistente',q:1,i:'Sostiene e5 con un peón y espera.',v:'oXV1tlniiYA',
r:'Variante del León',m:`e4
e5
Nf3
d6 | Cuida e5 con el peón: es sólido, pero encierra al alfil de f8. | d6e5 !f8
d4
Nf6 | Contesta atacando e4. | f6e4
Nc3
Nbd7 | Refuerza e5 para no tener que cambiar en d4. | d7e5 d6e5
Bc4
Be7 | Prepara el enroque: f7 es el punto débil. | !f7 >e8g8
O-O
O-O | Una muralla: las negras esperan el momento de avanzar c6 y b5. | >c7c6 >b7b5`,
o:[['Sostener e5 y ganar espacio con c6 y b5.','>c7c6 >b7b5'],['Abrir el juego cuando esté todo listo.','e5d4 *e8']],
f:[['Pocas teorías, ideas simples.','*e5 *d6'],['Un centro firme.','d7e5 d6e5']],
c:[['Las piezas quedan algo apretadas.','!c8 !e7'],['f7 necesita atención.','-c4f7 !f7']],
x:{n:'El caballo equivocado',a:'e4 e5 Nf3 d6 d4 Nd7 Bc4',i:'Hay que tener cuidado con f7.',m:`Ngf6? | Es natural, pero deja débiles e5 y f7 a la vez. | !e5 !f7
dxe5
Nxe5
Nxe5
dxe5
Bxf7+ | Aparta al rey de su dama. | f7e8 d1d8
Kxf7
Qxd8 | Se pierde la dama; un jaque en b4 solo recupera parte. | /f8b4`,z:'Mejor: c6, o jugar Cf6 en la jugada anterior.'},
k:{n:'El ataque que se da la vuelta',a:'e4 e5 Nf3 d6 d4 Nf6 Nc3 Nbd7 Bc4 Be7 Bxf7+ Kxf7 Ng5+ Kg8 Ne6 Qe8 Nxc7',i:'Las blancas dieron un alfil y ahora atacan dama y torre.',m:`Qg6!! | Deja la torre y va por el rey, que tiene pocas defensas. | g6g2
Nxa8
Qxg2 | Ataca la otra torre. | g2h1
Rf1
exd4 | Abre el centro: ahora el rey sin casa es el blanco. | d4c3 !e1`},
l:[['Variante del Cambio','e4 e5 Nf3 d6 d4 exd4 Nxd4 Nf6 Nc3 Be7','Cede el centro y juega contra e4.'],['Variante Larsen','e4 e5 Nf3 d6 d4 exd4 Nxd4 g6','El alfil va a g7.'],['Contraataque Philidor','e4 e5 Nf3 d6 d4 f5','Muy arriesgado, porque ataca todo el centro.']]},

{id:'dos-caballos',t:'b',g:'Contra 1.e4',n:'Defensa de los Dos Caballos',p:6,e:'Combativa',q:2,i:'Contra la Italiana, ataca e4 y acepta el reto.',v:'OZIHQN6CVLk',
r:'Defensa Polerio, variante Suhle',m:`e4
e5
Nf3
Nc6
Bc4
Nf6 | Ataca e4 e invita a Cg5. | f6e4 >f3g5
Ng5 | Dos piezas contra f7. | g5f7 c4f7
d5 | Corta la diagonal del alfil. | d5c4
exd5
Na5 | No recupera el peón: gana tiempo contra el alfil. | a5c4
Bb5+
c6 | Entrega otro peón para seguir ganando tiempo. | c6b5
dxc6
bxc6 | Un peón menos, pero otra vez atacan el alfil. | c6b5
Be2
h6 | Echa al caballo, que ya no tiene nada que atacar. | h6g5
Nf3
e4 | Y otra vez: cada jugada negra gana un tiempo. | e4f3`,
o:[['Ganar tiempos atacando las piezas blancas.','e4f3 >f8d6'],['Enrocar y lanzar todo contra el rey.','>c8g4 >f8d6 !h2']],
f:[['Piezas más activas que las blancas.','c8g4 f8d6 a5c4'],['El peón de e4 molesta mucho.','e4f3 *e4']],
c:[['Falta un peón y hay que mantener la iniciativa.','!c6 !a7'],['El caballo de a5 está en el borde.','!a5']],
x:{n:'El hígado frito',a:'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5',i:'¿Recuperar el peón con el caballo?',m:`Nxd5? | Recupera el peón, pero f7 sigue siendo débil. | !f7
Nxf7! | Entrega el caballo para sacar al rey al centro. | f7d8 f7h8
Kxf7
Qf3+ | Ataca al rey y al caballo. | f3f7 f3d5
Ke6 | Solo el rey puede cuidar d5: por eso sale. | e6d5
Nc3 | Otra pieza contra d5, que está clavado. | c3d5 c4d5`,z:'Mejor: Ca5, atacando el alfil.'},
k:{n:'El contraataque Traxler',a:'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 Nxf7',i:'Las negras no defienden f7, atacan f2.',m:`Bxf2+!! | No defiende nada: saca al rey blanco también. | f2e1
Kxf2
Nxe4+ | Otro jaque, y la dama ya puede entrar por h4. | e4f2 /d8h4
Kg1
Qh4 | Amenaza mate en f2. | h4f2 e4f2
g3
Nxg3 | Abre lo que quedaba del enroque. | h4g3
hxg3
Qxg3+ | Como mínimo hay jaque continuo. | g3g1`,z:'Es arriesgado, porque con Rf1 las blancas resisten mejor.'},
l:[['Gambito Escocés','e4 e5 Nf3 Nc6 Bc4 Nf6 d4 exd4 O-O Nxe4 Re1 d5','Las blancas abren el centro.'],['Variante Moderna con d3','e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7 O-O O-O','Se parece a la Italiana lenta.'],['Variante Fritz','e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nd4','El caballo salta al centro.']]},

{id:'pirc',t:'b',g:'Contra 1.e4',n:'Defensa Pirc',p:6,e:'Flexible',q:2,i:'Deja el centro a las blancas para atacarlo después.',v:'phAkJ5fOfDg',
r:'Variante Clásica',m:`e4
d6 | Deja que las blancas ocupen el centro, pero frena e5. | d6e5
d4
Nf6 | Ataca e4 y obliga a taparle el paso al peón de c. | f6e4 >b1c3
Nc3
g6 | El alfil irá a g7, a atacar el centro desde lejos. | >f8g7
Nf3
Bg7 | Mira d4 a través del caballo. | ~g7d4
Be2
O-O | Primero el rey a salvo; el golpe al centro llega después.
O-O
c6 | Prepara b5, o e5 si conviene. | >b7b5 >e7e5`,
o:[['Golpear el centro con e5 o c5.','>e7e5 !d4 >c6c5'],['Ganar espacio con b5.','>b7b5 !c3']],
f:[['El rey enroca muy rápido.','*g8 *g7'],['El alfil de g7 pesa toda la partida.','*g7 ~g7d4']],
c:[['Las blancas tienen más espacio.','->e4e5 ->d4d5'],['Pueden atacar tu enroque.','->c1h6 !g7']],
x:{n:'Encerrar a tu dama',a:'e4 d6 d4 g6 Nf3 Bg7 Bc4',i:'¿Desarrollar el caballo a d7?',m:`Nd7?? | Tapa la única salida de su propia dama. | !d8
Bxf7+! | Saca al rey para que el caballo entre con jaque. | f7e8 >f3g5
Kxf7
Ng5+ | El caballo va camino de e6. | g5f7 g5e6
Ke8
Ne6 | Ataca la dama, y sus propias piezas le cierran las salidas. | e6d8 !d8`,z:'Mejor: Cf6 y enrocar.'},
k:{n:'El peón que se devuelve',a:'e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 c5 dxc5 Qa5',i:'La dama clava el caballo de c3. ¿Y si comen en d6?',m:`cxd6? | Gana un segundo peón, pero el caballo de c3 está atado. | a5c3 ~a5e1
Nxe4!! | El caballo atado no puede tomar, y el alfil de g7 también lo mira. | a5c3 g7c3
dxe7
Nxc3 | Recupera los peones, y las piezas negras son más activas. | c3d1`,z:'Mejor para las blancas: Ad3.'},
l:[['Ataque Austriaco','e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 O-O','Tres peones blancos al ataque.'],['Ataque 150','e4 d6 d4 Nf6 Nc3 g6 Be3 Bg7 Qd2','Las blancas quieren cambiar el alfil de g7.'],['Defensa Moderna','e4 g6 d4 Bg7 Nc3 d6','El caballo de g8 espera.']]},

{id:'alekhine',t:'b',g:'Contra 1.e4',n:'Defensa Alekhine',p:2,e:'Provocadora',q:3,i:'Invita a los peones a avanzar para atacarlos después.',v:'lG2h1fFbvQM',
r:'Variante Moderna',m:`e4
Nf6 | Invita a los peones a avanzar, para atacarlos después. | f6e4
e5
Nd5 | Se queda en el centro hasta que lo echen. | *d5
d4
d6 | Empieza a golpear al peón que avanzó de más. | d6e5
Nf3
Bg4 | Presiona al caballo que cuida e5. | g4f3 f3e5
Be2 | Lo suelta. | e2f3
e6 | Sostiene al caballo: el alfil ya está fuera. | e6d5
O-O
Be7`,
o:[['Derribar el peón de e5.','d6e5 >b8c6 !e5'],['Cambiar piezas y jugar contra los peones avanzados.','g4f3 !e5 !d4']],
f:[['Saca al rival de sus libros.','f6e4',2],['Los peones blancos avanzados son un blanco.','d6e5 !e5']],
c:[['Las blancas ganan espacio con c4.','->c2c4 !d5'],['Hay que atacar a tiempo o quedas apretado.','!d5 !b8']],
x:{n:'El caballo perseguido',a:'e4 Nf6 e5',i:'El caballo debe moverse. ¿A e4?',m:`Ne4?! | Se aleja de sus piezas: cada peón blanco lo atacará. | !e4
d3 | Lo echa. | d3e4
Nc5
d4 | Y otra vez, ganando espacio. | d4c5
Ne6
d5
Nc5
b4 | Cada ataque también quita una casilla. | b4c5
Ne4? | Ya casi no quedan casillas.
Qd4 | Al caballo ya no le quedan casillas. | d4e4 !e4`,z:'Mejor: Cd5.'},
k:{n:'Contra Ac4',a:'e4 Nf6 Bc4',i:'Las blancas olvidan defender e4.',m:`Nxe4! | El alfil salió a c4 y nadie cuidaba e4. | *e4
Bxf7+ | Un jaque para recuperar la pieza. | f7e8 /d1h5
Kxf7
Qh5+
Kg8
Qd5+ | Ataca al rey y al caballo. | d5g8 d5e4
e6
Qxe4
d5 | Las negras ganan tiempo y se quedan con el centro. | d5e4`},
l:[['Ataque de los Cuatro Peones','e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 f4 dxe5 fxe5 Nc6','Las blancas ocupan todo; hay que atacar ya.'],['Variante del Cambio','e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 exd6 cxd6','Más tranquila.'],['Variante Escandinava','e4 Nf6 Nc3 d5','Las blancas no avanzan el peón.']]},

{id:'ortodoxa',t:'b',g:'Contra 1.d4',n:'Defensa Ortodoxa',p:8,e:'Clásica',q:2,i:'Rehúsa el gambito y no regala nada.',v:'zPGZ50EhqHg',
r:'Sistema Capablanca',m:`d4
d5
c4
e6 | Sostiene d5; el precio es encerrar al alfil de c8. | e6d5 !c8
Nc3
Nf6
Bg5 | Ata al caballo que cuida d5. | g5f6 ~g5d8
Be7 | Lo libera. | e7f6
e3
O-O | | *g8
Nf3
Nbd7 | Va a d7 y no a c6 para dejar pasar al peón de c. | >c7c5 >e6e5
Rc1 | Espera en la columna c, donde se cambiarán peones. | ~c1c7
c6 | Refuerza d5 y tapa esa columna. | c6d5
Bd3
dxc4 | Esperaba a que el alfil se moviera: ahora tendrá que moverse otra vez. | c4d3
Bxc4
Nd5 | Propone cambios: con menos piezas, la falta de espacio se nota menos. | d5c3 e7g5`,
o:[['Liberarse con c5 o e5.','>e6e5 !d4 >c6c5'],['Cambiar piezas para aliviar la posición.','e7g5 d5c3']],
f:[['No deja debilidades.','*c6 *e6 *g8'],['Enseña a jugar los centros cerrados.','']],
c:[['El alfil de c8 tarda en salir.','!c8'],['Menos espacio que las blancas.','->e3e4 !d5']],
x:{n:'La dama sin salida',a:'d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 Nf3 Be7 e3 O-O Rc1 Re8 Qc2 a6 cxd5 exd5 Bd3 c6 O-O Ne4 Bf4',i:'Falta sostener el caballo de e4.',m:`f5?? | Cuida al caballo, pero nadie mira c7. | f5e4 *c7
Nxd5! | Si lo toman, se abre la columna y el alfil entra en c7. | f4c7 !c7
cxd5
Bc7 | La dama está encerrada por sus propias piezas. | c7d8 !d8`,z:'Mejor: Cdf6. Es la trampa de Rubinstein.'},
k:{n:'El alfil de g5 colgado',a:'d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 e3 c6 Nf3 Qa5 Nd2',i:'La dama mira a g5 por la quinta fila.',m:`dxc4! | Al irse el peón, la dama ve toda la fila. | a5g5
Nxc4?? | Ataca la dama, pero el alfil de g5 ya estaba atacado. | c4a5 !g5
Qxg5 | Sale del ataque tomando el alfil.`,z:'Mejor para las blancas: cambiar en f6. Es la Cambridge Springs.'},
l:[['Defensa Tartakower','d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bh4 b6','El alfil sale por b7.'],['Defensa Cambridge Springs','d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 e3 c6 Nf3 Qa5','La dama clava el caballo y mira a g5.'],['Defensa Lasker','d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bh4 Ne4','Cambia varias piezas de golpe.']]},

{id:'eslava',t:'b',g:'Contra 1.d4',n:'Defensa Eslava',p:4,e:'Sólida',q:2,i:'Defiende d5 sin encerrar el alfil de c8.',v:'ZSo2qKa4k7Q',
r:'Variante Checa, sistema clásico',m:`d4
d5
c4
c6 | Sostiene d5 sin encerrar al alfil de c8. | c6d5 /c8f5
Nf3
Nf6 | Cuida d5 y e4. | f6d5 f6e4
Nc3
dxc4 | Ahora sí toma: puede cuidarlo con b5. | >b7b5
a4 | Lo impide, aunque deja débil b4. | a4b5 !b4
Bf5 | Sale a tiempo y cuida e4. | f5e4
e3 | Recuperarán el peón, pero encierran a su alfil de c1. | f1c4 !c1
e6 | Con el alfil fuera, e6 ya no encierra a nadie. | *f5
Bxc4
Bb4 | Ocupa la casilla que dejó débil a4. | b4c3 *b4`,
o:[['Controlar e4 con alfil y caballo.','f5e4 f6e4 b4c3'],['Enrocar y jugar c5 o e5.','>e8g8 >c6c5 >e6e5']],
f:[['El alfil de c8 no se queda encerrado.','>c8f5',10],['Una estructura muy resistente.','*c6 *e6']],
c:[['Las blancas pueden ganar espacio con e4.','->e3e4 !f5'],['b7 puede quedar sin defensa.','-d1b3 !b7']],
x:{n:'El alfil sale muy pronto',a:'d4 d5 c4 c6 Nf3 Bf5 cxd5 cxd5 Qb3',i:'La dama ataca b7, que el alfil dejó solo.',m:`b6?? | Cuida b7, pero deja débiles b5 y la diagonal hacia su rey. | !b5 !e8
e4! | Abre el centro mientras el rey negro sigue ahí. | e4f5 f1b5
dxe4
Ne5 | Todo apunta a f7 y b5. | b3f7 e5f7 f1b5`,z:'Mejor: Cc6, o sacar el alfil más tarde.'},
k:{n:'Pieza por tres peones',a:'d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 Ne5 e6 f3 Bb4 e4',i:'Las blancas atacan el alfil de f5.',m:`Bxe4!! | Entrega el alfil por el centro entero. | *e4 !d4
fxe4
Nxe4 | Dos piezas contra c3. | e4c3 b4c3
Bd2
Qxd4 | Tres peones, y el rey blanco queda al descubierto. | d4e5 !e1`,z:'Es una línea conocida y muy complicada para los dos.'},
l:[['Semieslava','d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 e3 Nbd7','Mezcla la Eslava con la Ortodoxa.'],['Variante del Cambio','d4 d5 c4 c6 cxd5 cxd5 Nc3 Nf6','Simétrica y pareja.'],['Variante Chebanenko','d4 d5 c4 c6 Nf3 Nf6 Nc3 a6','Prepara b5 sin comprometerse.']]},

{id:'dama-aceptado',t:'b',g:'Contra 1.d4',n:'Gambito de Dama Aceptado',p:4,e:'Activa',q:2,i:'Toma el peón y ataca el centro después.',v:'Z2Vt42Q0bZM',
r:'Defensa Clásica',m:`d4
d5
c4
dxc4 | Acepta, pero no para quedárselo: quiere tiempo para sacar sus piezas. | *c4
Nf3 | Evita e5 antes de recuperar el peón. | f3e5
Nf6 | Impide e4. | f6e4
e3 | Va por el peón. | f1c4
e6
Bxc4
c5 | Golpea d4 mientras las blancas recuperan. | c5d4
O-O
a6 | Prepara b5, que atacará al alfil. | >b7b5 !c4`,
o:[['Ganar un tiempo con b5 y abrir paso al alfil.','>b7b5 !c4'],['Cambiar en d4 y jugar contra el peón aislado.','c5d4 !d4']],
f:[['Piezas libres y sin ahogos.','>b8c6 >f8d6'],['Los planes son fáciles de recordar.','c5d4 >b7b5']],
c:[['Las blancas dominan el centro al principio.','->e3e4 !d5'],['Si te aferras al peón, te castigan.','!c4',4]],
x:{n:'Defender el peón',a:'d4 d5 c4 dxc4 e3',i:'¿Quedarse con el peón de c4?',m:`b5? | Cuidar el peón parece natural, pero abre la diagonal de a8. | b5c4 !a8
a4 | Ataca la base de la cadena. | a4b5
c6? | Insiste, y la cadena sigue apoyada en una sola pieza. | c6b5
axb5
cxb5
Qf3 | La torre de a8 está al final de la diagonal, sin defensa. | f3a8 !a8`,z:'Mejor: devolverlo y jugar Cf6 y e6.'},
k:{n:'El peón de d4',a:'d4 d5 c4 dxc4 Qa4+ Nc6 Nf3 Bg4',i:'Las blancas quieren recuperar el peón con la dama.',m:`Qxc4? | Recupera el peón y olvida quién cuida d4. | !d4
Bxf3! | Quita al caballo que cuidaba d4. | *d4
exf3
Qxd4 | Peón ganado, y se cambian las damas o se retira la blanca. | d4c4`,z:'Mejor para las blancas: e3 o Cc3.'},
l:[['Variante Central','d4 d5 c4 dxc4 e4 e5 Nf3 exd4 Bxc4 Nc6','Las blancas ocupan todo el centro.'],['Variante Antigua','d4 d5 c4 dxc4 e3 e5 Bxc4 exd4 exd4','Las negras se liberan enseguida.'],['Defensa Bogoljubow','d4 d5 c4 dxc4 Nf3 Nf6 Nc3 a6 e4 b5','Las blancas dan el peón por el centro.']]},

{id:'tarrasch',t:'b',g:'Contra 1.d4',n:'Defensa Tarrasch',p:6,e:'Activa',q:3,i:'Acepta un peón aislado por piezas muy libres.',v:'rOkz06IyyQ4',
r:'Tarrasch Clásica',m:`d4
d5
c4
e6
Nc3
c5 | Golpea el centro sin esperar, aunque quede un peón aislado. | c5d4
cxd5
exd5 | Toma con el peón para abrir paso al alfil de c8. | /c8g4
Nf3
Nc6 | Suma presión en d4. | c6d4
g3 | El alfil irá a g2, donde mira al futuro peón aislado. | >f1g2 !d5
Nf6
Bg2 | Ahí está: apunta a d5. | ~g2d5
Be7
O-O
O-O | Peón débil, pero todas las piezas negras tienen salida. | /c8g4 !d5`,
o:[['Usar la actividad de las piezas.','c8g4 >f8e8 >f6e4'],['Ganar espacio con c4 o abrir con el cambio en d4.','>c5c4 c5d4']],
f:[['Ninguna pieza queda encerrada.','c8g4 >f8e8'],['El peón de d5 apoya un caballo en e4.','>f6e4 d5e4']],
c:[['El peón de d5 puede quedar aislado y débil.','-~g2d5 -c3d5 !d5'],['En los finales sufre.','!d5']],
x:{n:'El salto con la dama floja',a:'d4 d5 c4 e6 Nc3 c5 cxd5 exd5 Nf3 Nc6 g3 Bg4 Bg2 Nf6 O-O Be7 Bg5',i:'El caballo quiere entrar en e4.',m:`Ne4? | Empieza una cadena de cambios que termina mal. | e4c3 e4g5
Bxe7
Nxc3
Bxd8
Nxd1
Rfxd1
Rxd8
dxc5 | Al final falta un peón, y d5 quedó débil. | d1d5 !d5`,z:'Mejor: cambiar en d4 o jugar c4.'},
k:{n:'El peón que ahoga al caballo',a:'d4 d5 c4 e6 Nc3 c5 cxd5 exd5 dxc5 d4',i:'El peón ataca el caballo. Solo hay una buena casilla.',m:`Nb5? | Parece activo, pero nadie lo cuida. | !b5
Qa5+! | Jaque y caballo a la vez. | a5e1 a5b5
Bd2
Qxb5 | Caballo ganado.`,z:'Mejor para las blancas: Ce4.'},
l:[['Gambito Schara','d4 d5 c4 e6 Nc3 c5 cxd5 cxd4','Las negras dan un peón por actividad.'],['Semi-Tarrasch','d4 d5 c4 e6 Nc3 Nf6 Nf3 c5 cxd5 Nxd5','Toma con el caballo y evita el peón aislado.'],['Variante Sueca','d4 d5 c4 e6 Nc3 c5 cxd5 exd5 Nf3 Nc6 g3 c4','Las negras ganan espacio en el flanco de dama.']]},

{id:'nimzo-india',t:'b',g:'Contra 1.d4',n:'Defensa Nimzo-India',p:6,e:'Estratégica',q:3,i:'Clava el caballo de c3 para frenar e4.',v:'sfHK5vmbW88',
r:'Sistema Gligoric',m:`d4
Nf6 | Impide e4. | f6e4
c4
e6 | Abre paso al alfil. | f8b4
Nc3 | Quiere jugar e4. | >e2e4
Bb4 | Ata al caballo: e4 sigue sin poder jugarse. | b4c3 !e4
e3 | Prepara el desarrollo sin forzar nada. | f1d3
O-O
Bd3 | Mira h7 y ayuda a e4. | d3h7 d3e4
d5 | Cierra el paso a e4 y ataca c4. | d5e4 d5c4
Nf3
c5 | Y golpea por el otro lado. | c5d4
O-O`,
o:[['Controlar e4 con piezas.','f6e4 b4c3'],['Doblar los peones de c y atacarlos.','b4c3 !c4']],
f:[['Desarrollo rápido y muchas opciones.','*g8 *b4'],['Presiona el centro por los dos lados.','c5d4 d5c4']],
c:[['Sueles entregar un alfil por un caballo.','->a2a3 !b4'],['Las blancas pueden abrir el juego para sus alfiles.','->e3e4']],
x:{n:'El alfil sin escape',a:'d4 Nf6 c4 e6 Nc3 Bb4 a3',i:'Le preguntan al alfil qué va a hacer.',m:`Ba5?? | Retrocede hacia el lado donde los peones blancos lo esperan. | !a5
b4 | Un paso. | b4a5
Bb6
c5 | Y otro: el alfil quedó encerrado. | c5b6 !b6`,z:'Mejor: tomar en c3.'},
k:{n:'La clavada se da la vuelta',a:'d4 Nf6 c4 e6 Nc3 Bb4 Bg5 c5',i:'El alfil de g5 salió y dejó solo el flanco de dama.',m:`e3? | Es lenta: c3 ya tenía problemas. | !c3
Qa5! | Dos piezas contra c3, y también mira a g5. | ~a5c3 b4c3
Bxf6 | Se cambia para no perder el alfil, pero c3 sigue atacado. | !c3
Bxc3+
bxc3
Qxc3+ | Ataca al rey y a la torre. | c3e1 c3a1
Ke2
gxf6 | Primero recupera la pieza. El rey blanco ya no puede enrocar. | !e2`,z:'Mejor para las blancas: d5 o Cf3.'},
l:[['Variante Clásica','d4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O a3 Bxc3+ Qxc3','Evita los peones doblados.'],['Variante Sämisch','d4 Nf6 c4 e6 Nc3 Bb4 a3 Bxc3+ bxc3 c5','Las blancas aceptan doblarse por el centro.'],['Variante Leningrado','d4 Nf6 c4 e6 Nc3 Bb4 Bg5 h6 Bh4 c5 d5','Dos clavadas a la vez.']]},

{id:'india-de-dama',t:'b',g:'Contra 1.d4',n:'Defensa India de Dama',p:6,e:'Posicional',q:3,i:'Pelea por e4 con el alfil de casillas claras.',v:'G24jnwdPWuU',
r:'Variante del Fianchetto',m:`d4
Nf6
c4
e6
Nf3
b6 | El alfil saldrá por b7 o por a6, según convenga. | >c8b7 *a6
g3 | Quiere oponer su alfil en g2. | >f1g2
Ba6 | Aprovecha que el alfil de f1 dejará de cuidar c4. | a6c4
b3 | Lo cuida, pero debilita las casillas de al lado. | b3c4 !c3
Bb4+ | Un jaque para sacar al alfil de su mejor sitio. | b4e1
Bd2 | En d2 el alfil ya no podrá ir a b2. | !d2 *b2
Be7 | Cumplida la misión, se retira.
Bg2
c6 | Prepara d5. | >d7d5`,
o:[['Controlar e4 sin poner peones ahí.','f6e4 !e4'],['Jugar d5 con todo apoyado.','>d7d5 c6d5']],
f:[['Muy pocas debilidades.','*b6 *c6 *e6'],['Las piezas blancas se estorban.','a6c4 !d2']],
c:[['Las blancas tienen algo más de espacio.','->e2e4'],['El flanco de dama queda un poco flojo.','!c6 !a7']],
x:{n:'La trampa de Monticelli',a:'d4 Nf6 c4 e6 Nf3 Bb4+ Bd2 Bxd2+ Qxd2 b6 g3 Bb7 Bg2 O-O Nc3 Ne4 Qc2',i:'Hay un caballo en e4. ¿Cambiarlo?',m:`Nxc3?! | Abre la diagonal de los dos alfiles, y la dama mira h7. | c2h7 !b7
Ng5! | Amenaza mate en h7 y el alfil de b7 a la vez. | c2h7 g2b7
Ne4 | Tapa las dos amenazas con una jugada. | *e4
Bxe4
Bxe4
Qxe4
Qxg5
Qxa8 | Las blancas ganan torre por caballo.`,z:'Mejor: f5 o d5.'},
k:{n:'El tenedor de peón',a:'d4 Nf6 c4 e6 Nf3 b6 e3 Bb7 Bd3 Bb4+ Nbd2 O-O O-O d5 a3 Be7',i:'Las blancas quieren un gran centro.',m:`e4? | Avanza con dos piezas a tiro de un peón. | !d3 !f3
dxe4! | Ataca el alfil y el caballo. | e4d3 e4f3
Nxe4
Nxe4
Re1 | Intenta recuperar la pieza. | e1e4
Nf6 | Y las negras se retiran con ella.`,z:'Mejor para las blancas: primero cambiar en d5.'},
l:[['Variante Clásica','d4 Nf6 c4 e6 Nf3 b6 g3 Bb7 Bg2 Be7 O-O O-O','La forma clásica.'],['Variante Petrosian','d4 Nf6 c4 e6 Nf3 b6 a3 Bb7 Nc3 d5','a3 impide la clavada.'],['Sistema Spassky','d4 Nf6 c4 e6 Nf3 b6 e3 Bb7 Bd3 d5','Las blancas van más despacio.']]},

{id:'india-de-rey',t:'b',g:'Contra 1.d4',n:'Defensa India de Rey',p:8,e:'Ataque',q:3,i:'Cede el centro y luego ataca al rey blanco.',v:'yF74N2rwExs',
r:'Defensa Aronin-Taimanov',m:`d4
Nf6
c4
g6 | El alfil irá a g7, a atacar el centro desde lejos. | >f8g7
Nc3
Bg7 | Apunta a d4, el punto que las negras quieren golpear. | ~g7d4
e4 | Las blancas ocupan todo el centro. | *c4 *d4 *e4
d6 | Frena e5. | d6e5
Nf3
O-O
Be2
e5 | Golpea d4. Tomar en e5 no gana nada: el alfil de g7 lo recupera. | e5d4 ~g7e5
O-O
Nc6 | Presiona d4 para que el centro se cierre. | c6d4
d5 | Cierra y gana espacio. | d5c6
Ne7 | Va al flanco de rey, donde apoyará f5. | e7f5`,
o:[['Romper con f5 y atacar al rey.','>f6d7 >f7f5 !e4'],['Lanzar los peones contra el enroque.','>f7f5f4 >g6g5g4']],
f:[['Ataques muy peligrosos.','>f7f5f4 !g1'],['Un plan claro cuando el centro se cierra.','*e5 *d6 >f7f5']],
c:[['Las blancas son más rápidas en el flanco de dama.','->b2b4 ->c4c5 !d6'],['Tiene menos espacio y no conviene cambiar el alfil de g7.','!g7']],
x:{n:'e5 con el alfil en g5',a:'d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Be2 O-O Bg5',i:'La jugada temática… en mal momento.',m:`e5? | La jugada de siempre, en mal momento: el caballo de f6 está atado. | g5f6 !f6
dxe5
dxe5
Qxd8
Rxd8
Nd5 | Ataca f6, e7 y c7 a la vez. | d5f6 d5e7 d5c7`,z:'Mejor: c5 o h6 primero.'},
k:{n:'El peón de e5 no es gratis',a:'d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 dxe5 dxe5 Qxd8 Rxd8',i:'Las blancas creen que ganan un peón.',m:`Nxe5?! | Abre la diagonal del alfil de g7 contra su propio caballo. | ~g7e5
Nxe4!! | El caballo se aparta tomando: ahora el alfil ataca e5. | g7e5
Nxe4
Bxe5 | Peón recuperado y buen final. | e5b2`},
l:[['Variante Sämisch','d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3','Las blancas enrocan largo y atacan.'],['Ataque de los Cuatro Peones','d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f4 O-O Nf3 c5','Un centro enorme que hay que atacar ya.'],['Variante del Fianchetto','d4 Nf6 c4 g6 g3 Bg7 Bg2 O-O Nf3 d6','El rey blanco se protege mejor.']]},

{id:'grunfeld',t:'b',g:'Contra 1.d4',n:'Defensa Grünfeld',p:6,e:'Dinámica',q:3,i:'Regala el centro para bombardearlo.',v:'-D3NTn4-ToQ',
r:'Variante del Cambio, clásica',m:`d4
Nf6
c4
g6
Nc3
d5 | Ofrece el centro para atacarlo después. | d5c4
cxd5
Nxd5
e4 | Lo toman, con ataque al caballo. | e4d5
Nxc3 | Cambia para que el peón de c3 quede en la diagonal del alfil. | *c3
bxc3
Bg7 | Empieza el ataque a d4. | g7d4
Bc4
c5 | Segundo atacante. | c5d4
Ne2 | Va a e2 y no a f3 para que Ag4 no lo ate. | !f3 !g4 e2d4
Nc6 | Tercer atacante de d4. | c6d4
Be3 | Y las blancas también suman defensores: todo gira alrededor de d4. | e3d4
O-O
O-O`,
o:[['Atacar d4 con todo.','g7d4 c5d4 c6d4 !d4'],['Usar la columna c después de cambiar.','c5d4 >c8d7']],
f:[['El alfil de g7 es una pieza enorme.','g7d4 !d4'],['Tienes mayoría de peones en el flanco de dama.','*a7 *b7']],
c:[['Si el centro blanco avanza, aplasta.','->d4d5 ->e4e5'],['Exige conocer bien las líneas.','']],
x:{n:'d5 una jugada tarde',a:'d4 Nf6 c4 g6 Nc3 Bg7 e4',i:'Las blancas ya jugaron e4.',m:`d5? | La idea es buena, pero e4 ya está ocupada por un peón. | d5e4
e5! | El caballo pierde su casilla. | e5f6
Ne4
Nxd5 | Peón menos, y poco a cambio.`,z:'Mejor: d6, y será una India de Rey.'},
k:{n:'El centro se come la torre',a:'d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Ba3 c5',i:'El peón de c5 parece gratis.',m:`dxc5? | Gana un peón y abre la diagonal del alfil. | g7c3
Bxc3+! | Ataca al rey y a la torre. | c3e1 c3a1
Ke2
Bxa1
Qxa1 | Torre por alfil, y el rey blanco quedó en el centro. | !e2`,z:'Mejor para las blancas: tomar con el alfil.'},
l:[['Variante del Cambio, moderna','d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Nf3 c5 Rb1','La torre evita la diagonal de g7.'],['Variante Rusa','d4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7 Qb3 dxc4 Qxc4 O-O e4','La dama presiona d5.'],['Ataque Brinckmann','d4 Nf6 c4 g6 Nc3 d5 Bf4 Bg7 e3','Más tranquila.']]},

{id:'holandesa',t:'b',g:'Contra 1.d4',n:'Defensa Holandesa',p:2,e:'Ataque',q:3,i:'Controla e4 con el peón de f y busca al rey.',v:'vFq1whwRbUI',
r:'Holandesa Clásica',m:`d4
f5 | Controla e4 desde el lado, aunque debilita a su rey. | f5e4 !e8
g3 | El alfil disputará e4. | >f1g2 *e4
Nf6 | Más control de e4, y tapa la diagonal de h5. | f6e4 f6h5
Bg2
e6 | Abre paso al alfil. | f8e7
Nf3
Be7
O-O
O-O
c4
d6 | Prepara e5. | >e6e5
Nc3 | Quiere jugar e4 antes de que llegue e5. | >e2e4 !e5`,
o:[['Llevar la dama a h5 y atacar.','>d8e8h5'],['Avanzar e5 en buen momento.','>e6e5 !d4'],['Instalar un caballo en e4.','>f6e4 *e4']],
f:[['Rompe la simetría y busca ganar.','*f5 f5e4'],['La torre de f8 ya está bien puesta.','*f8 *f5']],
c:[['El rey pierde un peón protector.','!g8 !f7'],['La diagonal h5-e8 es peligrosa al principio.','!e8 !g6 !h5',2],['El alfil de c8 tarda en salir.','!c8 !e6']],
x:{n:'Mate en siete',a:'d4 f5 Bg5 h6 Bh4 g5 Bg3 f4 e3',i:'El alfil parece encerrado. ¿Comerlo?',m:`fxg3?? | Toma el alfil y olvida la diagonal que abrió f5. | /d1h5 !e8 *f5
Qh5# | El peón de g ya no está para tapar. | h5e8`,z:'Mejor: contra Ag5, jugar g6 o d5.'},
k:{n:'La dama apurada',a:'d4 f5 e4 fxe4',i:'Es el Gambito Staunton. Las blancas atacan enseguida.',m:`Qh5+? | Un jaque que las negras tapan ganando tiempo. | h5e8 >g7g6
g6
Qe5? | Ataca la torre, pero la dama queda sola en el centro. | e5h8 !e5
Nf6 | Tapa y cuida e4. | f6e4
Nc3
Nc6! | La echa: las negras sacan piezas mientras la dama huye. | c6e5`,z:'Mejor para las blancas: Cc3.'},
l:[['Muro de Piedra','d4 f5 g3 Nf6 Bg2 e6 Nf3 d5 O-O Bd6 c4 c6','Los peones de f5, e6, d5 y c6 controlan e4.'],['Variante Leningrado','d4 f5 g3 Nf6 Bg2 g6 Nf3 Bg7 O-O O-O','Mezcla con la India de Rey.'],['Gambito Staunton','d4 f5 e4 fxe4 Nc3 Nf6 Bg5','Las blancas dan un peón para atacar pronto.']]}
];
