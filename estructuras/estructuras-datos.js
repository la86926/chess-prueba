/* Chess de L · Estructuras de peones. Mismo formato y señales que aperturas-datos.js (explicado allí), con estas diferencias:
   t  'c' centro cerrado, 'a' centro abierto · y  bando que forma la estructura ('w' o 'b') · e  los peones que la forman
   r, m  de qué apertura nace y sus jugadas · o  el esqueleto
   f, w  qué buscan las blancas y su plan jugado · c, b  qué buscan las negras y su plan jugado
   w, b, x  {n nombre, a jugadas previas (si falta, las de m; si empieza por +, las de m y esas), i presentación, m jugadas, z final}
   El tablero se gira solo: f y w se ven con blancas, c y b con negras, x desde quien aprovecha el error, y lo demás desde «y»
   (una línea de l con los colores cambiados lleva {y:'w'} o {y:'b'} al final).
   Señales nuevas: ^ une los peones que se protegen; =g8 deja ver esa pieza sin marcarla. En o, f y c solo se ven los peones
   y las piezas que nombra la señal; varios recorridos (>) se hacen en orden, y cada uno parte de como quedó el anterior. Las señales con - son del lado contrario a «y».
   Comprobar después de cada cambio: python3 tools/estructuras/validar.py --motor RUTA_DE_STOCKFISH */
window.ESTRUCTURAS=[
{id:'francesa',t:'c',y:'w',g:'Cadenas',n:'Cadena francesa',e:'d4 y e5 contra d5 y e6',q:1,i:'Dos cadenas se miran, y quien ataque mejor la base gana terreno.',
r:'Defensa Francesa',m:`e4
e6 | Prepara d5 con otro peón detrás. El precio: encierra al alfil de c8. | >d7d5 !c8
d4
d5 | Ataca e4 y obliga a decidir: avanzar, cambiar o defender. | d5e4
e5 | Aquí nace la cadena: d4 sostiene a e5, que le quita f6 al caballo negro. | d4e5 e5f6
c5 | Una cadena se ataca por abajo: sin d4, el peón de e5 se queda solo. | c5d4
c3 | Si cambian en d4, otro peón ocupará su lugar. | c3d4
Nc6 | Segundo atacante de d4. | c6d4
Nf3 | La base pide más defensa. | f3d4
Qb6 | Suma la dama contra d4 y también mira b2. | ~b6d4 b6b2
Be2
cxd4 | Cambia para que ningún peón pueda sostener d4. | *d4
cxd4
Nh6 | Busca f5: desde ahí atacará d4. | >h6f5 !d4
Nc3
Nf5 | Tres atacantes sobre d4 contra dos defensores: aquí está la lucha. | f5d4 c6d4 b6d4`,
o:[['Quita las piezas y quedan d4 y e5 contra d5 y e6.','^'],['La cadena blanca apunta al flanco de rey; la negra, al de dama.','^ *e5 *d4'],['Una cadena se ataca por la base. Aquí son d4 y f7.','^ !d4 !f7']],
f:[['Rey a f1 y luego g4, para echar al caballo de f5 que ataca d4.','>e1f1 >g2g4 !f5'],['Caballo a a4 para echar a la dama de b6, que también mira d4.','>c3a4 !b6'],['Sostener d4 con caballo y dama. Si ese peón cae, e5 se queda sin apoyo.','f3d4 d1d4'],['No cambies el alfil de c8. Encerrado detrás de e6 y d5, es su peor pieza.','!c8']],
w:{n:'La marea f4 y f5',a:'e4 e6 d4 d5 Nc3 Nf6 e5 Nfd7 f4 c5 Nf3 Nc6 Be3',i:'La misma cadena, con el peón de f ya en marcha.',m:`a6 | Prepara b5. | >b7b5
Qd2
b5 | Las negras corren por su lado: quieren b4 para echar al caballo. | >b5b4 !c3
dxc5 | Cambia para dejar libre d4 a sus piezas. | *d4
Bxc5
Bxc5 | Cambia al alfil bueno de las negras: les queda el que está encerrado. | !c8
Nxc5
Qf2 | Ataca al caballo y cuida d4. | f2c5
Qb6
Bd3 | Apunta a h7, el punto débil del enroque corto. | d3h7
b4 | Echa al caballo. | b4c3
Ne2 | Retrocede hacia el lado donde atacan las blancas. | >e2g3
a5 | Deja a6 libre para cambiar el alfil malo. | >c8a6
O-O
Ba6
f5! | Golpea e6, la base de la cadena negra: si cambian, se abre la columna f. | f5e6`,z:'Las blancas atacan donde su cadena les da espacio.'},
c:[['Dama y caballos van contra d4, la base de la cadena.','-b6d4 -c6d4 -f5d4'],['Alfil a b4, que ata al caballo de c3 y obliga a gastar jugadas.','->f8b4 !c3'],['Alfil a d7 y torre a c8. La columna c está abierta y la torre entra por ahí.','->c8d7 ->a8c8'],['Después, f6 golpea la cabeza. Si cambian, e5 desaparece.','->f7f6 !e5']],
b:{n:'f6 rompe la cabeza',a:'e4 e6 d4 d5 Nd2 Nf6 e5 Nfd7 Bd3 c5 c3 Nc6 Ne2',i:'Primero la base, luego la cabeza.',m:`cxd4 | Primero la base: así d4 quedará sin otro peón que la cuide. | *d4
cxd4
f6! | Y ahora la cabeza: e5 encierra a las piezas negras, así que hay que quitarla. | f6e5
exf6
Nxf6 | El precio es un peón débil en e6; el premio, piezas con aire. | !e6
O-O
Bd6 | Por fin tiene una buena diagonal: mira h2. | d6h2
Nf3
O-O | La torre entra en la columna que abrió f6. | ~f8f3
Bf4 | Quiere cambiar al mejor alfil negro. | f4d6
Bxf4
Nxf4
Ne4 | El caballo ocupa el centro, sostenido por d5. | d5e4`,z:'Un peón débil a cambio de piezas activas.'},
x:{n:'Romper con el rey en el centro',a:'e4 e6 d4 d5 e5',i:'Las negras quieren deshacer la cadena de golpe.',m:`f6?! | Al mover este peón se abre la diagonal h5-e8, hacia su propio rey. | /d1h5 !e8
Bd3 | Mira h7 y prepara el jaque en h5. | d3h7 /d1h5
fxe5? | Toma el peón y no ve lo que viene por esa diagonal. | /d1h5 !e8
Qh5+ | Si el rey sale, queda en medio del tablero. Por eso tapan con g6. | h5e8 >g7g6
g6
Bxg6+ | El peón de h7 cuida la torre: si toma, la deja sola. | g6e8 !h8
hxg6
Qxh8 | Las blancas ganan la torre por el alfil.`,z:'Primero c5 y las piezas. El avance f6 llega después.'},
l:[['Caro-Kann, avance','e4 c6 d4 d5 e5 c5 c3 Nc6 Nf3 cxd4 cxd4 Bg4','La misma cadena, pero con el alfil negro ya fuera.'],['Siciliana Alapín','e4 c5 c3 e6 d4 d5 e5 Nc6 Nf3 Bd7','Otro orden de jugadas lleva al mismo centro.']]},

{id:'india-de-rey',t:'c',y:'w',g:'Cadenas',n:'Cadena India de Rey',e:'d5 y e4 contra d6 y e5',q:2,i:'Con el centro cerrado hay carrera. Las blancas van por la dama y las negras por el rey.',
r:'Defensa India de Rey',m:`d4
Nf6
c4
g6 | Prepara el alfil en g7, desde donde atacará el centro. | >f8g7
Nc3
Bg7 | Deja que las blancas ocupen el centro para atacarlo después. | *g7
e4 | Las blancas aceptan: tres peones en la cuarta fila. | *c4 *d4 *e4
d6 | Frena e5. | d6e5
Nf3
O-O
Be2
e5 | Golpea d4 y obliga a decidir: cambiar, esperar o cerrar. | e5d4
O-O
Nc6 | Insiste contra d4 hasta que el centro se cierre. | c6d4
d5 | Cierra y echa al caballo. Desde ahora cada uno ataca por su lado. | d5c6
Ne7 | Va hacia el flanco de rey, donde atacarán las negras. | >e7g6`,
o:[['El centro queda cerrado con d5 y e4 contra d6 y e5.','^'],['Cada cadena señala su camino, c5 para las blancas y f5 para las negras.','^ >c4c5 ->f7f5'],['Los ataques apuntan a las bases, que son c7 y e4.','^ !c7 !e4']],
f:[['b4 y c5: atacan d6, el peón que sostiene a e5.','>b2b4 >c4c5 !d6'],['Alfil a d2 y torre a c1. Cuando la columna se abra, entrará por c7.','>c1d2 >a1c1 !c7'],['Más adelante, con e4 cuidado, caballo a b5 para atacar c7 y d6 a la vez.','>c3b5 !c7 !d6'],['El otro caballo va a d3, por e1, para empujar c5 y cuidar f4.','>f3e1d3 *c5 *f4']],
w:{n:'c5 a toda costa',i:'Las blancas entregan un peón para abrir la columna c.',m:`Ne1 | Va a d3, donde apoya c5, y deja libre el peón de f. | >e1d3 *c5
Nd7 | Frena c5 y abre paso al peón de f. | d7c5 >f7f5
Be3 | Suma otra pieza a favor de c5. | e3c5
f5 | Golpea e4. | f5e4
f3 | Sostiene e4 para seguir tranquilo en el otro lado. | f3e4
f4 | Ataca al alfil y cierra, para que corra el peón de g. | f4e3 >g6g5g4
Bf2 | No se cambia: desde aquí sigue mirando c5. | f2c5
g5
Rc1 | La torre espera: la columna c se va a abrir. | ~c1c5
Ng6
c5! | Entrega el peón para abrir la columna cuanto antes. | c5d6
Nxc5
b4 | Echa al caballo y gana tiempo. | b4c5
Na6
Nb5 | Con la columna abierta, caballo y torre miran c7. | b5c7 c1c7`,z:'Se da un peón a cambio de la columna c, y toda la presión cae en c7.'},
c:[['El caballo de f6 se aparta para que corra el peón a f5 y f4.','->f6d7 ->f7f5f4'],['Con f4 cerrado vienen g5, g4 y h5. Los peones abren camino hacia el rey.','*f4 ->g6g5g4 ->h7h5 =g1'],['Con los peones en marcha, torre a f7 y g7 para empujar el ataque desde atrás.','->f6d7 ->f7f5f4 ->f8f7g7'],['Guarda el alfil de c8, que puede entregarse en h3 para abrir el enroque.','->c8h3 =g1']],
b:{n:'La ola contra el rey',i:'Así jugó Najdorf contra Taimanov en Zúrich, 1953.',m:`Ne1
Nd7 | Deja libre el peón de f. | >f7f5
Be3
f5 | Ataca e4: las blancas tendrán que sostenerlo. | f5e4
f3
f4 | Gana tiempo contra el alfil y cierra el centro. | f4e3
Bf2
g5 | Con el centro cerrado, estos peones pueden correr sin peligro para su rey. | >g5g4
Nd3
Nf6 | Apoya g4. | f6g4
c5 | Las blancas llegan por el otro lado: es una carrera. | c5d6
Ng6
Rc1
Rf7 | Cuida c7 y podrá pasar a g7. | f7c7 >f7g7
Rc2
Bf8 | Cuida d6 y le deja g7 a la torre. | f8d6 >f7g7
cxd6
cxd6
Qd2
g4 | Golpea f3, el peón que sostiene e4. | g4f3
Rfc1
g3!? | Entrega un peón: si lo toman, se abre el camino hacia el rey. | g3h2 g3f2`,z:'Los peones pueden correr porque el centro no se movió.'},
x:{n:'Regalar casillas en f5',a:'+Ne1 Nd7 f3 f5',i:'¿Cambiar en f5 o sostener el centro?',m:`exf5?! | Suelta e4, y con él la mitad de su centro. | !e4
Nxf5 | El caballo entra con fuerza: mira d4 y e3. | f5d4 f5e3`,z:'Mejor: Ae3, y que cambien ellas.'},
l:[['Variante Petrosian','d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 d5 a5','El centro se cierra antes del enroque blanco.'],['Variante Sämisch','d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3 e5 d5 Nh5','Con f3, las blancas suelen enrocar largo.']]},

{id:'espanola',t:'c',y:'w',g:'Cadenas',n:'Española cerrada',e:'d5 y e4 contra d6, e5 y c4',q:3,i:'Las negras ya ganaron espacio en un lado. A las blancas les queda el otro.',
r:'Apertura Española',m:`e4
e5
Nf3 | Ataca e5 mientras desarrolla. | f3e5
Nc6 | Lo defiende. | c6e5
Bb5 | Presiona al caballo que cuida e5. | b5c6
a6 | Pregunta al alfil: cambiar o retirarse. | a6b5
Ba4
Nf6 | Ataca e4. | f6e4
O-O
Be7
Re1 | Con e4 cuidado, ahora sí amenaza tomar en c6 y luego en e5. | e1e4 a4c6
b5 | Echa al alfil antes de que se cumpla la amenaza. | b5a4
Bb3
d6 | Sostiene e5. | d6e5
c3 | Prepara d4 y le da una casilla al alfil en c2. | >d2d4 *c2
O-O
h3 | Evita Ag4, que molestaría al caballo de f3. | !g4
Na5 | Quiere cambiar al alfil y deja pasar al peón de c. | a5b3 >c7c5
Bc2
c5 | Gana espacio y presiona d4. | c5d4
d4
Qc7 | Cuida e5. | ~c7e5
d5 | Cierra el centro: le quita c6 al caballo y gana espacio. | d5c6
Bd7
Nbd2
c4 | Gana espacio y deja c5 libre para un caballo. | *c5 !d3
Nf1 | Empieza su viaje: g3 y luego f5. | >f1g3f5
Nb7 | Y las negras el suyo: c5 y luego d3. | >b7c5d3`,
o:[['Son dos cadenas trabadas y el centro ya no se mueve.','^'],['A las negras les toca el lado de dama, con el avance b4.','^ ->b5b4'],['A las blancas les toca el lado de rey, con el avance f4.','^ >f2f4']],
f:[['Caballo a g3 y f5, desde donde mira g7 y d6.','>f1g3f5'],['El otro caballo va a h2 y g4 porque quiere cambiar al de f6, que cuida al rey.','>f3h2g4 !f6'],['Con g4, las negras no pueden jugar f5 y liberarse.','>g2g4 !f5'],['O abrir el otro lado con a4 y darle una columna a la torre de a1.','>a2a4 *a1']],
w:{n:'Freno en f5',i:'Las blancas cierran la puerta de las negras antes de atacar.',m:`g4 | Evita f5, el golpe con el que las negras se liberan. | g4f5
Nc5
Ng3 | Apoya f5 y espera el momento de entrar. | g3f5
g6 | Las negras le cierran esa puerta. | g6f5
Kh2 | Deja g1 libre para una torre. | >e1g1
a5
Be3 | Mira al caballo de c5, la mejor pieza negra. | e3c5
Rfb8
Nd2 | Libera al peón de f: ahora puede abrir el ataque. | >f2f4`,z:'Primero quitar el contrajuego, después atacar.'},
c:[['Caballo a c5 y d3, una casilla que ningún peón blanco puede cuidar.','->b7c5d3'],['a5 y b4: abren el lado donde las negras tienen más espacio.','->a6a5 ->b5b4'],['g6 le quita f5 al caballo blanco.','->g7g6 !f5'],['El caballo de f6 se aparta y f5 golpea e4.','->f6e8 ->f7f5 !e4']],
b:{n:'Avance en el flanco de dama',i:'Las negras no esperan y abren su lado.',m:`Ng3
Nc5 | Mira d3: ningún peón blanco puede cuidar esa casilla. | >c5d3
Be3
a5 | Prepara b4: ahí es donde las negras tienen más espacio. | >b5b4
Nh2
g6 | Le quita f5 al caballo. | g6f5
Qd2
Rfb8 | Se pone detrás del peón que va a avanzar. | b8b5
f4
b4! | Golpea c3, el peón que sostiene el flanco de dama blanco. | b4c3`,z:'Cada bando abre el lado donde es más fuerte.'},
x:{n:'Comer en e4 con el alfil suelto',a:'+Bg5',i:'El peón de e4 parece gratis.',m:`Nxe4?? | El caballo tapaba la diagonal: al irse, el alfil de e7 queda a tiro. | g5e7
Bxe7 | Toma una pieza y además ataca la torre. | e7f8
Nxf2 | Intenta recuperar algo atacando a la dama. | f2d1
Kxf2 | No alcanza: las negras pierden dos piezas por dos peones.`,z:'Con el centro cerrado también hay táctica. Mira qué piezas quedan sin defensa.'},
l:[['Variante Breyer','e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Nb8 d4 Nbd7 d5 Nc5','El caballo llega a c5 por otro camino.'],['India Antigua','d4 Nf6 c4 d6 Nc3 e5 Nf3 Nbd7 e4 Be7 d5 Nc5','El mismo centro cerrado, desde 1.d4.']]},

{id:'stonewall',t:'c',y:'b',g:'Muros y bloqueos',n:'Muro de piedra (Stonewall)',e:'c6, d5, e6 y f5',q:1,i:'Un muro muy firme, con un hueco en e5 que no se puede tapar.',v:'PCayHauDuak',
r:'Defensa Holandesa',m:`d4
f5 | Controla e4 desde el primer momento. | f5e4
c4
Nf6
g3 | El alfil irá a g2, a mirar el centro negro. | >f1g2
e6
Bg2
d5 | Fija el centro: a las blancas les costará jugar e4. | d5e4 f5e4
Nf3
c6 | Completa el muro: cada peón sostiene a otro. | c6d5 e6d5 e6f5
O-O
Bd6 | Se coloca aquí porque ningún peón negro cuida e5. | d6e5
b3 | Quiere cambiar ese alfil con Aa3. | >c1a3
Qe7 | Lo impide: la dama cuida a3 a través del alfil. | ~e7a3
Bb2
O-O`,
o:[['Son cuatro peones encajados en c6, d5, e6 y f5.','^'],['El muro regala una casilla fuerte, e4.','^ *e4'],['Y deja un hueco, porque ningún peón negro puede cuidar e5.','^ !e5']],
f:[['Caballo a e5, de donde ningún peón negro puede echarlo.','->f3e5'],['El otro caballo va detrás, por d2 y f3. Si cambian uno, queda el otro.','->b1d2f3'],['Dama a c1 y alfil a a3 para cambiar al de d6, que es quien cuida e5.','->d1c1 ->b2a3 !d6 *e5'],['Con el caballo en e5, f3 para que las negras no puedan usar e4.','->f3e5 ->f2f3 !e4']],
w:{n:'Dos caballos sobre e5',i:'Las blancas llevan todo a la casilla débil.',m:`Ne5 | Ocupa el hueco: ningún peón puede echarlo. | *e5
b6
Nd2 | El segundo caballo viene a reemplazarlo si lo cambian. | >d2f3
Bb7
Ndf3
Ne4 | Las negras usan su casilla: d5 y f5 la sostienen. | d5e4 f5e4
Nd3 | Evita el cambio, y e5 queda vigilada por los dos caballos. | d3e5 f3e5
Nd7
Nfe5 | Vuelve al hueco, ahora con más apoyo. | d3e5
Rac8
f3 | Les quita a las negras su casilla fuerte. | f3e4
Nef6`,z:'Con e5 ocupada y e4 vigilada, el muro solo puede esperar.'},
c:[['Caballo a e4, sostenido por d5 y f5.','>f6e4 d5e4 f5e4'],['Torre a f6 y h6, que llega al ataque por delante del muro.','>f6e4 >f8f6h6 =g1'],['Alfil a d7, e8 y h5. Fuera del muro, la peor pieza vuelve a servir.','>c8d7e8h5'],['Más adelante, g5 y f4, porque los peones del muro también atacan.','>g7g5 >f5f4 =g1']],
b:{n:'El alfil malo sale al aire',i:'El alfil de c8 está detrás del muro. Hay un camino para sacarlo.',m:`Nbd2
Bd7 | Sale por detrás de su propia cadena: e8 y luego h5. | >d7e8h5
Ne5
Be8
Ndf3
Bh5 | Ya está fuera: la peor pieza ahora molesta al caballo de f3. | h5f3
Nd3
Nbd7 | Completa el desarrollo y mira e5. | d7e5`,z:'Las blancas tienen algo más de espacio, pero el muro ya no tiene piezas malas.'},
x:{n:'Romper tu propio muro',a:'d4 f5 c4 Nf6 g3 e6 Bg2 d5 Nf3 c6 O-O Bd6 b3',i:'Las negras se cansan de esperar.',m:`dxc4? | Ese peón sostenía el centro: sin él, el muro se abre. | *c6 !e4
bxc4 | Ahora las blancas tienen dos peones en el centro. | *c4 *d4
e5? | Quiere liberarse, pero se mete en un golpe. | d4e5
dxe5 | El peón ataca alfil y caballo a la vez. | e5d6 e5f6`,z:'El muro vive de quedarse quieto, así que mantén el peón en d5.'},
l:[['El muro de las blancas','d4 d5 e3 Nf6 Bd3 e6 f4 c5 c3 Nc6 Nf3 Bd6','Lo mismo con los colores cambiados. Esta vez el hueco está en e4.',{y:'w'}],['Desde la Eslava','d4 d5 c4 c6 Nc3 e6 e3 f5 Nf3 Nf6','Las negras levantan el muro un poco más tarde.']]},

{id:'nimzo-doblados',t:'c',y:'w',g:'Muros y bloqueos',n:'Peones doblados en c',e:'c3, c4, d4 y e4',q:3,i:'Centro ancho y dos alfiles, a cambio de un peón de c4 sin defensa.',
r:'Defensa Nimzo-India, Sämisch',m:`d4
Nf6
c4
e6
Nc3 | Quiere jugar e4. | >e2e4
Bb4 | Ata al caballo para impedirlo. | b4c3
a3 | Obliga a decidir; a cambio acepta peones doblados. | a3b4
Bxc3+
bxc3 | Peones doblados, pero también dos alfiles y un centro más ancho. | *c3 *c4 *d4
c5 | Fija c4: un peón que no puede avanzar es más fácil de atacar. | c5d4 !c4
e3
Nc6
Bd3 | Cuida c4 y mira h7. | d3c4 d3h7
O-O
Ne2 | Va a e2 y no a f3 para dejar libre el peón de f. | >f2f4 *f3
b6 | Prepara Aa6, contra c4. | >c8a6 !c4
e4 | Toma el centro y prepara Ag5. | >c1g5
Ne8 | Se aparta antes de que Ag5 lo ate, y deja paso al peón de f. | !g5 >f7f5
O-O
Ba6 | Primer atacante de c4; el segundo llegará por a5. | a6c4 >c6a5`,
o:[['Son dos peones en la misma columna, el de c3 y el de c4.','^ *c3 *c4'],['A cambio, el centro es ancho y firme.','^ *d4 *e4'],['Ningún peón puede defender c4.','^ !c4']],
f:[['f4 y f5: c4 va a caer, así que hay que llegar antes al rey.','>f2f4f5 =g8'],['Caballo a g3 y h5 para sumarse al ataque contra g7.','>e2g3h5 !g7 =g8'],['Los dos alfiles miran el enroque, uno a h6 y el otro a h7.','c1h6 ~d3h7 =g8'],['No cambies piezas sin motivo, porque en el final c4 no se puede sostener.','!c4']],
w:{n:'Olvidar c4 y atacar',a:'d4 Nf6 c4 e6 Nc3 Bb4 a3 Bxc3+ bxc3 c5 e3 Nc6 Bd3 O-O Ne2 d6 e4 Ne8 O-O b6 f4 Ba6',i:'Bronstein contra Najdorf, Budapest 1950.',m:`f5 | No defiende c4: lo cambia por tiempo contra el rey. | !c4 *f5
e5? | Quiere cerrar el centro, pero deja pasar al peón. | >f5f6
f6! | Abre el enroque: si lo toman, el rey pierde su pared. | f6g7
Kh8?
d5 | Echa al caballo lejos del rey. | d5c6
Na5 | Las negras siguen mirando c4, lejos de donde se decide la partida. | a5c4
Ng3 | Va a f5, junto al rey. | >g3f5
gxf6
Nf5 | Con el caballo en f5, el alfil ya puede entrar por h6. | /c1h6
Bc8
Qh5 | Llega la dama y mira h7. | h5h7`,z:'Las negras ganaban un peón; las blancas, la partida.'},
c:[['Atacar c4 dos veces. El alfil ya lo mira y el caballo va a a5.','-a6c4 ->c6a5'],['d6 y e5: con el centro cerrado, los dos alfiles valen menos.','->d7d6 ->e6e5'],['Contra f4, f5 le cierra el paso al ataque blanco.','>f2f4 ->f7f5'],['Torre a c8. Cuando la columna se abra, mirará c4.','->a8c8 !c4']],
b:{n:'El bloqueo de Fischer',a:'d4 Nf6 c4 e6 Nc3 Bb4 Nf3 c5 e3 Nc6 Bd3 Bxc3+ bxc3 d6 e4 e5 d5 Ne7',i:'Fischer contra Spassky, Reikiavik 1972.',m:`Nh4 | Quiere jugar f4 para abrir el juego a sus alfiles. | >f2f4
h6 | Evita que una pieza llegue a g5. | !g5
f4
Ng6 | Acepta peones doblados para cerrarle el paso al ataque. | g6f4 g6h4
Nxg6
fxg6
fxe5
dxe5 | El centro queda fijo, y el alfil de d3 se queda sin diagonales. | !d3
Be3
b6 | Sostiene c5: nadie podrá abrir la posición. | b6c5
O-O
O-O
a4
a5 | Todo queda trabado: a4 y c4 serán blancos hasta el final. | !a4 !c4`,z:'El alfil de d3 no tiene salida, y los peones de a4 y c4 son blancos fijos.'},
x:{n:'Cerrar y regalar e5',i:'Las blancas quieren ganar espacio con d5.',m:`d5? | Al avanzar, el peón deja de cuidar e5. | !e5
Ne5 | Ataca al alfil y a c4 a la vez. | e5d3 e5c4`,z:'Mejor: f4, que cuida e5 y prepara el ataque.'},
l:[['Variante Hübner','d4 Nf6 c4 e6 Nc3 Bb4 e3 c5 Bd3 Nc6 Nf3 Bxc3+ bxc3 d6','Las negras cambian sin esperar a3.'],['Siciliana Rossolimo','e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 dxc6','Aquí los peones doblados son de las negras.',{y:'b'}]]},

{id:'benoni',t:'c',y:'b',g:'Mayorías',n:'Estructura Benoni',e:'d5 y e4 contra c5 y d6',q:3,i:'Nada es igual a los dos lados. Las blancas tienen el centro y las negras el flanco de dama.',
r:'Defensa Benoni Moderna',m:`d4
Nf6
c4
c5 | Ataca d4 desde el lado. | c5d4
d5
e6 | No deja tranquilo al centro blanco. | e6d5
Nc3
exd5
cxd5 | Aquí nace el desequilibrio: cada bando tiene más peones en un lado. | *d5 *c5
d6 | Sostiene c5 y frena e5. | d6c5 d6e5
e4
g6
Nf3
Bg7 | Mira hasta b2: desde lejos ayudará a sus peones. | ~g7b2
Be2
O-O
O-O
Re8 | Aprieta e4: cada plan blanco tendrá que cuidar ese peón. | e8e4`,
o:[['Compara los dos lados y verás que no se parecen.','^'],['Las blancas tienen más peones en el centro y buscan e5.','^ ->e4e5'],['Las negras tienen más en el flanco de dama y buscan b5.','^ >b7b5']],
f:[['Caballo a d2 y c4, contra d6, el peón retrasado.','->f3d2c4 !d6'],['Caballo en c4 y alfil en f4, dos piezas contra d6.','->f3d2c4 ->c1f4 !d6'],['Con e4 cuidado por el caballo, a4 frena b5, el avance que las negras necesitan.','->f3d2 ->a2a4 !b5'],['Caballo a d2, f4 y e5. Los peones del centro son su ventaja.','->f3d2 ->f2f4 ->e4e5']],
w:{n:'Todo contra d6',i:'Primero se frena b5; después se ataca d6.',m:`Nd2 | Cuida e4 y va hacia c4. | d2e4 >d2c4
Na6 | Va a c7 para apoyar b5. | >a6c7 *b5
f3 | Sostiene e4 de una vez. | f3e4
Nc7
a4 | Frena b5 antes de atacar. | a4b5
b6 | Prepara Aa6, contra el caballo que llegará a c4. | >c8a6 *c4
Nc4 | Ataca d6, el peón que no puede avanzar. | c4d6
Ba6
Bg5 | Ata al caballo delante de la dama. | g5f6 ~g5d8
h6
Bh4`,z:'El caballo mira d6 y el alfil tiene ocupada a la dama.'},
c:[['a6 y b5: tres peones contra dos; de ahí puede salir un peón libre.','>a7a6 >b7b5'],['Caballo a a6 y c7, que apoya b5 y mira d5.','>b8a6c7 *b5'],['La torre de e8 ataca e4 y frena e5.','e8e4'],['El caballo de f6 se aparta y el alfil de g7 mira hasta b2.','>f6d7 ~g7b2']],
b:{n:'La torre empuja b5',i:'Las negras preparan su avance con todas las piezas.',m:`Nd2
Na6 | Camino de c7, para apoyar b5. | >a6c7 *b5
f3
Nc7
a4
b6 | Sin prisa: antes de b5 hay que cambiar al caballo que llegará a c4. | >c8a6 *b5 !c4
Kh1
Rb8 | Se pone detrás del peón que va a avanzar.
Nc4
Ba6 | Quiere cambiar al caballo, la mejor pieza blanca. | a6c4
Bg5
Bxc4 | Fuera el caballo que atacaba d6. | *d6
Bxc4
a6 | Ahora sí: peón y caballo apoyan b5. | a6b5 c7b5
Qd2
b5! | Ataca al alfil y al peón a la vez. | b5c4 b5a4`,z:'Los peones negros avanzan juntos, y por eso se juega la Benoni.'},
x:{n:'Dejar pasar b5',a:'+Nd2 a6',i:'Las negras amenazan avanzar. ¿Lo notaron las blancas?',m:`f3?! | Es útil, pero b5 no podía esperar. | !b5
b5 | Las negras avanzan gratis y ya amenazan b4. | >b5b4 !c3`,z:'Mejor: a4 enseguida.'},
l:[['Benoni Checa','d4 Nf6 c4 c5 d5 e5 Nc3 d6 e4 Be7','Con el peón en e5, el centro se cierra del todo.'],['Cuatro Peones','d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f4 O-O Nf3 c5 d5 e6 Be2 exd5 cxd5','Las blancas suman el peón de f para empujar e5.']]},

{id:'carlsbad',t:'a',y:'w',g:'De 1.d4',n:'Estructura Carlsbad',e:'d4 y e3 contra c6 y d5',q:2,i:'Las blancas tienen dos planes, el flanco de dama o el centro.',v:'DYOAGeIKEOo',
r:'Gambito de Dama, cambio',m:`d4
d5
c4 | Ofrece un peón del lado para sacar al de d5. Si lo toman, las blancas podrán jugar e4. | c4d5 >e2e4
e6 | Sostiene d5 con otro peón. El precio: encierra al alfil de c8. | -e6d5 !c8
Nc3
Nf6
cxd5 | Decide la estructura ya: abre la columna c, por donde las blancas van a presionar.
exd5 | Toma con el peón para mantener uno en d5. Además, el alfil de c8 recupera su diagonal. | -c8h3
Bg5 | Ata al caballo que defiende d5. Sale ahora porque, después de e3, ya no podría. | ~g5d8 *f6 !e3
Be7 | Se pone en medio: ahora el caballo de f6 puede moverse sin perder la dama. | -e7f6
e3
O-O
Bd3 | Mira h7 y también f5, la casilla que quiere el otro alfil negro. | d3h7
Nbd7 | No va a c6 porque taparía al peón de c, que hará falta para sostener d5. | ->c7c6
Qc2 | Se suma al alfil: dos piezas miran h7 y f5. | ~c2h7
Re8 | Ocupa la columna abierta y deja f8 libre para el caballo. | -~e8e3
Nge2 | Va a e2 y no a f3 para que el peón de f pueda subir y apoyar e4. | >f2f3 >e3e4
Nf8 | Defiende h7 y le abre el paso al alfil de c8. | f8h7 /c8h3
O-O
c6 | Sostiene d5, pero queda un punto fijo que las blancas pueden atacar con b4 y b5. | c6d5 >b2b4b5`,
o:[['Las blancas tienen d4 y e3. Las negras, c6 y d5.','^'],['La columna c es de las blancas y por ahí presionan c6.','^ !c6'],['La columna e es de las negras y les da apoyo para un caballo en e4.','^ !e4']],
f:[['Torre a b1, b4 y b5. Al cambiar en c6 queda un peón que ningún otro puede defender.','>a1b1 >b2b4b5 !c6'],['Caballo a a4 y c5, para atacar b7 desde una casilla que apoya d4.','>c3a4c5 !b7'],['f3 y e4: ataca más, pero d4 queda con menos apoyo.','>f2f3 >e3e4'],['El alfil de d3 es su mejor pieza porque mira h7 y cuida f5.','d3h7 *f5']],
w:{n:'f3 y e4, el plan de Botvinnik',i:'Botvinnik contra Keres, Moscú 1952.',m:`Rab1 | Prepara b4. Así las negras aún no saben por qué lado vendrá el ataque. | >b2b4
Bd6
Kh1 | Sale de g1 antes de abrir el centro: esa diagonal puede quedar abierta hacia el rey.
Ng6
f3 | Le quita e4 al caballo negro y prepara el avance. | f3e4
Be7 | Vuelve para soltar al caballo de f6 antes de que llegue e4. | e7f6 !e4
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
e5 | Echa al caballo, el principal defensor del rey. | e5f6`,z:'Primero hay que apoyarlo. Por eso e4 no llegó hasta la jugada 20.'},
c:[['Caballo a e4, que frena el centro y ataca c3.','->f6e4 !c3'],['El alfil de c8 choca con sus peones. Por eso lo cambian con g6 y Af5.','->g7g6 ->c8f5 !d3'],['El caballo hace un viaje largo hasta d6. Desde ahí cuida b5, c4 y e4.','->f8e6g7f5d6 *b5 *c4 *e4']],
b:{n:'El alfil malo por el bueno',a:'d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Be7 e3 c6 Bd3 Nbd7 Qc2 O-O Nf3 Re8 O-O Nf8 Rab1',i:'Las blancas van a empujar b4 y b5. Las negras no se quedan mirando.',m:`g6 | Af5 ya mismo perdería el alfil: lo atacan dos piezas y nadie lo cuida. El peón le da apoyo. | -g6f5
b4
a6 | Obliga a preparar b5 con a4, y así gana tiempo. | >a2a4 !b5
a4
Ne6 | Ataca al alfil y va camino de g7. | e6g5 >e6g7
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
d5 | Golpea el centro enseguida, antes de que llegue e4. | d5c4 !e4
cxd5
Nxd5
e4 | Toma el centro y ataca al caballo. | e4d5
Nxc3
bxc3 | Las blancas tienen todo el centro; las negras, un blanco al que atacar. | *c3 *d4 *e4
Bg7 | Primer atacante de d4. | g7d4
Nf3
c5 | Segundo atacante de d4. | c5d4
Rb1 | Sale de la diagonal del alfil y mira b7. | b1b7
O-O
Be2
cxd4
cxd4
Qa5+ | Da jaque para ganar el peón de a2. | a5e1 a5a2
Bd2 | Entrega a2 para no perder tiempo. | !a2
Qxa2
O-O | Un peón a cambio de tiempo: la dama negra está lejos y el centro puede avanzar. | *d4 *e4`,
o:[['Dos peones blancos en el centro, sin rival delante de d4.','^ *d4 *e4'],['Dos peones negros en el flanco de dama, también sin rival.','^ ->a7a5'],['Es una carrera de d5 contra a5.','^ >d4d5 ->a7a5']],
f:[['d5 les quita c6 y e6 a las piezas negras.','>d4d5 *c6 *e6'],['La torre aprieta b7. Si el alfil de c8 sale, el peón cae.','b1b7 !c8'],['Alfil a b4, porque ninguna pieza negra cuida e7.','>d2b4 !e7'],['e5 encierra al alfil de g7 detrás del centro.','>e4e5 !g7']],
w:{n:'El centro avanza',i:'Las blancas ponen sus peones en marcha.',m:`Bg4 | Quiere quitar al caballo que sostiene d4. | g4f3
Bg5 | Ataca e7. | g5e7
h6
Be3 | Vuelve a cuidar d4, y h6 debilitó un poco el enroque. | e3d4 !h6
Nc6 | Otra pieza contra d4. | c6d4
d5! | Avanza ganando tiempo: el centro deja de ser un blanco. | d5c6
Na5
Bc5 | Ataca e7, que nadie cuida. | c5e7
Bxf3
Bxf3
Rfe8
e5 | Los dos peones cruzan juntos y amenazan e6. | >e5e6`,z:'Los peones centrales ya cruzaron la mitad del tablero.'},
c:[['Alfil a g4 para cambiar al caballo que sostiene d4.','->c8g4 !f3'],['Caballo a c6, que suma un ataque a d4 y provoca que avance.','->b8c6 !d4'],['El peón de a corre y ningún peón blanco puede frenarlo.','->a7a5a4'],['El alfil de g7 ataca d4 desde lejos.','-g7d4']],
b:{n:'El peón de a distrae',i:'Las negras no defienden, corren.',m:`a5 | Ningún peón blanco puede frenarlo, así que corre. | >a5a4
Bg5
a4 | Obliga a las blancas a mirar atrás. | >a4a3
Re1
Bg4 | Y mientras tanto ataca al defensor de d4. | g4f3 !d4`,z:'Cada paso del peón obliga a las blancas a mirar atrás.'},
x:{n:'Correr con la dama atrapada',a:'+b6 Re1 Bb7 d5 a5 Bd3',i:'El peón quiere avanzar otra vez.',m:`a4?? | Tapa la columna por donde su dama podía salir. | !a2
Re2 | Cuando el alfil de d2 se mueva, la dama estará atacada y sin salida. | ~e2a2`,z:'Antes de correr, cuenta las casillas de tu dama.'},
l:[['Con el alfil en c4','d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Bc4 c5 Ne2 Nc6 Be3 O-O O-O','El caballo en e2 deja libre el peón de f.'],['Semi-Tarrasch','d4 d5 c4 e6 Nc3 Nf6 Nf3 c5 cxd5 Nxd5 e4 Nxc3 bxc3 cxd4 cxd4 Bb4+','El mismo centro, sin el alfil en g7.']]},

{id:'benko',t:'a',y:'b',g:'De 1.d4',n:'Columnas del Gambito Benko',e:'c5, d6 y e7 contra a2 y b2',q:2,i:'Un peón a cambio de dos columnas abiertas para siempre.',
r:'Gambito Benko (Volga)',m:`d4
Nf6
c4
c5
d5
b5 | Ofrece un peón para abrir dos columnas. | b5c4
cxb5
a6 | Insiste: si toman, la torre y el alfil entran en juego. | a6b5
bxa6
g6
Nc3
Bxa6 | Mira hasta f1 y estorba el enroque blanco. | ~a6f1
e4
Bxf1
Kxf1 | El rey tuvo que tomar y perdió el enroque. | !f1
d6
g3
Bg7 | Junto con las columnas a y b, esta diagonal completa la presión. | ~g7b2
Kg2
O-O
Nf3
Nbd7 | Faltan la dama en a5 y una torre en b8. | >d8a5 >f8b8`,
o:[['Las negras no tienen peones en a ni en b.','^'],['Por esas columnas miran a2 y b2.','^ !a2 !b2'],['Su cadena c5, d6 y e7 no da trabajo.','^ *c5 *d6 *e7']],
f:[['Torre a e1 para cuidar e4 y preparar el golpe e5.','->h1e1 ->e4e5'],['Con e4 cuidado, caballo a b5 para tapar la columna que usan las negras.','->h1e1 ->c3b5'],['Después, a4 sostiene al caballo en b5.','->h1e1 ->c3b5 ->a2a4']],
w:{n:'Tapar la columna',i:'Las blancas quieren conservar el peón de más.',m:`a4 | Prepara b5 para el caballo. | a4b5
Qa5
Bd2 | Detrás del caballo, el alfil mira a la dama. | ~d2a5
Rfb8
Nb5 | Tapa la columna y descubre el ataque a la dama. | d2a5
Qa6
Qc2 | Cuida e4; con b5 tapada, las torres negras ya no entran. | c2e4 *b5`,z:'Con b5 tapada, el peón de más empieza a pesar.'},
c:[['Dama a a5 y torre a b8, una pieza en cada columna abierta.','>d8a5 >f8b8 !a2 !b2'],['El alfil de g7 aprieta b2 por la gran diagonal.','~g7b2'],['Caballo a g4 y e5, donde mira d3 y c4.','>f6g4e5 *d3 *c4'],['El otro caballo va a b6 y c4 y ataca b2 una vez más.','>d7b6c4 !b2']],
b:{n:'Presión sin prisa',i:'Las negras juegan como si no les faltara nada.',m:`Re1
Qa5 | La dama entra por la columna abierta. | a5a2
Bd2
Rfb8 | Y la torre por la otra: b2 empieza a sufrir. | b8b2
Qc2
Ng4 | Va a e5, desde donde mira d3 y c4. | >g4e5 *d3 *c4
b3
Nge5
Nxe5
Nxe5 | Se cambian piezas, pero la presión sigue igual. | e5d3 a5a2`,z:'Un peón menos, pero todas las piezas atacan. En el final la presión sigue.'},
x:{n:'La torre que no cuida b2',a:'+a4 Qa5 Bd2 Rfb8',i:'¿Cómo defender el flanco de dama?',m:`Ra3? | Cuida c3, pero olvida b2. | a3c3 !b2
Rxb2! | La torre entra y ataca al alfil de d2. | b2d2`,z:'Mejor: Cb5, que tapa la columna.'},
l:[['Con b6','d4 Nf6 c4 c5 d5 b5 cxb5 a6 b6 Qxb6 Nc3 d6 e4 g6','Las blancas devuelven el peón y solo se abre una columna.'],['Con fianchetto','d4 Nf6 c4 c5 d5 b5 cxb5 a6 bxa6 g6 Nc3 Bxa6 g3 d6 Bg2 Bg7','Así las blancas conservan el enroque.']]},

{id:'caro',t:'a',y:'b',g:'De 1.e4',n:'Estructura Caro-Kann',e:'d4 contra c6 y e6',q:1,i:'Las blancas tienen espacio; las negras, una casa sin grietas.',v:'mVh3HqTvhWA',
r:'Defensa Caro-Kann, clásica',m:`e4
c6 | Prepara d5 con un peón detrás. | >d7d5
d4
d5 | Ataca e4. | d5e4
Nc3
dxe4 | Cambia para que el alfil de c8 tenga el camino libre. | /c8h3
Nxe4
Bf5 | Sale antes de que e6 lo encierre y ataca al caballo. | f5e4 *e6
Ng3
Bg6
h4 | Quiere encerrar al alfil con h5. | >h4h5
h6 | Le da una casa en h7. | *h7
Nf3
Nd7 | Evita que el caballo blanco entre en e5. | d7e5
h5
Bh7
Bd3 | Cambia al mejor alfil de las negras. | d3h7
Bxd3
Qxd3
e6 | Con el alfil ya cambiado, e6 no encierra a nadie. | *c6 *e6
Bf4
Ngf6
O-O-O
Be7`,
o:[['Un peón blanco en d4 contra dos negros en c6 y e6.','^'],['d4 da espacio y la casilla e5.','^ !e5'],['Las negras se liberan con c5.','^ >c6c5']],
f:[['Caballo a e5, la casilla que le da d4.','->f3e5'],['c4 les quita d5 a los caballos negros.','->c2c4 !d5'],['Caballo a e4, y luego g4 y g5 para abrir líneas si el rey se enroca ahí.','->g3e4 ->g2g4g5']],
w:{n:'Espacio hasta el final',i:'Las blancas no necesitan atacar, les basta con ocupar más.',m:`Kb1 | El rey se acomoda antes de empezar y cuida a2. | b1a2
O-O
Ne4
Nxe4
Qxe4
Nf6 | Gana tiempo contra la dama. | f6e4
Qe2
Qd5 | Quiere cambiar damas: con menos piezas, la falta de espacio molesta menos. | >d5e4
Ne5 | Usa la casilla que le da d4. | d4e5
Qe4
Qxe4
Nxe4
Be3 | Sin damas, las blancas siguen con más espacio. | *d4 *e5`,z:'Sin damas, las blancas siguen más cómodas gracias a d4 y e5.'},
c:[['c5 cambia el peón que da espacio a las blancas.','>c6c5 !d4'],['Caballo a d5 para cambiarse por el alfil. Con menos piezas, el espacio pesa menos.','>f6d5f4'],['Dama a a5 y enroque largo, lejos de los peones que avanzan.','>d8a5 >e8d8c8']],
b:{n:'c5 libera el juego',a:'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 h4 h6 Nf3 Nd7 h5 Bh7 Bd3 Bxd3 Qxd3 e6 Bd2 Ngf6 O-O-O Be7',i:'El rey ya está casi seguro. Es hora de tocar d4.',m:`Kb1
O-O
Ne4
c5! | Golpea d4: sin ese peón, las blancas pierden su ventaja de espacio. | c5d4
Nxf6+
Nxf6
g4 | Las blancas entregan un peón para abrir la columna g.
Nxg4`,z:'Las blancas abren la columna g; las negras ya abrieron el centro.'},
x:{n:'Recuperar el peón con prisa',a:'+Kb1 O-O Ne4 Nxe4 Qxe4 Nf6 Qe2 c5 dxc5',i:'El peón de c5 parece fácil de recuperar.',m:`Bxc5?? | Olvida que su dama está sola frente a la torre de d1. | d1d8
Rxd8 | La columna estaba abierta: la dama se pierde.`,z:'Mejor: Da5 primero. El peón no se escapa.'},
l:[['Eslava','d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 e3 e6 Bxc4 Bb4','Igual idea, y las blancas conservan el peón de e.'],['Francesa Rubinstein','e4 e6 d4 d5 Nc3 dxe4 Nxe4 Nd7 Nf3 Ngf6 Nxf6+ Nxf6 Bd3 c5','Aquí c5 llega enseguida.'],['Escandinava','e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5 Bd2 e6','El mismo esqueleto con otra apertura.']]},

{id:'espanola-cambio',t:'a',y:'w',g:'De 1.e4',n:'Mayoría sana contra doblados',e:'cuatro contra tres a cada lado',q:1,i:'Las blancas apuntan al final; las negras, a sus dos alfiles.',
r:'Apertura Española, cambio',m:`e4
e5
Nf3
Nc6
Bb5 | Presiona al caballo que cuida e5. | b5c6
a6
Bxc6 | Da el alfil por el caballo para estropear los peones negros.
dxc6 | Toma hacia afuera para abrirle el camino al alfil de c8. El precio: dos peones en c. | /c8g4 !c6 !c7
d4 | Cambia los peones del centro: quedarán cuatro contra tres en el flanco de rey. | d4e5
exd4
Qxd4
Qxd4
Nxd4 | Sin damas, el final favorece a las blancas: por eso no temen los cambios.
Bd7
Be3
O-O-O
Nd2
Ne7
O-O-O`,
o:[['En el flanco de rey, cuatro peones blancos contra tres.','^ *e4 *f2 *g2 *h2'],['En el de dama, cuatro negros contra tres, pero dos están doblados.','^ !c6 !c7'],['Sin piezas, las blancas crean un peón pasado con e5.','^ >e4e5']],
f:[['f4 y e5: la mayoría avanza y de ahí sale un peón libre.','>f2f4 >e4e5'],['O f4 y f5, para ganar espacio y encerrar al alfil de d7.','>f2f4f5 !d7'],['El otro caballo va a b3 y c5, molesta al alfil y ataca b7.','>d2b3c5 !d7 !b7'],['Buscar cambios. En el final, los dos peones de c no pueden crear uno libre.','!c6 !c7']],
w:{n:'El caballo en e6',a:'e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 d4 exd4 Qxd4 Qxd4 Nxd4 Bd6 Nc3 Ne7 O-O O-O',i:'Lasker contra Capablanca, San Petersburgo 1914.',m:`f4 | La mayoría empieza a caminar. | >f4f5
Re8
Nb3
f6 | Frena e5. | f6e5
f5! | Encierra al alfil de c8 y gana e6 para un caballo. | !c8 *e6
b6
Bf4 | Cambia al alfil que cuida las casillas oscuras. | f4d6
Bb7
Bxd6
cxd6
Nd4 | Va a e6. | >d4e6
Rad8
Ne6 | Ningún peón puede echarlo, y ataca torre y g7. | e6d8 e6g7`,z:'Un caballo clavado en e6 vale más que cualquier alfil.'},
c:[['Conservar los dos alfiles, que son lo que ganan por los peones doblados.','*d7 *f8'],['c5 echa al caballo de d4.','->c6c5 !d4'],['Caballo a g6 y torre a e8, todo contra e4.','->e7g6 ->d8e8 !e4'],['f6 le cierra el paso a e5, el avance que hace el peón libre.','->f7f6 !e5']],
b:{n:'Alfiles con aire',i:'Las negras frenan la mayoría y abren diagonales.',m:`h5 | Gana espacio y les quita g4 a las blancas. | h5g4
f4
f6 | Frena e5, el avance que crearía el peón libre. | f6e5
N4f3
b6
Nh4 | Busca g6 o f5. | h4g6 h4f5
c5 | Le abre la diagonal al alfil de d7. | /d7a4`,z:'Mientras e5 no llegue, los doblados no molestan.'},
x:{n:'Soltar el peón de e4',a:'+Re8 Rhe1 Ng6',i:'El peón de e4 es la cabeza de la mayoría.',m:`N2f3? | El caballo de d2 era quien cuidaba e4. | !e4
Rxe4 | Cae la cabeza de la mayoría: ahora son tres contra tres.`,z:'Sin ese peón, la mayoría desaparece. Mejor: f3.'},
l:[['Berlinesa','e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8','La misma lucha con el rey negro en el centro.'],['Cambio con enroque','e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 O-O f6 d4 exd4 Nxd4 c5','Las negras echan al caballo enseguida.']]},

{id:'maroczy',t:'a',y:'w',g:'Sicilianas e Inglesa',n:'Formación Maroczy',e:'c4 y e4 contra d6 y e7',q:2,i:'Dos peones que dejan a las negras sin sus avances favoritos.',v:'g7z9JoNbUaA',
r:'Siciliana, Dragón acelerado',m:`e4
c5
Nf3
Nc6
d4
cxd4
Nxd4
g6 | El alfil irá a la gran diagonal. | >f8g7
c4 | Aquí nace la formación: c4 y e4 cuidan d5. | c4d5 e4d5
Bg7 | Ataca d4 desde lejos. | g7d4
Be3 | Sostiene al caballo. | e3d4
Nf6
Nc3
O-O
Be2
d6
O-O
Bd7 | Es modesto, pero deja c8 libre para la torre. | >a8c8`,
o:[['c4 y e4 abrazan la casilla d5.','^ c4d5 e4d5'],['Así frenan los dos avances negros, b5 y d5.','^ *b5 *d5'],['A cambio quedan dos huecos, c5 y d4.','^ !c5 !d4']],
f:[['f3 y b3: sostienen e4 y c4, los dos brazos.','>f2f3 >b2b3'],['Con e4 cuidado, caballo a d5. Si lo cambian, un peón ocupa su lugar y cuida c6.','>f2f3 >c3d5 *c6'],['Caballo a c2 para evitar cambios, porque el rival está apretado.','>d4c2'],['Dama a d2 y alfil a h6, para cambiar al alfil que cuida al rey.','>d1d2 >e3h6 !g7 =g8']],
w:{n:'Ni b5 ni d5',i:'Las blancas quitan las salidas una por una.',m:`f3 | Sostiene e4, y así el caballo de c3 queda libre. | f3e4
Nxd4 | Las negras están apretadas: cada cambio les da aire.
Bxd4
Be6
Qd2
Qa5
Rfc1 | Cuida c4 desde atrás. | ~c1c4
Rfc8
b3 | Con c4 firme, b5 ya no funciona. | b3c4 *b5
a6 | Insiste: quiere b5. | a6b5
a4 | Cortado: b5 ya no llega. | a4b5
Nd7
Bxg7
Kxg7
f4 | Sin contrajuego negro, ahora atacan las blancas. | >f4f5 !e6`,z:'Sin avances, las negras solo pueden esperar.'},
c:[['Cambiar en d4, porque con menos piezas hay más aire.','->c6d4'],['Cambio en d4, alfil a c6 y caballo a c5. Así cada pieza halla su casilla.','->c6d4 ->d7c6 ->f6d7c5'],['Con a5, b4 no podrá echar al caballo de c5.','->a7a5 !b4 *c5'],['a6 y b5: el golpe que rompe el cerco.','->a7a6 ->b7b5']],
b:{n:'El caballo en c5',i:'Si no hay avances, hay casillas.',m:`Qd2
Nxd4 | Un cambio da aire.
Bxd4
Bc6 | Mira e4 y le deja d7 al caballo. | c6e4 >f6d7
f3
a5 | Impide b4, que echaría al caballo de c5. | a5b4 *c5
b3
Nd7 | Va a c5 y abre la diagonal del alfil. | >d7c5 g7d4
Be3
Nc5 | Una casilla difícil de quitar: mira b3 y e4. | c5b3 c5e4
Rab1
Qb6`,z:'Las negras juegan en las casillas oscuras c5, b4 y d4.'},
x:{n:'Comer en e4 sin contar',a:'+h3 Nxd4 Bxd4 Bc6 Qd3',i:'Dos piezas negras atacan e4. ¿Alcanza?',m:`Nxe4?? | Cuenta dos atacantes, pero la dama y el caballo blancos también cuidan e4. | c3e4 d3e4
Nxe4
Bxd4
Qxd4 | La dama toma y sigue cuidando e4. | d4e4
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
b6 | El alfil irá a b7, a disputar la gran diagonal. | >c8b7
Bg2
Bb7 | Frente a frente con el alfil de g2. | b7f3
O-O
Be7
d4
cxd4
Qxd4
d6 | Primera púa: cuida e5 y c5. | d6e5 d6c5
Rd1 | Apunta a d6 a través de la dama. | ~d1d6
a6 | Segunda púa: nadie entra en b5. | a6b5
b3
Nbd7 | Va a d7 y no a c6 para no tapar al alfil de b7. | b7f3 *c6
e4
Qc7 | El erizo está listo: cuatro peones en la sexta fila y todo detrás. | *a6 *b6 *d6 *e6`,
o:[['Las cuatro púas de la sexta fila son a6, b6, d6 y e6.','^ *a6 *b6 *d6 *e6'],['Cuidan b5, c5, d5 y e5, y las piezas blancas no pueden entrar.','^ a6b5 b6c5 e6d5 d6e5'],['Y esperan el momento de saltar con b5 o d5.','^ >b6b5 >d6d5']],
f:[['c4 y e4 impiden b5 y d5, los dos saltos del erizo.','-c4b5 -c4d5 -e4d5'],['Alfil a a3, contra d6, la púa más débil.','->c1a3 !d6'],['Con el alfil en a3, e5 abre el centro si el rey negro sigue ahí.','->c1a3 ->e4e5 =e8']],
w:{n:'Golpe antes de tiempo',i:'El rey negro sigue en el centro.',m:`Ba3 | Apunta a d6 antes de que el rey negro se vaya. | a3d6
Nc5 | Tapa la diagonal y ataca e4. | c5e4
e5! | Rompe ahora, con el rey negro en el centro. | e5d6 e5f6 !e8
dxe5
Qxe5
Rc8
Bc1 | Cambia de diagonal: ahora busca f4. | >c1f4
O-O
Bf4 | La dama y el alfil apuntan juntos a c7. | ~f4c7`,z:'Las blancas abren el juego antes de que las púas estén listas.'},
c:[['Enroque y torre a c8, frente a c4.','>e8f8g8 >a8c8 !c4'],['Dama a b8 y a8. Deja la columna c y se suma a la gran diagonal.','>a8c8 >c7b8a8 *b7'],['b5, si c4 se queda sin apoyo.','>b6b5 !c4'],['d5, cuando las blancas se estiren, para que todas las piezas entren en juego.','>d6d5 !e4']],
b:{n:'El salto d5',i:'Las negras se colocan sin prisa y esperan.',m:`Bb2
O-O
Nd2
Rfe8 | Mira e4 desde lejos: cuando el centro se abra, ya estará ahí. | ~e8e4
Rac1
Rac8 | Lo mismo frente a c4. | ~c8c4
Kh1
Qb8 | Sale de la columna c, donde mira una torre blanca. | ~c1c8
f4 | Las blancas se estiran, y e4 pierde apoyo. | !e4
d5! | Saltan las púas: ataca c4 y e4, y las torres ya estaban ahí. | d5e4 d5c4`,z:'Las piezas negras estaban detrás de sus peones, esperando justo esto.'},
x:{n:'Saltar con el rey en el centro',a:'c4 c5 Nf3 Nf6 Nc3 e6 g3 b6 Bg2 Bb7 O-O Be7 d4 cxd4 Qxd4 d6 Rd1 a6 b3 Nbd7 e4',i:'¿Por qué esperar si ya se puede jugar b5?',m:`b5? | Todavía no hay torres detrás que aprovechen la apertura.
cxb5
axb5
Nxb5 | El peón cae, y d6 también queda atacado. | b5d6`,z:'Primero el enroque y las torres. El erizo sabe esperar.'},
l:[['Siciliana Kan','e4 c5 Nf3 e6 d4 cxd4 Nxd4 a6 c4 Nf6 Nc3 Qc7 a3 b6 Be3 Bb7','Las púas salen cuando las blancas juegan c4.'],['Siciliana Taimanov','e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nb5 d6 c4 Nf6 N1c3 a6 Na3 b6','Aquí un caballo blanco queda lejos, en a3.']]},

{id:'scheveningen',t:'a',y:'b',g:'Sicilianas e Inglesa',n:'Centro pequeño (Scheveningen)',e:'d6 y e6 contra e4',q:2,i:'Dos peones modestos que cuidan todo el centro.',
r:'Siciliana Scheveningen',m:`e4
c5
Nf3
d6
d4
cxd4 | Cambia un peón de lado por uno del centro.
Nxd4
Nf6 | Ataca e4 y obliga a cuidarlo. | f6e4
Nc3
e6 | El centro pequeño: frena e5 y d5 sin salir a pelear. | d6e5 e6d5
Be2
Be7
O-O
O-O
Be3
a6 | Prepara b5 y les quita esa casilla a los caballos. | a6b5
f4 | Prepara e5, el avance que echaría al caballo de f6. | >e4e5 !f6
Nc6 | Cuida e5. | c6e5
Kh1 | Se aparta de la diagonal que llega a g1. | !g1
Qc7 | Otra pieza que mira e5. | ~c7e5`,
o:[['d6 y e6, juntos y en la sexta fila.','^ *d6 *e6'],['Frenan e5 y cuidan d5.','^ d6e5 e6d5'],['La columna c queda libre para las negras.','^ !c2']],
f:[['g4 y g5: echan al caballo que cuida al rey.','->g2g4g5 !f6 =g8'],['Dama a e1 y g3. Mira g7 y prepara e5, que echa al caballo de f6.','->d1e1g3 ->e4e5 !f6 =g8'],['Alfil a f3, que sostiene e4 y frena d5.','->e2f3 *e4 *d5']],
w:{n:'Peones contra el enroque',a:'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 e6 Be3 a6 f3 Be7 Qd2 O-O O-O-O Nc6',i:'Con los enroques en lados distintos, los peones pueden correr.',m:`g4 | Este avance no debilita a su rey, que está al otro lado. | >g4g5 *c1
Nxd4
Bxd4
b5 | Las negras corren igual. | >b5b4
g5 | Echa al caballo, el defensor del enroque. | g5f6
Nd7
h4
b4 | Y las negras echan al suyo. | b4c3
Na4
Bb7
Nb6 | Entra y ataca torre y caballo. | b6a8 b6d7`,z:'Gana quien llega primero al rey contrario.'},
c:[['b5 y b4: gana espacio y echa al caballo de c3.','>b7b5b4 !c3'],['b5 y alfil a b7: todo contra e4.','>b7b5 >c8b7 !e4'],['Alfil a d7 y torre a c8, porque la columna c apunta a c2.','>c8d7 >a8c8 !c2'],['e5 o d5: el golpe del centro, cuando todo esté listo.','>e6e5 >d6d5']],
b:{n:'El golpe e5',i:'Primero se coloca todo; después se golpea.',m:`Qe1 | Va a g3, frente al rey. | >e1g3
Nxd4
Bxd4
b5
Bf3
Bb7 | Todo apunta a e4. | b7e4
a3
e5! | Primero se colocó todo; ahora golpea al alfil y a f4. | e5d4 e5f4
fxe5
dxe5
Bf2
Rad8 | La torre toma la columna abierta. | d8d1`,z:'El centro pequeño avanzó en el momento justo.'},
x:{n:'b5 sin mirar e5',a:'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 e6 Be2 Be7 O-O O-O Be3 a6 f4',i:'Las negras se saltan una jugada de preparación.',m:`b5? | Falta una pieza que cuide e5: el peón de d6 solo no alcanza. | !e5
e5 | Entra con ataque al caballo. | e5f6 e5d6
dxe5
fxe5
Nd5
Nxd5
Qxd5? | Recupera la pieza, pero la dama queda delante de su torre. | !d5 !a8
Bf3 | Están en la misma diagonal: una de las dos cae. | f3d5 ~f3a8`,z:'Mejor: Cc6 o Dc7 antes de b5, para cuidar e5.'},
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
a6 | Evita que un caballo llegue a b5. | a6b5
Be2
e5 | Echa al caballo. El precio: ningún peón negro podrá cuidar d5. | e5d4 !d5
Nb3
Be7
O-O
O-O
Be3
Be6 | Si no hay peones, que vigilen las piezas. | e6d5 f6d5`,
o:[['El peón de e5 ocupa el centro; el de d6 queda atrás.','^ *e5 !d6'],['Ningún peón negro puede cuidar d5.','^ !d5'],['A cambio, e5 controla d4 y f4.','^ e5d4 e5f4']],
f:[['Caballo a d5, de donde ningún peón negro puede echarlo.','->c3d5'],['Alfil a g5 y cambio en f6, y d5 tiene un vigilante menos.','->e3g5f6 *d5'],['Caballo a d2 y c4. Ataca d6 y puede seguir a e3, hacia d5.','->b3d2c4e3 !d6 *d5'],['a4 frena b5.','->a2a4 !b5']],
w:{n:'El viaje del caballo',a:'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2 e5 Nb3 Be7',i:'El caballo de b3 está lejos. Hay un camino hasta e3.',m:`Bg5 | Quiere cambiar al caballo que cuida d5. | g5f6 !d5
Nbd7
a4 | Frena b5. | a4b5
O-O
Nd2 | En b3 no hacía nada: va a e3 pasando por c4. | >d2c4e3
Nc5
Bxf6 | Un vigilante menos para d5. | *d5
Bxf6
Nc4 | Ataca d6 de paso. | c4d6
Be7
Ne3 | Dos caballos miran d5: el plan se cumplió. | e3d5 c3d5
Be6
O-O`,z:'Los dos caballos miran d5 y el hueco ya tiene dueño.'},
c:[['d5. Si el peón sale, el hueco desaparece.','>d6d5'],['Alfil y caballo vigilan d5 y cambian a quien entre.','e6d5 f6d5'],['Caballo a d7 y b6, y ya son tres vigilantes.','>b8d7b6 *d5'],['b5 y b4: gana espacio y echa al caballo de c3.','>b7b5b4 !c3']],
b:{n:'Tapar el hueco con d5',i:'Las blancas gastan una jugada y las negras aprovechan.',m:`f3 | Cuida e4, pero gasta una jugada. | f3e4
d5! | Si este peón sale, el hueco desaparece con él. | d5e4
exd5
Nxd5 | Gana tiempo contra el alfil de e3. | d5e3
Nxd5
Bxd5 | El alfil que vigilaba el hueco ahora lo ocupa. | d5b3`,z:'Sin peón atrasado ni hueco, las negras están cómodas.'},
x:{n:'Dejar solo a d6',a:'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2 e5 Nb3 Be7 Bg5 Nbd7 a4 b6 Nd2 h6 Bh4 Bb7 Nc4',i:'El caballo de c4 mira algo.',m:`Rc8? | Es natural, pero d6 está atacado dos veces. | c4d6 d1d6
Nxd6+ | Jaque, y de paso ataca alfil y torre. | d6e8 d6b7 d6c8`,z:'Mejor: Dc7, que cuida d6.'},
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
g6 | El alfil irá a g7: su diagonal será el arma de las negras. | >f8g7
Be3
Bg7 | Mira hasta b2, junto a donde se esconderá el rey blanco. | ~g7b2
f3 | Cuida e4 y le quita g4 al caballo negro. | f3e4 f3g4
O-O
Qd2 | Prepara Ah6, para cambiar al alfil del dragón. | >e3h6 !g7
Nc6
Bc4 | Frena d5 y mira f7. | c4f7 *d5
Bd7 | Deja c8 libre para la torre. | >a8c8
O-O-O | Enroques opuestos: cada uno lanzará sus peones contra el rey rival. | !g8
Rc8
Bb3
Ne5 | Va a c4, para cambiar un alfil. | >e5c4`,
o:[['Los peones dibujan el lomo de un dragón.','^ *d6 *e7 *f7 *g6 *h7'],['La diagonal del alfil llega hasta b2.','^ ~g7b2'],['La columna c es negra; las blancas querrán abrir la h.','^ !c2 !h7']],
f:[['h4 y h5: abren la columna para la torre de h1.','->h2h4h5 !h7 =h1 =g8'],['Alfil a h6 para cambiar al dragón, que también cuida a su rey.','->e3h6 !g7 =g8'],['Con la columna h abierta, caballo a d5 para cambiar al de f6, que cuida h7.','->c3d5 !f6 =g8'],['Si las negras frenan con h5, g4 vuelve a abrir el camino.','->h2h4 >h7h5 ->g2g4']],
w:{n:'La columna h de Karpov',i:'Karpov contra Korchnoi, Moscú 1974.',m:`h4 | La columna h es el camino más corto hacia el rey. | >h4h5
Nc4
Bxc4
Rxc4
h5! | Entrega un peón para abrir la columna ya. | h5g6
Nxh5
g4 | Echa al caballo. | g4h5
Nf6
Nde2 | Cuida c3 para que el sacrificio de torre no funcione. | e2c3
Qa5
Bh6 | Cambia al defensor más importante. | h6g7
Bxh6
Qxh6 | Ya mira h7, con la torre detrás. | h6h7
Rfc8
Rd3 | Cuida c3 otra vez antes del golpe final. | d3c3
R4c5?
g5! | Ataca al caballo que cuida h7 y atrae a la torre. | g5f6
Rxg5
Rd5! | Le corta a la torre la quinta fila. | d5g5
Rxd5
Nxd5
Re8
Nef4
Bc6
e5! | Le corta a la dama la quinta fila y ataca al caballo de f6. | e5f6 !h5
Bxd5
exf6
exf6
Qxh7+ | Ya no queda nadie que lo cuide. | h7g8
Kf8
Qh8+`,z:'Korchnoi abandonó aquí.'},
c:[['Caballo a c4, que obliga a las blancas a dar un alfil por él.','>e5c4'],['Más adelante, torre por el caballo de c3 para romper los peones que cuidan al rey.','>c8c3 =c1'],['Dama a a5, que mira a2 y c3, junto al rey.','>d8a5 !a2 =c1'],['h5 frena al peón de h antes de que abra la columna.','>h7h5']],
b:{n:'La torre por el caballo',i:'Las negras rompen el enroque blanco a cualquier precio.',m:`h4
h5 | Cierra la columna antes de que se abra. | !h4
Bh6
Bxh6
Qxh6
Rxc3! | El caballo cuidaba e4 y tapaba al rey: por eso vale una torre. | !e4 !c1
bxc3
Qa5 | La dama entra por donde estaban los peones. | a5c3 a5a2
Kb1
Rc8 | La otra torre ocupa su lugar y también mira c3. | c8c3`,z:'El rey blanco se quedó sin techo, y eso vale la torre.'},
x:{n:'Una jugada lenta',a:'+h4',i:'Con enroques opuestos cada jugada cuenta.',m:`a6? | No frena nada: el ataque blanco va por la columna h. | >h4h5
h5 | Llega un tiempo antes. | h5g6
Nxh5
g4 | Echa al caballo. | g4h5
Nf6
Nd5 | Quiere quitar al caballo que cuida h7. | d5f6 h1h7`,z:'Mejor: h5, que cierra la columna.'},
l:[['Dragón acelerado','e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 Nc3 Bg7 Be3 Nf6 Bc4 O-O','Sin jugar d6, las negras sueñan con d5 de una vez.'],['Variante clásica','e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be2 Bg7 Be3 Nc6 O-O O-O','Con enroque corto blanco, la lucha es más tranquila.']]}
];
