---
name: Ciudadela 3D
summary: "Walled Montevideo around 1810, rebuilt in 3D in the browser and drawn in ink like a period map. You can fly over it, walk it, move the years forward to today and play."
status: In progress         # In progress, Paused, Finished...
description: "Walled Montevideo around 1810, rebuilt in 3D and drawn in ink. Explore the Ciudadela, the city walls and the colonial streets from your browser."
statusTone: prod            # prod = azul (en curso), ok = verde (terminado), soon = gris (pausado/después)
stack: ["Three.js", "OpenStreetMap", "Overture Maps"]
started: "Nov 2026"
order: 1                    # el número más bajo aparece primero
cover: /img/projects/ciudadela-3d/v05-san-carlos-street.jpg   # imagen para compartir el proyecto
links:
  - { label: Viewer, url: "https://ciudadela.gustavguez.com" }
  - { label: "All the sources", url: "#fuentes" }
cta: { label: "Open the 3D viewer", url: "https://ciudadela.gustavguez.com" }   # botón flotante; si no está, usa el primer enlace
log:
  - { when: "v0.1 to v0.4", text: "The first realistic 3D, with my own textures and the certainty layer.", done: true }
  - { when: "v0.5", text: "The jump to ink drawing, the 1810 map on the ground and the fit with today’s city.", done: true }
  - { when: "v0.6 and v0.7", text: "63 blocks from the Capurro cadastre, the Ciudadela according to Cardozo and the guided tour.", done: true }
  - { when: "v0.9", text: "The timeline from 1724 to 2026 and game mode.", done: true }
  - { when: "Last stretch", text: "The city between 1867 and today, filled in with Overture Maps.", done: true }
  - { when: "v43 to v53", text: "The front door: a welcome screen, a tour down San Carlos, labels, period photos and a search that takes you there.", done: true }
  - { when: "v54 and v55", text: "The map in English and, with Claude Opus 5.6, the visual stage: sky, river, afternoon light and stone on the walls.", done: true }
  - { when: "v56", text: "Your corner in 1810: type an address in Ciudad Vieja and see what was there.", done: true }
---

<!-- Versión en inglés de ciudadela-3d.md. Si cambiás uno, acordate de actualizar el otro. -->

I built a 3D reconstruction of walled Montevideo around 1810 that runs in the browser, with nothing to install. It has the Ciudadela (the citadel), the city walls, the streets with their colonial names and the houses, all drawn in ink like a period map. You can fly over it, walk the streets, move the years forward to today and play at finding people from history.

From the start I set myself one rule that ruled over all the others: **this is history**. Whatever shows up on screen is a claim about the past, so every piece says where it comes from and how sure it is: *documented*, *approximate*, *conjectural* or *setting*. Anything without a source is marked as assumed. And I only used open sources: OpenStreetMap, not Google.

Here’s how it went, stage by stage: the first realistic 3D, the jump to ink drawing, the city one cadastre at a time, the timeline, game mode, the stretch that fills the city between 1867 and today, how you get in, the visual stage and, finally, a search to see what stood at your corner.

## Stage 1: the first 3D, realistic (v0.1 to v0.4)

I started with a "video game" 3D: white houses with tile roofs, green grass, dirt streets and the Ciudadela in grey stone. You could fly over it or walk, with a minimap, a "Go to…" selector and a **certainty** layer that colors each piece by how sure it is.

<figure class="fig">
  <img src="/img/projects/ciudadela-3d/v04-aerial-view.jpg" alt="Aerial view of v0.4: white houses with tile roofs, green grass and the Iglesia Matriz, with the minimap in the bottom right corner" width="1280" height="800">
  <figcaption>v0.4: the realistic 3D, with stone, lime, tile and grass textures.</figcaption>
</figure>

- **Technology.** Three.js on a static page, no build step: you open it and it works. All the data (coordinates, measurements, years, texts and sources) lives in a single file, `data.js`, and the world is built from there.
- **My own textures.** In v0.4 the textures were generated in the browser, with no third-party images: Montevideo granite in ashlar, lime render, barrel tile, brick rooftops, dirt streets (systematic paving only arrives around 1835) and the muddy water of the Río de la Plata.
- **v0.1 had big mistakes,** and in v0.2 I fixed them with sources:
  - the wall was a straight line, and now it follows today’s streets, work by work;
  - the Matriz had its towers and dome finished, when in 1810 they were half built;
  - the Cabildo was complete, when it was still under construction;
  - the houses had strong colors, which belong to the 19th century: in 1810 almost everything was whitewashed.

The result was neat but generic. It looked like any colonial city and didn’t get the most important thing across: that it was a reconstruction, with uncertainties.

## Stage 2: research before drawing

Every measurement in the model comes from a source, and every source is numbered (S1, S2…) in the code and in each place’s info card. First I put together a research report on the fortifications, the Matriz, the Cabildo and the street layout. Then I kept adding maps and documents, many downloaded by hand, because digital archives turn robots away.

<div class="table-wrap">

| Source | What it gave me |
| --- | --- |
| Diego Cardozo’s map, 1744 (S29) | The inside of the Ciudadela, the names of its four bastions and the length of faces and flanks with its scale in toises. It showed stairs, not ramps. |
| Anonymous map c. 1806, Biblioteca Nacional (S41) | The batteries of the town and their cannons, with calibers. |
| José del Pozo’s map, 1812 (S54) | 22 named batteries, and what was built (pink) and what was only planned (yellow). |
| José María Reyes’s map, 1829 (S43) | The house density closest to 1810 in the whole catalog. |
| 1840 map (S37) | Confirmed the colonial names of every street, in the same order. |
| Capurro cadastre, c. 1867 (S40) | Lot by lot, what was built on each block of the Ciudad Vieja and the Ciudad Nueva. |
| Biblioteca Nacional maps (S41 to S53) | Reviewed one by one: what each one adds is written down. |

</div>

When two sources disagree, the model says so. For example, Cardozo gives 24 feet of wall, but it isn’t clear where it’s measured from. I didn’t change that height and left the doubt written down.

## Stage 3: from realistic 3D to ink drawing (v0.5)

The big change was dropping realism and drawing the city like an engraving: paper, ink and hatching. A realistic 3D promises more certainty than there is. A drawing reads as what it is: an interpretation of the sources.

<figure class="fig">
  <img src="/img/projects/ciudadela-3d/v05-san-carlos-street.jpg" alt="Walking down Calle San Carlos (today Sarandí) in v0.5: houses with iron grilles and balconies drawn in ink on paper" width="1280" height="800">
  <figcaption>v0.5: Calle de San Carlos (today Sarandí), drawn in ink.</figcaption>
</figure>

I took the drawing method and code from mormonnegro’s 1867 Buenos Aires viewer ([baires-interactivo](https://github.com/mormonnegro/baires-interactivo), MIT license), cited as source S33. I didn’t take any data from Buenos Aires.

1. **An ink shader.** Walls are paper and their shadow is drawn with diagonal hatching. A final pass traces the outline wherever the depth jumps and adds paper grain and a vignette. Each material says what it is (stone, wall, tile, dirt, grass), not how it looks.
2. **The map on the ground.** I drew an 1810 map with the same data as the model: coastline with waves, hatched blocks, walls, colonial names, a scale in varas and north. The ground and the rooftops trace it, so from above the city reads like a map. The cartouche makes clear it’s a reconstruction and not a period document.
3. **The fit with today’s city.** I adjusted the grid against 19 streets from the city government’s maps: it rotates 21.85°. That way, "See today" stamps the current streets in red over the old map.
4. **The terrain.** 2 m contour lines, interpolated. Everything sits on the ground.
5. **Color, separately.** A button switches to the same city painted. Later I added more green: a wash on the grass and the trees, like hand-colored maps.

Patios with fruit trees, vines and cisterns also arrived (assumed: we know there were some, not where), along with the street and corner search, and house fronts in multiples of 5 varas.

## Stage 4: the real city, block by block (v0.6 and v0.7)

I replaced the randomly generated houses with the ones from the cadastre. From the Capurro cadastre (books 1 to 4) I brought in 63 blocks of the Ciudad Vieja, lot by lot, with their patios. It’s from c. 1867, but it’s the closest lot-by-lot data to 1810 there is. I dropped whatever falls outside the 1810 walls or on top of the Matriz and the Cabildo, and left height and façades marked as assumed.

- **The Ciudadela, according to Cardozo.** I measured the faces and flanks of the bastions on his map, and laid out the inside following his legend: church, chaplain’s and governor’s houses, barracks, storehouses and cisterns.
- **Batteries and walls, according to del Pozo (1812).** I fitted his map over the model to take names and existence, not measurements, because outside the grid it’s schematic.
- **The moat on the north front.** A dry moat cut into the rock (1794-1806), with scarp, counterscarp and a bridge facing the San Pedro Gate. I didn’t draw the southern one: in 1810 it wasn’t finished.
- **Plaza Matriz,** documented: in 1810 it was dirt, with no trees or fountain, with 3-vara sidewalks and wooden posts, and the vegetable market on the south side.
- **The tour.** I had a first game about locating places and swapped it for a guided flight, like a sightseeing bus: 18 stops that tell what each place was.

## Stage 5: the timeline, up to today (v0.9)

The timeline goes from 1724 to 2026. I don’t make anything up by hand: each place carries its years, taken from sourced dates, and the viewer only shows what existed in the chosen year.

- **1833 and 1877.** The walls come down from 1833 and the Ciudadela is demolished in 1877. Where they stood there’s flat ground, and the map on the ground is redrawn without what was demolished.
- **1867, the Ciudad Nueva.** With Capurro’s books 5 and 6 I added 48 blocks outside the walls.
- **2026, today’s city.** The buildings come from OpenStreetMap (ODbL license): real footprint and floors, generic modern façades. OSM covers about 40% of the blocks. At first, whatever was missing stayed empty instead of being made up, because I chose the open option and not Google Maps. Later I filled it in with Overture Maps (more on that in stage 7).
- **Plaza Independencia.** I built the Artigas Monument (1923) and the Mausoleum (1977) from the square’s OSM data, which I pulled with overpass-turbo, and from openly licensed Commons photos. The figures on the statue and the frieze are generic, and I say so.

## Stage 6: play without lying (v0.9)

Then I turned the viewer into something to explore and play, on one condition: always keep the game separate from the data.

<figure class="fig">
  <img src="/img/projects/ciudadela-3d/v09-artigas-portrait.jpg" alt="A room behind a door on Calle San Fernando: the portrait of José Gervasio Artigas in a frame with its plaque" width="1000" height="700">
  <figcaption>Behind a door on Calle San Fernando (today Juan Carlos Gómez): Artigas, as a frame with his real portrait.</figcaption>
</figure>

- **Walking.** Whatever the chosen year hides can’t be stepped on or bumped into, and you can always get out from inside a present-day building.
- **The cannons.** They all fire, with a cannonball, smoke and splash. Next to one you can aim: the carriage turns up to 35° to each side and the barrel goes from -3° to 20° toward where you’re looking. The info card says how many cannons the Ciudadela had and of what caliber according to the c. 1806 map, and that firing is a game.
- **Doors and windows.** They all open. Inside you see a room lit by a candle, which is setting, because there’s no data on what each house looked like inside. Empty rooms only get the light from the door, so from outside you can already tell if someone’s there.
- **Seven hidden characters:** Artigas, Elío, Vigodet, Larrañaga, Pérez Castellano, Acuña de Figueroa and Oribe. Each time they hide behind a different door, at random. Their card, which you can only read when you’re next to them, has verified facts and their source. At first they were 3D figures, but I decided not to model people, out of respect for history: now each one is a floating frame with their real, public domain portrait.
- **The boat.** At the end of the Old Pier, which you now reach on foot from land, there’s a boat to row around the bay and climb aboard the anchored ships. I rebuilt the frigates and brigs with more detail. They’re generic sailing ships: by 1810 there were no caravels, which belong to the 15th and 16th centuries.
- **Missions.** A list of 14 that get crossed off: find the seven characters with a clue, reach Plaza Matriz, the Cabildo and the Ciudadela, fire a cannon, open ten doors and board a ship. The clue is the door’s colonial street, with its current name.

## Stage 7: filling the gap between 1867 and today

The last stretch completed the city between the 1867 cadastre and 2026, and fixed what bothered me when going through the timeline. The rule stayed the same: whatever has no data is marked as ASSUMED on its card.

- **The missing buildings.** I added Overture Maps, which combines OpenStreetMap, Microsoft and Google Open Buildings, all openly licensed. That’s 7,310 more footprints, credited on the card. Their height is assumed.
- **Plaza Independencia in stages.** An empty esplanade after the Ciudadela was demolished (1877), Thays’s garden from 1905 and today’s paving. I added the Teatro Solís (1856, with its wings from 1874), the Palacio Salvo (1928) and the Palacio Estévez (1874, with its pediment from 1880).
- **Streets by period.** Dirt until 1835, wedge paving, and asphalt from 1920, following the city government’s chronology.
- **Filling in Centro.** Where there’s no source between 1867 and today, I raise today’s footprints as two-story houses so the city doesn’t look empty. It’s an assumed filler, and it says so.
- **Today’s port.** Cranes, tanks, breakwater, pier and tracks, pulled from OpenStreetMap from my browser.
- **The years.** The panel shows a single line and a "See events" button, which opens the list of milestones in a separate window, designed for phones too.

What I changed as I went through it, version by version:

<div class="table-wrap">

| Version | What I changed |
| --- | --- |
| v42 | The terrain cut off abruptly at the 1810 coastline and made cliffs up to 40 m high. Whatever was built from 1860 now uses terrain with the land reclaimed from the river, and every present-day building sits fully on the ground. |
| v41 | Streets and houses less than 30 m from the Ciudadela’s moat only appear in 1877 (assumed margin). |
| v40 | The walls of the Solís, the Salvo and the Estévez could only be seen from inside. Google took the monument’s base for a building, so I removed satellite-detected footprints from the squares. |
| v38 | Streets by period. |
| v37 | The square in stages, the Solís and the Salvo. |
| v36 | Overture Maps, crediting each source. |
| v35 | The steps can now be seen through a pit, going down about 4.3 m (assumed depth). |

</div>

## Stage 8: opening the door (v43 to v53)

With the city built, the simplest and most noticeable thing was missing: how you get in and how you find each thing.

- **A welcome.** When the map opens, it shows who made it, why, and how to write to me if someone has a map, a photo or a missing fact. Also the credit to [@mormonnegro](https://github.com/mormonnegro/baires-interactivo)’s 1867 Buenos Aires viewer, where the ink drawing, the timeline and much of the method come from. You can see it again from the "⋯" menu.
- **Coming in through San Carlos.** The map starts with the Ciudadela to the north. When you enter, the camera drops to the west end of San Carlos street (today Sarandí), runs along it above the rooftops and stops facing the Ciudadela Gate.
- **Labels that point.** Each label has a line that goes down to the building. Hovering over a building highlights it in red, and a click opens its card.
- **A photo from the chosen year.** Cards open with the period image closest to the year on the timeline. There are 51 public domain photos and engravings from 1857 to 1954, almost all from the Centro de Fotografía de Montevideo, each with its link. There are no photos of Montevideo from before the 1840s, so for 1810 the card says so: "The closest image to 1810 is from 1858".
- **A search that takes you there.** When you pick a result, the camera flies to the building, highlights it and leaves its card open. If the place didn’t exist yet in the chosen year, the timeline jumps to when it did. Fixing it uncovered an old bug: the search and the tour had a function with the same name, and the tour’s won.

<div class="table-wrap">

| Version | What changed |
| --- | --- |
| v53 | The search flies to the building, highlights it and opens its card. |
| v51-52 | Period photos by year; enter button fixed on phones. |
| v50 | Start with the Ciudadela to the north and a tour down San Carlos. |
| v48 | Labels with a line and buildings highlighted on hover. |
| v43-46 | Welcome window, contact and credit to @mormonnegro. |

</div>

## Stage 9: sky, river and light (v54 and v55)

v54 added the map in English, keeping historical names in Spanish. v55 took advantage of the release of Claude Opus 5.6: I asked it to improve the map’s graphics, to give them more impact, and to show me a before and after. It started from a painted version with a flat beige sky, a river that looked like concrete and grey shadows.

<figure class="fig">
  <img src="/img/projects/ciudadela-3d/v55-opening-view.jpg" alt="The map’s opening view before and after v55: on the left, beige sky and grey water; on the right, blue sky, a brown river with a lighter shoreline and afternoon light on the rooftops" width="1280" height="800" loading="lazy">
  <figcaption>The map’s opening view: before on the left, v55 on the right.</figcaption>
</figure>

- **The sky.** It has clouds and afternoon light. The horizon turns golden on the sun’s side.
- **The river.** Still brown, like the Río de la Plata, but now it has waves, reflects the sky and gets lighter near the 1810 coastline.
- **The light.** The sun dropped from 36° to 26°: shadows are longer and corners get darker, so the houses have more volume.
- **Stone and grass.** Up close you can see the courses of the wall, and the fields mix green with dry grass.
- **The edge of the model.** To the east the land fades into the haze, so the cut is less noticeable.

<figure class="fig">
  <img src="/img/projects/ciudadela-3d/v55-ciudadela-gate.jpg" alt="The Ciudadela Gate in v55, seen from the bridge: a wall with visible stones, a cloudy sky and long shadows" width="1280" height="800" loading="lazy">
  <figcaption>The Ciudadela Gate in v55. The pattern of each stone is setting.</figcaption>
</figure>

In stage 3 I dropped realism because it promised more certainty than there is, and that care still stands. Ink mode keeps its style, and "Sources and method" makes clear that the sky, the reflections, the shadows and the pattern of each stone are *setting*: they don’t represent a documented day or how the wall was actually built.

An old bug turned up along the way. On standard-resolution screens, when the map opened, the ground covered the low houses across half the city. The dirt is drawn slightly in front of the grass so they don’t mix, and from far away that margin was taller than a house. Now it shrinks with distance.

## Stage 10: your corner in 1810 (v56)

Until now the map showed the whole city. Now you can also start from a place of your own: in [Your corner in 1810](https://ciudadela.gustavguez.com/en/your-corner/) you type an address or a corner in Ciudad Vieja, the map flies there and tells you what was there.

<figure class="fig">
  <img src="/img/projects/ciudadela-3d/v56-your-corner.jpg" alt="The same view of Plaza Matriz in the 3D map: on the left around 1810, a dirt square with the market and the Matriz under construction; on the right in 2026, with trees and buildings" width="1200" height="630" loading="lazy">
  <figcaption>The same view of Plaza Matriz, around 1810 and in 2026.</figcaption>
</figure>

- **What it tells you.** What your street was called, whether it was inside or outside the wall and what was nearby. The wall ran through [Rincón 681](https://ciudadela.gustavguez.com/en/your-corner/#rincon-681), and there are still remains. At [Rambla 25 de Agosto 218](https://ciudadela.gustavguez.com/en/your-corner/#rambla-25-de-agosto-218) there was water: it was the bay.
- **What it doesn’t tell you.** Who lived at your door or which house stood at your number. I don’t have a house-by-house record for 1810, so the houses are assumed and every sentence says how sure it is.
- **Where the numbers come from.** They’re Montevideo’s official ones, under an open data license. If the number you’re looking for isn’t listed, it uses the closest one on the same side of the street and lets you know.
- **Before and after.** At the end it makes an image with the same view in 1810 and in 2026, to download or share.

## What I learned

- **The data, in one place.** Fixing the history means editing `data.js`, not touching the 3D.
- **Say what’s assumed.** The certainty layer and each place’s card let me show a whole city without pretending I know everything.
- **Learn from a similar project.** The Buenos Aires viewer saved me months of trial and error on the drawing.
- **Look at every change.** I tested every version in the browser with screenshots, and that’s how bugs like the monument floating over the pit of the demolished Ciudadela showed up.

You can explore the viewer at [Walled Montevideo](https://ciudadela.gustavguez.com).

<!-- fuentes:inicio -->
<h2 id="fuentes">All 73 sources</h2>

These are all the sources behind the map, with the same number they carry on each place’s card. 65 have a link so you can check them. The other 8 are listed without one. Titles and authors appear as they do in the map, mostly in Spanish.

<details class="fuentes">
<summary>Maps and land registries (20)</summary>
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
<summary>Books and studies (10)</summary>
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
<summary>Articles and web pages (26)</summary>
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
<li><b>S55</b> <a href="http://amigosmuseosanbernardino.blogspot.com/">Iglesia y convento de San Francisco (San Bernardino): fechas de la demolición</a>. Blog Amigos del Museo San Bernardino; Revista Raíces, «Postales del Montevideo colonial» (<a href="https://www.raicesuruguay.com/raices/postales_mvdcolonial.html">another link</a>)</li>
<li><b>S57</b> <a href="https://es.wikipedia.org/wiki/Monumento_a_Artigas">Monumento a Artigas (artículo) y Monumento a Artigas (Montevideo Antiguo)</a>. Wikipedia en español; Montevideo Antiguo (<a href="https://www.montevideoantiguo.net/monumento-a-artigas/">another link</a>)</li>
<li><b>S58</b> <a href="https://en.wikipedia.org/wiki/Plaza_Independencia">Plaza Independencia (artículo)</a>. Wikipedia en inglés</li>
<li><b>S60</b> <a href="https://es.wikipedia.org/wiki/Plaza_Matriz">Plaza Matriz (artículo, sección «Fuente») y Constitution Square</a>. Wikipedia en español y en inglés (<a href="https://en.wikipedia.org/wiki/Constitution_Square,_Montevideo">another link</a>)</li>
<li><b>S62</b> <a href="https://es.wikipedia.org/wiki/Catedral_Metropolitana_de_Montevideo">Catedral Metropolitana de Montevideo (artículo)</a>. Wikipedia en español</li>
<li><b>S63</b> <a href="https://www.gub.uy/ministerio-transporte-obras-publicas/comunicacion/publicaciones/cabildo-montevideo">Cabildo de Montevideo (MTOP) y Cabildo de Montevideo (artículo)</a>. Ministerio de Transporte y Obras Públicas; Wikipedia en español (<a href="https://es.wikipedia.org/wiki/Cabildo_de_Montevideo">another link</a>)</li>
<li><b>S65</b> <a href="https://montevideo.gub.uy/sites/default/files/biblioteca/historiadelaplazaindependencia.pdf">Historia de la Plaza Independencia; Plaza de la Independencia (Inventario Patrimonial Ciudad Vieja); Plaza Independencia (Montevideo) (artículo); M. Montañez, «La memoria de Thays en Montevideo»</a>. Intendencia de Montevideo; Wikipedia en español; Margarita Montañez (CIC-BA) (<a href="https://es.wikipedia.org/wiki/Plaza_Independencia_(Montevideo)">another link 1</a>, <a href="https://digital.cic.gba.gob.ar/bitstreams/4c4b0d2b-d864-4efc-89cf-d1ef717405d1/download">another link 2</a>)</li>
<li><b>S66</b> <a href="https://montevideo.gub.uy/areas-tematicas/cultura-y-tiempo-libre/teatro-solis">Teatro Solís: Intendencia de Montevideo (cultura e institucional), Inventario del Patrimonio de la Ciudad Vieja, Centro de Fotografía («170 años del Teatro Solís»), Wikipedia</a>. Intendencia de Montevideo; CdF; Wikipedia en español e inglés; F. Robles Cairo (<a href="https://montevideo.gub.uy/sites/default/files/biblioteca/inventariodelpatrimoniodelaciudadvieja-teatrosolis.pdf">another link 1</a>, <a href="https://es.wikipedia.org/wiki/Teatro_Sol%C3%ADs">another link 2</a>)</li>
<li><b>S67</b> <a href="https://es.wikipedia.org/wiki/Palacio_Salvo">Palacio Salvo: Wikipedia (es, en), Intendencia de Montevideo, Resolución MEC 1144/996, CTBUH, M. Bonicatto</a>. Wikipedia; Intendencia de Montevideo; IMPO; Council on Tall Buildings and Urban Habitat (<a href="https://www.impo.com.uy/bases/resoluciones/1144-1996/1">another link 1</a>, <a href="https://montevideo.gub.uy/areas-tematicas/turismo/palacio-salvo">another link 2</a>)</li>
<li><b>S69</b> <a href="https://en.wikipedia.org/wiki/Est%C3%A9vez_Palace">Estévez Palace (artículo)</a>. Wikipedia en inglés</li>
<li><b>S70</b> <a href="https://es.hispanopedia.com/wiki/Puerto_de_Montevideo">Puerto de Montevideo (artículo, copia de Wikipedia en español)</a>. Wikipedia en español (vía Hispanopedia)</li>
</ul>
</details>

<details class="fuentes">
<summary>Photos and engravings (10)</summary>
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
<summary>Open data and code (7)</summary>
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
