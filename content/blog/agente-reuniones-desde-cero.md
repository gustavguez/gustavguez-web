---
title: "Construí un agente que convierte tus reuniones en tareas, plan del día y calendario (sin frameworks)"
description: "Un agente de IA desde cero en Python, sin frameworks: un LLM, seis herramientas y un bucle que convierten notas de reunión en tareas, un plan del día y un .ics para tu calendario."
date: 2026-12-16
tag: IA
readingTime: 18 min
---

## Lo que vamos a construir

¿Cuántas veces saliste de una reunión con una lista de "hay que..." anotada a las apuradas, y a la semana nadie se acordaba de la mitad? Este agente existe para eso.

Le pasás las notas desordenadas de una reunión y en segundos te devuelve tres cosas: las tareas con prioridad, fecha y estimación; el plan de tu día según las horas que tenés; y un archivo `.ics` que abrís en Google Calendar, Apple Calendar u Outlook. Son unas 450 líneas de Python, sin frameworks y sin instalar nada.

Las notas de entrada son estas, escritas como se escriben de verdad en una reunión: a las apuradas, sin tildes y con signos de pregunta de más.

<div class="code-title">notes/meeting.md</div>

```text
reunion lanzamiento web - jueves
- Ana dice que los textos de la home siguen sin aprobar, hay que mandarselos al cliente YA (antes del viernes)
- el form de contacto falla en mobile?? martín lo vio en iphone. revisar
- falta el certificado SSL del dominio nuevo, sin eso no salimos
- idea: newsletter de lanzamiento. no urgente
- deploy a producción el miércoles que viene si todo ok
- yo: presupuesto de hosting para el año, lo pidió finanzas para fin de mes
```

Y esto es lo que hace el agente cuando le pedís todo de una:

<div class="code-title">terminal</div>

```console
Vos: Leé meeting.md, armá las tareas, planificá mi día con 4 horas y mandá lo que tenga fecha a mi calendario.

  → read_notes(filename="meeting.md")
  → add_tasks(tasks=[6 tareas con prioridad, fecha y horas])
  → plan_day(available_hours=4)
  → export_calendar(filename="tasks.ics")

Agente: Creé 6 tareas. Para hoy (3,5 h):
  1. Enviar textos de la home al cliente (0,5 h, vence mañana)
  2. Revisar formulario de contacto en iPhone (2 h)
  3. Instalar certificado SSL del dominio nuevo (1 h)
Queda para después: deploy, presupuesto de hosting y newsletter.
Exporté 5 tareas con fecha a tasks.ics.
```

Después le podés hablar como a un asistente: "¿qué tengo vencido?", "el SSL quedó bloqueado, el proveedor no responde" o "armame el standup de hoy". Lo interesante es que ninguna de esas tiene una herramienta propia: el agente las resuelve combinando las seis que tiene.

Lo que quiero con este post es desarmar la "magia". Un agente no es un framework ni una librería: es **un modelo de lenguaje, unas herramientas y un bucle**. Vamos en orden: primero la teoría con diagramas, después el código paso a paso y al final lo que hace en serio, incluido dónde se equivoca.

Solo usamos la librería estándar de Python (`json`, `urllib`) y la API de mensajes de un LLM. No hace falta instalar nada con `pip`.

## Marco teórico 1: qué es (y qué no es) un agente

Un agente es un programa donde **el modelo de lenguaje decide qué hacer a continuación**, usa herramientas para actuar sobre el mundo y repite hasta cumplir el objetivo. La diferencia con otras formas de usar un LLM no es el modelo, sino quién controla el flujo.

<figure class="fig">
  <svg viewBox="0 0 760 244" role="img" aria-label="En un agente, el modelo decide el siguiente paso" font-size="13"><defs><marker id="aut-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--rail)"></path></marker></defs><text x="24" y="34" font-size="15" font-weight="600" style="fill:var(--fg)">En un agente, el modelo decide el siguiente paso</text><g><rect x="24" y="64" width="216" height="100" rx="8" fill="none" fill-opacity="1" stroke-width="1.25" style="stroke:var(--rail)"></rect><text x="40" y="92" font-size="15" font-weight="600" style="fill:var(--fg)">Chatbot</text><text x="40" y="118" font-size="11.5" style="fill:var(--fg)">Una pregunta, una respuesta.</text><text x="40" y="134" font-size="11.5" style="fill:var(--fg)">No ejecuta acciones.</text><text x="40" y="150" font-size="11.5" style="fill:var(--muted)">Quién decide: nadie.</text></g><g><rect x="264" y="64" width="216" height="100" rx="8" fill="none" fill-opacity="1" stroke-width="1.25" style="stroke:var(--rail)"></rect><text x="280" y="92" font-size="15" font-weight="600" style="fill:var(--fg)">Workflow</text><text x="280" y="118" font-size="11.5" style="fill:var(--fg)">Pasos fijos que escribís vos.</text><text x="280" y="134" font-size="11.5" style="fill:var(--fg)">El LLM completa huecos.</text><text x="280" y="150" font-size="11.5" style="fill:var(--muted)">Quién decide: tu código.</text></g><g><rect x="504" y="64" width="216" height="100" rx="8" fill-opacity="0.12" stroke-width="2" style="fill:var(--accent);stroke:var(--accent)"></rect><text x="520" y="92" font-size="15" font-weight="600" style="fill:var(--fg)">Agente</text><text x="520" y="118" font-size="11.5" style="fill:var(--fg)">El LLM elige herramientas</text><text x="520" y="134" font-size="11.5" style="fill:var(--fg)">y repite hasta terminar.</text><text x="520" y="150" font-size="11.5" style="fill:var(--muted)">Quién decide: el modelo.</text></g><g><line x1="24" y1="196" x2="720" y2="196" stroke-width="1.25" marker-end="url(#aut-arrow)" style="stroke:var(--rail)"></line><text x="24" y="220" font-size="11.5" style="fill:var(--muted)">menos autonomía</text><text x="720" y="220" text-anchor="end" font-size="11.5" style="fill:var(--muted)">más autonomía</text></g></svg>
  <figcaption>Figura 1. Chatbot, workflow y agente: quién decide el próximo paso.</figcaption>
</figure>

De izquierda a derecha, el control pasa de tu código al modelo. Ninguno es mejor en abstracto: un workflow es más predecible y barato, un agente es más flexible.

Por más sofisticado que parezca, todo agente se reduce a cuatro piezas:

<div class="table-wrap">

| Pieza | Qué es | En nuestro agente |
| --- | --- | --- |
| Modelo | El LLM que razona y decide | Una llamada HTTP a la API de mensajes |
| Herramientas | Funciones que el modelo puede pedir | `read_notes`, `add_tasks`, `search_tasks`, `update_task`, `plan_day`, `export_calendar` |
| Bucle | El código que ejecuta lo pedido y vuelve a preguntar | Un `for` con un límite de pasos |
| Estado | Lo que el agente recuerda | El historial de mensajes y un archivo `tasks.json` |

</div>

**Cuándo conviene un agente:** cuando los pasos no se conocen de antemano. "Leé estas notas y armá mi día" puede requerir 3 tareas o 15, y el agente decide cuántas llamadas hacer y en qué orden. Si el flujo siempre es el mismo, un workflow alcanza.

## Marco teórico 2: el bucle del agente

El corazón de cualquier agente es un bucle de tres tiempos: **pensar, actuar, observar**. En la literatura se lo conoce como *ReAct* (Reasoning + Acting), por el paper de Yao et al. de 2022.

<figure class="fig">
  <svg viewBox="0 0 760 300" role="img" aria-label="El agente repite: piensa, actúa y observa hasta terminar" font-size="13"><defs><marker id="react-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--rail)"></path></marker></defs><text x="24" y="34" font-size="15" font-weight="600" style="fill:var(--fg)">El agente repite: piensa, actúa y observa hasta terminar</text><g fill="none" stroke-width="1.25" style="stroke:var(--rail)"><path d="M172 110H212" marker-end="url(#react-arrow)"></path><path d="M360 110H400" marker-end="url(#react-arrow)"></path><path d="M528 110H568" marker-end="url(#react-arrow)"></path><path d="M464 150V216" marker-end="url(#react-arrow)"></path><path d="M408 240H368" marker-end="url(#react-arrow)"></path><path d="M286 216V134" marker-end="url(#react-arrow)"></path></g><g><rect x="24" y="86" width="148" height="48" rx="8" fill="none" fill-opacity="1" stroke-width="1.25" style="stroke:var(--rail)"></rect><text x="98" y="114" text-anchor="middle" style="fill:var(--fg)">Vos pedís algo</text></g><g><rect x="212" y="86" width="148" height="48" rx="8" fill-opacity="0.12" stroke-width="2" style="fill:var(--accent);stroke:var(--accent)"></rect><text x="286" y="114" text-anchor="middle" font-weight="600" style="fill:var(--fg)">El LLM piensa</text></g><g><polygon points="400,110 464,70 528,110 464,150" fill="none" stroke-width="1.25" style="stroke:var(--rail)"></polygon><text x="464" y="114" text-anchor="middle" style="fill:var(--fg)">¿Herramienta?</text></g><g><rect x="568" y="86" width="148" height="48" rx="8" fill="none" fill-opacity="1" stroke-width="1.25" style="stroke:var(--rail)"></rect><text x="642" y="114" text-anchor="middle" style="fill:var(--fg)">Respuesta final</text></g><g><rect x="408" y="216" width="164" height="48" rx="8" fill="none" fill-opacity="1" stroke-width="1.25" style="stroke:var(--rail)"></rect><text x="490" y="244" text-anchor="middle" style="fill:var(--fg)">Ejecutar herramienta</text></g><g><rect x="204" y="216" width="164" height="48" rx="8" fill="none" fill-opacity="1" stroke-width="1.25" style="stroke:var(--rail)"></rect><text x="286" y="244" text-anchor="middle" style="fill:var(--fg)">Guardar el resultado</text></g><text x="474" y="192" font-size="11.5" style="fill:var(--muted)">sí: actúa</text><text x="548" y="100" text-anchor="middle" font-size="11.5" style="fill:var(--muted)">no</text><text x="276" y="192" text-anchor="end" font-size="11.5" style="fill:var(--muted)">observa y repite</text><text x="490" y="284" text-anchor="middle" font-size="11.5" style="fill:var(--muted)">lo corre tu código, no el modelo</text></svg>
  <figcaption>Figura 2. El bucle ReAct: pensar, actuar, observar.</figcaption>
</figure>

En cada vuelta el modelo recibe todo lo que pasó hasta ahora y decide una de dos cosas: pedir una herramienta o dar la respuesta final. Si pide una herramienta, tu código la ejecuta, agrega el resultado al historial y vuelve a preguntarle.

Si te quedás con tres ideas de este diagrama, que sean estas:

1. **El modelo no ejecuta nada.** Solo produce texto estructurado que dice "quiero llamar a esta función con estos argumentos". Quien ejecuta es tu código, y por eso vos controlás qué se puede hacer.
2. **Los errores también son observaciones.** Si una herramienta falla, no cortamos el programa: le devolvemos el error al modelo como texto y él suele corregirse en la vuelta siguiente.
3. **El bucle necesita un freno.** Un límite de pasos evita que el agente gire para siempre si se confunde.

## Marco teórico 3: cómo el modelo "usa" herramientas

El modelo conoce tus herramientas solo por su **descripción**: un nombre, un texto que explica para qué sirve y un JSON Schema con los parámetros. Con eso decide cuándo y cómo pedirlas. A este mecanismo se lo llama *tool calling* o *function calling*.

<figure class="fig">
  <svg viewBox="0 0 760 436" role="img" aria-label="El modelo pide la herramienta; tu código la ejecuta" font-size="13"><defs><marker id="seq-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--rail)"></path></marker><marker id="seq-arrow-hot" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--accent)"></path></marker></defs><text x="24" y="32" font-size="15" font-weight="600" style="fill:var(--fg)">El modelo pide la herramienta; tu código la ejecuta</text><g><g><rect x="20" y="56" width="200" height="44" rx="8" fill="none" stroke-width="1.25" style="stroke:var(--rail)"></rect><line x1="120" y1="100" x2="120" y2="412" stroke-width="1.25" stroke-dasharray="4 4" style="stroke:var(--line)"></line></g><text x="120" y="83" text-anchor="middle" font-weight="600" style="fill:var(--fg)">Función Python</text></g><g><g><rect x="280" y="56" width="200" height="44" rx="8" fill="none" stroke-width="1.25" style="stroke:var(--rail)"></rect><line x1="380" y1="100" x2="380" y2="412" stroke-width="1.25" stroke-dasharray="4 4" style="stroke:var(--line)"></line></g><text x="380" y="83" text-anchor="middle" font-weight="600" style="fill:var(--fg)">Tu código (el bucle)</text></g><g><g><rect x="540" y="56" width="200" height="44" rx="8" fill="none" stroke-width="1.25" style="stroke:var(--rail)"></rect><line x1="640" y1="100" x2="640" y2="412" stroke-width="1.25" stroke-dasharray="4 4" style="stroke:var(--line)"></line></g><text x="640" y="83" text-anchor="middle" font-weight="600" style="fill:var(--fg)">API del LLM</text></g><g><line x1="380" y1="140" x2="640" y2="140" stroke-width="1.25" marker-end="url(#seq-arrow)" style="stroke:var(--rail)"></line><line x1="640" y1="190" x2="380" y2="190" stroke-width="1.25" marker-end="url(#seq-arrow)" style="stroke:var(--rail)"></line><line x1="380" y1="240" x2="120" y2="240" stroke-width="2" marker-end="url(#seq-arrow-hot)" style="stroke:var(--accent)"></line><line x1="120" y1="290" x2="380" y2="290" stroke-width="1.25" marker-end="url(#seq-arrow)" style="stroke:var(--rail)"></line><line x1="380" y1="340" x2="640" y2="340" stroke-width="1.25" marker-end="url(#seq-arrow)" style="stroke:var(--rail)"></line><line x1="640" y1="390" x2="380" y2="390" stroke-width="1.25" marker-end="url(#seq-arrow)" style="stroke:var(--rail)"></line></g><text x="510" y="130" text-anchor="middle" font-size="11.5" style="fill:var(--fg)">1. mensajes + herramientas</text><text x="510" y="180" text-anchor="middle" font-size="11.5" style="fill:var(--fg)">2. tool_use: add_tasks([...])</text><text x="250" y="230" text-anchor="middle" font-size="11.5" font-weight="600" style="fill:var(--fg)">3. ejecuta add_tasks([...])</text><text x="250" y="280" text-anchor="middle" font-size="11.5" style="fill:var(--fg)">4. resultado: 6 tareas creadas</text><text x="510" y="330" text-anchor="middle" font-size="11.5" style="fill:var(--fg)">5. tool_result + historial</text><text x="510" y="380" text-anchor="middle" font-size="11.5" style="fill:var(--fg)">6. texto final (end_turn)</text></svg>
  <figcaption>Figura 3. Una vuelta de tool calling: 6 mensajes, 3 actores.</figcaption>
</figure>

Así se ve la descripción de `add_tasks`. Es lo único que el modelo sabe de ella. Fijate que recibe una **lista** de tareas: así el modelo crea todo lo que sacó de las notas en una sola llamada.

```json
{
  "name": "add_tasks",
  "description": "Creates one or more tasks at once. Each title starts with a verb and is actionable. Convert relative dates ('by Friday') to YYYY-MM-DD using today's date.",
  "input_schema": {
    "type": "object",
    "properties": {
      "tasks": {
        "type": "array",
        "items": {
          "type": "object",
          "properties": {
            "title":    {"type": "string", "description": "Starts with a verb"},
            "project":  {"type": "string"},
            "priority": {"type": "string", "enum": ["high", "medium", "low"]},
            "due":      {"type": "string", "description": "YYYY-MM-DD"},
            "hours":    {"type": "number", "description": "Estimate in hours"}
          },
          "required": ["title"]
        }
      }
    },
    "required": ["tasks"]
  }
}
```

Y así llega el pedido del modelo (paso 2 del diagrama). Fijate en el `id`: lo usamos para emparejar el resultado con el pedido. Las descripciones están en inglés, pero el modelo escribe los títulos en el idioma de las notas.

```json
{
  "stop_reason": "tool_use",
  "content": [
    {"type": "text", "text": "Encontré 6 acciones en las notas, las cargo."},
    {"type": "tool_use", "id": "toolu_01A...", "name": "add_tasks",
     "input": {"tasks": [
       {"title": "Enviar textos de la home al cliente", "priority": "high", "due": "2026-12-08", "hours": 0.5},
       {"title": "Revisar formulario de contacto en iPhone", "priority": "high", "hours": 2}
     ]}}
  ]
}
```

El modelo entendió "antes del viernes" y lo convirtió en una fecha porque le dimos la fecha de hoy en las instrucciones. Sin eso, inventaría una.

**La descripción es el "prompt" de la herramienta.** Si es vaga, el modelo la usa mal. Esto sorprende la primera vez: buena parte del trabajo de hacer un agente confiable está en escribir estas descripciones, no en el código.

## Marco teórico 4: estado, memoria y límites

El modelo no recuerda nada entre llamadas: cada pedido a la API es independiente. Lo que parece "memoria" es que **le mandamos todo el historial en cada vuelta**. Eso tiene consecuencias de costo y de diseño.

<div class="table-wrap">

| Tipo de memoria | Dónde vive | Dura | En nuestro agente |
| --- | --- | --- | --- |
| Corto plazo | La lista `messages` que mandamos en cada llamada | Mientras corre el programa | Conversación, pedidos de herramientas y resultados |
| Largo plazo | Fuera del modelo: archivo, base de datos, API | Para siempre | `tasks.json` |
| Instrucciones | El *system prompt* | Se arma en cada llamada | Reglas ("never invent ids") y la fecha de hoy |

</div>

Hay tres límites que conviene tener en la cabeza desde el principio, antes de escribir una línea:

- **El historial crece en cada vuelta.** Cada llamada reenvía todo, así que los tokens de entrada suben con la conversación. En agentes largos se resume o se recorta el historial.
- **El modelo puede alucinar argumentos.** Por ejemplo, un id de tarea que no existe. La defensa es doble: instrucciones claras ("listá antes de cambiar") y herramientas que validan y devuelven errores explicativos.
- **Acciones con efectos reales necesitan control.** Crear una tarea es inofensivo; borrar un proyecto o mandar un mail no. Para esas, lo sano es pedir confirmación humana antes de ejecutar.

## Diseño del agente de tareas

Antes de abrir el editor hay que decidir tres cosas: el dominio, las herramientas y dónde se guardan los datos. Para elegir las herramientas usé un criterio simple: **cada una tiene que resolver algo que hoy hacés a mano y te da pereza**.

**Dominio.** Tareas con título, proyecto, prioridad (`high`, `medium`, `low`), fecha de vencimiento, estimación en horas, nota y estado: `todo` (pendiente), `doing` (en curso), `blocked` (bloqueada) o `done` (terminada).

**Herramientas.** Seis, y cada una hace una sola cosa:

<div class="table-wrap">

| Herramienta | Qué te ahorra | Parámetros |
| --- | --- | --- |
| `read_notes` | Copiar a mano lo que se dijo en la reunión | `filename` (solo dentro de `notes/`) |
| `add_tasks` | Cargar tareas una por una | Lista de tareas con `title`, `project`, `priority`, `due`, `hours` |
| `search_tasks` | Revisar listas para saber qué está vencido | `text`, `project`, `status`, `overdue_only` (todos opcionales) |
| `update_task` | Mover tarjetas y dejar notas de por qué algo se trabó | `id` + lo que cambie: `status`, `priority`, `due`, `note` |
| `plan_day` | Decidir cada mañana por dónde empezar | `available_hours` |
| `export_calendar` | Pasar fechas al calendario | `filename` terminado en `.ics` |

</div>

Hay una decisión de diseño importante en `plan_day`: **no se la dejamos al modelo**. Ordenar por fecha y prioridad y sumar horas es lógica determinista, y el código la hace mejor y más barato. El modelo decide *cuándo* planificar; la cuenta la hace Python. Esa división entre juicio (LLM) y cálculo (código) es una de las ideas más útiles para diseñar agentes.

**Persistencia.** Un archivo `tasks.json`. Es lo más simple que funciona y se puede abrir para ver qué hizo el agente.

<figure class="fig">
  <svg viewBox="0 0 760 300" role="img" aria-label="Tres archivos de Python y un JSON: todo el agente" font-size="13"><defs><marker id="arq-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--rail)"></path></marker></defs><text x="24" y="32" font-size="15" font-weight="600" style="fill:var(--fg)">Tres archivos de Python y un JSON: todo el agente</text><g fill="none" stroke-width="1.25" style="stroke:var(--rail)"><path d="M204 100H258" marker-end="url(#arq-arrow)"></path><path d="M502 100H554" marker-start="url(#arq-arrow)" marker-end="url(#arq-arrow)"></path><path d="M380 140V194" marker-end="url(#arq-arrow)"></path><path d="M502 236H554" marker-start="url(#arq-arrow)" marker-end="url(#arq-arrow)"></path></g><g><rect x="24" y="60" width="180" height="80" rx="8" fill="none" fill-opacity="1" stroke-width="1.25" style="stroke:var(--rail)"></rect><text x="40" y="86" font-size="14" font-weight="600" style="fill:var(--fg)">Terminal</text><text x="40" y="108" font-size="11.5" style="fill:var(--fg)">main(): input() y print()</text><text x="40" y="124" font-size="11.5" style="fill:var(--muted)">Vos escribís acá</text></g><g><rect x="260" y="60" width="240" height="80" rx="8" fill-opacity="0.12" stroke-width="2" style="fill:var(--accent);stroke:var(--accent)"></rect><text x="276" y="86" font-size="14" font-weight="600" style="fill:var(--fg)">agent.py</text><text x="276" y="108" font-size="11.5" style="fill:var(--fg)">run_agent(): el bucle</text><text x="276" y="124" font-size="11.5" style="fill:var(--fg)">providers.py: Anthropic u OpenAI</text></g><g><rect x="556" y="60" width="180" height="80" rx="8" fill="none" fill-opacity="1" stroke-width="1.25" style="stroke:var(--rail)"></rect><text x="572" y="86" font-size="14" font-weight="600" style="fill:var(--fg)">API del LLM</text><text x="572" y="108" font-size="11.5" style="fill:var(--fg)">Decide: texto o tool_use</text><text x="572" y="124" font-size="11.5" style="fill:var(--muted)">No ejecuta nada</text></g><g><rect x="260" y="196" width="240" height="80" rx="8" fill="none" fill-opacity="1" stroke-width="1.25" style="stroke:var(--rail)"></rect><text x="276" y="222" font-size="14" font-weight="600" style="fill:var(--fg)">tools.py</text><text x="276" y="244" font-size="11.5" style="fill:var(--fg)">6 funciones Python comunes</text><text x="276" y="260" font-size="11.5" style="fill:var(--fg)">+ su descripción en JSON Schema</text></g><g><rect x="556" y="196" width="180" height="80" rx="8" fill="none" fill-opacity="1" stroke-width="1.25" style="stroke:var(--rail)"></rect><text x="572" y="222" font-size="14" font-weight="600" style="fill:var(--fg)">Archivos locales</text><text x="572" y="244" font-size="11.5" style="fill:var(--fg)">tasks.json, notes/, .ics</text><text x="572" y="260" font-size="11.5" style="fill:var(--muted)">Memoria de largo plazo</text></g><text x="231" y="90" text-anchor="middle" font-size="11.5" style="fill:var(--muted)">texto</text><text x="528" y="90" text-anchor="middle" font-size="11.5" style="fill:var(--muted)">HTTP</text><text x="392" y="172" font-size="11.5" style="fill:var(--muted)">ejecuta la función pedida</text><text x="528" y="226" text-anchor="middle" font-size="11.5" style="fill:var(--muted)">JSON</text></svg>
  <figcaption>Figura 4. La arquitectura del agente, en 5 piezas.</figcaption>
</figure>

El único archivo que "sabe" con qué API habla es `providers.py`. Las herramientas son funciones comunes que podrías usar sin ningún agente, y eso hace fácil probarlas por separado. El código está en inglés, como cualquier repo que quieras compartir; el post y el agente hablan en español.

## Código paso a paso

Todo el agente son tres archivos: `tools.py` (257 líneas, la mitad son descripciones), `providers.py` (116 líneas, los adaptadores de Anthropic y OpenAI) y `agent.py` (80 líneas). Solo necesitás Python 3.10 o superior y una API key de Anthropic o de OpenAI. No hay nada que instalar.

```text
meeting-tasks-agent/
├── tools.py          # 6 funciones + su JSON Schema
├── providers.py      # adaptadores: Anthropic y OpenAI
├── agent.py          # instrucciones + bucle + terminal
├── test_offline.py   # prueba con los dos proveedores, sin API key
└── notes/
    └── meeting.md    # notas de ejemplo
```

### Paso 1: las herramientas son funciones normales

Nada de decoradores ni clases especiales: funciones de toda la vida. Cada herramienta hace su trabajo y devuelve un texto. Fijate en dos cosas: los errores **no lanzan excepciones**, devuelven un mensaje que el modelo pueda entender y corregir; y `read_notes` **no confía en el modelo**, así que solo lee dentro de `notes/`.

<div class="code-title">tools.py</div>

```python
NOTES_DIR = Path("notes")

def read_notes(filename):
    folder = NOTES_DIR.resolve()
    path = (NOTES_DIR / filename).resolve()
    if folder not in path.parents:  # no ../../etc/passwd
        return "Error: I can only read files inside the notes/ folder."
    if not path.is_file():
        available = sorted(p.name for p in NOTES_DIR.glob("*") if p.is_file())
        return f"Error: '{filename}' does not exist. Available files: {available}"
    return path.read_text(encoding="utf-8")[:20_000]
```

`plan_day` es lógica pura: ordena por vencimiento y prioridad y llena las horas disponibles.

<div class="code-title">tools.py</div>

```python
def plan_day(available_hours):
    pending = [t for t in _load()["tasks"] if t["status"] in ("todo", "doing")]
    # Earliest due date first; no date last; same date, higher priority first.
    pending.sort(key=lambda t: (t["due"] is None, t["due"] or "",
                                PRIORITIES.index(t["priority"])))
    plan, left_out, used = [], [], 0
    for t in pending:
        if used + t["hours"] <= available_hours:
            plan.append({k: t[k] for k in ("id", "title", "priority", "due", "hours")})
            used += t["hours"]
        else:
            left_out.append(t["title"])
    return _json({"plan": plan, "hours_used": used, "left_out": left_out})
```

`export_calendar` escribe un `.ics` a mano. Es texto plano con un formato estándar, así que no hace falta ninguna librería:

<div class="code-title">tools.py</div>

```python
lines += [
    "BEGIN:VEVENT",
    f"UID:task-{t['id']}@task-agent",
    f"DTSTAMP:{now}",
    f"DTSTART;VALUE=DATE:{day:%Y%m%d}",
    f"DTEND;VALUE=DATE:{day + timedelta(days=1):%Y%m%d}",
    f"SUMMARY:[{t['priority']}] {t['title']} ({t['project']})",
    "END:VEVENT",
]
```

### Paso 2: describirlas para el modelo

Cada función lleva su descripción con JSON Schema, como la de `add_tasks` del marco teórico. Las descripciones también dan instrucciones de uso: "use it to find ids before updating", "if you mark it blocked, explain in the note what is blocking it". Un diccionario traduce nombre → función:

<div class="code-title">tools.py</div>

```python
FUNCTIONS = {
    "read_notes": read_notes,
    "add_tasks": add_tasks,
    "search_tasks": search_tasks,
    "update_task": update_task,
    "plan_day": plan_day,
    "export_calendar": export_calendar,
}
```

### Paso 3: hablar con el modelo (Anthropic u OpenAI)

Sin SDK: `urllib` de la librería estándar y un POST. El agente funciona con Anthropic o con OpenAI, y acá aparece una idea de diseño importante: **el bucle no sabe con qué API habla**. Habla un idioma neutro, donde un "turno" es el texto del modelo más una lista de pedidos de herramientas (`id`, `name`, `input`). Cada proveedor es un adaptador chico que traduce entre ese idioma y su API.

Las dos APIs piden lo mismo con distinto formato:

| | Anthropic (Messages API) | OpenAI (Responses API) |
| --- | --- | --- |
| Endpoint | `POST /v1/messages` | `POST /v1/responses` |
| Instrucciones | `system` | `instructions` |
| Schema de la herramienta | `input_schema` | `parameters` |
| Pedido de herramienta | bloque `tool_use` con `id` | item `function_call` con `call_id` y argumentos como texto JSON |
| Resultado | bloque `tool_result` con `tool_use_id` | item `function_call_output` con `call_id` |
| Tokens | `usage.input_tokens` / `output_tokens` | `usage.input_tokens` / `output_tokens` |

Con OpenAI usamos la Responses API y no Chat Completions, porque los modelos recientes de OpenAI solo llaman herramientas a través de ella.

Este es el adaptador de OpenAI. El de Anthropic tiene la misma forma: `add_user_message`, `call` y `add_tool_results`.

<div class="code-title">providers.py</div>

```python
class OpenAIProvider:
    """OpenAI Responses API: POST /v1/responses (needed for tool calling on recent models)."""
    name = "openai"
    key_env = "OPENAI_API_KEY"
    default_model = "gpt-6.2-sol"

    def __init__(self, model, tools, post=http_post):
        self.model, self.post = model, post
        # Same tools, different wrapper: OpenAI calls the JSON Schema "parameters".
        self.tools = [{"type": "function", "name": t["name"], "description": t["description"],
                       "parameters": t["input_schema"], "strict": False} for t in tools]

    def call(self, history, system):
        response = self.post(
            "https://api.openai.com/v1/responses",
            {"authorization": f"Bearer {os.environ.get(self.key_env, '')}"},
            {"model": self.model, "instructions": system, "tools": self.tools, "input": history},
        )
        history.extend(response["output"])  # every output item goes back as input next turn
        text, calls = [], []
        for item in response["output"]:
            if item["type"] == "message":
                text += [p["text"] for p in item["content"] if p["type"] == "output_text"]
            elif item["type"] == "function_call":
                calls.append({"id": item["call_id"], "name": item["name"],
                              "input": json.loads(item["arguments"] or "{}")})
        usage = response.get("usage", {})
        return {"text": "".join(text), "tool_calls": calls,
                "input_tokens": usage.get("input_tokens", 0),
                "output_tokens": usage.get("output_tokens", 0)}

    def add_tool_results(self, history, results):
        history.extend({"type": "function_call_output", "call_id": call_id, "output": output}
                       for call_id, output in results)
```

El proveedor se elige solo: el que tenga la API key configurada, o el que digas con `PROVIDER=openai`. `MODEL` cambia el modelo sin tocar el código.

Las instrucciones del sistema son cortas y concretas, y cada regla responde a una falla que queremos evitar. La fecha de hoy es clave: sin ella el modelo no puede convertir "el viernes" en una fecha. La última regla hace que el agente responda en el idioma de quien le escribe, aunque el código esté en inglés.

<div class="code-title">agent.py</div>

```python
def system_prompt():
    today = date.today()
    return f"""You are a productivity assistant that manages tasks. Today is {today:%A} {today.isoformat()}.
Rules:
- Always use the tools to read or change tasks: never invent ids, dates or statuses.
- To change a task, search for it first to get its id.
- When extracting tasks from notes: only concrete actions, titles starting with a verb,
  an owner if one is mentioned, and relative dates converted to YYYY-MM-DD.
- Reply in the user's language, briefly, using a list when you show tasks."""
```

### Paso 4: el bucle (el corazón del agente)

Esta es la traducción directa del diagrama ReAct, y es igual para los dos proveedores. Cada vuelta: le pedimos un turno al modelo; si pidió herramientas, las ejecutamos y le devolvemos los resultados emparejados por `id`.

<div class="code-title">agent.py</div>

```python
MAX_STEPS = 15  # safety brake: the loop never spins forever

def execute(name, arguments):
    function = FUNCTIONS.get(name)
    if function is None:
        return f"Error: tool '{name}' does not exist."
    try:
        return function(**arguments)
    except Exception as e:  # the error goes back to the model as an observation
        return f"Error running {name}: {e}"

def run_agent(provider, history):
    for _ in range(MAX_STEPS):
        turn = provider.call(history, system_prompt())               # think
        tokens["input"] += turn["input_tokens"]
        tokens["output"] += turn["output_tokens"]

        if not turn["tool_calls"]:                                    # done
            return turn["text"]

        results = []
        for call in turn["tool_calls"]:                               # act
            print(f"  → {call['name']}({json.dumps(call['input'], ensure_ascii=False)})")
            results.append((call["id"], execute(call["name"], call["input"])))
        provider.add_tool_results(history, results)                   # observe

    return "I stopped: hit the step limit before finishing."
```

Dos detalles que suelen confundir:

- Cada API guarda el historial a su manera. En Anthropic, los resultados de las herramientas van en un mensaje con `role: "user"`; en OpenAI, como items `function_call_output`. Por eso el historial lo arma el adaptador y el bucle nunca lo toca.
- `run_agent` recibe el proveedor por parámetro. Eso permite probarlo con respuestas falsas (paso 6).

### Paso 5: una terminal para charlar

<div class="code-title">agent.py</div>

```python
def main():
    provider = pick_provider(TOOLS)
    print(f"Task agent ({provider.name} · {provider.model}). Type 'exit' to quit.")
    history = []  # short-term memory: the whole conversation, in the provider's format
    while True:
        text = input("\nYou: ").strip()
        if text.lower() in ("exit", "quit", "salir"):
            break
        provider.add_user_message(history, text)
        print(f"\nAgent: {run_agent(provider, history)}")
        print(f"  (tokens so far: {tokens['input']} input / {tokens['output']} output)")
```

### Paso 6: probar el bucle sin gastar tokens

Como cada adaptador recibe la función que hace el POST, la prueba le pasa una falsa que devuelve respuestas guionadas **en el formato real de cada API**. Así verificamos el bucle, las herramientas y los dos adaptadores sin gastar tokens. El guion es el caso de la intro, y se corre con los dos proveedores:

<div class="code-title">test_offline.py</div>

```python
TURNS = [
    [("read_notes", {"filename": "meeting.md"})],
    [("add_tasks", {"tasks": TASKS})],
    [("plan_day", {"available_hours": 4}), ("export_calendar", {"filename": "tasks_test.ics"})],
    [],  # final answer
]

def scripted_post(make_response, requests):
    script = [make_response(n, calls) for n, calls in enumerate(TURNS)]
    def post(url, headers, body):
        requests.append((url, body))
        return script.pop(0)
    return post

# The same scenario, in each API's real format:
run_scenario(AnthropicProvider, anthropic_response)  # tool_use / tool_result blocks
run_scenario(OpenAIProvider, openai_response)        # function_call / function_call_output items
```

### Correrlo

<div class="code-title">terminal</div>

```bash
export ANTHROPIC_API_KEY="tu-key"   # o: export OPENAI_API_KEY="tu-key"
python agent.py
```

Si configurás las dos keys, usa Anthropic salvo que agregues `PROVIDER=openai`. Con `MODEL` cambiás de modelo sin tocar el código.

## Resultados

**Prueba sin API (real).** Con cada proveedor, el bucle hizo 4 vueltas y usó 4 herramientas distintas. Creó 6 tareas, armó un plan de 3,5 h y exportó 5 eventos al `.ics`:

<div class="code-title">terminal</div>

```console
$ python test_offline.py

[anthropic]
  → read_notes({"filename": "meeting.md"})
  → add_tasks({"tasks": [ ...6 tareas... ]})
  → plan_day({"available_hours": 4})
  → export_calendar({"filename": "tasks_test.ics"})
Agent: Creé 6 tareas. Hoy te entran 3 (3,5 h) y exporté 5 al calendario.

[openai]
  → read_notes({"filename": "meeting.md"})
  → add_tasks({"tasks": [ ...6 tareas... ]})
  → plan_day({"available_hours": 4})
  → export_calendar({"filename": "tasks_test.ics"})
Agent: Creé 6 tareas. Hoy te entran 3 (3,5 h) y exporté 5 al calendario.

Daily plan the model received:
  #1 Enviar textos de la home al cliente (0.5 h, due 2026-12-18)
  #2 Revisar formulario de contacto en iPhone (2 h, due 2026-12-19)
  #3 Instalar certificado SSL del dominio nuevo (1 h, due 2026-12-21)
  Left out: ['Hacer deploy a producción', 'Armar presupuesto anual de hosting', 'Diseñar newsletter de lanzamiento']

OK: same loop, 2 providers. Each one: 4 turns, 6 tasks, a 3.5 h plan, 5 events in the .ics.
```

Y cuando algo sale mal, las herramientas no rompen el programa: devuelven un error que se entiende. Esto es lo que el modelo "ve" cuando se equivoca:

```text
read_notes("../agent.py")              → Error: I can only read files inside the notes/ folder.
read_notes("nope.md")                  → Error: 'nope.md' does not exist. Available files: ['meeting.md']
add_tasks([{"due": "friday"}])         → invalid date 'friday', use YYYY-MM-DD
update_task(99, status="done")         → Error: task #99 does not exist. Find it first with search_tasks.
export_calendar("/etc/x.ics")          → Error: give just a file name ending in .ics.
```

**Probalo con el modelo real.** Estas cinco conversaciones muestran cada idea del marco teórico:

1. **De notas a plan.** "Leé meeting.md, armá las tareas, planificá mi día con 4 horas y mandá lo que tenga fecha a mi calendario." Qué deberías ver: 4 herramientas encadenadas y "antes del viernes" convertido a fecha.
2. **Componer sin herramienta propia.** "Armame el standup de hoy." Qué deberías ver: varias llamadas a `search_tasks` (por estado) y un resumen redactado por el modelo.
3. **Buscar antes de actuar.** "El SSL quedó bloqueado, el proveedor no responde." Qué deberías ver: `search_tasks(text="SSL")` y después `update_task` con estado `blocked` y la nota.
4. **Error como observación.** "Leé las notas de la reunión de ayer." (no existe ese archivo). Qué deberías ver: recibe la lista de archivos disponibles y pregunta o elige el correcto.
5. **La falla que se arregla con instrucciones.** Quitá la fecha de hoy de `system_prompt()` y repetí la conversación 1. Contraste: ¿qué fecha le pone a "antes del viernes"? Volvé a ponerla y compará.

Después de cada respuesta la terminal muestra los tokens acumulados. Fijate cómo crecen los de entrada en cada vuelta: se reenvía todo el historial, incluidas las notas que leyó.

## Próximos pasos

En unas 450 líneas armamos un asistente que de verdad te ahorra tiempo, y adentro están las cuatro piezas de cualquier agente: modelo, herramientas, bucle y estado. Los frameworks agregan comodidad encima de esto, pero no cambian la idea.

Para seguir creciendo:

- **Servidor MCP.** Sacar las herramientas a un servidor MCP para usarlas desde cualquier cliente compatible, sin copiar código. Es el próximo post.
- **Entradas reales.** Una herramienta que lea tu correo o la transcripción de una videollamada en lugar de un `.md`.
- **Un backend real.** Cambiar `tasks.json` por la API de un tablero kanban. Solo cambian las funciones de `tools.py`; el bucle queda igual.
- **Confirmación humana.** Pedir un "¿confirmás?" en la terminal antes de acciones destructivas, como borrar tareas.
- **Historial largo.** Resumir la conversación cuando pasa cierto tamaño, para controlar el costo.
- **Pasarlo a un framework.** Rearmar el mismo agente con Strands Agents (de AWS), LangGraph o el Claude Agent SDK. Las seis herramientas y las instrucciones se reusan casi igual; lo que cambia es que el bucle, el historial y los reintentos los pone el framework. Hacerlo después de este post ayuda a ver qué te ahorra cada uno y qué esconde.

El código completo está en el repositorio: [github.com/gustavguez/meeting-tasks-agent](https://github.com/gustavguez/meeting-tasks-agent).

Si lo probás con tus propias notas, contame cómo te fue. Me interesa sobre todo dónde se equivoca: de ahí sale el próximo post.
