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
