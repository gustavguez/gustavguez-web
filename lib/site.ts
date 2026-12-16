// Configuración general del sitio. Casi todo lo que vas a querer cambiar está acá.
// Los textos van en los dos idiomas: { en: '...', es: '...' }. Los textos fijos de la interfaz están en lib/i18n.tsx.
import type { T } from './i18n';

export const SITE = {
  name: 'gustavguez',
  // Tu dominio final (se usa para el RSS y al compartir links).
  url: 'https://gustavguez.com',
  author: 'Gustavo Rodríguez',
  city: 'Montevideo',
  years: '17+',
  // LAUNCH = true: la web sale solo con blog y proyectos.
  // Recorridos y canal se muestran bloqueados ("Próximamente").
  LAUNCH: true,
  // Newsletter con Netlify Forms (los emails quedan en el panel de Netlify → Forms).
  newsletterNetlify: true,
  // Alternativa: URL del formulario de otro servicio (Buttondown, Kit...). Solo se usa si newsletterNetlify es false.
  // Las dos apagadas = el formulario se muestra deshabilitado con "Muy pronto".
  newsletterAction: '',
  // ID del contenedor de Google Tag Manager. Vacío = no se carga.
  gtmId: 'GTM-WFPJXGV7',
};

// logo: archivo en public/img/companies/. logoH/logoW: tamaño en px para que los tres se vean parejos. logoMono: true = logo de un solo color, se pinta con el color del texto (sirve en tema claro y oscuro).
export const COMPANIES = [
  { name: 'Solcre', url: 'https://www.solcre.com/', role: { en: 'Partner', es: 'Socio' } as T, logo: '/img/companies/solcre.svg', logoMono: false, logoH: 34, logoW: 123, desc: { en: 'We build software and artificial intelligence that makes it to production. Since 2007, more than 500 projects in 18 countries: digital product, AI, dedicated teams and consulting.', es: 'Desarrollamos software e inteligencia artificial que llega a producción. Desde 2007, más de 500 proyectos en 18 países: producto digital, IA, equipos dedicados y consultoría.' } as T },
  { name: 'Dendra', url: 'https://www.dendra.agency/', role: { en: 'Partner', es: 'Socio' } as T, logo: '/img/companies/dendra.svg', logoMono: true, logoH: 26, logoW: 114, desc: { en: 'Creative agency. We do strategy, ideas, content, social media and performance marketing for brands that want to be heard.', es: 'Agencia creativa. Hacemos estrategia, ideas, contenido, redes y marketing de performance para marcas que quieren hacerse oír.' } as T },
  { name: 'Bloque', url: 'https://www.bloque.com.uy/', role: { en: 'Partner', es: 'Socio' } as T, logo: '/img/companies/bloque.png', logoMono: false, logoH: 40, logoW: 60, desc: { en: 'Boutique web design and development studio. We make websites, apps, SEO and e-commerce for companies that can’t afford to look improvised online.', es: 'Estudio boutique de diseño y desarrollo web. Hacemos sitios, apps, SEO y e-commerce para empresas que no pueden verse improvisadas en internet.' } as T },
  { name: 'Soma', url: 'https://somabuilds.ai/', role: { en: 'Partner', es: 'Socio' } as T, logo: '/img/companies/soma.png', logoMono: false, logoH: 22, logoW: 112, desc: { en: 'Production-ready AI systems. We take AI beyond the prototype: strategy, integration, implementation and adoption, for organizations ready to put it to work.', es: 'Sistemas de IA listos para producción. Llevamos la IA más allá del prototipo: estrategia, integración, implementación y adopción, para organizaciones listas para ponerla a trabajar.' } as T },
];

// Comunidades que organizo. Se muestran debajo de las empresas, en una tarjeta aparte (no van al footer).
export const COMMUNITIES = [
  { name: 'Angular MVD', url: 'https://www.meetup.com/angular-mvd/', role: { en: 'Organizer since Nov 2026', es: 'Organizador desde nov 2026' } as T, logo: '/img/companies/angular-mvd.png', logoH: 40, logoW: 36, desc: { en: 'The Angular community in Uruguay. Meetups and talks to share what we learn building with Angular.', es: 'La comunidad de Angular en Uruguay. Meetups y charlas para compartir lo que aprendemos construyendo con Angular.' } as T },
];

// Redes del footer. Mientras la URL esté vacía se muestran en gris como «pronto».
export const SOCIAL = [
  { label: 'GitHub', url: 'https://github.com/gustavguez' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/gustavguez' },
  { label: 'X (Twitter)', url: 'https://x.com/gustavguez' },
  { label: 'Instagram', url: 'https://www.instagram.com/gustavguez' },
];

// Contacto para organizadores de eventos (página /angular/). Si el email está vacío, el botón lleva a LinkedIn.
export const SPEAKING = {
  email: '',
  fallback: 'https://www.linkedin.com/in/gustavguez',
};

// Números de Angular MVD para la página /angular/, tal como aparecen en meetup.com/angular-mvd. Un número vacío no se muestra.
export const ANGULAR_MVD_STATS: { value: string; label: T }[] = [
  { value: '2.000', label: { en: 'members on Meetup', es: 'miembros en Meetup' } },
  { value: '110', label: { en: 'past events', es: 'eventos realizados' } },
  { value: '4,8 ★', label: { en: 'rating from 312 reviews', es: 'de valoración en 312 reseñas' } },
];

// Próximas charlas. Cuando no hay ninguna, la página muestra la invitación a organizadores.
export const UPCOMING_TALKS: { title: T; date: T; event: string; url: string }[] = [];

// Temas que puedo dar como charla. Vacío = no se muestra la lista.
export const TALK_TOPICS: { title: T; desc: T }[] = [];

// Open source relacionado con Angular. Se muestra en /angular/.
export const ANGULAR_OSS: { name: string; url: string; desc: T; year: string }[] = [];

// Charlas anteriores. Se despliegan al hacer clic.
// slides: link de descarga de las diapositivas. video: el ID de YouTube (lo que va después de v=), vacío si no hay.
// thumb: imagen de portada del video (en public/). Sin thumb se usa la miniatura de YouTube.
export const TALKS: { title: T; when: T; date: T; org: string; orgUrl: string; desc: T; slides: string; video: string; thumb?: string }[] = [
  {
    title: { en: "Scully, an ally for Angular SPAs", es: "Scully, un aliado para las SPA en Angular" },
    when: { en: "Apr 2022", es: "Abr 2022" },
    date: { en: "April 2, 2022", es: "2 de abril de 2022" },
    org: "MacaoTech",
    orgUrl: "https://www.youtube.com/c/MacaoTech",
    desc: { en: "A talk for MacaoTech about Scully, an ally for Angular SPAs.", es: "Charla para MacaoTech sobre Scully, un aliado para las SPA en Angular." },
    slides: "https://drive.google.com/file/d/1i5RaMigdEVIfeHwjuF00DGXV_jFTCFc7/view?usp=sharing",
    video: "K08qSDpOXRY",
    thumb: "/img/talks/scully-sitios-estaticos.jpg",
  },
  {
    title: { en: "Standalone components, directives and pipes", es: "Standalone components, directives and pipes" },
    when: { en: "Nov 2021", es: "Nov 2021" },
    date: { en: "November 17, 2021", es: "17 de noviembre de 2021" },
    org: "Angular Montevideo",
    orgUrl: "https://www.meetup.com/Angular-MVD",
    desc: { en: "A talk for Angular Montevideo about taking Angular to a place where components, directives and pipes play a more central role. It wasn’t recorded, so there’s no video.", es: "Charla para Angular Montevideo sobre llevar Angular hacia un lugar donde los componentes, las directivas y los pipes tienen un papel más central. No se grabó, así que no hay video." },
    slides: "https://drive.google.com/file/d/1jQDk7MP_9UsCxdn02kDNezP3Kp_ywY8L/view?usp=sharing",
    video: "",
    thumb: "/img/talks/standalone.jpg",
  },
  {
    title: { en: "Content projection with ng-content", es: "Proyección de contenido usando ng-content" },
    when: { en: "Jul 2021", es: "Jul 2021" },
    date: { en: "July 29, 2021", es: "29 de julio de 2021" },
    org: "Angular Montevideo",
    orgUrl: "https://www.meetup.com/Angular-MVD",
    desc: { en: "A talk for Angular Montevideo about content projection with ng-content, a mechanism very similar to the one we used in AngularJS.", es: "Charla para Angular Montevideo sobre proyección de contenido con ng-content, un mecanismo muy parecido al que usábamos en AngularJS." },
    slides: "https://drive.google.com/file/d/1kEBFV8NXjlONpbYcZXgjuObGGu1VUhYR/view?usp=sharing",
    video: "Hst2V4ZMxlU",
    thumb: "/img/talks/ng-content.jpg",
  },
  {
    title: { en: "An introduction to Dynamic Component Loader", es: "Introducción a Dynamic Component Loader" },
    when: { en: "Sep 2020", es: "Sep 2020" },
    date: { en: "September 19, 2020", es: "19 de septiembre de 2020" },
    org: "Angular Montevideo",
    orgUrl: "https://www.meetup.com/Angular-MVD",
    desc: { en: "A talk for Angular Montevideo about Dynamic Component Loader (DCL): creating component instances, loading data into them and rendering them at runtime.", es: "Charla para Angular Montevideo sobre Dynamic Component Loader (DCL): crear instancias de componentes, cargarles información y renderizarlos en tiempo de ejecución." },
    slides: "https://drive.google.com/file/d/1oUeXKUxtWr9B6WhxEd0_bT_t7N_1JQHG/view?usp=sharing",
    video: "nWLu7-USOxk",
    thumb: "/img/talks/dynamic-component-loader.jpg",
  },
];

// Recorridos: por ahora solo se muestran como adelanto bloqueado.
export const RECORRIDOS: { n: string; level: T; title: T; short: T; req: T }[] = [
  { n: '0', level: { en: 'Level 0', es: 'Nivel 0' }, title: { en: 'Programming basics', es: 'Básicos de programación' }, short: { en: 'Data, decisions, loops and functions, with diagrams and pseudocode.', es: 'Datos, decisiones, repeticiones y funciones con diagramas y pseudocódigo.' }, req: { en: 'None', es: 'Ninguno' } },
  { n: '1', level: { en: 'Level 1', es: 'Nivel 1' }, title: { en: 'Software fundamentals', es: 'Fundamentos del software' }, short: { en: 'The web, APIs, data and the road code takes to production.', es: 'La web, las APIs, los datos y el camino del código hasta producción.' }, req: { en: 'Programming basics', es: 'Básicos de programación' } },
  { n: '2', level: { en: 'Level 2', es: 'Nivel 2' }, title: { en: 'AI basics', es: 'Bases de IA' }, short: { en: 'Tokens, context and probability, and how to check what AI does for you.', es: 'Tokens, contexto y probabilidad, y cómo validar lo que la IA hace por vos.' }, req: { en: 'No code needed', es: 'Ninguno de código' } },
  { n: '3', level: { en: 'Level 3', es: 'Nivel 3' }, title: { en: 'Agents and MCP', es: 'Agentes y MCP' }, short: { en: 'The agent as a loop, tools as functions, and what makes it reliable.', es: 'El agente como bucle, las tools como funciones y lo que lo vuelve confiable.' }, req: { en: 'Fundamentals + AI basics', es: 'Fundamentos + Bases de IA' } },
];

// href (opcional): ruta interna en cada idioma, sin el /es/ (por ejemplo un artículo publicado). El título pasa a ser un link.
export const NOW: { tone: string; label: T; title: T; text: T; href?: T }[] = [
  { tone: 'prod', label: { en: 'In progress', es: 'En curso' }, title: { en: 'Setting up the YouTube channel', es: 'Armando el canal de YouTube' }, text: { en: 'Recording the first Programming basics videos: how code thinks, before the syntax.', es: 'Grabando los primeros videos de Básicos de programación: cómo piensa el código, antes de la sintaxis.' } },
  { tone: 'ok', label: { en: 'Published', es: 'Publicado' }, href: { en: '/blog/meeting-tasks-agent-from-scratch/', es: '/blog/agente-reuniones-desde-cero/' }, title: { en: 'An agent from scratch in Python', es: 'Un agente desde cero con Python' }, text: { en: 'No frameworks: the loop, the tools and the memory written by hand to understand every piece.', es: 'Sin frameworks: el bucle, las tools y la memoria escritos a mano para entender cada pieza.' } },
  { tone: 'soon', label: { en: 'Later', es: 'Más adelante' }, title: { en: 'Adding MCPs to the agent', es: 'Sumarle MCPs al agente' }, text: { en: 'Connecting tools to it over MCP and sharing what changes, what breaks and how much it costs.', es: 'Conectarle herramientas por MCP y contar qué cambia, qué se rompe y cuánto cuesta.' } },
];

// Certificaciones. badge = imagen oficial en public/img/certs/. url = verificación de la credencial. Para sumar una, agregá un objeto; cuando la obtengas, sacale locked y poné su badge.
export const CERTS: { name: T; issuer: string; level: string; year: T; badge: string; url: string; locked?: boolean }[] = [
  { name: { en: 'AWS Certified AI Practitioner', es: 'AWS Certified AI Practitioner' }, issuer: 'Amazon Web Services', level: 'Foundational', year: { en: '2026', es: '2026' }, badge: '/img/certs/aws-ai-practitioner.png', url: 'https://cp.certmetrics.com/amazon/en/public/verify/credential/c409124a8ffb4d8e8ff5939c14ad12e7' },
  { name: { en: 'AWS Certified Solutions Architect – Associate', es: 'AWS Certified Solutions Architect – Associate' }, issuer: 'Amazon Web Services', level: 'Associate', year: { en: '2024', es: '2024' }, badge: '/img/certs/aws-solutions-architect-associate.png', url: 'https://cp.certmetrics.com/amazon/en/public/verify/credential/009d19c0e52a4284ab95d109b35d54e5' },
  // locked: true = badge "por desbloquear" (se ve con candado y "Próximamente", sin link).
  { name: { en: 'Anthropic certification', es: 'Certificación de Anthropic' }, issuer: 'Anthropic', level: '', year: { en: 'Coming soon', es: 'Próximamente' }, badge: '/img/certs/locked.svg', url: '', locked: true },
];
