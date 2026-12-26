/* Chess de L · Estructuras de peones. Mismo formato y señales que aperturas-datos.js (explicado allí), con estas diferencias:
   t  'c' centro cerrado, 'a' centro abierto · y  bando que forma la estructura ('w' o 'b') · e  los peones que la forman
   r, m  de qué apertura nace y sus jugadas · o  el esqueleto
   f, w  qué buscan las blancas y su plan jugado · c, b  qué buscan las negras y su plan jugado
   w, b, x  {n nombre, a jugadas previas (si falta, las de m; si empieza por +, las de m y esas), i presentación, m jugadas, z final}
   El tablero se gira solo: f y w se ven con blancas, c y b con negras, x desde quien aprovecha el error, y lo demás desde «y»
   (una línea de l con los colores cambiados lleva {y:'w'} o {y:'b'} al final).
   Señal nueva: ^ deja solo los peones y une los que se protegen. Las señales con - son del lado contrario a «y».
   Comprobar después de cada cambio: python3 tools/estructuras/validar.py --motor RUTA_DE_STOCKFISH */
window.ESTRUCTURAS=[
{id:'francesa',t:'c',y:'w',g:'Cadenas',n:'Cadena francesa',e:'d4 y e5 contra d5 y e6',q:1,i:'Dos cadenas se miran: quien ataque mejor la base gana terreno.',
r:'Defensa Francesa',m:`e4
e6
d4
d5
e5 | Aquí nace la cadena: el peón de d4 sostiene al de e5. | d4e5
c5 | Las negras van directo a la base. | -c5d4
c3 | La base recibe apoyo. | c3d4
Nc6 | | -c6d4
Nf3
Qb6 | Otra pieza contra d4. | -~b6d4
Be2
cxd4
cxd4
Nh6
Nc3
Nf5 | Tres atacantes sobre d4: esa es la lucha. | -f5d4 -c6d4 -b6d4`,
o:[['Quita las piezas: quedan d4 y e5 contra d5 y e6.','^'],['La cadena blanca apunta al flanco de rey; la negra, al de dama.','^ *e5 *d4'],['Una cadena se ataca por la base: aquí, d4 y f7.','^ !d4 !f7']],
f:[['Echar al caballo de f5 con g4.','>g2g4'],['Sostener d4: mientras viva, hay más espacio.','f3d4 d1d4'],['El alfil de c8 está encerrado por sus peones. No se lo cambies.','!c8']],
w:{n:'La marea f4 y f5',a:'e4 e6 d4 d5 Nc3 Nf6 e5 Nfd7 f4 c5 Nf3 Nc6 Be3',i:'La misma cadena, con el peón de f ya en marcha.',m:`a6
Qd2
b5 | Las negras corren por su lado. | ->b5b4
dxc5
Bxc5
Bxc5
Nxc5
Qf2 | La dama mira c5. | f2c5
Qb6
Bd3 | El alfil apunta al enroque. | d3h7
b4
Ne2
a5
O-O
Ba6
f5! | Golpe contra e6: el flanco de rey se abre. | f5e6`,z:'Las blancas atacan donde su cadena les da espacio.'},
c:[['Cargar contra d4 con todo.','-b6d4 -c6d4 -f5d4'],['Después, golpear la cabeza con f6.','->f7f6'],['Dar aire al alfil malo por d7.','->c8d7']],
b:{n:'f6 rompe la cabeza',a:'e4 e6 d4 d5 Nd2 Nf6 e5 Nfd7 Bd3 c5 c3 Nc6 Ne2',i:'Primero la base, luego la cabeza.',m:`cxd4 | La base.
cxd4
f6! | La cabeza. | -f6e5
exf6
Nxf6 | Queda débil e6, pero las piezas respiran. | !e6
O-O
Bd6
Nf3
O-O | La torre ya tiene su columna. | -~f8f3
Bf4
Bxf4
Nxf4
Ne4 | Y el caballo, su casilla en el centro. | -d5e4`,z:'Un peón débil a cambio de piezas activas.'},
x:{n:'Romper con el rey en el centro',a:'e4 e6 d4 d5 e5',i:'Las negras quieren deshacer la cadena de golpe.',m:`f6?! | Abre el camino hacia su propio rey.
Bd3 | El alfil ya mira h7. | d3h7
fxe5?
Qh5+ | | h5e8
g6
Bxg6+
hxg6
Qxh8 | La torre de la esquina cae.`,z:'Primero c5 y las piezas. El avance f6 llega después.'},
l:[['Caro-Kann, avance','e4 c6 d4 d5 e5 c5 c3 Nc6 Nf3 cxd4 cxd4 Bg4','La misma cadena, pero con el alfil negro ya fuera.'],['Siciliana Alapín','e4 c5 c3 e6 d4 d5 e5 Nc6 Nf3 Bd7','Otro orden de jugadas lleva al mismo centro.']]},

{id:'india-de-rey',t:'c',y:'w',g:'Cadenas',n:'Cadena India de Rey',e:'d5 y e4 contra d6 y e5',q:2,i:'Centro cerrado y carrera: blancas por la dama, negras por el rey.',
r:'Defensa India de Rey',m:`d4
Nf6
c4
g6
Nc3
Bg7
e4 | Las blancas toman todo el centro. | *c4 *d4 *e4
d6
Nf3
O-O
Be2
e5 | Las negras piden que se decida. | -e5d4
O-O
Nc6
d5 | Se cierra el centro y cada uno elige su lado. | d5c6
Ne7 | El caballo va hacia el flanco de rey. | ->e7g6`,
o:[['El centro queda cerrado: d5 y e4 contra d6 y e5.','^'],['Cada cadena señala su camino: c5 las blancas, f5 las negras.','^ >c4c5 ->f7f5'],['Las bases son c7 y e4: allí apuntan los ataques.','^ !c7 !e4']],
f:[['Romper con c5, con ayuda de b4.','>b2b4 >c4c5'],['Abrir la columna c y entrar por c7.','!c7'],['Saltar con un caballo a b5.','c3b5']],
w:{n:'c5 a toda costa',i:'Las blancas entregan un peón para abrir la columna c.',m:`Ne1 | El caballo irá a d3 y apoyará c5. | >e1d3
Nd7
Be3 | El alfil mira c5. | e3c5
f5
f3
f4
Bf2 | Sigue mirando c5. | f2c5
g5
Rc1
Ng6
c5! | | c5d6
Nxc5
b4 | Echa al caballo. | b4c5
Na6
Nb5 | | b5c7`,z:'Un peón a cambio de la columna c: toda la presión cae en c7.'},
c:[['Mover el caballo de f6 y avanzar f5 y f4.','->f6d7 ->f7f5f4'],['Lanzar los peones g y h contra el rey.','->g6g5g4 ->h7h5'],['El alfil de c8 es el gran atacante: guárdalo.','-c8h3']],
b:{n:'La ola contra el rey',i:'Así jugó Najdorf contra Taimanov en Zúrich, 1953.',m:`Ne1
Nd7
Be3
f5 | | -f5e4
f3
f4 | Cierra y gana espacio. | -f4e3
Bf2
g5
Nd3
Nf6
c5 | Las blancas también llegan.
Ng6
Rc1
Rf7
Rc2
Bf8 | El alfil cuida d6 y deja sitio a la torre. | -f8d6
cxd6
cxd6
Qd2
g4 | | -g4f3
Rfc1
g3!? | Un peón para abrir líneas. | -g3h2 -g3f2`,z:'El centro no se movió: por eso los peones pueden correr.'},
x:{n:'Regalar casillas en f5',a:'+Ne1 Nd7 f3 f5',i:'¿Cambiar en f5 o sostener el centro?',m:`exf5?!
Nxf5 | El caballo mira d4 y e3. | -f5d4 -f5e3`,z:'Mejor: Ae3, y que cambien ellas.'},
l:[['Variante Petrosian','d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 d5 a5','El centro se cierra antes del enroque blanco.'],['Variante Sämisch','d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3 e5 d5 Nh5','Con f3, las blancas suelen enrocar largo.']]},

{id:'espanola',t:'c',y:'w',g:'Cadenas',n:'Española cerrada',e:'d5 y e4 contra d6, e5 y c4',q:3,i:'Las negras ya ganaron espacio en un lado. A las blancas les queda el otro.',
r:'Apertura Española',m:`e4
e5
Nf3
Nc6
Bb5
a6
Ba4
Nf6
O-O
Be7
Re1
b5
Bb3
d6
c3 | Prepara d4. | >d2d4
O-O
h3
Na5 | | -a5b3
Bc2
c5 | Espacio en el flanco de dama. | *d4
d4
Qc7
d5 | Se cierra el centro. | d5c6
Bd7
Nbd2
c4 | Las negras dejan libre c5 para un caballo. | -c4d3
Nf1
Nb7`,
o:[['Dos cadenas trabadas: el centro ya no se mueve.','^'],['El lado de las negras es el de dama: su avance es b4.','^ ->b5b4'],['El de las blancas es el de rey: su avance es f4.','^ >f2f4']],
f:[['Llevar el caballo a g3 y luego a f5.','>f1g3f5'],['Avanzar g4 para que las negras no jueguen f5.','>g2g4'],['O abrir el otro lado con a4.','>a2a4']],
w:{n:'Freno en f5',i:'Las blancas cierran la puerta de las negras antes de atacar.',m:`g4 | | g4f5
Nc5
Ng3 | | g3f5
g6
Kh2
a5
Be3
Rfb8
Nd2 | El peón de f queda libre para avanzar. | >f2f4`,z:'Primero quitar el contrajuego, después atacar.'},
c:[['Caballo a c5, su mejor casilla.','->b7c5'],['Avanzar a5 y b4.','->a6a5 ->b5b4'],['Cuidar f5 con g6.','->g7g6']],
b:{n:'Avance en el flanco de dama',i:'Las negras no esperan: abren su lado.',m:`Ng3
Nc5 | | -c5d3
Be3
a5
Nh2
g6 | Le quita f5 al caballo. | -g6f5
Qd2
Rfb8 | La torre apoya el avance. | -b8b5
f4
b4! | | -b4c3`,z:'Cada bando abre el lado donde es más fuerte.'},
x:{n:'Comer en e4 con el alfil suelto',a:'+Bg5',i:'El peón de e4 parece gratis.',m:`Nxe4?? | Olvida quién cuida al alfil de e7.
Bxe7 | | e7f8
Nxf2
Kxf2 | Las negras pierden dos piezas por dos peones.`,z:'Con el centro cerrado también hay táctica: mira qué piezas quedan sin defensa.'},
l:[['Variante Breyer','e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Nb8 d4 Nbd7 d5 Nc5','El caballo llega a c5 por otro camino.'],['India Antigua','d4 Nf6 c4 d6 Nc3 e5 Nf3 Nbd7 e4 Be7 d5 Nc5','El mismo centro cerrado, desde 1.d4.']]},

{id:'stonewall',t:'c',y:'b',g:'Muros y bloqueos',n:'Muro de piedra (Stonewall)',e:'c6, d5, e6 y f5',q:1,i:'Un muro muy firme, con un hueco en e5 que no se puede tapar.',v:'PCayHauDuak',
r:'Defensa Holandesa',m:`d4
f5 | Desde el inicio miran e4. | f5e4
c4
Nf6
g3
e6
Bg2
d5 | Empieza el muro. | e6d5
Nf3
c6 | Y se completa. | *c6 *d5 *e6 *f5
O-O
Bd6 | Este alfil cuida el hueco de e5. | d6e5
b3
Qe7 | Evita que las blancas cambien ese alfil en a3. | !a3
Bb2
O-O`,
o:[['Cuatro peones encajados: c6, d5, e6 y f5.','^'],['El muro regala una casilla fuerte: e4.','^ *e4'],['Y deja un hueco: ningún peón negro puede cuidar e5.','^ !e5']],
f:[['Instalar un caballo en e5.','-f3e5'],['Cambiar los alfiles de casillas negras: así e5 queda sola.','-b2a3'],['Llevar el otro caballo a d3 y f3, también hacia e5.','->b1d2f3']],
w:{n:'Dos caballos sobre e5',i:'Las blancas llevan todo a la casilla débil.',m:`Ne5 | Ocupa el hueco.
b6
Nd2
Bb7
Ndf3
Ne4
Nd3 | Deja la casilla para el otro caballo. | -d3e5 -f3e5
Nd7
Nfe5
Rac8
f3 | Y echa al caballo negro de su casilla. | -f3e4
Nef6`,z:'Con e5 ocupada y e4 vigilada, el muro solo puede esperar.'},
c:[['Plantar un caballo en e4.','f6e4'],['Mover el caballo y llevar la torre a h6.','>f6e4 >f8f6h6'],['Sacar el alfil malo por d7, e8 y h5.','>c8d7e8h5']],
b:{n:'El alfil malo sale al aire',i:'El alfil de c8 está detrás del muro. Hay un camino para sacarlo.',m:`Nbd2
Bd7
Ne5
Be8 | | e8h5
Ndf3
Bh5 | Ya está fuera, frente al caballo de f3. | h5f3
Nd3
Nbd7`,z:'Las blancas tienen algo más de espacio, pero el muro ya no tiene piezas malas.'},
x:{n:'Romper tu propio muro',a:'d4 f5 c4 Nf6 g3 e6 Bg2 d5 Nf3 c6 O-O Bd6 b3',i:'Las negras se cansan de esperar.',m:`dxc4? | Quita la piedra del medio.
bxc4
e5? | Parece que se liberan.
dxe5 | El peón ataca dos piezas a la vez. | -e5d6 -e5f6`,z:'El muro vive de quedarse quieto: mantén el peón en d5.'},
l:[['El muro de las blancas','d4 d5 e3 Nf6 Bd3 e6 f4 c5 c3 Nc6 Nf3 Bd6','Lo mismo con los colores cambiados: el hueco está en e4.',{y:'w'}],['Desde la Eslava','d4 d5 c4 c6 Nc3 e6 e3 f5 Nf3 Nf6','Las negras levantan el muro un poco más tarde.']]},

{id:'nimzo-doblados',t:'c',y:'w',g:'Muros y bloqueos',n:'Peones doblados en c',e:'c3, c4, d4 y e4',q:3,i:'Centro ancho y dos alfiles, a cambio de un peón de c4 sin defensa.',
r:'Defensa Nimzo-India, Sämisch',m:`d4
Nf6
c4
e6
Nc3
Bb4 | | -b4c3
a3 | Pregunta al alfil. | a3b4
Bxc3+
bxc3 | Los peones quedan doblados, y el centro, más ancho. | *c3 *c4 *d4
c5 | Fijan el peón de c4 en su sitio. | -c5d4
e3
Nc6
Bd3
O-O
Ne2
b6
e4
Ne8 | Evita la clavada de Ag5. | -d8g5
O-O
Ba6 | Y empieza el ataque a c4. | -a6c4`,
o:[['Dos peones en la misma columna: c3 y c4.','^ *c3 *c4'],['A cambio, el centro es ancho y firme.','^ *d4 *e4'],['Ningún peón puede defender c4.','^ !c4']],
f:[['Atacar al rey con f4 y f5.','>f2f4f5'],['Usar los dos alfiles hacia el enroque.','c1g5 ~d3h7'],['No cambiar piezas sin motivo: en el final c4 se cae.','!c4']],
w:{n:'Olvidar c4 y atacar',a:'d4 Nf6 c4 e6 Nc3 Bb4 a3 Bxc3+ bxc3 c5 e3 Nc6 Bd3 O-O Ne2 d6 e4 Ne8 O-O b6 f4 Ba6',i:'Bronstein contra Najdorf, Budapest 1950.',m:`f5
e5?
f6! | El peón se mete en el enroque. | f6g7
Kh8?
d5
Na5 | Las negras siguen mirando c4. | -a5c4
Ng3 | | >g3f5
gxf6
Nf5 | | c1h6
Bc8
Qh5 | | h5h7`,z:'Las negras ganaban un peón; las blancas, la partida.'},
c:[['Atacar c4 con el alfil y el caballo.','-a6c4 ->c6a5'],['Cerrar el centro con d6 y e5: los alfiles se quedan sin aire.','->d7d6 ->e6e5'],['Poner una torre en c8.','->a8c8']],
b:{n:'El bloqueo de Fischer',a:'d4 Nf6 c4 e6 Nc3 Bb4 Nf3 c5 e3 Nc6 Bd3 Bxc3+ bxc3 d6 e4 e5 d5 Ne7',i:'Fischer contra Spassky, Reikiavik 1972.',m:`Nh4
h6
f4
Ng6 | | -g6f4 -g6h4
Nxg6
fxg6
fxe5
dxe5
Be3
b6
O-O
O-O
a4
a5 | Todo queda trabado. | !a4 !c4`,z:'El alfil de d3 no tiene salida, y los peones de a4 y c4 son blancos fijos.'},
x:{n:'Cerrar y regalar e5',i:'Las blancas quieren ganar espacio con d5.',m:`d5?
Ne5 | Nadie puede echar pronto a este caballo. | -e5d3 -e5c4`,z:'Mejor: f4, que cuida e5 y prepara el ataque.'},
l:[['Variante Hübner','d4 Nf6 c4 e6 Nc3 Bb4 e3 c5 Bd3 Nc6 Nf3 Bxc3+ bxc3 d6','Las negras cambian sin esperar a3.'],['Siciliana Rossolimo','e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 dxc6','Aquí los peones doblados son de las negras.',{y:'b'}]]},

{id:'benoni',t:'c',y:'b',g:'Mayorías',n:'Estructura Benoni',e:'d5 y e4 contra c5 y d6',q:3,i:'Nada es igual a los dos lados: centro blanco contra flanco de dama negro.',
r:'Defensa Benoni Moderna',m:`d4
Nf6
c4
c5
d5
e6 | | e6d5
Nc3
exd5
cxd5 | Aquí nace el desequilibrio. | -c3d5
d6
e4
g6
Nf3
Bg7 | El alfil dominará la gran diagonal. | ~g7b2
Be2
O-O
O-O
Re8 | La torre aprieta e4. | e8e4`,
o:[['Mira los dos lados: no se parecen.','^'],['Las blancas tienen más peones en el centro: su avance es e5.','^ ->e4e5'],['Las negras tienen más en el flanco de dama: su avance es b5.','^ >b7b5']],
f:[['Llevar un caballo a c4 y mirar d6.','->f3d2c4 !d6'],['Frenar b5 con a4.','->a2a4'],['Preparar e5 con f4.','->e4e5']],
w:{n:'Todo contra d6',i:'Primero se frena b5; después se ataca d6.',m:`Nd2
Na6
f3
Nc7
a4 | Freno a b5. | -a4b5
b6
Nc4 | | -c4d6
Ba6
Bg5 | Clava al caballo delante de la dama. | -g5f6
h6
Bh4`,z:'El caballo mira d6 y el alfil clava a uno de sus defensores.'},
c:[['Empujar a6 y b5.','>a7a6 >b7b5'],['El alfil de g7 mira hasta b2.','~g7b2'],['La torre en e8 no deja avanzar e5.','e8e4']],
b:{n:'La torre empuja b5',i:'Las negras preparan su avance con todas las piezas.',m:`Nd2
Na6
f3
Nc7 | | c7b5
a4
b6
Kh1
Rb8 | La torre se pone detrás del peón.
Nc4
Ba6 | | a6c4
Bg5
Bxc4 | Fuera el mejor caballo blanco.
Bxc4
a6 | | a6b5
Qd2
b5! | | b5c4 b5a4`,z:'Los peones negros avanzan juntos: ese es el premio de la Benoni.'},
x:{n:'Dejar pasar b5',a:'+Nd2 a6',i:'Las negras amenazan avanzar. ¿Lo notaron las blancas?',m:`f3?! | Una jugada útil en el momento equivocado.
b5 | Las negras consiguen su avance gratis. | >b5b4`,z:'Mejor: a4 enseguida.'},
l:[['Benoni Checa','d4 Nf6 c4 c5 d5 e5 Nc3 d6 e4 Be7','Con el peón en e5, el centro se cierra del todo.'],['Cuatro Peones','d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f4 O-O Nf3 c5 d5 e6 Be2 exd5 cxd5','Las blancas suman el peón de f para empujar e5.']]},

{id:'carlsbad',t:'a',y:'w',g:'De 1.d4',n:'Estructura Carlsbad',e:'d4 y e3 contra c6 y d5',q:2,i:'Dos planes para las blancas: el flanco de dama o el centro.',v:'DYOAGeIKEOo',
r:'Gambito de Dama, cambio',m:`d4
d5
c4 | Ofrece un peón del lado para sacar al de d5 del centro. Si lo toman, las blancas podrán jugar e4. | c4d5
e6 | Sostiene d5 con otro peón. El precio: encierra al alfil de c8. | -e6d5 !c8
Nc3
Nf6
cxd5 | Decide la estructura ya: abre la columna c, por donde las blancas van a presionar.
exd5 | Toma con el peón para mantener uno en d5. Además, el alfil de c8 recupera su diagonal. | -c8h3
Bg5 | Ata al caballo que defiende d5. Sale ahora porque, después de e3, ya no podría. | ~g5d8 *f6
Be7 | Se pone en medio: ahora el caballo de f6 puede moverse sin perder la dama. | -e7f6
e3
O-O
Bd3 | Mira h7 y también f5, la casilla que quiere el otro alfil negro. | d3h7
Nbd7 | No va a c6 porque taparía al peón de c, que hará falta para sostener d5. | ->c7c6
Qc2 | Se suma al alfil: dos piezas miran h7 y f5. | ~c2h7
Re8 | Ocupa la columna abierta y deja f8 libre para el caballo. | -~e8e3
Nge2 | Va a e2 y no a f3 para que el peón de f pueda subir y apoyar e4. | >f2f3
Nf8 | Defiende h7 y le abre el paso al alfil de c8. | -f8h7 -c8h3
O-O
c6 | Sostiene d5, pero queda un punto fijo que las blancas pueden atacar con b4 y b5. | -c6d5`,
o:[['Blancas: d4 y e3. Negras: c6 y d5.','^'],['La columna c es de las blancas: por ahí presionan c6.','^ !c6'],['La columna e es de las negras: les da apoyo para un caballo en e4.','^ !e4']],
f:[['En el flanco de dama: b4 y b5. Al cambiar en c6 queda un peón que ningún otro puede defender.','>b2b4b5'],['En el centro: f3 y luego e4. Ataca más, pero d4 queda con menos apoyo.','>f2f3 >e3e4'],['El alfil de d3 es su mejor pieza: mira h7 y cuida f5.','d3h7']],
w:{n:'f3 y e4, el plan de Botvinnik',i:'Botvinnik contra Keres, Moscú 1952.',m:`Rab1 | Prepara b4. Así las negras aún no saben por qué lado vendrá el ataque. | >b2b4
Bd6
Kh1 | Sale de g1 antes de abrir el centro: esa diagonal puede quedar abierta hacia el rey.
Ng6
f3 | Le quita e4 al caballo negro y prepara el avance. | f3e4
Be7 | Vuelve para soltar al caballo de f6 antes de que llegue e4. | -e7f6
Rbe1 | Cambia de lado: desde e1 empuja al peón por detrás. | ~e1e3
Nd7
Bxe7
Rxe7
Ng3 | Suma otra pieza sobre e4 y mira f5. | g3e4 g3f5
Nf6 | Regresa a vigilar e4. | -f6e4
Qf2 | Cuida d4: cuando el peón de e avance, dejará de sostenerlo. | ~f2d4
Be6
Nf5 | Ataca la torre y obliga a las negras a dar su alfil de casillas blancas. | f5e7
Bxf5
Bxf5 | Las negras ya no tienen un alfil de ese color para oponerse. | *f5
Qb6
e4! | Ya tiene detrás la torre, el alfil y la dama que cuida d4. Por eso funciona ahora. | e4d5 e1e4
dxe4
fxe4 | Toma con el peón de f para abrir esa columna hacia el rey negro.
Rd8
e5 | Echa al caballo, el principal defensor del rey. | e5f6`,z:'Primero apoyos, después el avance: por eso e4 no llegó hasta la jugada 20.'},
c:[['Un caballo en e4 estorba los dos planes: frena el centro y ataca c3.','-f6e4'],['El alfil de c8 es su peor pieza: choca con sus propios peones. Por eso lo cambian con g6 y Af5.','->g7g6 ->c8f5'],['Llevar un caballo hasta d6: desde ahí cuida b5, c4 y e4.','->f8e6g7f5d6']],
b:{n:'El alfil malo por el bueno',a:'d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Be7 e3 c6 Bd3 Nbd7 Qc2 O-O Nf3 Re8 O-O Nf8 Rab1',i:'Las blancas van a empujar b4 y b5. Las negras no se quedan mirando.',m:`g6 | Af5 ya mismo perdería el alfil: lo atacan dos piezas y nadie lo cuida. El peón le da apoyo. | -g6f5
b4
a6 | Obliga a preparar b5 con a4, y así gana tiempo.
a4
Ne6 | Ataca al alfil y va camino de g7. | -e6g5
Bh4
Ng7 | Segundo apoyo para f5: el peón y el caballo. | -g7f5 -g6f5
b5
axb5
axb5
Bf5! | Ahora sí. Cambia su peor alfil por el mejor de las blancas. | -f5d3
bxc6
bxc6`,z:'Queda débil c6, pero las negras cambiaron su peor pieza por la mejor del rival.'},
x:{n:'c5 a destiempo',a:'d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Be7 e3 O-O Bd3 Nbd7 Qc2 Re8 Nge2 Nf8 O-O',i:'Las negras quieren abrir el centro sin prepararlo.',m:`c5? | Parece activo, pero ningún peón podrá sostener d5: solo quedan el caballo y la dama. | !d5
dxc5
Bxc5 | Para recuperar el peón, el alfil deja de cuidar f6. | !f6
Bxf6 | Quita al caballo que defendía d5. | *f6
Qxf6
Nxd5 | La dama tuvo que irse a f6: nadie cuida d5, y el caballo además la ataca. | d5f6`,z:'Mejor: c6, que sostiene d5 con un peón.'},
l:[['Caro-Kann, cambio','e4 c6 d4 d5 exd5 cxd5 Bd3 Nc6 c3 Nf6','La misma estructura con los colores cambiados.',{y:'b'}],['Desde la Nimzo-India','d4 Nf6 c4 e6 Nc3 Bb4 Qc2 d5 cxd5 exd5 Bg5 h6','El cambio en d5 vuelve a crearla.']]},

{id:'grunfeld',t:'a',y:'w',g:'De 1.d4',n:'Centro Grünfeld',e:'d4 y e4 contra a7 y b7',q:3,i:'Un centro enorme contra dos peones que quieren correr.',v:'7awESrdB_jU',
r:'Defensa Grünfeld',m:`d4
Nf6
c4
g6
Nc3
d5 | | -d5c4
cxd5
Nxd5
e4 | Todo el centro para las blancas. | *d4 *e4
Nxc3
bxc3
Bg7 | El alfil apunta a d4. | -g7d4
Nf3
c5 | | -c5d4
Rb1 | La torre mira b7. | b1b7
O-O
Be2
cxd4
cxd4
Qa5+
Bd2
Qxa2
O-O | Un peón a cambio de tiempo y centro. | *d4 *e4`,
o:[['Dos peones blancos en el centro, sin rival delante de d4.','^ *d4 *e4'],['Dos peones negros en el flanco de dama, también sin rival.','^ ->a7a5'],['Es una carrera: d5 contra a5.','^ >d4d5 ->a7a5']],
f:[['Avanzar d5 y quitar casillas a los caballos.','>d4d5'],['Apretar b7 por la columna.','b1b7'],['Llevar el alfil a b4, contra e7.','d2b4']],
w:{n:'El centro avanza',i:'Las blancas ponen sus peones en marcha.',m:`Bg4
Bg5
h6
Be3
Nc6 | | -c6d4
d5! | | d5c6
Na5
Bc5 | | c5e7
Bxf3
Bxf3
Rfe8
e5 | | >e5e6`,z:'Los peones centrales ya cruzaron la mitad del tablero.'},
c:[['Atacar d4 desde lejos.','-g7d4'],['Alfil a g4 para cambiar al defensor.','->c8g4'],['Correr con el peón de a.','->a7a5a4']],
b:{n:'El peón de a distrae',i:'Las negras no defienden: corren.',m:`a5
Bg5
a4 | Ya cruzó el medio. | ->a4a3
Re1
Bg4 | | -g4f3`,z:'Cada paso del peón obliga a las blancas a mirar atrás.'},
x:{n:'Correr con la dama atrapada',a:'+b6 Re1 Bb7 d5 a5 Bd3',i:'El peón quiere avanzar otra vez.',m:`a4?? | Tapa la única salida de su dama.
Re2 | | ~e2a2`,z:'Antes de correr, cuenta las casillas de tu dama.'},
l:[['Con el alfil en c4','d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Bc4 c5 Ne2 Nc6 Be3 O-O O-O','El caballo en e2 deja libre el peón de f.'],['Semi-Tarrasch','d4 d5 c4 e6 Nc3 Nf6 Nf3 c5 cxd5 Nxd5 e4 Nxc3 bxc3 cxd4 cxd4 Bb4+','El mismo centro, sin el alfil en g7.']]},

{id:'benko',t:'a',y:'b',g:'De 1.d4',n:'Columnas del Gambito Benko',e:'c5, d6 y e7 contra a2 y b2',q:2,i:'Un peón a cambio de dos columnas abiertas para siempre.',
r:'Gambito Benko (Volga)',m:`d4
Nf6
c4
c5
d5
b5 | Ofrece el peón. | b5c4
cxb5
a6 | | a6b5
bxa6
g6
Nc3
Bxa6 | El alfil mira hasta f1. | ~a6f1
e4
Bxf1
Kxf1 | El rey perdió el enroque. | !f1
d6
g3
Bg7 | | ~g7b2
Kg2
O-O
Nf3
Nbd7 | Falta la dama en a5 y una torre en b8. | >d8a5`,
o:[['Las negras no tienen peones en a ni en b.','^'],['Por esas columnas miran a2 y b2.','^ !a2 !b2'],['Su cadena c5, d6 y e7 no da trabajo.','^ *c5 *d6 *e7']],
f:[['Poner un caballo en b5 y tapar la columna.','-c3b5'],['Darle apoyo con a4.','->a2a4'],['Buscar el golpe central e5.','->e4e5']],
w:{n:'Tapar la columna',i:'Las blancas quieren conservar el peón de más.',m:`a4
Qa5
Bd2 | | -~d2a5
Rfb8
Nb5 | El caballo cierra el paso. | -b5d6
Qa6
Qc2`,z:'Con b5 tapada, el peón de más empieza a pesar.'},
c:[['Dama a a5 y torre a b8.','>d8a5'],['El alfil de g7 aprieta b2.','~g7b2'],['Un caballo hacia e5, mirando d3 y c4.','>f6g4e5']],
b:{n:'Presión sin prisa',i:'Las negras juegan como si no les faltara nada.',m:`Re1
Qa5
Bd2
Rfb8 | | b8b2
Qc2
Ng4
b3
Nge5
Nxe5
Nxe5 | | e5d3 a5a2`,z:'Un peón menos, pero todas las piezas atacan. En el final la presión sigue.'},
x:{n:'La torre que no cuida b2',a:'+a4 Qa5 Bd2 Rfb8',i:'¿Cómo defender el flanco de dama?',m:`Ra3?
Rxb2! | La torre entra y ataca el alfil de d2. | b2d2`,z:'Mejor: Cb5, que tapa la columna.'},
l:[['Con b6','d4 Nf6 c4 c5 d5 b5 cxb5 a6 b6 Qxb6 Nc3 d6 e4 g6','Las blancas devuelven el peón y solo se abre una columna.'],['Con fianchetto','d4 Nf6 c4 c5 d5 b5 cxb5 a6 bxa6 g6 Nc3 Bxa6 g3 d6 Bg2 Bg7','Así las blancas conservan el enroque.']]},

{id:'caro',t:'a',y:'b',g:'De 1.e4',n:'Estructura Caro-Kann',e:'d4 contra c6 y e6',q:1,i:'Las blancas tienen espacio; las negras, una casa sin grietas.',v:'mVh3HqTvhWA',
r:'Defensa Caro-Kann, clásica',m:`e4
c6
d4
d5
Nc3
dxe4 | Este cambio crea la estructura.
Nxe4
Bf5 | El alfil sale antes de cerrar con e6. | f5e4
Ng3
Bg6
h4
h6 | Le da una casa al alfil. | g6h7
Nf3
Nd7
h5
Bh7
Bd3
Bxd3
Qxd3
e6
Bf4
Ngf6
O-O-O
Be7`,
o:[['Un peón blanco en d4 contra dos negros en c6 y e6.','^'],['d4 da espacio y la casilla e5.','^ !e5'],['Las negras se liberan con c5.','^ >c6c5']],
f:[['Caballo a e5.','-f3e5'],['Más espacio con c4.','->c2c4'],['Atacar con g4 y g5.','->g2g4g5']],
w:{n:'Espacio hasta el final',i:'Las blancas no necesitan atacar: les basta con ocupar más.',m:`Kb1
O-O
Ne4
Nxe4
Qxe4
Nf6 | | f6e4
Qe2
Qd5
Ne5 | | -e5f7
Qe4
Qxe4
Nxe4
Be3`,z:'Sin damas, las blancas siguen más cómodas gracias a d4 y e5.'},
c:[['El avance clave: c5.','>c6c5'],['Usar d5 como casilla segura.','c6d5 f6d5'],['Cambiar piezas: con menos piezas, el espacio pesa menos.','f6e4']],
b:{n:'c5 libera el juego',a:'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 h4 h6 Nf3 Nd7 h5 Bh7 Bd3 Bxd3 Qxd3 e6 Bd2 Ngf6 O-O-O Be7',i:'El rey ya está casi seguro. Es hora de tocar d4.',m:`Kb1
O-O
Ne4
c5! | | c5d4
Nxf6+
Nxf6
g4
Nxg4`,z:'Las blancas abren la columna g; las negras ya abrieron el centro.'},
x:{n:'Recuperar el peón con prisa',a:'+Kb1 O-O Ne4 Nxe4 Qxe4 Nf6 Qe2 c5 dxc5',i:'El peón de c5 parece fácil de recuperar.',m:`Bxc5?? | Olvida que la columna d está abierta.
Rxd8`,z:'Mejor: Da5 primero. El peón no se escapa.'},
l:[['Eslava','d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 e3 e6 Bxc4 Bb4','Igual idea, y las blancas conservan el peón de e.'],['Francesa Rubinstein','e4 e6 d4 d5 Nc3 dxe4 Nxe4 Nd7 Nf3 Ngf6 Nxf6+ Nxf6 Bd3 c5','Aquí c5 llega enseguida.'],['Escandinava','e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5 Bd2 e6','El mismo esqueleto con otra apertura.']]},

{id:'espanola-cambio',t:'a',y:'w',g:'De 1.e4',n:'Mayoría sana contra doblados',e:'cuatro contra tres a cada lado',q:1,i:'Las blancas apuntan al final; las negras, a sus dos alfiles.',
r:'Apertura Española, cambio',m:`e4
e5
Nf3
Nc6
Bb5 | | b5c6
a6
Bxc6
dxc6 | Peones doblados a cambio de la pareja de alfiles. | !c6 !c7
d4 | | d4e5
exd4
Qxd4
Qxd4
Nxd4
Bd7
Be3
O-O-O
Nd2
Ne7
O-O-O`,
o:[['En el flanco de rey, cuatro peones blancos contra tres.','^ *e4 *f2 *g2 *h2'],['En el de dama, cuatro negros contra tres, pero dos están doblados.','^ !c6 !c7'],['Sin piezas, las blancas crean un peón pasado con e5.','^ >e4e5']],
f:[['Cambiar piezas y avanzar f4 y e5.','>f2f4 >e4e5'],['Un caballo en f5.','d4f5'],['Evitar que los alfiles tengan líneas abiertas.','!d7']],
w:{n:'El caballo en e6',a:'e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 d4 exd4 Qxd4 Qxd4 Nxd4 Bd6 Nc3 Ne7 O-O O-O',i:'Lasker contra Capablanca, San Petersburgo 1914.',m:`f4
Re8
Nb3
f6
f5! | Encierra al alfil de c8 y gana la casilla e6. | *e6
b6
Bf4
Bb7
Bxd6
cxd6
Nd4 | | d4e6
Rad8
Ne6 | | e6d8 e6g7`,z:'Un caballo clavado en e6 vale más que cualquier alfil.'},
c:[['Conservar los dos alfiles.','-d7g4'],['Echar al caballo con c5.','->c6c5'],['Apretar e4 con una torre.','->d8e8']],
b:{n:'Alfiles con aire',i:'Las negras frenan la mayoría y abren diagonales.',m:`h5 | Quita g4 a las blancas. | -h5g4
f4
f6 | Frena e5. | -f6e5
N4f3
b6
Nh4
c5 | El alfil de d7 ya respira. | ->d7c6`,z:'Mientras e5 no llegue, los doblados no molestan.'},
x:{n:'Soltar el peón de e4',a:'+Re8 Rhe1 Ng6',i:'El peón de e4 es la cabeza de la mayoría.',m:`N2f3? | Tapa a sus piezas y deja solo a e4.
Rxe4`,z:'Sin ese peón, la mayoría desaparece. Mejor: f3.'},
l:[['Berlinesa','e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8','La misma lucha con el rey negro en el centro.'],['Cambio con enroque','e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 O-O f6 d4 exd4 Nxd4 c5','Las negras echan al caballo enseguida.']]},

{id:'maroczy',t:'a',y:'w',g:'Sicilianas e Inglesa',n:'Formación Maroczy',e:'c4 y e4 contra d6 y e7',q:2,i:'Dos peones que dejan a las negras sin sus avances favoritos.',v:'g7z9JoNbUaA',
r:'Siciliana, Dragón acelerado',m:`e4
c5
Nf3
Nc6
d4
cxd4
Nxd4
g6
c4 | Aquí nace la formación. | c4d5 e4d5
Bg7 | | -g7d4
Be3 | | e3d4
Nf6
Nc3
O-O
Be2
d6
O-O
Bd7`,
o:[['c4 y e4 abrazan la casilla d5.','^ c4d5 e4d5'],['Así frenan los dos avances negros: b5 y d5.','^ *b5 *d5'],['El precio son dos huecos: c5 y d4.','^ !c5 !d4']],
f:[['Caballo a d5.','c3d5'],['Evitar cambios: el rival está apretado.','>d4c2'],['Asegurar todo con f3 y b3.','>f2f3 >b2b3']],
w:{n:'Ni b5 ni d5',i:'Las blancas quitan las salidas una por una.',m:`f3 | | f3e4
Nxd4
Bxd4
Be6
Qd2
Qa5
Rfc1 | | ~c1c4
Rfc8
b3 | | b3c4
a6 | Amenaza b5. | -a6b5
a4 | Cortado. | a4b5
Nd7
Bxg7
Kxg7
f4 | | >f4f5`,z:'Sin avances, las negras solo pueden esperar.'},
c:[['Cambiar piezas para respirar.','-c6d4'],['Caballo a c5, con apoyo de a5.','->f6d7c5 ->a7a5'],['Esperar la ocasión de b5.','->a7a6 ->b7b5']],
b:{n:'El caballo en c5',i:'Si no hay avances, hay casillas.',m:`Qd2
Nxd4
Bxd4
Bc6
f3
a5 | Impide b4. | -a5b4
b3
Nd7
Be3
Nc5 | Una casilla difícil de quitar. | -c5b3 -c5e4
Rab1
Qb6`,z:'Las negras juegan en las casillas oscuras: c5, b4 y d4.'},
x:{n:'Comer en e4 sin contar',a:'+h3 Nxd4 Bxd4 Bc6 Qd3',i:'Dos piezas negras atacan e4. ¿Alcanza?',m:`Nxe4??
Nxe4
Bxd4
Qxd4
Bxe4
Qxe4 | Las blancas quedan con una pieza de más.`,z:'Cuenta atacantes y defensores antes de comer.'},
l:[['Siciliana Kan','e4 c5 Nf3 e6 d4 cxd4 Nxd4 a6 c4 Nf6 Nc3 Qc7','Contra la Kan, c4 también forma el abrazo.'],['Inglesa simétrica','c4 c5 Nf3 g6 d4 cxd4 Nxd4 Nc6 e4 Bg7 Be3 d6','Se llega desde 1.c4.']]},

{id:'erizo',t:'a',y:'b',g:'Sicilianas e Inglesa',n:'El erizo',e:'a6, b6, d6 y e6',q:2,i:'Parece encogido, pero cuando salta pincha.',v:'xN3cYXM2aFA',
r:'Apertura Inglesa',m:`c4
c5
Nf3
Nf6
Nc3
e6
g3
b6
Bg2
Bb7 | | b7f3
O-O
Be7
d4
cxd4
Qxd4
d6 | Primera púa. | d6e5
Rd1 | | -~d1d6
a6 | Segunda: nadie entra en b5. | a6b5
b3
Nbd7
e4
Qc7 | El erizo está listo. | *a6 *b6 *d6 *e6`,
o:[['Cuatro púas en la sexta fila: a6, b6, d6 y e6.','^ *a6 *b6 *d6 *e6'],['Cuidan b5, c5, d5 y e5: las piezas blancas no pueden entrar.','^ a6b5 b6c5 e6d5 d6e5'],['Y esperan el momento de saltar: b5 o d5.','^ >b6b5 >d6d5']],
f:[['Impedir b5 y d5.','-c4b5 -e4d5'],['Apretar d6, la púa más débil.','->c1a3 !d6'],['Molestar antes de que las negras enroquen.','->e4e5']],
w:{n:'Golpe antes de tiempo',i:'El rey negro sigue en el centro.',m:`Ba3 | | -a3d6
Nc5
e5! | | -e5d6 -e5f6
dxe5
Qxe5
Rc8
Bc1
O-O
Bf4`,z:'Las blancas abren el juego antes de que las púas estén listas.'},
c:[['Enrocar y poner las torres en c8 y e8.','>a8c8'],['Dama a b8: quita la dama de la columna c.','>c7b8'],['Saltar con d5 cuando las blancas se estiren.','>d6d5']],
b:{n:'El salto d5',i:'Las negras se colocan sin prisa y esperan.',m:`Bb2
O-O
Nd2
Rfe8 | La torre mira e4 desde lejos. | ~e8e4
Rac1
Rac8 | | ~c8c4
Kh1
Qb8
f4 | Las blancas se estiran.
d5! | | d5e4 d5c4`,z:'Las piezas negras estaban detrás de sus peones, esperando justo esto.'},
x:{n:'Saltar con el rey en el centro',a:'c4 c5 Nf3 Nf6 Nc3 e6 g3 b6 Bg2 Bb7 O-O Be7 d4 cxd4 Qxd4 d6 Rd1 a6 b3 Nbd7 e4',i:'¿Por qué esperar si ya se puede jugar b5?',m:`b5? | Todavía no hay torres detrás.
cxb5
axb5
Nxb5 | El peón cae y d6 también sufre. | -b5d6`,z:'Primero el enroque y las torres. El erizo sabe esperar.'},
l:[['Siciliana Kan','e4 c5 Nf3 e6 d4 cxd4 Nxd4 a6 c4 Nf6 Nc3 Qc7 a3 b6 Be3 Bb7','Las púas salen cuando las blancas juegan c4.'],['Siciliana Taimanov','e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nb5 d6 c4 Nf6 N1c3 a6 Na3 b6','Aquí un caballo blanco queda lejos, en a3.']]},

{id:'scheveningen',t:'a',y:'b',g:'Sicilianas e Inglesa',n:'Centro pequeño (Scheveningen)',e:'d6 y e6 contra e4',q:2,i:'Dos peones modestos que cuidan todo el centro.',
r:'Siciliana Scheveningen',m:`e4
c5
Nf3
d6
d4
cxd4 | Un peón de lado por uno del centro.
Nxd4
Nf6
Nc3
e6 | El centro pequeño. | d6e5 e6d5
Be2
Be7
O-O
O-O
Be3
a6 | Prepara b5. | a6b5
f4 | Las blancas quieren e5. | -f4e5
Nc6 | | c6e5
Kh1
Qc7 | | ~c7e5`,
o:[['d6 y e6, juntos y en la sexta fila.','^ *d6 *e6'],['Frenan e5 y cuidan d5.','^ d6e5 e6d5'],['La columna c queda libre para las negras.','^ !c2']],
f:[['Avanzar e5 con apoyo de f4.','->e4e5'],['Atacar con g4 y g5.','->g2g4g5'],['Llevar la dama a g3.','->d1e1g3']],
w:{n:'Peones contra el enroque',a:'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 e6 Be3 a6 f3 Be7 Qd2 O-O O-O-O Nc6',i:'Enroques en lados distintos: los peones pueden correr.',m:`g4 | | ->g4g5
Nxd4
Bxd4
b5
g5 | | -g5f6
Nd7
h4
b4 | | b4c3
Na4
Bb7
Nb6`,z:'Gana quien llega primero al rey contrario.'},
c:[['Ganar espacio con b5.','>b7b5'],['Poner el alfil en b7, contra e4.','>b7b5 >c8b7'],['Golpear el centro con e5 o d5.','>e6e5 >d6d5']],
b:{n:'El golpe e5',i:'Primero se coloca todo; después se golpea.',m:`Qe1
Nxd4
Bxd4
b5
Bf3
Bb7 | | b7e4
a3
e5! | | e5d4 e5f4
fxe5
dxe5
Bf2
Rad8 | | d8d1`,z:'El centro pequeño avanzó en el momento justo.'},
x:{n:'b5 sin mirar e5',a:'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 e6 Be2 Be7 O-O O-O Be3 a6 f4',i:'Las negras se saltan una jugada de preparación.',m:`b5?
e5 | | -e5f6 -e5d6
dxe5
fxe5
Nd5
Nxd5
Qxd5?
Bf3 | La dama y la torre de a8 están en la misma diagonal. | -f3d5 -~f3a8`,z:'Mejor: Cc6 o Dc7 antes de b5, para cuidar e5.'},
l:[['Ataque Keres','e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 e6 g4 h6 h4 Nc6','Las blancas avanzan g4 cuanto antes.'],['Siciliana Taimanov','e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nc3 Qc7 Be2 a6 O-O Nf6 Be3 Be7 f4 d6','Otro orden de jugadas, el mismo centro.']]},

{id:'hueco-d5',t:'a',y:'b',g:'Sicilianas e Inglesa',n:'El hueco de d5',e:'d6 y e5 contra e4',q:3,i:'Las negras ganan espacio y dejan una casilla sin dueño.',v:'MvHfaEyExaY',
r:'Siciliana Najdorf con e5',m:`e4
c5
Nf3
d6
d4
cxd4
Nxd4
Nf6
Nc3
a6 | | a6b5
Be2
e5 | Echa al caballo, pero deja un hueco en d5. | e5d4 !d5
Nb3
Be7
O-O
O-O
Be3
Be6 | El alfil vigila el hueco. | e6d5`,
o:[['El peón de e5 ocupa el centro; el de d6 queda atrás.','^ *e5 !d6'],['Ningún peón negro puede cuidar d5.','^ !d5'],['A cambio, e5 controla d4 y f4.','^ e5d4 e5f4']],
f:[['Instalar un caballo en d5.','-c3d5'],['Cambiar las piezas que vigilan d5.','->e3g5'],['Frenar b5 con a4.','->a2a4']],
w:{n:'El viaje del caballo',a:'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2 e5 Nb3 Be7',i:'El caballo de b3 está lejos. Hay un camino hasta e3.',m:`Bg5 | | -g5f6
Nbd7
a4
O-O
Nd2 | | ->d2c4e3
Nc5
Bxf6 | Un vigilante menos.
Bxf6
Nc4
Be7
Ne3 | | -e3d5 -c3d5
Be6
O-O`,z:'Los dos caballos miran d5: el hueco ya tiene dueño.'},
c:[['Preparar d5: si sale, el hueco desaparece.','>d6d5'],['Vigilar d5 con piezas.','e6d5 f6d5'],['Jugar en el flanco de dama con b5.','>b7b5 >b8d7']],
b:{n:'Tapar el hueco con d5',i:'Las blancas gastan una jugada y las negras aprovechan.',m:`f3
d5! | | d5e4
exd5
Nxd5 | | d5e3
Nxd5
Bxd5 | | d5b3`,z:'Sin peón atrasado ni hueco, las negras están cómodas.'},
x:{n:'Dejar solo a d6',a:'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2 e5 Nb3 Be7 Bg5 Nbd7 a4 b6 Nd2 h6 Bh4 Bb7 Nc4',i:'El caballo de c4 mira algo.',m:`Rc8? | Natural, pero no cuida d6.
Nxd6+ | Jaque y peón. | -d6e8 -d6b7 -d6c8`,z:'Mejor: Dc7, que cuida d6.'},
l:[['Sveshnikov','e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Bg5 a6 Na3 b5','El hueco aparece ya en la jugada 5.'],['Boleslavsky','e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 Be2 e5 Nb3 Be7','La misma idea con el caballo en c6.']]},

{id:'dragon',t:'a',y:'b',g:'Sicilianas e Inglesa',n:'El dragón',e:'d6, e7, f7, g6 y h7',q:2,i:'Un alfil que escupe fuego y dos ataques que se cruzan.',
r:'Siciliana Dragón, ataque yugoslavo',m:`e4
c5
Nf3
d6
d4
cxd4
Nxd4
Nf6
Nc3
g6 | El lomo del dragón. | *d6 *e7 *f7 *g6 *h7
Be3
Bg7 | Y su fuego. | ~g7b2
f3
O-O
Qd2 | Apunta a h6. | -~d2h6
Nc6
Bc4 | | -c4f7
Bd7
O-O-O | Enroques opuestos. | !g8
Rc8
Bb3
Ne5 | | >e5c4`,
o:[['Los peones dibujan el lomo de un dragón.','^ *d6 *e7 *f7 *g6 *h7'],['La diagonal del alfil llega hasta b2.','^ ~g7b2'],['La columna c es negra; las blancas querrán abrir la h.','^ !c2 !h7']],
f:[['Abrir la columna h con h4 y h5.','->h2h4h5'],['Cambiar el alfil del dragón con Ah6.','->e3h6'],['Quitar al defensor de h7 con Cd5.','-c3d5']],
w:{n:'La columna h de Karpov',i:'Karpov contra Korchnoi, Moscú 1974.',m:`h4 | | ->h4h5
Nc4
Bxc4
Rxc4
h5! | Un peón para abrir la columna.
Nxh5
g4
Nf6
Nde2 | Cuida c3 y espera.
Qa5
Bh6 | Fuera el dragón. | -h6g7
Bxh6
Qxh6 | | -h6h7
Rfc8
Rd3
R4c5?
g5!
Rxg5
Rd5! | Corta la fila de la torre. | -d5g5
Rxd5
Nxd5
Re8
Nef4
Bc6
e5! | Corta otra defensa. | -e5f6
Bxd5
exf6
exf6
Qxh7+
Kf8
Qh8+`,z:'Korchnoi abandonó aquí.'},
c:[['Caballo a c4 para cambiar un alfil.','e5c4'],['Entregar la torre por el caballo de c3.','c8c3'],['Frenar el ataque con h5.','>h7h5']],
b:{n:'La torre por el caballo',i:'Las negras rompen el enroque blanco a cualquier precio.',m:`h4
h5 | Cierra la columna.
Bh6
Bxh6
Qxh6
Rxc3! | El caballo de c3 lo sostenía todo.
bxc3
Qa5 | | a5c3
Kb1
Rc8 | La otra torre ocupa su lugar y también mira c3. | c8c3`,z:'El rey blanco se quedó sin techo: eso vale la torre.'},
x:{n:'Una jugada lenta',a:'+h4',i:'Con enroques opuestos cada jugada cuenta.',m:`a6? | No frena nada.
h5
Nxh5
g4
Nf6
Nd5 | La columna h ya está abierta. | -h1h7 -d5f6`,z:'Mejor: h5, que cierra la columna.'},
l:[['Dragón acelerado','e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 Nc3 Bg7 Be3 Nf6 Bc4 O-O','Sin jugar d6, las negras sueñan con d5 de una vez.'],['Variante clásica','e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be2 Bg7 Be3 Nc6 O-O O-O','Con enroque corto blanco, la lucha es más tranquila.']]}
];
