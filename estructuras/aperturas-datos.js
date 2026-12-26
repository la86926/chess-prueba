/* Chess de L · Aperturas y defensas: una línea principal explicada, ideas, un error, un truco y otras líneas.
   Comprobar después de cada cambio: python3 tools/aperturas/validar.py  (con --motor RUTA también repasa errores y trucos con Stockfish)
   id · t  'w' apertura de las blancas, 'b' defensa de las negras (el tablero se ve desde ese lado) · g  grupo de la lista
   n  nombre · p  media jugada en que ya se reconoce · e  estilo · q  nivel (1 a 3) · i  idea en una línea · v  video en español
   r  nombre de la línea principal · m  línea principal, una jugada por renglón:  jugada | explicación | señales
   o, f, c  objetivo, puntos fuertes y puntos débiles: [texto, señales, media jugada (si no es la posición final)]
   x, k  error y truco: {n nombre, a jugadas previas, i presentación, m jugadas (con !, !!, ?, ??), z final}
   l  otras líneas: [nombre, jugadas, idea, {media jugada:'explicación | señales'} si hace falta]
   Señales: e2e4 flecha · -e2e4 flecha del rival · ~g2d5 mira a través de otras piezas (-~ rival) · >b1d2f1 la pieza recorre el camino (-> rival) · *e4 casilla propia · !f7 casilla débil */
window.APERTURAS=[
{id:'italiana',t:'w',g:'Con 1.e4',n:'Apertura Italiana',p:5,e:'Natural',q:1,i:'Piezas fuera, rey seguro y la mira puesta en f7.',v:'4wZQ6p-WV1M',
r:'Giuoco Pianissimo',m:`e4 | Ocupa el centro y abre paso al alfil y a la dama. | *e4 *d5 f1c4 d1h5
e5 | Las negras hacen lo mismo.
Nf3 | El caballo sale atacando el peón de e5. | f3e5
Nc6 | Lo defienden. | -c6e5
Bc4 | La jugada italiana: el alfil apunta a f7. | c4f7 !f7
Bc5 | El alfil negro mira a f2. | -c5f2
c3 | Prepara d4 para armar un gran centro. | >d2d4
Nf6 | Ataca el peón de e4. | -f6e4
d3 | Lo protege con calma. Es la línea más jugada. | d3e4
d6
O-O
O-O | Posición principal. Las dos partes están listas para jugar.`,
o:[['Presionar f7 desde el principio.','c4f7 !f7'],['Avanzar a d4 en buen momento y dominar el centro.','>d3d4 *d4 *e4'],['Llevar el caballo de b1 por d2 hacia el rey negro.','>b1d2']],
f:[['Las piezas salen rápido y a casillas naturales.','c4f7 f3e5 *g1'],['El alfil y el caballo se unen contra el rey.','c4f7 >f3g5']],
c:[['El avance d5 de las negras ataca el alfil y libera su juego.','-d6d5 !c4'],['El alfil puede ser perseguido por el caballo.','->c6a5 !c4']],
x:{n:'El peón envenenado',a:'e4 e5 Nf3 Nc6 Bc4 Nd4',i:'Las negras dejan e5 sin defensa. Es un cebo.',m:`Nxe5??
Qg5! | La dama ataca el caballo y el peón de g2. | -g5e5 -g5g2
Nxf7
Qxg2
Rf1
Qxe4+
Be2
Nf3# | Mate: el rey no tiene por dónde salir.`,z:'Mejor: cambiar el caballo de d4.'},
k:{n:'El mate de Légal',a:'e4 e5 Nf3 Nc6 Bc4 d6 Nc3 Bg4 h3 Bh5',i:'El caballo de f3 parece clavado delante de la dama.',m:`Nxe5!! | Se mueve igual y deja la dama.
Bxd1? | Si las negras la toman…
Bxf7+
Ke7
Nd5# | …mate con tres piezas pequeñas.`,z:'Si comen el caballo, la dama toma en h5 y las blancas ganan un peón.'},
l:[['Gambito Evans','e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4','Regala un peón para ganar tiempo y abrir el centro.'],['Giuoco Piano, Gambito Greco','e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+','Las blancas ocupan todo el centro de golpe.'],['Defensa Húngara','e4 e5 Nf3 Nc6 Bc4 Be7','Las negras evitan líos con un alfil modesto.']]},

{id:'espanola',t:'w',g:'Con 1.e4',n:'Apertura Española',p:5,e:'Estratégica',q:2,i:'Presiona al caballo que defiende e5 y no suelta.',v:'96T4E1xQfhc',
r:'Española Cerrada',m:`e4
e5
Nf3
Nc6
Bb5 | Ataca al caballo que defiende e5. | b5c6 -c6e5
a6 | Le pregunta al alfil qué va a hacer. | -a6b5
Ba4 | Se retira sin soltar la presión. | a4c6
Nf6 | Contraataca en e4. | -f6e4
O-O | Las blancas enrocan sin miedo a perder e4.
Be7
Re1 | Ahora la torre cuida e4. | e1e4
b5 | Echa al alfil. | -b5a4
Bb3 | Desde aquí mira a f7. | b3f7
d6
c3 | Prepara d4 y abre una salida al alfil. | >d2d4 >b3c2
O-O
h3 | Evita Ag4. Es la Española Cerrada. | -c8g4 !g4`,
o:[['Llegar a d4 con todo preparado.','>d2d4 c3d4'],['Mantener la mira en f7 y e5.','b3f7 f3e5 !f7']],
f:[['La presión dura muchas jugadas.','f3e5 b3f7'],['Hay planes en todo el tablero.','>a2a4 >d2d4']],
c:[['El alfil blanco ya gastó tres jugadas.','>f1b5a4b3'],['Las negras ganan espacio en el flanco de dama.','->c6a5 -c7c5 !b3']],
x:{n:'El Arca de Noé',a:'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 d4 b5 Bb3 Nxd4 Nxd4 exd4',i:'El peón de d4 parece gratis.',m:`Qxd4?? | Tomarlo con la dama cuesta una pieza.
c5 | Ataca la dama. | -c5d4
Qd5
Be6
Qc6+
Bd7
Qd5
c4 | El alfil quedó encerrado. | -c4b3 !b3`,z:'Mejor: jugar c3 y seguir con el centro abierto.'},
k:{n:'Jaque a la descubierta',a:'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 Re1 Nd6',i:'Las negras comieron en e4 y ahora atacan el alfil.',m:`Nxe5!! | Deja el alfil: la columna e vale más. | -d6b5
Nxb5? | Si lo toman…
Nxc6+ | …jaque de la torre, y el caballo ataca la dama. | e1e8 c6d8
Be7
Nxd8 | Dama ganada.`,z:'Si juegan Ae7, la partida sigue pareja.'},
l:[['Defensa Berlinesa','e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8','Sin damas y muy sólida: el Muro de Berlín.'],['Variante del Cambio','e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 O-O','Dobla los peones negros y busca un buen final.'],['Ataque Marshall','e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O c3 d5','Las negras dan un peón para atacar al rey.'],['Variante Abierta','e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Nxe4 d4 b5 Bb3 d5 dxe5 Be6','Piezas activas para los dos.']]},

{id:'escocesa',t:'w',g:'Con 1.e4',n:'Apertura Escocesa',p:5,e:'Directa',q:1,i:'Abre el centro en la tercera jugada.',v:'P6tPEakm6FY',
r:'Variante Mieses',m:`e4
e5
Nf3
Nc6
d4 | Abre el centro enseguida. | d4e5
exd4
Nxd4 | El caballo manda desde el centro. | *d4
Nf6 | Ataca e4. | -f6e4
Nxc6 | Cambia antes de avanzar.
bxc6
e5 | Gana espacio y echa al caballo. | e5f6
Qe7 | Ataca el peón de e5. | -e7e5
Qe2 | Lo defiende. | e2e5
Nd5
c4 | Vuelve a echar al caballo. Es la variante Mieses. | c4d5`,
o:[['Abrir líneas pronto para todas las piezas.','c1g5 f1b5 d1d4',7],['Ganar espacio con el peón de e5.','*e5 e5f6 e5d6']],
f:[['Se aprende rápido: hay menos teoría que en la Española.','*d4 *e4',7],['El peón de e5 le quita casillas al rival.','e5f6 e5d6 !f6 !d6']],
c:[['El peón de e5 puede quedar débil.','-e7e5 !e5'],['La dama en e2 encierra un rato al alfil.','!f1 !e2']],
x:{n:'Un salto apurado',a:'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6',i:'Cb5 amenaza c7 y tienta mucho.',m:`Nb5? | Se olvida del rey propio. | b5c7
Bxe3
fxe3
Qh4+ | Jaque, y e4 queda sin defensa. | -h4e1 -h4e4
g3
Qxe4 | Ahora también cae el ataque a la torre. | -e4h1`,z:'Mejor: jugar c3 y sostener el centro.'},
k:{n:'El alfil que vuelve',a:'e4 e5 Nf3 Nc6 d4 exd4 Bc4 Bc5 c3 dxc3',i:'Las negras comieron otro peón y descuidaron f7.',m:`Bxf7+!! | Saca al rey de su sitio.
Kxf7
Qd5+ | Ataca al rey y al alfil de c5. | d5f7 d5c5
Kf8
Qxc5+ | Recupera la pieza y el rey ya no enroca.`,z:'Mejor para las negras: Cf6 en vez de comer en c3.'},
l:[['Variante Clásica','e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6 c3 Nge7','Las negras presionan el caballo de d4.'],['Cuatro Caballos Escocesa','e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nc3 Bb4 Nxc6 bxc6 Bd3','Más tranquila y equilibrada.'],['Gambito Escocés','e4 e5 Nf3 Nc6 d4 exd4 Bc4','No recupera el peón: prefiere atacar f7.']]},

{id:'cuatro-caballos',t:'w',g:'Con 1.e4',n:'Cuatro Caballos',p:6,e:'Segura',q:1,i:'Todos los caballos fuera antes que nada.',v:'qOgXB6mDPvQ',
r:'Variante Española',m:`e4
e5
Nf3
Nc6
Nc3 | Defiende e4 y sigue sacando piezas. | c3e4
Nf6 | Los cuatro caballos ya están en juego. | *c3 *f3 !c6 !f6
Bb5 | Presiona como en la Española. | b5c6
Bb4 | Las negras copian la idea. | -b4c3
O-O
O-O
d3 | Asegura e4 y abre al alfil. | d3e4 c1g5
d6
Bg5 | Clava el caballo de f6 delante de la dama. | g5f6 !d8`,
o:[['Sacar todo y enrocar antes de atacar.','*g1 *c3 *f3'],['Aprovechar la clavada con otro caballo.','g5f6 >c3d5']],
f:[['Muy segura: ideal para empezar.','*g1 *f2 *e4'],['La clavada de g5 molesta mucho.','g5f6 !d8']],
c:[['Es muy simétrica: las negras igualan con facilidad.','!c6 !f6 -b4c3'],['Pueden doblarte los peones de la columna c.','-b4c3 !c3']],
x:{n:'El tenedor del centro',a:'e4 e5 Nf3 Nc6 Nc3 Nf6',i:'Ac4 parece natural, pero permite un golpe.',m:`Bc4?! | Descuida e4. | -f6e4
Nxe4! | Las negras dan el caballo un momento.
Nxe4
d5 | El peón ataca dos piezas a la vez. | -d5c4 -d5e4
Bd3
dxe4
Bxe4 | Igualdad, y las blancas perdieron la iniciativa.`,z:'Mejor: Ab5 o d4.'},
k:{n:'El mismo tenedor, a tu favor',a:'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bc5 O-O O-O',i:'El alfil de c5 y el caballo están a tiro de un peón.',m:`Nxe5!! | Da el caballo un momento.
Nxe5
d4 | Ataca el alfil y el caballo. | d4c5 d4e5
Bd6
f4 | El centro avanza en fila. | f4e5
Nc6
e5 | Recupera la pieza y manda en el centro. | e5d6 e5f6`},
l:[['Cuatro Caballos Escocesa','e4 e5 Nf3 Nc6 Nc3 Nf6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 d5','Abre el centro y da más vida a la partida.'],['Variante Rubinstein','e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Nd4','Las negras dejan e5 para tener piezas activas.'],['Gambito Halloween','e4 e5 Nf3 Nc6 Nc3 Nf6 Nxe5 Nxe5 d4','Da un caballo por el centro. Divertido y arriesgado.']]},

{id:'vienesa',t:'w',g:'Con 1.e4',n:'Apertura Vienesa',p:3,e:'Ataque',q:2,i:'Guarda f4 para atacar con el peón.',v:'OAEK7N7GBX4',
r:'Gambito Vienés, variante Breyer',m:`e4
e5
Nc3 | Deja libre el peón de f. | c3e4 >f2f4
Nf6
f4 | El gambito vienés ataca e5. | f4e5
d5 | La mejor respuesta: golpear el centro. | -d5e4
fxe5
Nxe4 | El caballo se instala en e4.
Nf3 | Protege el rey y prepara el enroque.
Be7
d4 | Sostiene e5. | d4e5
O-O
Bd3 | Discute el caballo de e4. | d3e4`,
o:[['Enrocar y usar la columna f.','>e1g1 *f1'],['Echar o cambiar el caballo de e4.','d3e4 c3e4']],
f:[['El peón de e5 quita la casilla f6.','e5f6 !f6'],['Al principio la dama y el peón de f están libres.','d1h5 >f2f4',3]],
c:[['Mover el peón de f abre caminos hacia tu rey.','!f2 !e1 !g1'],['El caballo negro en e4 molesta.','-e4c3 !e4']],
x:{n:'El sacrificio que no funciona',a:'e4 e5 Nc3 Nf6 Bc4 Nxe4',i:'Dan ganas de sacar al rey con el alfil.',m:`Bxf7+? | Cambia una pieza activa por un peón.
Kxf7
Nxe4
d5 | Las negras tienen el centro y los dos alfiles. | -d5e4 !e4`,z:'Mejor: Dh5, que amenaza mate en f7.'},
k:{n:'El caballo en c7',a:'e4 e5 Nc3 Nf6 f4 exf4 e5 Qe7 Qe2 Ng8 Nf3 d6',i:'La dama negra está frente a la blanca y nadie salió a jugar.',m:`Nd5! | Ataca la dama y mira a c7. | d5e7 d5c7
Qd8
Nxc7+!! | Desvía a la dama.
Qxc7
exd6+ | Jaque de la dama y el peón ataca la otra. | e2e8 d6c7
Qe7
dxe7 | Dama ganada.`,z:'Por eso, ante f4, las negras responden d5.'},
l:[['Variante del Alfil','e4 e5 Nc3 Nf6 Bc4 Nc6 d3','Tranquila, parecida a la Italiana.'],['Frankenstein-Drácula','e4 e5 Nc3 Nf6 Bc4 Nxe4 Qh5 Nd6 Bb3 Nc6 Nb5 g6 Qf3 f5 Qd5 Qe7 Nxc7+ Kd8 Nxa8','Las negras dan una torre por un ataque feroz.'],['Gambito Vienés con Cc6','e4 e5 Nc3 Nc6 f4 exf4 Nf3','Se parece mucho al Gambito de Rey.']]},

{id:'gambito-de-rey',t:'w',g:'Con 1.e4',n:'Gambito de Rey',p:3,e:'Ataque',q:3,i:'Da un peón para abrir la columna f.',v:'fpSd3ifWpN4',
r:'Gambito Kieseritzky',m:`e4
e5
f4 | Ofrece un peón para desviar el de e5. | f4e5
exf4 | Las negras aceptan.
Nf3 | Evita el jaque en h4. | -d8h4 f3h4
g5 | Defiende el peón de más. | -g5f4
h4 | Rompe la cadena antes de que se consolide. | h4g5
g4
Ne5 | Salta al centro. Es el Gambito Kieseritzky. | e5g4 e5f7
Nf6
Bc4 | Suma otra pieza contra f7. | c4f7 e5f7
d5 | Cierra la diagonal. | -d5c4
exd5
Bd6
d4 | El alfil de c1 ya mira a f4. | c1f4`,
o:[['Recuperar el peón de f4.','c1f4 !f4'],['Atacar f7 antes de que el rey se esconda.','e5f7 c4f7 !f7',11]],
f:[['Partidas abiertas y con ataque inmediato.','e5f7 c1f4'],['El centro queda en manos blancas.','*d4 *e5 *d5']],
c:[['Tu propio rey queda al descubierto.','!e1 !f2 !g1'],['Si el ataque no llega, falta un peón.','!f4']],
x:{n:'El jaque en h4',a:'e4 e5 f4 Bc5',i:'Las negras no aceptan el gambito. ¿Comer en e5?',m:`fxe5?? | Abre la diagonal del propio rey.
Qh4+ | | -h4e1
g3
Qxe4+ | Otro jaque, y la torre está a tiro. | -e4e1 -e4h1
Qe2
Qxh1 | Torre perdida.`,z:'Mejor: primero Cf3.'},
k:{n:'Castigo a f6',a:'e4 e5 f4 exf4 Nf3 g5 Bc4 f6',i:'Con f6 las negras debilitan todo alrededor del rey.',m:`Nxg5!! | Abre el camino de la dama.
fxg5
Qh5+ | | h5e8
Ke7
Qf7+
Kd6
Qd5+
Ke7
Qe5#`,z:'Mejor para las negras: Ag7.'},
l:[['Gambito del Alfil','e4 e5 f4 exf4 Bc4 Qh4+ Kf1','El rey se mueve, pero la dama negra perderá tiempo.'],['Gambito Muzio','e4 e5 f4 exf4 Nf3 g5 Bc4 g4 O-O gxf3 Qxf3','Da el caballo por un ataque enorme.'],['Contragambito Falkbeer','e4 e5 f4 d5 exd5 e4','Las negras responden con otro gambito.'],['Rehusado, variante Clásica','e4 e5 f4 Bc5 Nf3 d6','Las negras no aceptan y miran a g1.']]},

{id:'gambito-danes',t:'w',g:'Con 1.e4',n:'Gambito Danés',p:5,e:'Ataque',q:2,i:'Dos peones a cambio de dos alfiles furiosos.',v:'66G1V99QNNE',
r:'Defensa Schlechter',m:`e4
e5
d4
exd4
c3 | Ofrece otro peón. | c3d4
dxc3
Bc4 | Y uno más, para sacar el alfil. | c4f7
cxb2
Bxb2 | Los dos alfiles apuntan al rey negro. | c4f7 b2g7
d5 | Las negras devuelven un peón para respirar. | -d5c4
Bxd5
Nf6
Bxf7+ | Un cambio de damas conocido.
Kxf7
Qxd8
Bb4+ | Recuperan la dama. | -b4e1
Qd2
Bxd2+
Nxd2 | Igualdad: quedó un final parejo.`,
o:[['Entregar peones para abrir dos diagonales.','c4f7 b2g7',9],['Sacar todo y enrocar mientras el rival come.','>g1f3 >b1c3 b2g7',9]],
f:[['Las negras no han sacado ninguna pieza.','!b8 !g8 !f8 !c8',9],['Es fácil de recordar y sorprende.','c4f7 b2g7',9]],
c:[['Son dos peones menos: hay que atacar.','!c2 !a2',9],['Con d5 las negras se liberan.','-d7d5 !c4',9]],
x:{n:'Olvidar el alfil',a:'e4 e5 d4 exd4 c3 dxc3 Bc4 cxb2 Bxb2 d5',i:'El peón de d5 ataca el alfil.',m:`e5?? | Avanzar deja la pieza perdida. | -d5c4
dxc4
Qxd8+
Kxd8 | Las negras tienen una pieza y un peón de más.`,z:'Mejor: comer en d5 con el alfil.'},
k:{n:'La dama golosa',a:'e4 e5 d4 exd4 c3 dxc3 Bc4 cxb2 Bxb2 Qg5 Nf3 Qxg2',i:'La dama negra salió sola a comer.',m:`Rg1 | Gana un tiempo. | g1g2
Qh3
Bxf7+!! | Atrae al rey. | f3g5
Kxf7
Ng5+ | Tenedor al rey y a la dama. | g5f7 g5h3
Ke8
Nxh3 | Dama ganada.`},
l:[['Rehusado, defensa Sörensen','e4 e5 d4 exd4 c3 d5 exd5 Qxd5 cxd4','Las negras no aceptan y sacan la dama.'],['Apertura del Centro','e4 e5 d4 exd4 Qxd4 Nc6 Qe3','Recupera el peón con la dama, sin gambito.'],['Gambito Göring','e4 e5 Nf3 Nc6 d4 exd4 c3 dxc3 Nxc3','El mismo gambito con un solo peón.']]},

{id:'gambito-de-dama',t:'w',g:'Con 1.d4',n:'Gambito de Dama',p:3,e:'Clásica',q:2,i:'Ofrece el peón de c para quedarse con el centro.',v:'hq0lQiwCNTs',
r:'Defensa Tartakower',m:`d4 | Ocupa el centro protegido por la dama. | d1d4 *d4 *e5
d5
c4 | Ataca d5 desde el lado. | c4d5
e6 | Lo sostiene. | -e6d5
Nc3 | Suma presión en d5. | c3d5
Nf6
Bg5 | Clava el caballo. | g5f6 !d8
Be7 | Deshace la clavada.
e3 | Abre al alfil de f1. | f1c4
O-O
Nf3
h6
Bh4
b6 | El alfil negro saldrá por b7. | ->c8b7`,
o:[['Cambiar en d5 y quedarse con más centro.','c4d5 c3d5'],['Poner una torre en la columna c.','>a1c1 *c1']],
f:[['Más espacio con muy poco riesgo.','*c4 *d4'],['Casi siempre recupera el peón: no es un gambito de verdad.','*c4',3]],
c:[['Las negras son muy sólidas.','-e6d5 -f6d5'],['El punto b2 queda sin alfil.','!b2']],
x:{n:'La clavada que no era',a:'d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 cxd5 exd5',i:'El caballo de f6 parece clavado. ¿Comer en d5?',m:`Nxd5?? | El caballo sí puede moverse.
Nxd5! | Deja la dama.
Bxd8
Bb4+ | Solo hay una defensa. | -b4e1
Qd2
Bxd2+
Kxd2
Kxd8 | Las negras tienen una pieza de más.`,z:'Mejor: e3. Se llama la trampa del Elefante.'},
k:{n:'Peón servido',a:'d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Bf5',i:'El alfil negro salió pronto y d5 quedó flojo.',m:`Bxf6! | Quita al defensor. | c3d5
Qxf6
Nxd5 | Peón ganado, con ataque a la dama y a c7. | d5f6 d5c7
Qd8
Nc3 | Vuelve a casa con ventaja.`},
l:[['Variante del Cambio','d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Be7 e3 c6 Bd3 O-O Qc2','Aclara el centro y ataca en el flanco de dama.'],['Contragambito Albin','d4 d5 c4 e5 dxe5 d4','Las negras dan un peón por espacio.'],['Variante Vienesa','d4 d5 c4 e6 Nf3 Nf6 Nc3 dxc4 e4 Bb4 Bg5','Agudo: todos los peones centrales chocan.']]},

{id:'londres',t:'w',g:'Con 1.d4',n:'Sistema Londres',p:3,e:'Sistema',q:1,i:'El mismo esquema contra casi todo.',v:'lvf0HZHf8wk',
r:'Londres con c5',m:`d4
d5
Bf4 | El alfil sale antes de cerrarle el paso.
Nf6
e3 | Refuerza d4. | e3d4
c5 | Las negras golpean el centro. | -c5d4
c3 | Arma la pirámide. | *c3 *d4 *e3
Nc6
Nd2
e6
Ngf3 | Apoya el salto a e5. | f3e5
Bd6
Bg3 | Si cambian, se abre la columna h. | h2g3
O-O
Bd3 | Apunta a h7. | d3h7`,
o:[['Instalar un caballo en e5.','>f3e5 *e5'],['Atacar h7 con alfil y dama.','d3h7 !h7']],
f:[['Se juega casi igual siempre.','*c3 *d4 *e3 *g3'],['El alfil sale antes de que e3 lo encierre.','>c1f4',3]],
c:[['El peón de b2 queda sin defensa.','-d8b6 !b2'],['Presiona menos que otras aperturas.','-c5d4']],
x:{n:'La dama sale muy pronto',a:'d4 Nf6 Bf4 c5 e3 cxd4',i:'Hay que recuperar el peón. ¿Con qué pieza?',m:`Qxd4? | La dama se expone.
Nc6 | Gana un tiempo. | -c6d4
Qd1
e5 | Y otro con el alfil. | -e5f4 !f4`,z:'Mejor: comer con el peón de e3.'},
k:{n:'El salto a c7',a:'d4 d5 Bf4 c5 e3 Qb6 Nc3 Qxb2',i:'La dama negra comió en b2.',m:`Nxd5! | Toma el centro y mira a c7. | d5c7 f4c7
Nf6
Rb1 | Primero aleja a la dama. | b1b2
Qxa2
Nc7+ | Tenedor al rey y a la torre. | c7e8 c7a8
Kd8
Nxa8 | Torre ganada.`},
l:[['Londres contra la India de Rey','d4 Nf6 Bf4 g6 e3 Bg7 Nf3 O-O Be2 d6 h3','Contra el esquema de India de Rey.'],['Sistema Rapport-Jobava','d4 d5 Nc3 Nf6 Bf4','Con el caballo en c3: más agresivo.'],['Londres Acelerado contra Db6','d4 d5 Bf4 c5 e3 Nc6 c3 Qb6 Qb3','La forma segura de cuidar b2.']]},

{id:'catalana',t:'w',g:'Con 1.d4',n:'Apertura Catalana',p:5,e:'Posicional',q:3,i:'Un alfil en g2 que manda en toda la diagonal.',v:'Ge6ji3GCYSc',
r:'Catalana Abierta, línea clásica',m:`d4
Nf6
c4
e6
g3 | Prepara el alfil en g2. | >f1g2
d5
Bg2 | Presiona d5 desde lejos. | g2d5
Be7
Nf3
O-O
O-O
dxc4 | Las negras aceptan el peón. | !c4
Qc2 | Va a recuperarlo. | c2c4
a6
Qxc4
b5 | Ganan un tiempo. | -b5c4
Qc2
Bb7 | Las negras oponen su alfil. | -b7f3`,
o:[['Abrir la diagonal del alfil.','>f3e5 ~g2b7'],['Presionar la columna c.','c2c7 !c7']],
f:[['El rey blanco está muy seguro.','*g1 *g2'],['La presión dura hasta el final de la partida.','c2c7']],
c:[['El peón de c4 queda en el aire un rato.','!c4 -d5c4',11],['Exige paciencia: no hay ataque rápido.','']],
x:{n:'Comer y quedar clavado',a:'d4 Nf6 c4 e6 g3 c5 Nf3 cxd4 Nxd4 d5 Bg2 e5 Nf3 d4',i:'El peón de e5 está suelto.',m:`Nxe5?? | No vio el jaque.
Qa5+ | Ataca al rey y al caballo. | -a5e1 -a5e5
b4
Bxb4+
Nd2
Qxe5 | Caballo perdido.`,z:'Mejor: enrocar.'},
k:{n:'La diagonal abierta',a:'d4 Nf6 c4 e6 g3 d5 Bg2 dxc4 Nf3 b5 a4 c6 axb5 cxb5',i:'Las negras quieren quedarse con el peón de c4.',m:`Ne5!! | El alfil queda mirando a la torre de a8. | g2a8 !a8
Nd5 | Hay que tapar.
Nc3 | Otra pieza contra d5 y b5. | c3d5 c3b5`,z:'Las blancas recuperan el peón y quedan mejor.'},
l:[['Catalana Cerrada','d4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O c6 Qc2 Nbd7','Las negras sostienen d5 y esperan.'],['Catalana con Ab4+','d4 Nf6 c4 e6 g3 Bb4+ Bd2 Be7 Bg2 d5','El jaque descoloca el alfil blanco.'],['Catalana Abierta con a4','d4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O dxc4 Qc2 a6 a4','Impide b5 antes de recuperar el peón.']]},

{id:'inglesa',t:'w',g:'Otras primeras jugadas',n:'Apertura Inglesa',p:1,e:'Flexible',q:2,i:'Controla d5 desde el lado, sin mostrar el plan.',v:'it1PtOlqlEw',
r:'Cuatro Caballos con fianchetto',m:`c4 | Controla d5 sin ocupar el centro. | c4d5 *d5
e5
Nc3 | Refuerza d5. | c3d5
Nf6
Nf3 | Ataca e5. | f3e5
Nc6
g3 | El alfil irá a g2. | >f1g2
d5 | Las negras abren el centro.
cxd5
Nxd5
Bg2 | Mira a d5 y a toda la diagonal. | ~g2d5
Nb6
O-O
Be7
d3
O-O | Parece una Siciliana con los colores cambiados.`,
o:[['Dominar la gran diagonal.','>f3d2 ~g2b7'],['Avanzar en el flanco de dama.','>a2a3 >b2b4 >a1b1']],
f:[['Muy flexible: puede pasar a otras aperturas.','c4d5',1],['El alfil de g2 defiende y ataca.','*g1 *g2']],
c:[['Cede el centro al principio.','!d4 -c6d4 -e5d4'],['Hay que conocer muchos esquemas.','']],
x:{n:'El caballo sin casa',a:'c4 e5 Nf3 e4',i:'El peón ataca el caballo. ¿Adónde va?',m:`Ne5?? | Se mete en territorio rival.
d6 | Lo ataca. | -d6e5
Qa4+
c6 | Tapa el jaque: el caballo está perdido. | !e5`,z:'Mejor: Cd4.'},
k:{n:'El golpe en e5',a:'c4 e5 Nc3 Nf6 Nf3 Nc6 g3 d5 cxd5 Nxd5 Bg2 Be7',i:'El caballo de d5 y el de c6 están en la mira del alfil.',m:`Nxe5!! | Da el caballo un momento. | g2d5
Nxc3
Bxc6+ | Jaque intermedio. | c6e8
bxc6
dxc3 | Un peón de más y mejor estructura.`,z:'Si comen el caballo de e5, el alfil toma en d5.'},
l:[['Inglesa simétrica','c4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7','Los dos hacen lo mismo.'],['Sistema Botvinnik','c4 e5 Nc3 Nc6 g3 g6 Bg2 Bg7 e4 d6 Nge2','Un bloque de peones en c4 y e4.'],['Cuatro Caballos con Ab4','c4 e5 Nc3 Nf6 Nf3 Nc6 g3 Bb4','Las negras presionan el caballo de c3.']]},

{id:'reti',t:'w',g:'Otras primeras jugadas',n:'Apertura Réti',p:3,e:'Flexible',q:3,i:'Ataca el centro desde lejos con las piezas.',v:'Uk8gmgsytlc',
r:'Neocatalana rehusada',m:`Nf3 | Evita e5 y no se compromete. | f3e5 f3d4
d5
c4 | Golpea d5. | c4d5
e6
g3
Nf6
Bg2 | Primer alfil en la gran diagonal. | ~g2d5
Be7
O-O
O-O
b3 | Prepara el segundo alfil. | >c1b2
c5
Bb2 | Los dos alfiles cruzan el tablero. | b2f6 ~g2d5
Nc6
e3`,
o:[['Controlar el centro con los dos alfiles.','b2f6 c4d5 *d4 *e5'],['Romper con d4 cuando convenga.','>d2d4']],
f:[['El rey se pone a salvo muy pronto.','*g1 *g2'],['Puede pasar a la Catalana o a la Inglesa.','*c4 *g2']],
c:[['Las negras pueden ganar espacio con d4.','-d5d4 !d4'],['El juego es lento.','']],
x:{n:'Contar mal',a:'Nf3 d5 c4 d4 g3 Nc6 Bg2 e5',i:'Parece que un jaque en a4 recupera la pieza.',m:`Nxe5?? | El peón de e5 estaba defendido.
Nxe5
Qa4+ | Jaque… | a4e8
Bd7 | …pero se tapa atacando la dama. | -d7a4`,z:'Mejor: d3 y enrocar.'},
k:{n:'El caballo se aparta',a:'Nf3 d5 c4 dxc4 e3 b5 a4 c6 axb5 cxb5',i:'Las negras se aferran al peón de c4.',m:`Nd4! | Ataca b5 y abre la diagonal de la dama. | d4b5 >d1f3a8
a6
Qf3 | Amenaza la torre de a8. | f3a8
Ra7
Nxb5 | Recupera el peón con ventaja. | b5a7`},
l:[['Variante del Avance','Nf3 d5 c4 d4 g3 Nc6 Bg2 e5 d3','Una Benoni con los colores cambiados.'],['Ataque Indio de Rey','Nf3 d5 g3 Nf6 Bg2 e6 O-O Be7 d3 O-O Nbd2','El rey enroca primero y luego llega e4.'],['Réti aceptada','Nf3 d5 c4 dxc4 e3 Nf6 Bxc4 e6','Se recupera el peón sin problemas.']]},

{id:'siciliana',t:'b',g:'Contra 1.e4',n:'Defensa Siciliana',p:2,e:'Combativa',q:3,i:'Lucha por d4 desde el lado y evita la simetría.',v:'KlsHegOIeTI',
r:'Najdorf, Ataque Inglés',m:`e4
c5 | Controla d4 con un peón lateral. | c5d4 *d4
Nf3
d6 | Impide e5 y abre al alfil. | d6e5 c8g4
d4
cxd4 | Cambia un peón lateral por uno central.
Nxd4
Nf6 | Ataca e4. | f6e4
Nc3
a6 | La variante Najdorf: nada podrá saltar a b5. | *b5
Be3
e5 | Gana espacio y echa al caballo. | e5d4
Nb3
Be6 | El alfil vigila d5 y c4. | e6d5 e6c4`,
o:[['Presionar por la columna c.','>b8d7 *c8'],['Avanzar peones en el flanco de dama.','>b7b5b4']],
f:[['Dos peones centrales contra uno.','*d6 *e5 !e4'],['La columna c queda abierta para la torre.','*c8 *c7']],
c:[['La casilla d5 puede ser un hueco.','-c3d5 !d5'],['Las blancas atacan rápido a tu rey.','->f2f3 ->g2g4 !g8']],
x:{n:'Salto antes de tiempo',a:'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3',i:'En el Dragón tienta atacar el alfil de e3.',m:`Ng4?? | El rey todavía está en el centro. | g4e3
Bb5+ | | -b5e8
Bd7
Qxg4 | El caballo queda perdido: el alfil está clavado. | -b5d7`,z:'Mejor: Ag7 y enrocar.'},
k:{n:'La trampa siberiana',a:'e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 e6 Bc4 Qc7 O-O Nf6 Qe2 Ng4',i:'La dama negra apunta a h2. Las blancas echan al caballo.',m:`h3?? | Parece lógico.
Nd4!! | Ataca la dama y quita al defensor de h2. | d4e2 d4f3 c7h2
Nxd4
Qh2#`,z:'Mejor para las blancas: Cb5.'},
l:[['Variante Dragón','e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7','El alfil de g7 domina la gran diagonal.'],['Variante Sveshnikov','e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6','Cede d5 a cambio de mucha actividad.'],['Variante Scheveningen','e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 e6','Un centro pequeño y flexible.'],['Variante Alapin','e4 c5 c3','Las blancas quieren d4 con dos peones.'],['Siciliana Cerrada','e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 d6','Sin abrir el centro.']]},

{id:'francesa',t:'b',g:'Contra 1.e4',n:'Defensa Francesa',p:2,e:'Sólida',q:2,i:'Aguanta el centro blanco y luego lo derriba.',v:'qlfKMMCceKM',
r:'Variante Winawer',m:`e4
e6 | Prepara d5 con apoyo. | >d7d5
d4
d5 | Ataca e4. | d5e4
Nc3
Bb4 | Clava al caballo que defiende e4. | b4c3
e5 | Las blancas ganan espacio.
c5 | Golpea la base de la cadena. | c5d4 !d4
a3
Bxc3+ | Dobla los peones blancos.
bxc3
Ne7 | El caballo irá a f5. | >e7f5`,
o:[['Atacar la base de la cadena: d4.','c5d4 >b8c6 !d4'],['Abrir el juego en el flanco de dama.','>d8a5 !c3 !a3'],['Romper también con f6.','>f7f6 !e5']],
f:[['Un centro de roca.','*d5 *e6'],['El plan está claro: todo contra d4.','c5d4 !d4']],
c:[['El alfil de c8 queda encerrado.','!c8 !e6'],['Menos espacio para tu rey.','-d1g4 !g7']],
x:{n:'El peón de d4 con sorpresa',a:'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Bd3 cxd4 cxd4',i:'Hay dos atacantes sobre d4 y un defensor. ¿Comer?',m:`Nxd4?? | Falta mirar los jaques.
Nxd4
Qxd4
Bb5+ | Jaque, y la dama queda al descubierto. | -b5e8 -d1d4
Bd7
Qxd4 | Dama perdida.`,z:'Mejor: primero Ad7, y entonces d4 sí cae.'},
k:{n:'La dama entra en b2',a:'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Be2 cxd4 cxd4 Nh6',i:'Las blancas quieren doblar tus peones.',m:`Bxh6 | El alfil deja b2 sin defensa. | b6b2
Qxb2!! | No recupera la pieza todavía: ataca la torre. | b2a1
Be3? | Salva el alfil…
Qxa1 | …y pierde la torre.`,z:'Mejor para las blancas: Cbd2 y devolver el alfil.'},
l:[['Variante del Avance','e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6','Todo gira alrededor de d4.'],['Variante Tarrasch','e4 e6 d4 d5 Nd2 Nf6 e5 Nfd7','El caballo en d2 evita la clavada.'],['Variante Clásica','e4 e6 d4 d5 Nc3 Nf6 Bg5 Be7','Las negras deshacen la clavada.'],['Variante del Cambio','e4 e6 d4 d5 exd5 exd5','Simétrica: el alfil de c8 queda libre.']]},

{id:'caro-kann',t:'b',g:'Contra 1.e4',n:'Defensa Caro-Kann',p:2,e:'Sólida',q:1,i:'Como la Francesa, pero sin encerrar el alfil.',v:'C0Voll2z-tM',
r:'Avance, Botvinnik-Carls',m:`e4
c6 | Prepara d5: si las blancas cambian ahí, otro peón ocupará su lugar en el centro. | >d7d5
d4
d5 | Ataca e4 y obliga a decidir: avanzar, cambiar o defender. | d5e4
e5 | Avanza para ganar espacio y quitarle f6 al caballo. | -e5d6 -e5f6
c5 | Gasta otra jugada con el mismo peón porque d4 es lo que sostiene a e5. | c5d4 !d4
Nf3 | Defiende d4 y e5 a la vez. | -f3d4 -f3e5
Bg4 | Ata a ese defensor. Y sale ahora, antes de que e6 le cierre el paso. | ~g4d1 !f3
dxc5 | Gana un peón, pero e5 se queda sin el apoyo de d4. | !e5
Nc6 | No corre a recuperar c5: ataca e5, que ahora es el punto débil. | c6e5
c3 | Prepara b4 para quedarse con el peón de c5. | -b2b4
e6 | Abre el alfil que ataca c5. Ya no encierra al otro, que está fuera. | f8c5
Be3 | Defiende c5: quiere conservar el peón de más. | -e3c5
a6 | Tomar ya en e5 falla: Da4+, y tapar con la dama pierde por Ab5. Con a6 esa casilla queda cuidada. | a6b5 c6e5
Nbd2 | Apoya al caballo de f3, que estaba atado. | -d2f3
Nxe5 | Ahora sí: recupera el peón y queda con dos peones en el centro. | *e5`,
o:[['Golpear el centro ya en la tercera jugada.','c5d4 !d4',6],['Clavar el caballo que cuida el centro.','~g4d1 !f3',8],['Recuperar los peones de e5 y c5.','f8c5 *e5 !c5']],
f:[['El alfil sale antes de cerrar con e6.','g4f3 *g4',8],['Tienes dos peones en el centro; las blancas, ninguno.','e6d5 *d5 *e6']],
c:[['El peón de c gasta dos jugadas para llegar a c5.','>c7c6c5',6],['Las blancas pueden avanzar en el lado de la dama.','-b2b4'],['El rey sigue en el centro: cuidado con Da4+.','-d1a4 !e8']],
x:{n:'Tomar en e5 antes de tiempo',a:'e4 c6 d4 d5 e5 c5 Nf3 Bg4 dxc5 Nc6 c3 e6 Be3',i:'El peón de e5 parece libre. ¿Lo tomas ya?',m:`Nxe5?? | Todavía no: b5 está sin cuidar. | !b5
Qa4+! | Jaque y ataque al alfil. Si tapan con Dd7, Ab5 gana la dama. | -a4e8 -a4g4
Nc6 | Tapa el jaque, pero deja solo al alfil. | !g4
Qxg4 | Las blancas se llevan el alfil. | !g4`,z:'Mejor: primero a6. Así, tras Da4+, puedes tapar con Dd7.'},
k:{n:'Doble ataque con d4',a:'e4 c6 d4 d5 e5 c5 Nf3 Bg4 dxc5 Nc6 Be3 e6',i:'Las blancas quieren sacar el otro caballo.',m:`Nc3? | Parece natural, pero deja dos piezas al alcance del mismo peón. | !c3 !e3
d4! | Ataca caballo y alfil a la vez: solo una podrá salvarse. | d4c3 d4e3
Nxd4? | Si toman, el caballo deja de tapar a su dama. | !d1
Bxd1 | Por eso estaba atado: cae la dama. | *d1
Rxd1`,z:'Aunque no lo tomen, las blancas pierden una pieza.'},
l:[['Avance, variante Short','e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 Nd7 O-O Ne7 Nbd2 h6 Nb3 g5','Gana espacio y prepara Cg6 contra e5.',{6:'La más jugada: el alfil sale antes de cerrar con e6. | f5c2 *f5',8:'Ahora sí: el alfil ya está fuera. | e6d5',10:'Mira a e5 y apoya el golpe c5. | d7e5 d7c5',12:'Deja libre el camino a g6. | >e7g6',14:'Le abre una casa al alfil en h7. | *h7',15:'Las blancas frenan c5. | -b3c5'}],['Avance Short con c5','e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5 Be3 cxd4 Nxd4 Ne7','Golpea el centro enseguida.'],['Avance, variante Tal: trampa','e4 c6 d4 d5 e5 Bf5 h4 e6 g4 Be4 f3 Bg6 h5','¡Cuidado! Con e6 el alfil queda atrapado. Mejor es h5.'],['Variante Clásica','e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 h4 h6 Nf3 Nd7','El alfil sale con ganancia de tiempo y se guarda en h7.'],['Variante del Cambio','e4 c6 d4 d5 exd5 cxd5 Bd3 Nc6 c3 Nf6','Juego simple y parejo.'],['Ataque Panov','e4 c6 d4 d5 exd5 cxd5 c4 Nf6 Nc3','Las blancas buscan piezas activas.'],['Variante Fantasía: truco','e4 c6 d4 d5 f3 dxe4 fxe4 e5 dxe5 Qh4+ g3 Qxe4+ Qe2 Qxh1','Si toman en e5, la dama entra con jaque y gana la torre.'],['Variante Karpov: trampa de mate','e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nd7 Qe2 Ngf6 Nd6#','¡Cuidado! El peón de e7 está clavado y es mate.']]},

{id:'escandinava',t:'b',g:'Contra 1.e4',n:'Defensa Escandinava',p:2,e:'Directa',q:1,i:'Ataca e4 en la primera jugada.',v:'U6ykjD2-g5E',
r:'Variante Mieses',m:`e4
d5 | Golpea el centro de inmediato. | d5e4
exd5
Qxd5
Nc3 | Las blancas ganan un tiempo. | -c3d5
Qa5 | Una casilla segura y activa. | a5c3
d4
Nf6
Nf3
c6 | Deja una retirada a la dama. | >a5c7
Bc4
Bf5 | El alfil sale antes de e6. | f5c2
Bd2
e6 | Una estructura firme. | *c6 *e6`,
o:[['Montar la barrera c6 y e6.','*c6 *e6 e6d5'],['Sacar las piezas sin complicarse.','>b8d7 >f8e7 *g8']],
f:[['Pocas líneas que memorizar.','d5e4',2],['El alfil de c8 sale con facilidad.','>c8f5',12]],
c:[['La dama sale pronto y pierde un tiempo.','-c3d5 !d5',5],['Cuidado con los descubiertos sobre la dama.','->c3d5 !a5']],
x:{n:'La dama en c6',a:'e4 d5 exd5 Qxd5 Nc3',i:'La dama tiene que irse. ¿A c6?',m:`Qc6?? | Queda delante de su rey.
Bb5! | La clava: no puede escapar. | -b5c6 -~b5e8
Qxb5
Nxb5 | Dama por alfil.`,z:'Mejor: Da5, Dd6 o Dd8.'},
k:{n:'El tenedor en c2',a:'e4 d5 exd5 Nf6 d4 Nxd5 c4 Nb4 Qa4+ N8c6',i:'El caballo de c6 tapa el jaque y parece clavado.',m:`d5? | Las blancas lo atacan. | -d5c6
b5!! | Un peón para desviar a la dama. | b5a4
Qxb5
Nc2+ | La dama ya no cuida c2. | c2e1 c2a1
Kd1
Nxa1 | Torre ganada.`,z:'Mejor para las blancas: a3.'},
l:[['Defensa Gubinsky-Melts (Dd6)','e4 d5 exd5 Qxd5 Nc3 Qd6 d4 Nf6','La dama se queda más cerca del centro.'],['Variante Valenciana (Dd8)','e4 d5 exd5 Qxd5 Nc3 Qd8','La retirada más prudente.'],['Escandinava Moderna, Marshall','e4 d5 exd5 Nf6 d4 Nxd5','Recupera el peón con el caballo.'],['Gambito Islandés','e4 d5 exd5 Nf6 c4 e6','Da un peón por rapidez.']]},

{id:'petrov',t:'b',g:'Contra 1.e4',n:'Defensa Petrov',p:4,e:'Sólida',q:2,i:'No defiende e5: ataca e4.',v:'q90ZvU_JeOw',
r:'Ataque Clásico, Mason-Showalter',m:`e4
e5
Nf3
Nf6 | Contraataque simétrico. | f6e4
Nxe5
d6 | Primero echa al caballo. | d6e5
Nf3
Nxe4 | Y ahora sí recupera el peón.
d4
d5 | Sostiene el caballo del centro. | d5e4
Bd3
Nc6
O-O
Be7 | Listo para enrocar. | >e8g8`,
o:[['Mantener el caballo en e4.','d5e4 >f7f5'],['Sacar todo y presionar d4.','c6d4 >c8g4']],
f:[['Muy difícil de atacar.','*d5 *e4'],['Las piezas tienen buenas casillas.','c6d4 >e8g8']],
c:[['Las blancas pueden echar al caballo con c4 y Te1.','->f1e1 ->c2c4 !e4'],['Suele llevar a partidas parejas.','']],
x:{n:'Copiar demasiado',a:'e4 e5 Nf3 Nf6 Nxe5 Nxe4 Qe2',i:'La dama ataca el caballo de e4.',m:`Nf6?? | El caballo huye y abre la columna.
Nc6+ | Jaque de la dama; el caballo ataca la tuya. | -e2e8 -c6d8`,z:'Mejor: en la tercera jugada, d6 antes de comer en e4.'},
k:{n:'El Gambito Stafford',a:'e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 d3 Bc5',i:'Las negras dieron un peón. Las blancas clavan el caballo.',m:`Bg5?? | Parece fuerte. | -g5f6 !d8
Nxe4!! | Deja la dama. | e4f2 c5f2
Bxd8
Bxf2+ | | f2e1
Ke2
Bg4# | Mate con tres piezas pequeñas.`,z:'Mejor para las blancas: Ae2. Es un truco, no una defensa segura.'},
l:[['Ataque Clásico, Marshall','e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Bd6 O-O O-O c4 c6','Los dos alfiles apuntan al rey contrario.'],['Ataque Nimzowitsch','e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Nc3 Nxc3 dxc3','Las blancas enrocan largo y atacan.'],['Ataque Steinitz','e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 d5 Nxe5','Abre el centro en la tercera jugada.']]},

{id:'philidor',t:'b',g:'Contra 1.e4',n:'Defensa Philidor',p:4,e:'Resistente',q:1,i:'Sostiene e5 con un peón y espera.',v:'oXV1tlniiYA',
r:'Variante del León',m:`e4
e5
Nf3
d6 | Defiende e5 con el peón. | d6e5
d4
Nf6 | Contraataca e4. | f6e4
Nc3
Nbd7 | Refuerza e5. | d7e5
Bc4
Be7
O-O
O-O | Una muralla difícil de romper. | *e5 *d6 *g8`,
o:[['Sostener e5 y ganar espacio con c6 y b5.','>c7c6 >b7b5'],['Abrir el juego cuando esté todo listo.','e5d4 *e8']],
f:[['Pocas teorías, ideas simples.','*e5 *d6'],['Un centro firme.','d7e5 d6e5']],
c:[['Las piezas quedan algo apretadas.','!c8 !e7'],['f7 necesita atención.','-c4f7 !f7']],
x:{n:'El caballo equivocado',a:'e4 e5 Nf3 d6 d4 Nd7 Bc4',i:'Hay que tener cuidado con f7.',m:`Ngf6? | Natural, pero pierde material.
dxe5
Nxe5
Nxe5
dxe5
Bxf7+ | Desvía al rey de su dama. | -f7e8 -d1d8
Kxf7
Qxd8 | Se pierde la dama; un jaque en b4 solo recupera parte.`,z:'Mejor: c6, o jugar Cf6 en la jugada anterior.'},
k:{n:'El ataque que se da la vuelta',a:'e4 e5 Nf3 d6 d4 Nf6 Nc3 Nbd7 Bc4 Be7 Bxf7+ Kxf7 Ng5+ Kg8 Ne6 Qe8 Nxc7',i:'Las blancas dieron un alfil y ahora atacan dama y torre.',m:`Qg6!! | Deja la torre y va por el rey. | g6g2
Nxa8
Qxg2 | Ataca la otra torre. | g2h1
Rf1
exd4 | El ataque ahora es negro. | d4c3`},
l:[['Variante del Cambio','e4 e5 Nf3 d6 d4 exd4 Nxd4 Nf6 Nc3 Be7','Cede el centro y juega contra e4.'],['Variante Larsen','e4 e5 Nf3 d6 d4 exd4 Nxd4 g6','El alfil va a g7.'],['Contraataque Philidor','e4 e5 Nf3 d6 d4 f5','Muy arriesgado: ataca todo el centro.']]},

{id:'dos-caballos',t:'b',g:'Contra 1.e4',n:'Defensa de los Dos Caballos',p:6,e:'Combativa',q:2,i:'Contra la Italiana: ataca e4 y acepta el reto.',v:'OZIHQN6CVLk',
r:'Defensa Polerio, variante Suhle',m:`e4
e5
Nf3
Nc6
Bc4
Nf6 | Ataca e4 e invita a Cg5. | f6e4
Ng5 | Dos piezas contra f7. | -g5f7 -c4f7 !f7
d5 | Corta la diagonal. | d5c4
exd5
Na5 | Ataca el alfil. | a5c4
Bb5+
c6
dxc6
bxc6 | Un peón menos, mucha actividad. | c6b5
Be2
h6 | Echa al caballo. | h6g5
Nf3
e4 | Y otra vez. | e4f3`,
o:[['Ganar tiempos atacando las piezas blancas.','e4f3 >f8d6'],['Enrocar y lanzar todo contra el rey.','>c8g4 >f8d6 !h2']],
f:[['Piezas más activas que las blancas.','c8g4 f8d6 a5c4'],['El peón de e4 molesta mucho.','e4f3 *e4']],
c:[['Falta un peón: hay que mantener la iniciativa.','!c6 !a7'],['El caballo de a5 está en el borde.','!a5']],
x:{n:'El hígado frito',a:'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5',i:'¿Recuperar el peón con el caballo?',m:`Nxd5? | Es lo que esperan las blancas.
Nxf7! | Saca al rey. | -f7d8 -f7h8
Kxf7
Qf3+ | Ataca al rey y al caballo. | -f3f7 -f3d5
Ke6 | El rey tiene que defender en el centro.
Nc3 | Otra pieza contra d5. | -c3d5 -c4d5`,z:'Mejor: Ca5, atacando el alfil.'},
k:{n:'El contraataque Traxler',a:'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 Nxf7',i:'Las negras no defienden f7: atacan f2.',m:`Bxf2+!! | Saca al rey blanco. | f2e1
Kxf2
Nxe4+ | | e4f2
Kg1
Qh4 | Amenaza mate en f2. | h4f2
g3
Nxg3
hxg3
Qxg3+ | Como mínimo, jaque continuo. | g3g1`,z:'Es arriesgado: con Rf1 las blancas resisten mejor.'},
l:[['Gambito Escocés','e4 e5 Nf3 Nc6 Bc4 Nf6 d4 exd4 O-O Nxe4 Re1 d5','Las blancas abren el centro.'],['Variante Moderna con d3','e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7 O-O O-O','Se parece a la Italiana lenta.'],['Variante Fritz','e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nd4','El caballo salta al centro.']]},

{id:'pirc',t:'b',g:'Contra 1.e4',n:'Defensa Pirc',p:6,e:'Flexible',q:2,i:'Deja el centro a las blancas para atacarlo después.',v:'phAkJ5fOfDg',
r:'Variante Clásica',m:`e4
d6
d4
Nf6 | Ataca e4. | f6e4
Nc3
g6 | El alfil irá a g7. | >f8g7
Nf3
Bg7 | Mira a d4 y a b2. | ~g7d4
Be2
O-O | | *g8
O-O
c6 | Prepara b5 o e5. | >b7b5 >e7e5`,
o:[['Golpear el centro con e5 o c5.','>e7e5 !d4'],['Ganar espacio con b5.','>b7b5 !c3']],
f:[['El rey enroca muy rápido.','*g8 *g7'],['El alfil de g7 pesa toda la partida.','*g7 ~g7d4']],
c:[['Las blancas tienen más espacio.','->e4e5 ->d4d5'],['Pueden atacar tu enroque.','->c1h6 !g7']],
x:{n:'Encerrar a tu dama',a:'e4 d6 d4 g6 Nf3 Bg7 Bc4',i:'¿Desarrollar el caballo a d7?',m:`Nd7?? | Tapa la salida de la dama.
Bxf7+! | Saca al rey. | -f7e8
Kxf7
Ng5+
Ke8
Ne6 | La dama no tiene adónde ir. | -e6d8 !d8`,z:'Mejor: Cf6 y enrocar.'},
k:{n:'El peón que se devuelve',a:'e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 c5 dxc5 Qa5',i:'La dama clava el caballo de c3. ¿Y si comen en d6?',m:`cxd6? | Muy golosas.
Nxe4!! | El caballo de c3 no puede tomar. | a5c3 g7c3
dxe7
Nxc3 | Material parejo y piezas más activas. | c3d1`,z:'Mejor para las blancas: Ad3.'},
l:[['Ataque Austriaco','e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 O-O','Tres peones blancos al ataque.'],['Ataque 150','e4 d6 d4 Nf6 Nc3 g6 Be3 Bg7 Qd2','Las blancas quieren cambiar el alfil de g7.'],['Defensa Moderna','e4 g6 d4 Bg7 Nc3 d6','El caballo de g8 espera.']]},

{id:'alekhine',t:'b',g:'Contra 1.e4',n:'Defensa Alekhine',p:2,e:'Provocadora',q:3,i:'Invita a los peones a avanzar para atacarlos después.',v:'lG2h1fFbvQM',
r:'Variante Moderna',m:`e4
Nf6 | Provoca el avance. | f6e4
e5
Nd5 | El caballo se queda en el centro. | *d5
d4
d6 | Empieza a golpear. | d6e5
Nf3
Bg4 | Presiona a un defensor de e5. | g4f3
Be2
e6
O-O
Be7`,
o:[['Derribar el peón de e5.','d6e5 >b8c6 !e5'],['Cambiar piezas y jugar contra los peones avanzados.','g4f3 !e5 !d4']],
f:[['Saca al rival de sus libros.','f6e4',2],['Los peones blancos avanzados son un blanco.','d6e5 !e5']],
c:[['Las blancas ganan espacio con c4.','->c2c4 !d5'],['Hay que atacar a tiempo o quedas apretado.','!d5 !b8']],
x:{n:'El caballo perseguido',a:'e4 Nf6 e5',i:'El caballo debe moverse. ¿A e4?',m:`Ne4?! | Se aleja demasiado.
d3
Nc5
d4
Ne6
d5
Nc5
b4
Ne4? | Ya casi no quedan casillas.
Qd4 | El caballo está atrapado. | -d4e4 !e4`,z:'Mejor: Cd5.'},
k:{n:'Contra Ac4',a:'e4 Nf6 Bc4',i:'Las blancas olvidan defender e4.',m:`Nxe4! | Peón gratis. | e4f2
Bxf7+ | Lo esperado: un jaque para recuperar la pieza.
Kxf7
Qh5+
Kg8
Qd5+ | Ataca al rey y al caballo. | -d5g8 -d5e4
e6
Qxe4
d5 | Las negras dominan el centro con tiempo. | d5e4 *d5 *e6`},
l:[['Ataque de los Cuatro Peones','e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 f4 dxe5 fxe5 Nc6','Las blancas ocupan todo; hay que atacar ya.'],['Variante del Cambio','e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 exd6 cxd6','Más tranquila.'],['Variante Escandinava','e4 Nf6 Nc3 d5','Las blancas no avanzan el peón.']]},

{id:'ortodoxa',t:'b',g:'Contra 1.d4',n:'Defensa Ortodoxa',p:8,e:'Clásica',q:2,i:'Rehúsa el gambito y no regala nada.',v:'zPGZ50EhqHg',
r:'Sistema Capablanca',m:`d4
d5
c4
e6 | Sostiene d5 con un peón. | e6d5
Nc3
Nf6
Bg5
Be7 | Deshace la clavada. | e7f6
e3
O-O | | *g8
Nf3
Nbd7 | Apoya c5 y e5. | >c7c5 >e6e5
Rc1
c6
Bd3
dxc4 | Espera a que el alfil se mueva para tomar.
Bxc4
Nd5 | Cambia piezas para tener más aire. | d5c3 e7g5`,
o:[['Liberarse con c5 o e5.','>e6e5 !d4'],['Cambiar piezas para aliviar la posición.','e7g5 d5c3']],
f:[['No deja debilidades.','*c6 *e6 *g8'],['Enseña a jugar los centros cerrados.','']],
c:[['El alfil de c8 tarda en salir.','!c8'],['Menos espacio que las blancas.','->e3e4 !d5']],
x:{n:'La dama sin salida',a:'d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 Nf3 Be7 e3 O-O Rc1 Re8 Qc2 a6 cxd5 exd5 Bd3 c6 O-O Ne4 Bf4',i:'Falta sostener el caballo de e4.',m:`f5?? | Descuida c7.
Nxd5! | Si lo toman, el alfil entra en c7. | -f4c7 !c7
cxd5
Bc7 | La dama está atrapada en su casa. | -c7d8 !d8`,z:'Mejor: Cdf6. Es la trampa de Rubinstein.'},
k:{n:'El alfil de g5 colgado',a:'d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 e3 c6 Nf3 Qa5 Nd2',i:'La dama mira a g5 por la quinta fila.',m:`dxc4! | Abre la fila. | a5g5
Nxc4?? | Olvida el alfil.
Qxg5 | Alfil ganado.`,z:'Mejor para las blancas: cambiar en f6. Es la Cambridge Springs.'},
l:[['Defensa Tartakower','d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bh4 b6','El alfil sale por b7.'],['Defensa Cambridge Springs','d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 e3 c6 Nf3 Qa5','La dama clava el caballo y mira a g5.'],['Defensa Lasker','d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bh4 Ne4','Cambia varias piezas de golpe.']]},

{id:'eslava',t:'b',g:'Contra 1.d4',n:'Defensa Eslava',p:4,e:'Sólida',q:2,i:'Defiende d5 sin encerrar el alfil de c8.',v:'ZSo2qKa4k7Q',
r:'Variante Checa, sistema clásico',m:`d4
d5
c4
c6 | Sostiene d5 y deja libre al alfil. | c6d5 c8f5
Nf3
Nf6
Nc3
dxc4 | Ahora sí toma: puede defenderlo con b5. | >b7b5
a4 | Lo impide. | -a4b5
Bf5 | El alfil sale a tiempo. | f5e4
e3
e6
Bxc4
Bb4 | Todas las piezas tienen buenas casillas. | b4c3`,
o:[['Controlar e4 con alfil y caballo.','f5e4 f6e4 b4c3'],['Enrocar y jugar c5 o e5.','>e8g8 >c6c5']],
f:[['El alfil de c8 no se queda encerrado.','>c8f5',10],['Una estructura muy resistente.','*c6 *e6']],
c:[['Las blancas pueden ganar espacio con e4.','->e3e4 !f5'],['b7 puede quedar sin defensa.','-d1b3 !b7']],
x:{n:'El alfil sale muy pronto',a:'d4 d5 c4 c6 Nf3 Bf5 cxd5 cxd5 Qb3',i:'La dama ataca b7, que el alfil dejó solo.',m:`b6?? | Debilita la gran diagonal.
e4! | Abre el centro. | -e4f5 -f1b5
dxe4
Ne5 | Todo apunta a f7 y b5. | -b3f7 -e5f7 -f1b5`,z:'Mejor: Cc6, o sacar el alfil más tarde.'},
k:{n:'Pieza por tres peones',a:'d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 Ne5 e6 f3 Bb4 e4',i:'Las blancas atacan el alfil de f5.',m:`Bxe4!! | Lo entrega por el centro.
fxe4
Nxe4 | Ataca c3 con dos piezas. | e4c3 b4c3
Bd2
Qxd4 | Tres peones y el rey blanco al descubierto. | d4e5 !e1`,z:'Es una línea conocida y muy complicada para los dos.'},
l:[['Semieslava','d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 e3 Nbd7','Mezcla la Eslava con la Ortodoxa.'],['Variante del Cambio','d4 d5 c4 c6 cxd5 cxd5 Nc3 Nf6','Simétrica y pareja.'],['Variante Chebanenko','d4 d5 c4 c6 Nf3 Nf6 Nc3 a6','Prepara b5 sin comprometerse.']]},

{id:'dama-aceptado',t:'b',g:'Contra 1.d4',n:'Gambito de Dama Aceptado',p:4,e:'Activa',q:2,i:'Toma el peón y ataca el centro después.',v:'Z2Vt42Q0bZM',
r:'Defensa Clásica',m:`d4
d5
c4
dxc4 | Acepta, sin intención de quedarse el peón.
Nf3
Nf6 | Impide e4. | f6e4
e3
e6
Bxc4
c5 | Golpea el centro. | c5d4
O-O
a6 | Prepara b5 con tiempo. | >b7b5 !c4`,
o:[['Ganar un tiempo con b5 y abrir paso al alfil.','>b7b5 !c4'],['Cambiar en d4 y jugar contra el peón aislado.','c5d4 !d4']],
f:[['Piezas libres y sin ahogos.','>b8c6 >f8d6'],['Los planes son fáciles de recordar.','c5d4 >b7b5']],
c:[['Las blancas dominan el centro al principio.','->e3e4 !d5'],['Si te aferras al peón, te castigan.','!c4',4]],
x:{n:'Defender el peón',a:'d4 d5 c4 dxc4 e3',i:'¿Quedarse con el peón de c4?',m:`b5? | Debilita la gran diagonal.
a4
c6? | Sigue insistiendo.
axb5
cxb5
Qf3 | La torre de a8 no tiene defensa. | -f3a8 !a8`,z:'Mejor: devolverlo y jugar Cf6 y e6.'},
k:{n:'El peón de d4',a:'d4 d5 c4 dxc4 Qa4+ Nc6 Nf3 Bg4',i:'Las blancas quieren recuperar el peón con la dama.',m:`Qxc4? | Olvida quién defiende d4. | -c4d4
Bxf3! | Quita al defensor. | c6d4 d8d4
exf3
Qxd4 | Peón ganado. | c6d4`,z:'Mejor para las blancas: e3 o Cc3.'},
l:[['Variante Central','d4 d5 c4 dxc4 e4 e5 Nf3 exd4 Bxc4 Nc6','Las blancas ocupan todo el centro.'],['Variante Antigua','d4 d5 c4 dxc4 e3 e5 Bxc4 exd4 exd4','Las negras se liberan enseguida.'],['Defensa Bogoljubow','d4 d5 c4 dxc4 Nf3 Nf6 Nc3 a6 e4 b5','Las blancas dan el peón por el centro.']]},

{id:'tarrasch',t:'b',g:'Contra 1.d4',n:'Defensa Tarrasch',p:6,e:'Activa',q:3,i:'Acepta un peón aislado por piezas muy libres.',v:'rOkz06IyyQ4',
r:'Tarrasch Clásica',m:`d4
d5
c4
e6
Nc3
c5 | Golpea el centro sin esperar. | c5d4
cxd5
exd5
Nf3
Nc6 | Suma presión en d4. | c6d4
g3
Nf6
Bg2 | Las blancas apuntan a d5. | -~g2d5
Be7
O-O
O-O | Todas las piezas negras tienen salida. | c8g4 *g8`,
o:[['Usar la actividad de las piezas.','c8g4 >f8e8 >f6e4'],['Ganar espacio con c4 o abrir con el cambio en d4.','>c5c4 c5d4']],
f:[['Ninguna pieza queda encerrada.','c8g4 >f8e8'],['El peón de d5 apoya un caballo en e4.','>f6e4 d5e4']],
c:[['El peón de d5 puede quedar aislado y débil.','-~g2d5 -c3d5 !d5'],['En los finales sufre.','!d5']],
x:{n:'El salto con la dama floja',a:'d4 d5 c4 e6 Nc3 c5 cxd5 exd5 Nf3 Nc6 g3 Bg4 Bg2 Nf6 O-O Be7 Bg5',i:'El caballo quiere entrar en e4.',m:`Ne4? | Empieza una cadena de cambios.
Bxe7
Nxc3
Bxd8
Nxd1
Rfxd1
Rxd8
dxc5 | Al final falta un peón, y d5 está débil. | -d1d5 !d5`,z:'Mejor: cambiar en d4 o jugar c4.'},
k:{n:'El peón que ahoga al caballo',a:'d4 d5 c4 e6 Nc3 c5 cxd5 exd5 dxc5 d4',i:'El peón ataca el caballo. Solo hay una buena casilla.',m:`Nb5? | Parece activo.
Qa5+! | Jaque y ataque al caballo. | a5e1 a5b5
Bd2
Qxb5 | Caballo ganado.`,z:'Mejor para las blancas: Ce4.'},
l:[['Gambito Schara','d4 d5 c4 e6 Nc3 c5 cxd5 cxd4','Las negras dan un peón por actividad.'],['Semi-Tarrasch','d4 d5 c4 e6 Nc3 Nf6 Nf3 c5 cxd5 Nxd5','Toma con el caballo y evita el peón aislado.'],['Variante Sueca','d4 d5 c4 e6 Nc3 c5 cxd5 exd5 Nf3 Nc6 g3 c4','Las negras ganan espacio en el flanco de dama.']]},

{id:'nimzo-india',t:'b',g:'Contra 1.d4',n:'Defensa Nimzo-India',p:6,e:'Estratégica',q:3,i:'Clava el caballo de c3 para frenar e4.',v:'sfHK5vmbW88',
r:'Sistema Gligoric',m:`d4
Nf6 | Controla e4 y d5. | f6e4 f6d5
c4
e6 | Abre al alfil. | f8b4
Nc3
Bb4 | La clavada: e4 queda bajo control. | b4c3 !e4
e3
O-O
Bd3
d5 | Discute el centro. | d5c4
Nf3
c5 | Y lo golpea por el otro lado. | c5d4
O-O`,
o:[['Controlar e4 con piezas.','f6e4 b4c3'],['Doblar los peones de c y atacarlos.','b4c3 !c4']],
f:[['Desarrollo rápido y muchas opciones.','*g8 *b4'],['Presiona el centro por los dos lados.','c5d4 d5c4']],
c:[['Sueles entregar un alfil por un caballo.','->a2a3 !b4'],['Las blancas pueden abrir el juego para sus alfiles.','->e3e4']],
x:{n:'El alfil sin escape',a:'d4 Nf6 c4 e6 Nc3 Bb4 a3',i:'Le preguntan al alfil qué va a hacer.',m:`Ba5?? | Retrocede al lado equivocado.
b4
Bb6
c5 | El alfil quedó encerrado. | -c5b6 !b6`,z:'Mejor: tomar en c3.'},
k:{n:'La clavada se da la vuelta',a:'d4 Nf6 c4 e6 Nc3 Bb4 Bg5 c5',i:'El alfil de g5 salió y dejó solo el flanco de dama.',m:`e3? | Demasiado lento.
Qa5! | Dos piezas contra c3. | ~a5c3 b4c3
Bxf6
Bxc3+
bxc3
Qxc3+ | Ataca al rey y a la torre. | c3e1 c3a1
Ke2
gxf6 | El rey blanco ya no puede enrocar. | !e2`,z:'Mejor para las blancas: d5 o Cf3.'},
l:[['Variante Clásica','d4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O a3 Bxc3+ Qxc3','Evita los peones doblados.'],['Variante Sämisch','d4 Nf6 c4 e6 Nc3 Bb4 a3 Bxc3+ bxc3 c5','Las blancas aceptan doblarse por el centro.'],['Variante Leningrado','d4 Nf6 c4 e6 Nc3 Bb4 Bg5 h6 Bh4 c5 d5','Dos clavadas a la vez.']]},

{id:'india-de-dama',t:'b',g:'Contra 1.d4',n:'Defensa India de Dama',p:6,e:'Posicional',q:3,i:'Pelea por e4 con el alfil de casillas claras.',v:'G24jnwdPWuU',
r:'Variante del Fianchetto',m:`d4
Nf6
c4
e6
Nf3
b6 | El alfil saldrá por b7 o a6. | >c8b7
g3
Ba6 | Ataca c4 y molesta. | a6c4
b3
Bb4+ | Un jaque que descoloca. | b4e1
Bd2
Be7 | El alfil blanco quedó peor en d2. | !d2
Bg2
c6 | Prepara d5. | >d7d5`,
o:[['Controlar e4 sin poner peones ahí.','f6e4 !e4'],['Jugar d5 con todo apoyado.','>d7d5 c6d5']],
f:[['Muy pocas debilidades.','*b6 *c6 *e6'],['Las piezas blancas se estorban.','a6c4 !d2']],
c:[['Las blancas tienen algo más de espacio.','->e2e4'],['El flanco de dama queda un poco flojo.','!c6 !a7']],
x:{n:'La trampa de Monticelli',a:'d4 Nf6 c4 e6 Nf3 Bb4+ Bd2 Bxd2+ Qxd2 b6 g3 Bb7 Bg2 O-O Nc3 Ne4 Qc2',i:'Hay un caballo en e4. ¿Cambiarlo?',m:`Nxc3?! | Abre la puerta a un doble golpe.
Ng5! | Amenaza mate en h7 y el alfil de b7. | -c2h7 -g2b7
Ne4
Bxe4
Bxe4
Qxe4
Qxg5
Qxa8 | Las blancas ganan torre por caballo.`,z:'Mejor: f5 o d5.'},
k:{n:'El tenedor de peón',a:'d4 Nf6 c4 e6 Nf3 b6 e3 Bb7 Bd3 Bb4+ Nbd2 O-O O-O d5 a3 Be7',i:'Las blancas quieren un gran centro.',m:`e4? | Demasiado pronto.
dxe4! | Ataca el alfil y el caballo. | e4d3 e4f3
Nxe4
Nxe4
Re1
Nf6 | Pieza de más.`,z:'Mejor para las blancas: primero cambiar en d5.'},
l:[['Variante Clásica','d4 Nf6 c4 e6 Nf3 b6 g3 Bb7 Bg2 Be7 O-O O-O','La forma clásica.'],['Variante Petrosian','d4 Nf6 c4 e6 Nf3 b6 a3 Bb7 Nc3 d5','a3 impide la clavada.'],['Sistema Spassky','d4 Nf6 c4 e6 Nf3 b6 e3 Bb7 Bd3 d5','Las blancas van más despacio.']]},

{id:'india-de-rey',t:'b',g:'Contra 1.d4',n:'Defensa India de Rey',p:8,e:'Ataque',q:3,i:'Cede el centro y luego ataca al rey blanco.',v:'yF74N2rwExs',
r:'Defensa Aronin-Taimanov',m:`d4
Nf6
c4
g6 | El alfil irá a g7. | >f8g7
Nc3
Bg7 | La pieza más importante de la defensa. | ~g7d4
e4
d6 | Frena e5. | d6e5
Nf3
O-O
Be2
e5 | Golpea el centro. | e5d4
O-O
Nc6 | Presiona d4. | c6d4
d5
Ne7 | El caballo va al flanco de rey.`,
o:[['Romper con f5 y atacar al rey.','>f6d7 >f7f5 !e4'],['Lanzar los peones contra el enroque.','>f7f5f4 >g6g5g4']],
f:[['Ataques muy peligrosos.','>f7f5f4 !g1'],['Un plan claro cuando el centro se cierra.','*e5 *d6 >f7f5']],
c:[['Las blancas son más rápidas en el flanco de dama.','->b2b4 ->c4c5 !d6'],['Menos espacio: no conviene cambiar el alfil de g7.','!g7']],
x:{n:'e5 con el alfil en g5',a:'d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Be2 O-O Bg5',i:'La jugada temática… en mal momento.',m:`e5? | El caballo de f6 está clavado. | -g5f6
dxe5
dxe5
Qxd8
Rxd8
Nd5 | Ataca f6, e7 y c7. | -d5f6 -d5e7 -d5c7`,z:'Mejor: c5 o h6 primero.'},
k:{n:'El peón de e5 no es gratis',a:'d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 dxe5 dxe5 Qxd8 Rxd8',i:'Las blancas creen que ganan un peón.',m:`Nxe5?! | Abre la diagonal del alfil.
Nxe4!! | El alfil de g7 ataca e5. | g7e5
Nxe4
Bxe5 | Peón recuperado y buen final.`},
l:[['Variante Sämisch','d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3','Las blancas enrocan largo y atacan.'],['Ataque de los Cuatro Peones','d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f4 O-O Nf3 c5','Un centro enorme que hay que atacar ya.'],['Variante del Fianchetto','d4 Nf6 c4 g6 g3 Bg7 Bg2 O-O Nf3 d6','El rey blanco se protege mejor.']]},

{id:'grunfeld',t:'b',g:'Contra 1.d4',n:'Defensa Grünfeld',p:6,e:'Dinámica',q:3,i:'Regala el centro para bombardearlo.',v:'-D3NTn4-ToQ',
r:'Variante del Cambio, clásica',m:`d4
Nf6
c4
g6
Nc3
d5 | Ofrece el centro. | d5c4
cxd5
Nxd5
e4
Nxc3 | Cambia y deja un centro grande.
bxc3
Bg7 | Empieza el bombardeo. | g7d4
Bc4
c5 | Otro golpe a d4. | c5d4
Ne2
Nc6 | Y otro más. | c6d4
Be3
O-O
O-O`,
o:[['Atacar d4 con todo.','g7d4 c5d4 c6d4 !d4'],['Usar la columna c después de cambiar.','c5d4 >c8d7']],
f:[['El alfil de g7 es una pieza enorme.','g7d4 !d4'],['Tienes mayoría de peones en el flanco de dama.','*a7 *b7']],
c:[['Si el centro blanco avanza, aplasta.','->d4d5 ->e4e5'],['Exige conocer bien las líneas.','']],
x:{n:'d5 una jugada tarde',a:'d4 Nf6 c4 g6 Nc3 Bg7 e4',i:'Las blancas ya jugaron e4.',m:`d5? | La idea es buena, pero llega tarde.
e5! | El caballo pierde su casilla. | -e5f6
Ne4
Nxd5 | Peón menos y poco a cambio.`,z:'Mejor: d6, y será una India de Rey.'},
k:{n:'El centro se come la torre',a:'d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Ba3 c5',i:'El peón de c5 parece gratis.',m:`dxc5? | Abre la diagonal del alfil. | g7c3
Bxc3+! | Ataca al rey y a la torre. | c3e1 c3a1
Ke2
Bxa1
Qxa1 | Torre por alfil, y el rey blanco en el centro.`,z:'Mejor para las blancas: tomar con el alfil.'},
l:[['Variante del Cambio, moderna','d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Nf3 c5 Rb1','La torre evita la diagonal de g7.'],['Variante Rusa','d4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7 Qb3 dxc4 Qxc4 O-O e4','La dama presiona d5.'],['Ataque Brinckmann','d4 Nf6 c4 g6 Nc3 d5 Bf4 Bg7 e3','Más tranquila.']]},

{id:'holandesa',t:'b',g:'Contra 1.d4',n:'Defensa Holandesa',p:2,e:'Ataque',q:3,i:'Controla e4 con el peón de f y busca al rey.',v:'vFq1whwRbUI',
r:'Holandesa Clásica',m:`d4
f5 | Controla e4 desde el lado. | f5e4 *e4
g3
Nf6 | Más control de e4. | f6e4
Bg2
e6
Nf3
Be7
O-O
O-O
c4
d6 | Prepara e5. | >e6e5
Nc3`,
o:[['Llevar la dama a h5 y atacar.','>d8e8h5'],['Avanzar e5 en buen momento.','>e6e5 !d4'],['Instalar un caballo en e4.','>f6e4 *e4']],
f:[['Rompe la simetría y busca ganar.','*f5 f5e4'],['La torre de f8 ya está bien puesta.','*f8 *f5']],
c:[['El rey pierde un peón protector.','!g8 !f7'],['La diagonal h5-e8 es peligrosa al principio.','!e8 !g6',2],['El alfil de c8 tarda en salir.','!c8 !e6']],
x:{n:'Mate en siete',a:'d4 f5 Bg5 h6 Bh4 g5 Bg3 f4 e3',i:'El alfil parece encerrado. ¿Comerlo?',m:`fxg3?? | Se olvida de la diagonal del rey. | !e8
Qh5# | | -h5e8`,z:'Mejor: contra Ag5, jugar g6 o d5.'},
k:{n:'La dama apurada',a:'d4 f5 e4 fxe4',i:'Es el Gambito Staunton. Las blancas atacan enseguida.',m:`Qh5+? | Jaque prematuro. | -h5e8
g6
Qe5? | Ataca la torre de h8. | -e5h8
Nf6 | Tapa y defiende e4. | f6e4
Nc3
Nc6! | Echa a la dama con más desarrollo. | c6e5`,z:'Mejor para las blancas: Cc3.'},
l:[['Muro de Piedra','d4 f5 g3 Nf6 Bg2 e6 Nf3 d5 O-O Bd6 c4 c6','Peones en f5, e6, d5 y c6: controla e4.'],['Variante Leningrado','d4 f5 g3 Nf6 Bg2 g6 Nf3 Bg7 O-O O-O','Mezcla con la India de Rey.'],['Gambito Staunton','d4 f5 e4 fxe4 Nc3 Nf6 Bg5','Las blancas dan un peón para atacar pronto.']]}
];
