---
name: Ciudadela 3D
summary: "Montevideo amurallado hacia 1810, reconstruido en 3D en el navegador y dibujado a tinta como un plano de época. Se puede sobrevolar, caminar, mover los años hasta hoy y jugar."
status: En curso            # En curso, Pausado, Terminado...
description: "Montevideo amurallado hacia 1810, reconstruido en 3D y dibujado a tinta. Recorré la Ciudadela, las murallas y las calles coloniales desde el navegador."
statusTone: prod            # prod = azul (en curso), ok = verde (terminado), soon = gris (pausado/después)
stack: ["Three.js", "OpenStreetMap", "Overture Maps"]
started: "Nov 2026"
order: 1                    # el número más bajo aparece primero
cover: /img/projects/ciudadela-3d/v05-san-carlos-street.jpg   # imagen para compartir el proyecto
links:
  - { label: Visor, url: "https://ciudadela.gustavguez.com" }
  - { label: "Todas las fuentes", url: "#fuentes" }
cta: { label: "Abrir el visor 3D", url: "https://ciudadela.gustavguez.com" }   # botón flotante; si no está, usa el primer enlace
log:
  - { when: "v0.1 a v0.4", text: "El primer 3D realista, con texturas propias y la capa de certeza.", done: true }
  - { when: "v0.5", text: "El salto al dibujo a tinta, el plano de 1810 en el suelo y el calce con la ciudad de hoy.", done: true }
  - { when: "v0.6 y v0.7", text: "63 manzanas del catastro de Capurro, la Ciudadela según Cardozo y el paseo guiado.", done: true }
  - { when: "v0.9", text: "La línea de tiempo de 1724 a 2026 y el modo juego.", done: true }
  - { when: "Último tramo", text: "La ciudad entre 1867 y hoy, completada con Overture Maps.", done: true }
  - { when: "v43 a v53", text: "La puerta de entrada: bienvenida, recorrido por San Carlos, carteles, fotos de época y un buscador que lleva.", done: true }
  - { when: "v54 y v55", text: "El mapa en inglés y, con Claude Opus 5.6, la etapa gráfica: cielo, río, luz de tarde y piedra en la muralla.", done: true }
  - { when: "v56", text: "Tu esquina en 1810: ponés una dirección de Ciudad Vieja y ves qué había ahí.", done: true }
---

Armé una reconstrucción en 3D de Montevideo amurallado hacia 1810 que corre en el navegador, sin instalar nada. Está la Ciudadela, las murallas, las calles con sus nombres coloniales y las casas, todo dibujado a tinta como un plano de época. Se puede sobrevolar, caminar por las calles, mover los años hasta hoy y jugar a encontrar personajes de la historia.

Desde el principio me puse una regla que mandó sobre todas las demás: **esto es historia**. Lo que aparece en pantalla es una afirmación sobre el pasado, así que cada pieza dice de dónde sale y qué tan segura es: *documentado*, *aproximado*, *conjetural* o *ambientación*. Lo que no tiene fuente queda marcado como supuesto. Y usé sólo fuentes libres: OpenStreetMap, no Google.

Acá cuento cómo fue, etapa por etapa: el primer 3D realista, el salto al dibujo a tinta, la ciudad catastro por catastro, la línea de tiempo, el modo juego, el tramo que llena la ciudad entre 1867 y hoy, cómo se entra, la etapa gráfica y, por último, un buscador para ver qué había en tu esquina.

## Etapa 1: el primer 3D, realista (v0.1 a v0.4)

Arranqué con un 3D "de videojuego": casas blancas con techos de teja, pasto verde, calles de tierra y la Ciudadela en piedra gris. Se podía volar por arriba o caminar, con un minimapa, un selector «Ir a…» y una capa de **certeza** que pinta cada pieza según qué tan segura es.

<figure class="fig">
  <img src="/img/projects/ciudadela-3d/v04-aerial-view.jpg" alt="Vista aérea de la v0.4: casas blancas con techos de teja, pasto verde y la Iglesia Matriz, con el minimapa abajo a la derecha" width="1280" height="800">
  <figcaption>La v0.4: el 3D realista, con texturas de piedra, cal, teja y pasto.</figcaption>
</figure>

- **Tecnología.** Three.js en una página estática, sin compilación: la abrís y anda. Todos los datos (coordenadas, medidas, años, textos y fuentes) viven en un solo archivo, `data.js`, y el mundo se levanta a partir de ahí.
- **Texturas propias.** En la v0.4 las texturas se generaban en el navegador, sin imágenes de terceros: granito de Montevideo en sillería, revoque a la cal, teja canal, azoteas de ladrillo, calles de tierra (el empedrado sistemático llega recién hacia 1835) y el agua barrosa del Río de la Plata.
- **La v0.1 tenía errores gruesos,** y en la v0.2 los corregí con fuentes:
  - la muralla era una línea recta, y pasó a seguir las calles de hoy, obra por obra;
  - la Matriz tenía las torres y la cúpula terminadas, cuando en 1810 estaban a medio levantar;
  - el Cabildo estaba completo, cuando seguía en obra;
  - las casas tenían colores fuertes, que son del siglo XIX: en 1810 casi todo era encalado blanco.

El resultado quedó prolijo pero genérico. Parecía cualquier ciudad colonial y no transmitía lo más importante: que era una reconstrucción, con incertezas.

## Etapa 2: investigar antes de dibujar

Cada medida del modelo sale de una fuente, y cada fuente está numerada (S1, S2…) en el código y en la ficha de cada lugar. Primero hice un informe de investigación sobre las fortificaciones, la Matriz, el Cabildo y el trazado. Después fui sumando planos y documentos, muchos bajados a mano, porque los archivos digitales rechazan a los robots.

<div class="table-wrap">

| Fuente | Qué aportó |
| --- | --- |
| Plano de Diego Cardozo, 1744 (S29) | El interior de la Ciudadela, los nombres de sus cuatro baluartes y la medida de caras y flancos con su escala de toesas. Mostró escaleras, no rampas. |
| Plano anónimo c. 1806, Biblioteca Nacional (S41) | Las baterías de la plaza y sus cañones, con calibres. |
| Plano de José del Pozo, 1812 (S54) | 22 baterías con nombre, y qué estaba hecho (rosa) y qué sólo proyectado (amarillo). |
| Plano de José María Reyes, 1829 (S43) | La densidad de casas más cercana a 1810 de todo el catálogo. |
| Plano de 1840 (S37) | Confirmó los nombres coloniales de todas las calles, en el mismo orden. |
| Catastro de Capurro, c. 1867 (S40) | Lote por lote, lo edificado de cada manzana de la Ciudad Vieja y de la Ciudad Nueva. |
| Planos de la Biblioteca Nacional (S41 a S53) | Revisados uno por uno: lo que aporta cada uno quedó anotado. |

</div>

Cuando dos fuentes no coinciden, el modelo lo dice. Por ejemplo, Cardozo acota 24 pies de muro, pero no queda claro desde dónde se miden. No cambié esa altura y dejé la duda escrita.

## Etapa 3: del 3D realista al dibujo a tinta (v0.5)

El gran cambio fue dejar el realismo y dibujar la ciudad como un grabado: papel, tinta y rayado. Un 3D realista promete más certeza de la que hay. Un dibujo se lee como lo que es: una interpretación de las fuentes.

<figure class="fig">
  <img src="/img/projects/ciudadela-3d/v05-san-carlos-street.jpg" alt="Caminando por la Calle San Carlos (hoy Sarandí) en la v0.5: casas con rejas y balcones dibujadas a tinta sobre papel" width="1280" height="800">
  <figcaption>La v0.5: la Calle de San Carlos (hoy Sarandí), dibujada a tinta.</figcaption>
</figure>

El método y el código del dibujo los tomé del visor de Buenos Aires de 1867 de mormonnegro ([baires-interactivo](https://github.com/mormonnegro/baires-interactivo), licencia MIT), citado como fuente S33. De Buenos Aires no tomé ningún dato.

1. **Un shader de tinta.** Las paredes son papel y su sombra se dibuja con rayado diagonal. Una pasada final traza el contorno donde la profundidad salta y le agrega el grano del papel y la viñeta. Cada material dice qué es (piedra, pared, teja, tierra, pasto), no cómo se ve.
2. **El plano en el suelo.** Dibujé un plano de 1810 con los mismos datos del modelo: costa con olas, manzanas rayadas, murallas, nombres coloniales, escala en varas y norte. El suelo y las azoteas lo calcan, así que desde arriba la ciudad se lee como un plano. La cartela aclara que es una reconstrucción y no un documento de época.
3. **El calce con la ciudad de hoy.** Ajusté la cuadrícula contra 19 calles de la cartografía de la Intendencia: gira 21,85°. Así, «Ver lo de hoy» estampa las calles actuales en rojo sobre el plano viejo.
4. **El relieve.** Curvas de nivel de 2 m, interpoladas. Todo se apoya en el terreno.
5. **Color aparte.** Un botón pasa a la misma ciudad pintada. Después le sumé más verde: una aguada en el pasto y los árboles, como en los planos iluminados a mano.

También llegaron los patios con frutales, parras y aljibes (supuesto: se sabe que había, no dónde), el buscador de calles y esquinas, y los frentes en múltiplos de 5 varas.

## Etapa 4: la ciudad de verdad, manzana por manzana (v0.6 y v0.7)

Cambié las casas generadas al azar por las del catastro. Del catastro de Capurro (libros 1 a 4) pasé 63 manzanas de la Ciudad Vieja, lote por lote, con sus patios. Es de c. 1867, pero es el dato lote por lote más cercano a 1810 que hay. Descarté lo que cae fuera de las murallas de 1810 o encima de la Matriz y el Cabildo, y dejé la altura y las fachadas marcadas como supuestas.

- **La Ciudadela, según Cardozo.** Medí sobre su plano las caras y los flancos de los baluartes, y ordené el interior según su leyenda: iglesia, casas del capellán y del gobernador, cuarteles, almacenes y aljibes.
- **Baterías y murallas, según del Pozo (1812).** Calcé su plano sobre el modelo para tomar nombres y existencia, no medidas, porque fuera de la cuadrícula es esquemático.
- **El foso del frente norte.** Un foso seco tallado en la roca (1794-1806), con escarpa, contraescarpa y un puente frente al Portón de San Pedro. El del sur no lo dibujé: en 1810 no estaba terminado.
- **La Plaza Matriz,** documentada: en 1810 era de tierra, sin árboles ni fuente, con veredas de 3 varas y postes de madera, y la feria de verdura del lado sur.
- **El paseo.** Tenía un primer juego de ubicar lugares y lo cambié por un vuelo guiado, como un bus turístico: 18 paradas que cuentan qué era cada lugar.

## Etapa 5: la línea de tiempo, hasta hoy (v0.9)

La línea de tiempo va de 1724 a 2026. No invento nada a mano: cada lugar lleva sus años, tomados de fechas con fuente, y el visor sólo muestra lo que existía en el año elegido.

- **1833 y 1877.** Las murallas se derriban desde 1833 y la Ciudadela se demuele en 1877. Donde estaban queda terreno llano, y el plano del suelo se vuelve a dibujar sin lo demolido.
- **1867, la Ciudad Nueva.** Con los libros 5 y 6 de Capurro sumé 48 manzanas fuera de las murallas.
- **2026, la ciudad de hoy.** Los edificios salen de OpenStreetMap (licencia ODbL): planta y pisos reales, fachadas modernas genéricas. OSM cubre cerca del 40 % de las manzanas. Al principio lo que faltaba quedaba vacío en vez de inventarlo, porque elegí la opción libre y no Google Maps. Después lo completé con Overture Maps (lo cuento en la etapa 7).
- **La Plaza Independencia.** El Monumento a Artigas (1923) y el Mausoleo (1977) los armé con los datos de OSM de la plaza, que bajé con overpass-turbo, y con fotos de Commons de licencia libre. Las figuras de la estatua y del friso son genéricas, y lo digo.

## Etapa 6: jugar sin mentir (v0.9)

Después convertí el visor en algo para recorrer y jugar, con una condición: separar siempre el juego del dato.

<figure class="fig">
  <img src="/img/projects/ciudadela-3d/v09-artigas-portrait.jpg" alt="Una pieza detrás de una puerta en la Calle San Fernando: el retrato de José Gervasio Artigas en un cuadro con su placa" width="1000" height="700">
  <figcaption>Detrás de una puerta de la Calle San Fernando (hoy Juan Carlos Gómez): Artigas, como un cuadro con su retrato real.</figcaption>
</figure>

- **Caminar.** Lo que el año elegido esconde no se pisa ni choca, y desde adentro de un edificio de hoy siempre se puede salir.
- **Los cañones.** Todos se disparan, con bala, humo y salpicadura. Cerca de uno podés apuntar: la cureña gira hasta 35° a cada lado y el tubo sube entre -3° y 20° hacia donde mirás. La ficha aclara cuántos cañones y de qué calibre tenía la Ciudadela según el plano de c. 1806, y que el tiro es un juego.
- **Puertas y ventanas.** Se abren todas. Adentro se ve una pieza a la luz de una vela, que es ambientación, porque no hay datos de cada casa por dentro. Las piezas vacías quedan sólo con la luz de la puerta, así que desde afuera ya se nota si hay alguien.
- **Siete personajes escondidos:** Artigas, Elío, Vigodet, Larrañaga, Pérez Castellano, Acuña de Figueroa y Oribe. Cada vez se esconden detrás de una puerta distinta, al azar. Su ficha, que se lee sólo al estar al lado, tiene datos verificados y su fuente. Al principio eran figuras en 3D, pero decidí no modelar a las personas, por respeto a la historia: ahora cada uno es un cuadro flotante con su retrato real, de dominio público.
- **El bote.** En la punta del Muelle Viejo, al que ahora se sube caminando desde tierra, hay un bote para remar por la bahía y subir a los barcos fondeados. Rehíce las fragatas y los bergantines con más detalle. Son veleros genéricos: en 1810 ya no había carabelas, que son de los siglos XV y XVI.
- **Misiones.** Una lista de 14 que se van tachando: encontrar a los siete personajes con una pista, llegar a la Plaza Matriz, al Cabildo y a la Ciudadela, disparar un cañón, abrir diez puertas y subir a un barco. La pista es la calle colonial de la puerta, con su nombre de hoy.

## Etapa 7: llenar el hueco entre 1867 y hoy

El último tramo completó la ciudad entre el catastro de 1867 y 2026, y arregló lo que me hacía ruido al recorrer la línea de tiempo. La regla siguió siendo la misma: lo que no tiene dato queda marcado como SUPUESTO en su ficha.

- **Los edificios que faltaban.** Sumé Overture Maps, que junta OpenStreetMap, Microsoft y Google Open Buildings, todos con licencia abierta. Son 7.310 huellas más, con el crédito en la ficha. Su altura es supuesta.
- **La Plaza Independencia por etapas.** Explanada vacía desde la demolición de la Ciudadela (1877), jardín de Thays desde 1905 y el pavimento de hoy. Sumé el Teatro Solís (1856, con las alas desde 1874), el Palacio Salvo (1928) y el Palacio Estévez (1874, con su frontón desde 1880).
- **Las calles por época.** Tierra hasta 1835, empedrado de cuña, y asfalto desde 1920, según la cronología de la Intendencia.
- **El relleno del Centro.** Donde no hay fuente entre 1867 y hoy, levanto las plantas de hoy como casas de dos plantas, para que la ciudad no quede vacía. Es un relleno supuesto, y lo dice.
- **El puerto de hoy.** Grúas, tanques, escollera, muelle y vías, bajados de OpenStreetMap desde mi navegador.
- **Los años.** El panel muestra una sola línea y un botón «Ver eventos», que abre la lista de hitos en una ventana aparte, pensado también para el celular.

Lo que fui cambiando al recorrerla, versión por versión:

<div class="table-wrap">

| Versión | Qué cambié |
| --- | --- |
| v42 | El relieve cortaba de golpe en la costa de 1810 y hacía barrancos de hasta 40 m. Lo construido desde 1860 usa ahora un relieve con la tierra ganada al río, y cada edificio de hoy se apoya entero. |
| v41 | Calles y casas a menos de 30 m del foso de la Ciudadela aparecen recién en 1877 (margen supuesto). |
| v40 | Las paredes del Solís, el Salvo y el Estévez se veían sólo desde adentro. Google tomaba el basamento del monumento por un edificio, así que saqué de las plazas las huellas detectadas por satélite. |
| v38 | Calles por época. |
| v37 | La plaza por etapas, el Solís y el Salvo. |
| v36 | Overture Maps, con el crédito de cada fuente. |
| v35 | Los peldaños se ven ahora por un pozo, bajando unos 4,3 m (profundidad supuesta). |

</div>

## Etapa 8: abrir la puerta (v43 a v53)

Con la ciudad armada, faltaba lo más simple y lo que más se nota: cómo se entra y cómo se encuentra cada cosa.

- **Una bienvenida.** Al abrir el mapa aparece quién lo hizo, por qué y cómo escribirme si alguien tiene un plano, una foto o un dato que falta. También el crédito al visor de Buenos Aires de 1867 de [@mormonnegro](https://github.com/mormonnegro/baires-interactivo), de donde salen el dibujo a tinta, la línea de tiempo y buena parte del método. Desde el menú «⋯» se puede volver a ver.
- **Entrar por San Carlos.** El mapa arranca con la Ciudadela al norte. Al entrar, la cámara baja a la punta oeste de la calle San Carlos (hoy Sarandí), la recorre por encima de los techos y frena de frente a la Puerta de la Ciudadela.
- **Carteles que señalan.** Cada cartel tiene una línea que baja hasta el edificio. Al pasar el mouse por un edificio se resalta en rojo, y con un clic se abre su ficha.
- **Una foto del año elegido.** Las fichas abren con la imagen de época más cercana al año de la línea de tiempo. Son 51 fotos y grabados de 1857 a 1954, de dominio público, casi todos del Centro de Fotografía de Montevideo, cada uno con su enlace. No existen fotos de Montevideo de antes de la década de 1840, así que para 1810 la ficha lo dice: «La imagen más cercana a 1810 es de 1858».
- **Un buscador que lleva.** Al elegir un resultado, la cámara vuela al edificio, lo resalta y deja la ficha abierta. Si el lugar todavía no existía en el año elegido, la línea de tiempo salta a cuando sí. Arreglarlo destapó un error viejo: el buscador y el paseo tenían una función con el mismo nombre, y ganaba la del paseo.

<div class="table-wrap">

| Versión | Qué cambió |
| --- | --- |
| v53 | El buscador vuela al edificio, lo resalta y abre la ficha. |
| v51-52 | Fotos de época según el año; botón de entrar fijo en el celular. |
| v50 | Arranque con la Ciudadela al norte y recorrido por San Carlos. |
| v48 | Carteles con línea y edificios resaltados al pasar el mouse. |
| v43-46 | Ventana de bienvenida, contacto y crédito a @mormonnegro. |

</div>

## Etapa 9: cielo, río y luz (v54 y v55)

La v54 sumó el mapa en inglés, con los nombres históricos en español. La v55 aprovechó la salida de Claude Opus 5.6: le pedí que mejorara la parte gráfica del mapa, para que tuviera más impacto, y que me mostrara un antes y después. Partía de una versión pintada con un cielo beige liso, un río que parecía cemento y sombras grises.

<figure class="fig">
  <img src="/img/projects/ciudadela-3d/v55-opening-view.jpg" alt="La vista con la que abre el mapa, antes y después de la v55: a la izquierda, cielo beige y agua gris; a la derecha, cielo celeste, río pardo con la orilla clara y luz de tarde sobre los techos" width="1280" height="800" loading="lazy">
  <figcaption>La vista con la que abre el mapa: antes a la izquierda, la v55 a la derecha.</figcaption>
</figure>

- **El cielo.** Tiene nubes y luz de tarde. El horizonte se vuelve dorado del lado del sol.
- **El río.** Sigue pardo, como el Río de la Plata, pero ahora tiene olas, refleja el cielo y se aclara cerca de la costa de 1810.
- **La luz.** El sol bajó de 36° a 26°: las sombras son más largas y los rincones se oscurecen, así que las casas tienen más volumen.
- **La piedra y el pasto.** De cerca se ven las hiladas de la muralla, y el campo mezcla verde con pasto seco.
- **El borde del modelo.** Hacia el este el terreno se pierde en la bruma, en lugar de notarse tanto el corte.

<figure class="fig">
  <img src="/img/projects/ciudadela-3d/v55-ciudadela-gate.jpg" alt="La Puerta de la Ciudadela en la v55, vista desde el puente: muralla con las piedras a la vista, cielo con nubes y sombras largas" width="1280" height="800" loading="lazy">
  <figcaption>La Puerta de la Ciudadela en la v55. El dibujo de cada piedra es ambientación.</figcaption>
</figure>

En la etapa 3 dejé el realismo porque prometía más certeza de la que hay, y ese cuidado sigue. El modo tinta conserva su estilo, y «Fuentes y método» aclara que el cielo, los reflejos, las sombras y el dibujo de cada piedra son *ambientación*: no representan un día documentado ni cómo estaba armado el muro.

De paso apareció un error viejo. En pantallas de resolución común, al abrir el mapa, el suelo tapaba las casas bajas de media ciudad. La tierra se dibuja apenas por delante del pasto para que no se mezclen, y de lejos ese margen era más alto que una casa. Ahora se achica con la distancia.

## Etapa 10: tu esquina en 1810 (v56)

Hasta acá el mapa mostraba la ciudad entera. Ahora también se puede empezar por un lugar propio: en [Tu esquina en 1810](https://ciudadela.gustavguez.com/esquina/) ponés una dirección o una esquina de Ciudad Vieja, el mapa vuela hasta ahí y te cuenta qué había.

<figure class="fig">
  <img src="/img/projects/ciudadela-3d/v56-your-corner.jpg" alt="La misma vista de la Plaza Matriz en el mapa 3D: a la izquierda hacia 1810, de tierra, con la feria y la Matriz en obra; a la derecha en 2026, con árboles y edificios" width="1200" height="630" loading="lazy">
  <figcaption>La misma vista de la Plaza Matriz, hacia 1810 y en 2026.</figcaption>
</figure>

- **Qué te dice.** Cómo se llamaba tu calle, si quedaba adentro o afuera de la muralla y qué tenías cerca. En [Rincón 681](https://ciudadela.gustavguez.com/esquina/#rincon-681) pasaba la muralla, y todavía quedan restos. En la [Rambla 25 de Agosto 218](https://ciudadela.gustavguez.com/esquina/#rambla-25-de-agosto-218) había agua: era la bahía.
- **Qué no te dice.** Quién vivía en tu puerta ni qué casa había en tu número. No tengo un registro casa por casa de 1810, así que las casas son supuestas y cada frase aclara qué tan segura es.
- **De dónde salen los números.** Son los oficiales de Montevideo, con licencia de datos abiertos. Si el número que buscás no figura, usa el más cercano de la misma vereda y te avisa.
- **El antes y el ahora.** Al final arma una imagen con la misma vista en 1810 y en 2026, para descargar o compartir.

## Lo que aprendí

- **Los datos, en un solo lugar.** Corregir la historia es editar `data.js`, no tocar el 3D.
- **Decir qué es supuesto.** La capa de certeza y la ficha de cada lugar me permitieron mostrar una ciudad entera sin fingir que sé todo.
- **Aprender de un proyecto parecido.** El visor de Buenos Aires me ahorró meses de prueba y error en el dibujo.
- **Mirar cada cambio.** Probé cada versión en el navegador con capturas, y así aparecieron errores como el monumento flotando sobre el pozo de la Ciudadela demolida.

Podés recorrer el visor en [Montevideo amurallado](https://ciudadela.gustavguez.com).

<!-- fuentes:inicio -->
<h2 id="fuentes">Las 73 fuentes</h2>

Éstas son todas las fuentes del mapa, con el mismo número que llevan en la ficha de cada lugar. 65 tienen enlace para que las consultes. Las otras 8 van sin enlace.

<details class="fuentes">
<summary>Planos y catastros (20)</summary>
<ul>
<li><b>S2</b> Plano de Montevideo Colonial. Principales edificios y fortificaciones (ilustración, firma ilegible)</li>
<li><b>S3</b> Plano del Montevideo colonial (ilustración a color, libro)</li>
<li><b>S6</b> Superposición de la Ciudadela sobre el catastro actual</li>
<li><b>S29</b> <a href="https://pares.mcu.es/ParesBusquedas20/catalogo/description/16839">Plano de la Ciudadela de San Felipe de Montevideo, con vista del frente principal y perfil (Montevideo, 28 de octubre de 1744)</a>. Diego Cardozo; Archivo General de Indias, MP-BUENOS_AIRES,56 (imagen: © Archivos Estatales, PARES)</li>
<li><b>S37</b> <a href="https://bibliotecadigital.bibna.gub.uy/jspui/handle/123456789/6477">Plano de Montevideo de 1840 (manuscrito, con referencias A-O y nombres de las calles)</a>. Anónimo; fotocopia de un manuscrito de la colección de J. M. Fernández Saldaña (Biblioteca Nacional de Uruguay, D.02.218)</li>
<li><b>S40</b> Plano Catastro de Montevideo, secciones 1.ª a 4.ª (libros 1 a 4: plano de cada sección, planos de cada manzana y planillas de referencia). Catastro de Juan Capurro (c. 1865-1867)</li>
<li><b>S41</b> <a href="https://bibliotecadigital.bibna.gub.uy/jspui/handle/123456789/5495">Plano de Montevideo en el Río de la Plata ... en que se manifiesta el orden de su defensa (manuscrito)</a>. Anónimo; Biblioteca Nacional, I.01.383 (s. f. (c. 1806-1807: la BN lo fecha «18--»))</li>
<li><b>S42</b> <a href="https://bibliotecadigital.bibna.gub.uy/jspui/handle/123456789/5577">Monte-Video taken by assault, by the British forces ... Jany. 20th 1807</a>. John Luffman (Londres, 17 abr. 1807); Biblioteca Nacional (1807)</li>
<li><b>S43</b> <a href="https://bibliotecadigital.bibna.gub.uy/jspui/handle/123456789/5539">Plano de Montevideo por el coronel de ingenieros D. José M. Reyes</a>. José María Reyes; litografía Oriental, copia del original de la Biblioteca Pública; Biblioteca Nacional (1829)</li>
<li><b>S44</b> <a href="https://bibliotecadigital.bibna.gub.uy/jspui/handle/123456789/5506">Plano topográfico del pueblo de Montevideo</a>. J. M. Castaño, copia del de Bacle y Cía. (Buenos Aires, 1829); Biblioteca Nacional (1829)</li>
<li><b>S45</b> <a href="https://bibliotecadigital.bibna.gub.uy/jspui/handle/123456789/5596">Plano de reforma de la traza de la plaza exterior del Mercado Viejo y de sus adyacencias (proyecto de C. Zucchi, decreto del 28 ene. 1837)</a>. Carlo Zucchi; Biblioteca Nacional (1837)</li>
<li><b>S46</b> <a href="https://bibliotecadigital.bibna.gub.uy/jspui/handle/123456789/5557">Copia del plano topográfico de la Ciudadela con los terrenos y calles que la rodean, abrazando también parte de la nueva población</a>. Dirección General de Obras Públicas (copia fiel del original de su archivo); Biblioteca Nacional (copia del 14 may. 1866 de un original posterior a 1836)</li>
<li><b>S47</b> <a href="https://bibliotecadigital.bibna.gub.uy/jspui/handle/123456789/5522">Plano que demuestra las reformas de la traza de la Ciudad que propone al Superior Gobierno la Comisión Topográfica con respecto al Mercado y sus inmediaciones</a>. Comisión Topográfica; Biblioteca Nacional (hay otra copia en alta resolución, handle 5523) (c. 1860)</li>
<li><b>S48</b> <a href="https://bibliotecadigital.bibna.gub.uy/jspui/handle/123456789/5538">Plano de la Plazoleta de la Ciudadela</a>. Dirección General de Obras Públicas; Biblioteca Nacional (c. 1860)</li>
<li><b>S49</b> <a href="https://bibliotecadigital.bibna.gub.uy/jspui/handle/123456789/5610">Plano topográfico de la ciudad y cercanías de Montevideo en el que se demuestra las posiciones de las fuerzas de la plaza y las del ejército sitiador</a>. Agrimensor Pedro Pico; Biblioteca Nacional (hay versión de 36 MB) (1846)</li>
<li><b>S50</b> <a href="https://bibliotecadigital.bibna.gub.uy/jspui/handle/123456789/5632">Plano de Montevideo, antigua y nueva ciudad</a>. Anónimo; Biblioteca Nacional (versión original de 12 MB) (1848)</li>
<li><b>S51</b> <a href="https://bibliotecadigital.bibna.gub.uy/jspui/handle/123456789/33802">Colección «Planos Catastrales»: planos de lotes y casas de la «antigua ciudad» (manzanas 4, 16, 23, 29, 36, 61, 72, 86, 105, 108...)</a>. Agrimensores varios; Biblioteca Nacional (1865-1873)</li>
<li><b>S52</b> <a href="https://bibliotecadigital.bibna.gub.uy/jspui/handle/123456789/5566">Plano de la ciudad de Montevideo y sus alrededores hasta el Paso Molino, el camino Larrañaga y el arroyo de los Pocitos</a>. P. D'Albenas (litografía Lemercier) (1867)</li>
<li><b>S53</b> <a href="https://bibliotecadigital.bibna.gub.uy/jspui/handle/123456789/5588">Último plano de Montevideo ampliado según los datos oficiales...</a>. G. Monegal (Mége y Aubriot) (1877)</li>
<li><b>S54</b> <a href="https://bibliotecavirtual.defensa.gob.es">Plano de la Ciudad de Montevideo (con «Explicación» de 16 lugares, 26 calles y 22 baterías)</a>. José del Pozo (firmado en Montevideo, marzo de 1812); manuscrito a pluma y acuarela, con sello del Depósito Topográfico de Ingenieros; Archivo General Militar de Madrid, URY-1/3</li>
</ul>
</details>

<details class="fuentes">
<summary>Libros y estudios (10)</summary>
<ul>
<li><b>S9</b> <a href="https://cidadesfortificadas.paginas.ufsc.br/files/2011/03/2010_6sem_palestra_murallas_Baroffio_revisto_02.pdf">Espacio Muralla Abierta (ponencia, VI Seminario de Ciudades Fortificadas, 2010)</a>. Eduardo Baroffio Burastero</li>
<li><b>S14</b> <a href="https://www.hectortierno.org/DocApuntes/CiudadVieja_Nomeclatura.pdf">Nomenclatura de la Ciudad Vieja (1778-1843)</a>. Héctor Tierno</li>
<li><b>S18</b> <a href="https://cidadesfortificadas.paginas.ufsc.br/files/2011/03/2005_1sem_palestra_Alvarez_ponencia.pdf">Las fortificaciones de Montevideo (ponencia, I Seminario de Ciudades Fortificadas, 2005)</a>. Álvarez</li>
<li><b>S19</b> <a href="https://municipioc.montevideo.gub.uy/sites/municipioc/files/300A-Fasciculo03.pdf">Montevideo 300 años, Fascículo 03 (incluye el dibujo de Brambila &quot;Montevideo desde la aguada&quot;, c. 1789-1794)</a>. Municipio C / Intendencia de Montevideo</li>
<li><b>S27</b> <a href="https://www.americanistas.es/wp-content/uploads/2024/07/s02-006-Luque-Azcona-Emilio-Evolucion-urbana-de-Montevideo-en-el-siglo-XVIII-un-mundo-de-frontera-luchas-y-contrabando-Simposio-de-Medina-1999.pdf">Evolución urbana de Montevideo en el siglo XVIII</a>. Emilio Luque Azcona (1999)</li>
<li><b>S30</b> <a href="https://www.cipetur.com/index.php/espacio-de-socios/item/344-montevideo-fortificado-%E2%80%9Cde-cubo-a-cubo%E2%80%9D">Montevideo fortificado &quot;de cubo a cubo&quot;</a>. CIPETUR</li>
<li><b>S31</b> <a href="https://archive.org/stream/montevideo-antiguo-tomo-1-isidoro-de-maria-1957/MONTEVIDEO%20ANTIGUO%20TOMO%201%20%20Isidoro%20de%20Maria%201957_djvu.txt">Montevideo antiguo. Tradiciones y recuerdos (t. 1)</a>. Isidoro De María (1887-95; ed. 1957)</li>
<li><b>S32</b> <a href="https://archive.org/stream/b30471059/b30471059_djvu.txt">Memoria histórica del Hospital de Caridad de Montevideo</a>. Comisión del Hospital (s. XIX)</li>
<li><b>S36</b> <a href="https://www.gub.uy/ministerio-educacion-cultura/sites/ministerio-educacion-cultura/files/documentos/publicaciones/Espacios%20de%20cotidianidad%20al%20sur%20de%20Ciudad%20Vieja.%20Mata%20et%20al.%202020_compressed.pdf">Espacios de cotidianidad al sur de Ciudad Vieja</a>. Mata et al. (2020), MEC</li>
<li><b>S68</b> <a href="https://montevideoantiguo.net/images/libros/cronologia/Cronologia_de_Montevideo.pdf">Cronología de Montevideo 1724-1990</a>. Intendencia Municipal de Montevideo (1990), copia en Montevideo Antiguo</li>
</ul>
</details>

<details class="fuentes">
<summary>Artículos y páginas (26)</summary>
<ul>
<li><b>S1</b> <a href="https://www.laizquierdadiario.com.uy/La-Puerta-de-la-Ciudadela">&quot;La Puerta de la Ciudadela&quot; (Monumentos Montevideo)</a>. La Izquierda Diario</li>
<li><b>S10</b> <a href="https://montevideo.gub.uy/sites/default/files/documentos/caminatour-web.pdf">Caminatour Ciudad Vieja (folleto)</a>. Intendencia de Montevideo</li>
<li><b>S11</b> <a href="https://en.wikipedia.org/wiki/Gateway_of_the_Citadel">Gateway of the Citadel</a>. Wikipedia (EN)</li>
<li><b>S12</b> <a href="https://www.xn--lamaana-7za.uy/cultura/280-anos-de-la-construccion-de-la-ciudadela-de-montevideo">280 años de la construcción de la Ciudadela de Montevideo</a>. Daniel Torena, La Mañana (2021)</li>
<li><b>S13</b> <a href="https://hectortierno.blogspot.com/2013/08/montevideo-amurallada.html">Montevideo amurallada (con nomenclatura colonial y ubicación de cada obra sobre calles actuales)</a>. Héctor Tierno (2013)</li>
<li><b>S15</b> <a href="http://blogs.montevideo.com.uy/blognoticia_23865_1.html">&quot;Acerca de patrimonios varios&quot;: la Ciudadela (cita el informe de Joseph Antonio de Borja: lado exterior de 70 toesas)</a>. Blog en Montevideo.com.uy (2009)</li>
<li><b>S16</b> <a href="https://www.montevideoantiguo.net/el-regreso-de-la-puerta-ciudadela/">El regreso de la Puerta de la Ciudadela (cita Mundo Uruguayo nº 2052, 1958: muros de 7 varas de espesor y 11 de alto, foso de 20 varas)</a>. Montevideo Antiguo</li>
<li><b>S17</b> <a href="https://www.raicesuruguay.com/raices/visitando_mvdantiguo.html">Visitando el Montevideo antiguo (reconstrucción virtual de J. Grompone: muralla de 12 varas)</a>. Revista Raíces</li>
<li><b>S20</b> <a href="https://mumi.montevideo.gub.uy/complejo-cultural-muralla-abierta/historia-del-predio">Complejo Cultural Muralla Abierta: historia del predio (escarpa y contraescarpa de San Pascual)</a>. MUMI, Intendencia de Montevideo</li>
<li><b>S21</b> <a href="https://es.wikipedia.org/wiki/Cabildo_de_Montevideo">Cabildo de Montevideo</a>. Wikipedia (ES)</li>
<li><b>S22</b> <a href="https://es.wikipedia.org/wiki/Catedral_Metropolitana_de_Montevideo">Catedral Metropolitana de Montevideo</a>. Wikipedia (ES)</li>
<li><b>S23</b> <a href="http://memoriaviva5.blogspot.com/2008/08/la-iglesia-matriz.html">La Iglesia Matriz (historia de la obra, 1790-1804 y torres posteriores)</a>. Blog Memoria Viva (2008)</li>
<li><b>S24</b> <a href="https://es.wikipedia.org/wiki/Casa_del_Gobernador_(Montevideo)">Casa del Gobernador (Montevideo)</a>. Wikipedia (ES)</li>
<li><b>S25</b> <a href="https://es.wikipedia.org/wiki/Casa_de_Comedias_(Montevideo)">Casa de Comedias (Montevideo)</a>. Wikipedia (ES)</li>
<li><b>S26</b> <a href="https://mvdciudadvieja.blogspot.com/2009/06/bovedas.html">Las Bóvedas</a>. Blog Montevideo Ciudad Vieja (2009) y Montevideo Antiguo</li>
<li><b>S55</b> <a href="http://amigosmuseosanbernardino.blogspot.com/">Iglesia y convento de San Francisco (San Bernardino): fechas de la demolición</a>. Blog Amigos del Museo San Bernardino; Revista Raíces, «Postales del Montevideo colonial» (<a href="https://www.raicesuruguay.com/raices/postales_mvdcolonial.html">otro enlace</a>)</li>
<li><b>S57</b> <a href="https://es.wikipedia.org/wiki/Monumento_a_Artigas">Monumento a Artigas (artículo) y Monumento a Artigas (Montevideo Antiguo)</a>. Wikipedia en español; Montevideo Antiguo (<a href="https://www.montevideoantiguo.net/monumento-a-artigas/">otro enlace</a>)</li>
<li><b>S58</b> <a href="https://en.wikipedia.org/wiki/Plaza_Independencia">Plaza Independencia (artículo)</a>. Wikipedia en inglés</li>
<li><b>S60</b> <a href="https://es.wikipedia.org/wiki/Plaza_Matriz">Plaza Matriz (artículo, sección «Fuente») y Constitution Square</a>. Wikipedia en español y en inglés (<a href="https://en.wikipedia.org/wiki/Constitution_Square,_Montevideo">otro enlace</a>)</li>
<li><b>S62</b> <a href="https://es.wikipedia.org/wiki/Catedral_Metropolitana_de_Montevideo">Catedral Metropolitana de Montevideo (artículo)</a>. Wikipedia en español</li>
<li><b>S63</b> <a href="https://www.gub.uy/ministerio-transporte-obras-publicas/comunicacion/publicaciones/cabildo-montevideo">Cabildo de Montevideo (MTOP) y Cabildo de Montevideo (artículo)</a>. Ministerio de Transporte y Obras Públicas; Wikipedia en español (<a href="https://es.wikipedia.org/wiki/Cabildo_de_Montevideo">otro enlace</a>)</li>
<li><b>S65</b> <a href="https://montevideo.gub.uy/sites/default/files/biblioteca/historiadelaplazaindependencia.pdf">Historia de la Plaza Independencia; Plaza de la Independencia (Inventario Patrimonial Ciudad Vieja); Plaza Independencia (Montevideo) (artículo); M. Montañez, «La memoria de Thays en Montevideo»</a>. Intendencia de Montevideo; Wikipedia en español; Margarita Montañez (CIC-BA) (<a href="https://es.wikipedia.org/wiki/Plaza_Independencia_(Montevideo)">otro enlace 1</a>, <a href="https://digital.cic.gba.gob.ar/bitstreams/4c4b0d2b-d864-4efc-89cf-d1ef717405d1/download">otro enlace 2</a>)</li>
<li><b>S66</b> <a href="https://montevideo.gub.uy/areas-tematicas/cultura-y-tiempo-libre/teatro-solis">Teatro Solís: Intendencia de Montevideo (cultura e institucional), Inventario del Patrimonio de la Ciudad Vieja, Centro de Fotografía («170 años del Teatro Solís»), Wikipedia</a>. Intendencia de Montevideo; CdF; Wikipedia en español e inglés; F. Robles Cairo (<a href="https://montevideo.gub.uy/sites/default/files/biblioteca/inventariodelpatrimoniodelaciudadvieja-teatrosolis.pdf">otro enlace 1</a>, <a href="https://es.wikipedia.org/wiki/Teatro_Sol%C3%ADs">otro enlace 2</a>)</li>
<li><b>S67</b> <a href="https://es.wikipedia.org/wiki/Palacio_Salvo">Palacio Salvo: Wikipedia (es, en), Intendencia de Montevideo, Resolución MEC 1144/996, CTBUH, M. Bonicatto</a>. Wikipedia; Intendencia de Montevideo; IMPO; Council on Tall Buildings and Urban Habitat (<a href="https://www.impo.com.uy/bases/resoluciones/1144-1996/1">otro enlace 1</a>, <a href="https://montevideo.gub.uy/areas-tematicas/turismo/palacio-salvo">otro enlace 2</a>)</li>
<li><b>S69</b> <a href="https://en.wikipedia.org/wiki/Est%C3%A9vez_Palace">Estévez Palace (artículo)</a>. Wikipedia en inglés</li>
<li><b>S70</b> <a href="https://es.hispanopedia.com/wiki/Puerto_de_Montevideo">Puerto de Montevideo (artículo, copia de Wikipedia en español)</a>. Wikipedia en español (vía Hispanopedia)</li>
</ul>
</details>

<details class="fuentes">
<summary>Fotos y grabados (10)</summary>
<ul>
<li><b>S4</b> Fotografía &quot;Entrada del Mercado Viejo&quot;, 1868</li>
<li><b>S5</b> Fotografía actual de la Puerta (Plaza Independencia)</li>
<li><b>S7</b> Dibujo: el mercado visto desde el mirador de Juan M. Pérez</li>
<li><b>S8</b> Fotos de la Puerta en la Escuela de Artes y Oficios (1892-1959)</li>
<li><b>S28</b> <a href="https://archive.org/details/picturesqueillus00vida">Picturesque Illustrations of Buenos Ayres and Monte Video</a>. Emeric Essex Vidal (1820)</li>
<li><b>S38</b> <a href="https://cdf.montevideo.gub.uy/catalogo">Demolición del Mercado Viejo (la Ciudadela), foto 0873FMHB</a>. Centro de Fotografía de Montevideo (CdF), Grupo de Series Históricas</li>
<li><b>S39</b> <a href="https://cdf.montevideo.gub.uy/catalogo">Maqueta de la Ciudadela, foto 0341FMHA</a>. Centro de Fotografía de Montevideo (CdF), Grupo de Series Históricas</li>
<li><b>S59</b> <a href="https://commons.wikimedia.org/wiki/Category:Monumento_a_Artigas">Fotos del Monumento a Artigas y del Mausoleo (Wikimedia Commons)</a>. Felipe Restrepo Acosta (2016) y Mike Peel (2023), en Wikimedia Commons</li>
<li><b>S61</b> <a href="https://commons.wikimedia.org/wiki/Category:Plaza_Constitución,_Montevideo">Fotos de la Plaza Constitución, la Catedral, el Cabildo y la fuente (Wikimedia Commons)</a>. Varios autores, en Wikimedia Commons</li>
<li><b>S72</b> <a href="https://commons.wikimedia.org/wiki/Category:Images_from_Centro_de_Fotograf%C3%ADa_de_Montevideo">Fotografías y grabados de época de Montevideo (1857-1954), en las fichas de los lugares</a>. Centro de Fotografía de Montevideo (CdF) y Biblioteca Nacional, vía Wikimedia Commons</li>
</ul>
</details>

<details class="fuentes">
<summary>Datos abiertos y código (7)</summary>
<ul>
<li><b>S33</b> <a href="https://github.com/mormonnegro/baires-interactivo">Buenos Aires, de 1867 a 1950 (visor 3D del plano topográfico de 1867; código MIT)</a>. @mormonnegro</li>
<li><b>S34</b> <a href="https://github.com/maxm/mvdgis">Calles de Montevideo (cartografía de la Intendencia de Montevideo, pasada a formato OpenStreetMap en 2010)</a>. Intendencia de Montevideo; conversión del usuario de GitHub maxm</li>
<li><b>S35</b> <a href="https://github.com/liber-dovat/mapa-topologico">Curvas de nivel de Montevideo cada 2 m (GeoJSON)</a>. liber-dovat (github.com/liber-dovat/mapa-topologico, 2016)</li>
<li><b>S56</b> <a href="https://www.openstreetmap.org/copyright">Edificios de OpenStreetMap (Centro y Ciudad Vieja de Montevideo)</a>. © colaboradores de OpenStreetMap</li>
<li><b>S64</b> <a href="https://docs.overturemaps.org/guides/buildings/">Overture Maps, tema buildings (release 2026-11-18.0)</a>. Overture Maps Foundation; datos de OpenStreetMap, Microsoft ML Buildings y Google Open Buildings</li>
<li><b>S71</b> <a href="https://www.openstreetmap.org/relation/2747806">OpenStreetMap: el puerto de Montevideo (grúas, tanques, escollera, muelle, cinta y vías)</a>. Colaboradores de OpenStreetMap (licencia ODbL)</li>
<li><b>S73</b> <a href="https://catalogodatos.gub.uy/dataset/ide-direcciones-geograficas-del-uruguay">Direcciones oficiales de Montevideo (números de puerta)</a>. Intendencia de Montevideo e Infraestructura de Datos Espaciales del Uruguay, vía OpenAddresses y Overture Maps (release 2026-12-16.0)</li>
</ul>
</details>
<!-- fuentes:fin -->
