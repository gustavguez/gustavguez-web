// Idiomas del sitio. Inglés es el principal y vive en la raíz (/, /projects/...).
// Español vive bajo /es/ (/es/, /es/projects/...). Las URLs son las mismas, solo cambia el prefijo.

export const LOCALES = ['en', 'es'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';

// Un texto en los dos idiomas. Se usa en lib/site.ts para los datos editables.
export type T = { en: string; es: string };

// Ruta en un idioma: lp('es', '/projects/') → '/es/projects/'.
export const lp = (loc: Locale, path: string) => (loc === DEFAULT_LOCALE ? path : `/${loc}${path === '/' ? '/' : path}`);

// Le saca el prefijo de idioma a una ruta: '/es/blog/' → '/blog/'.
export const stripLocale = (path: string) => path.replace(/^\/es(?=\/|$)/, '') || '/';

export const localeOf = (path: string): Locale => (/^\/es(\/|$)/.test(path) ? 'es' : 'en');

// Formato de fechas y Open Graph por idioma.
export const INTL: Record<Locale, string> = { en: 'en-US', es: 'es-UY' };
export const OG_LOCALE: Record<Locale, string> = { en: 'en_US', es: 'es_UY' };

// Todos los textos fijos de la interfaz. Los textos largos de contenido están en content/ (Markdown).
export const DICT = {
  en: {
    role: 'Software developer · Angular + AI',
    description: 'Gustavo Rodríguez, software developer in Uruguay. I work with Angular and AI, organize Angular MVD and share what I learn.',
    homeTitle: 'Gustavo Rodríguez · Angular + AI from Uruguay',
    ogAlt: 'Gustavo Rodríguez, software developer in Uruguay',
    ogImage: '/img/og-default-en.jpg',
    tagline: 'Learn. Understand. Build.',
    lang: { label: 'Language', en: 'EN', es: 'ES', switchTo: 'Leer en español', current: 'English' },
    nav: { home: 'Home', angular: 'Angular', ai: 'AI', paths: 'Paths', channel: 'The channel', projects: 'Projects', blog: 'Blog', about: 'About', cta: 'See projects', menu: 'Menu', homeAria: 'gustavguez, home' },
    hero: {
      h1: ['Learn.', 'Understand.', 'Build'],
      intro: <>I’m Gustavo Rodríguez. I’ve been building software for more than <strong>17 years</strong>. I work with <strong>Angular</strong> and <strong>artificial intelligence</strong>, I organize Angular MVD and I share what I learn.</>,
      ctaProjects: 'See my projects', ctaAbout: 'About me', ctaAngular: 'Angular: talks and community', ctaAi: 'Learn AI', ctaPath: 'Pick your path', ctaWho: 'Get to know me',
      photoAlt: 'Gustavo Rodríguez smiling, portrait on a dark background', eyebrow: 'Angular + AI',
      hola: 'hi!', rec: 'Angular MVD', term: '$ ng serve', building: 'building', note: ['always', 'trying things'],
      tag: 'years building software',
      ticker: ['Angular', 'TypeScript', 'Components', 'Talks', 'Angular MVD', 'Node', 'APIs', 'AI', 'Agents', 'MCP', 'Python'],
    },
    home: {
      ecoEyebrow: 'Ecosystem', ecoH: 'It all starts with a good guide.', ecoLede: 'Four pieces, all free, made to go through in order or one at a time.',
      eco: [
        { t: 'Paths', p: 'Ordered routes, from how code thinks to building agents. You know what to watch first and what comes next.', go: 'SEE THE PATHS' },
        { t: 'The channel', p: 'Video lessons, free on YouTube, with the repository for every episode.', go: 'SEE THE CHANNEL' },
        { t: 'Newsletter', p: 'One email when there’s something new, with its repository. No filler.', go: 'GET NOTIFIED' },
        { t: 'Angular', p: 'My talks and the Angular MVD community.', go: 'SEE ANGULAR' },
      ],
      soon: 'COMING SOON',
      principlesEyebrow: 'What you’ll get in every lesson',
      quote: <>I show you what I <em>do</em>, not what I say I know.</>,
      principles: [
        { dt: 'Code that runs', dd: 'Every lesson comes with its repository and the version of every tool I used.' },
        { dt: 'Failures in plain sight', dd: 'What goes wrong teaches more than what goes right, so I show that too.' },
        { dt: 'Numbers, not adjectives', dd: 'Cost, time and errors, measured. If it can’t be measured, it isn’t promised.' },
        { dt: 'With judgment', dd: 'If I don’t know something, I say so and look into it. Clear explanations without losing technical rigor.' },
      ],
      forEyebrow: 'Who it’s for', forH: 'A place with a defined audience, on purpose.',
      forYes: 'It’s for you if…', forNo: 'It’s not for you if…',
      yes: ['You’re starting from zero and want to understand how code thinks.', 'You already code and want to go deeper, with fundamentals and judgment.', 'You use AI and want to understand what happens underneath, or be able to check what it does for you.'],
      no: ['You’re looking for shortcuts to automate everything without understanding it.', 'You want promises of easy money or a guaranteed job.', 'You’re into tricks without fundamentals.'],
      projEyebrow: 'Personal projects', projH: 'Things I build to learn.',
      projLede: 'My own projects, separate from the companies. Each one has its page, its status and the blog posts that tell how it’s going.',
      blogEyebrow: 'From the blog', blogH: 'What I’ve been writing.', blogAll: 'See all posts',
    },
    pillars: {
      eyebrow: 'What I do', h: 'Angular by trade. AI by curiosity.',
      lede: 'Angular is where I come from and where I contribute to the community. AI is what I’m learning and teaching now. Each one has its own page.',
      angular: { t: 'Angular', p: 'Talks, Angular MVD and articles. Everything I do around Angular, in one place.', go: 'SEE ANGULAR' },
      ai: { t: 'Artificial intelligence', p: 'Learning paths, the channel and what I’m building with AI agents, explained from the ground up.', go: 'SEE AI' },
    },
    angularPage: {
      metaTitle: 'Angular', metaDesc: 'Gustavo Rodríguez and Angular: talks with video and slides, Angular MVD (the Angular community in Uruguay) and articles.',
      eyebrow: 'Angular', h: 'Angular, from Montevideo.',
      lede: 'I’ve worked with Angular since its early days. I organize Angular MVD, the Angular community in Uruguay, and I give talks about what I learn.',
      facts: [{ v: 'Angular MVD', l: 'organizer since Nov 2026' }],
      talksN: 'talks', talksEyebrow: 'Talks', talksH: 'Talks I’ve given.', talksLede: 'With the video when it was recorded, and the slides always.',
      upcomingEyebrow: 'Coming up', 
      communityEyebrow: 'Community', communityH: 'Angular MVD.', communityLede: 'I joined the organizing team in November 2026. These are the community’s numbers on Meetup.',
      writingEyebrow: 'Writing', writingH: 'Angular articles.', writingEmpty: 'The first Angular articles are on their way, in English and Spanish.', writingAll: 'See the whole blog',
      ossEyebrow: 'Open source', ossH: 'Angular code I’ve shared.',
      talkPhotoAlt: 'Gus giving a talk in front of an audience', talkPhotosLabel: 'Photos from my talks', talkPhotoPrev: 'Previous photo', talkPhotoNext: 'Next photo', talkPhotoAlts: ['Gus presenting Angular 18 at an Angular MVD meetup', 'Gus going over the agenda at an Angular MVD meetup', 'Gus presenting standalone components, directives and pipes at Angular Montevideo'], speakEyebrow: 'For organizers', speakH: 'Want me to speak at your event?', speakLede: 'Meetups, conferences or companies: write to me and we’ll talk.',
      speakCta: 'Get in touch',
      aiEyebrow: 'Artificial intelligence', aiH: 'What about AI?', aiLede: 'It’s what I’m learning and teaching now: no hype, from the ground up, with code you can run.',
      aiPostH: 'An agent from scratch', aiPostP: 'Python with no frameworks: an LLM, six tools and a loop that turn your meetings into tasks.', aiPostGo: 'READ THE ARTICLE',
      aiBaseH: 'AI, from the ground up', aiBaseP: 'What an LLM does underneath, how an agent works and how to check what AI does for you.', aiBaseGo: 'SEE AI',
      toAi: 'See everything about AI →',
    },
    aiPage: {
      metaTitle: 'Artificial intelligence', metaDesc: 'Gustavo Rodríguez and AI: learning paths from programming basics to agents and MCP and the channel, explained from the ground up.',
      eyebrow: 'Artificial intelligence', h: 'AI, explained from the ground up.',
      lede: 'Paths, videos and projects to understand what happens underneath: from how code thinks to building agents. Everything free.',
      writingEyebrow: 'Writing', writingH: 'AI articles.', writingAll: 'See the whole blog',
      angularEyebrow: 'Angular', angularH: 'Do you work with Angular?', angularLede: 'It’s my other half: I’ve used it since its beginnings, I give talks about it and I organize the community in Uruguay.',
      angularTalks: (n: number) => `${n} talks`, angularTalksP: 'Scully, standalone components, ng-content and Dynamic Component Loader, with slides and video when it was recorded.', angularTalksGo: 'WATCH THE TALKS',
      angularMvdP: (m: string, e: string) => `The Angular community in Uruguay: ${m} members and ${e} events. I’ve been one of its organizers since November.`, angularMvdGo: 'MEET THE COMMUNITY',
      angularPostsH: 'Angular articles', angularPostsP: 'What I learn on real projects, written down so you don’t trip over the same thing.', angularPostsGo: 'READ THE ARTICLES',
      toAngular: 'See everything about Angular →',
    },
    routes: {
      eyebrow: 'Learning paths', h: 'The paths are on their way.',
      lede: 'I’m preparing ordered paths, from how code thinks to building agents. In the meantime, what I’m learning is on the blog and in the projects.',
      soon: 'Coming soon', req: 'Prerequisite', go: 'SEE PATH', branch: 'Branch · cross-cutting',
      branchH: 'Real projects, one a month', branchP: 'What you learn on the line, applied to cases with a repo, versions and numbers.', branchGo: 'SEE PROJECTS',
    },
    about: {
      eyebrow: 'About me', h: 'Hi, I’m Gus.',
      p: [
        <>I’m a software developer in Uruguay and I’ve been building products for <strong>more than 17 years</strong>. I’m a partner at Solcre, Dendra, Bloque and Soma, where we make software, artificial intelligence, brands and websites.</>,
        <>I started with PHP and Node, and I’ve worked with Angular since its early days. Today I work with <strong>Angular and artificial intelligence</strong>.</>,
        <>I’ve always liked teaching. I gave technical talks for years and today I organize <a href="https://www.meetup.com/angular-mvd/" target="_blank" rel="noopener">Angular MVD</a>, the Angular community in Uruguay. Now I want to take that habit further: <strong>explain things clearly, without losing rigor</strong>, for people who are starting out and for people who already code.</>,
      ],
      pLong: 'I don’t know everything, and I say so. What I share, I’ve tried first: if something failed, you’ll see that too.',
      more: 'More about me', talks: 'Past talks', elsewhereH: 'Where to go next', toAngular: 'Talks, community and Angular content', toAi: 'Learning paths and what I’m building with AI', yt: 'Watch on YouTube ↗', ytShort: '▶ Watch on YouTube', slides: '↓ Download slides',
      watchAria: (t: string) => `Watch the video of ${t}`,
      metaTitle: 'About me',
      metaDesc: 'Gustavo Rodríguez, software developer in Uruguay with more than 17 years building products. Angular MVD organizer. Partner at Solcre, Dendra, Bloque and Soma.',
    },
    certs: {
      eyebrow: 'Certifications', h: 'I learn, I build, and I certify it.',
      lede: 'Experience shows in what you build. Certifications back it up, and there’s always a next one.',
      soonTitle: (n: string) => `${n}: coming soon`, lockedAlt: (n: string) => `${n}, still locked`,
      gridH: 'What backs up the experience.', gridLede: 'Official certifications, verifiable on Credly.', verify: 'Verify ↗',
    },
    xp: { eyebrow: 'Experience', h: 'Companies where I build.', lede: 'The companies back up the experience. The personal projects show the curiosity.' },
    speak: {
      eyebrow: 'Talks', h: 'Invite me to give a talk.',
      lede: 'Meetups, conferences or companies. Tell me about your event and I’ll get back to you.',
      name: 'Name', email: 'Email', event: 'Event or organization', eventPh: 'e.g. Angular meetup, company, conference', message: 'Message', messagePh: 'Date, audience, topic you have in mind…',
      submit: 'Send invitation', sending: 'Sending…', ok: 'Thanks! I got your message and I’ll reply soon.', error: 'It couldn’t be sent. Try again in a bit.', honeypot: 'Don’t fill this in:',
    },
    news: {
      eyebrow: 'One email when there’s something new', h: 'I’ll let you know when there’s something new to read.',
      lede: 'A new post or progress on a project. No filler.', ok: 'Done! You’re on the list. I’ll write when there’s something new.',
      honeypot: 'Don’t fill this in:', emailLabel: 'Your email', placeholder: 'you@email.com',
      soon: 'Coming soon', sending: 'Sending…', submit: 'Notify me', error: 'It couldn’t be sent. Try again in a bit.',
    },
    footer: { companies: 'Companies', paths: 'Paths', elsewhere: 'Elsewhere', about: 'About me', channel: 'The channel', projects: 'Projects', blog: 'Blog', newsletter: 'Invite me to speak' },
    blog: {
      metaDesc: 'Gustavo Rodríguez’s blog: notes on what I learn and build as a software developer, with the code, the mistakes and the numbers.',
      h: 'Notes on what I learn and build.', lede: 'Short posts: the code, the mistakes and the numbers that don’t fit in a video.',
      filter: 'Filter by topic', all: 'All', example: 'Example', exampleLong: 'Example post', read: 'READ →',
      empty: <>I’m writing the first post and it’ll be up soon.</>,
      home: 'Home', project: 'Project', helpful: 'Was it useful?', helpfulP: 'One email when I publish something new, no filler.', notify: 'Notify me',
      next: 'Next post', reading: 'read', draft: 'Draft', onlySpanish: 'This post is only available in Spanish for now.', rss: (n: string) => `${n} blog`,
    },
    projects: {
      metaDesc: 'Gustavo Rodríguez’s personal projects: what I build on my own to learn, with a log of every version.',
      eyebrow: 'Personal projects', h: 'What I build on my own.',
      lede: 'My own projects, separate from the companies. Each one has its page, its status and the blog posts that tell how it’s going.',
      see: 'SEE PROJECT →', personal: 'Personal project', status: 'Status', since: 'Since', stack: 'Stack', log: 'Log',
      learned: 'What I learned along the way', links: 'Links', follow: 'Follow the project', followP: 'One email when there’s progress, no filler.',
      open: (l: string) => `Open ${l}`,
    },
    soon: { eyebrow: 'Coming soon', h: 'This isn’t open yet.', lede: 'The paths and the channel are on their way. For now you can see what I’m working on.', projects: 'See projects', home: 'Back home', title: 'Coming soon' },
    notFound: { eyebrow: 'Error 404', h: 'This page doesn’t exist.', lede: 'The link may be old or mistyped.', home: 'Back home', projects: 'See projects' },
    liked: {
      hPost: 'Did you like this post?', hProject: 'Did you like this project?',
      p: 'Give it a clap (or ten) so I know what to keep writing about, and follow me on my socials for what’s next.',
      clap: 'Clap', one: 'clap', many: 'claps', thanks: 'Thanks!', follow: 'Follow me',
    },
    copy: { copy: 'Copy', copied: 'Copied', fallback: 'Select and copy' },
  },
  es: {
    role: 'Desarrollador de software · Angular + IA',
    description: 'Gustavo Rodríguez, desarrollador de software en Uruguay. Trabajo con Angular e IA, organizo Angular MVD y comparto lo que aprendo.',
    homeTitle: 'Gustavo Rodríguez · Angular + IA desde Uruguay',
    ogAlt: 'Gustavo Rodríguez, desarrollador de software en Uruguay',
    ogImage: '/img/og-default.jpg',
    tagline: 'Aprender. Entender. Construir.',
    lang: { label: 'Idioma', en: 'EN', es: 'ES', switchTo: 'Read in English', current: 'Español' },
    nav: { home: 'Inicio', angular: 'Angular', ai: 'IA', paths: 'Recorridos', channel: 'El canal', projects: 'Proyectos', blog: 'Blog', about: 'Sobre mí', cta: 'Ver proyectos', menu: 'Menú', homeAria: 'gustavguez, inicio' },
    hero: {
      h1: ['Aprender.', 'Entender.', 'Construir'],
      intro: <>Soy Gustavo Rodríguez. Hace más de <strong>17 años</strong> que desarrollo software. Trabajo con <strong>Angular</strong> e <strong>inteligencia artificial</strong>, organizo Angular MVD y comparto lo que aprendo.</>,
      ctaProjects: 'Ver mis proyectos', ctaAbout: 'Sobre mí', ctaAngular: 'Angular: charlas y comunidad', ctaAi: 'Aprender IA', ctaPath: 'Elegí tu recorrido', ctaWho: 'Conocé quién soy',
      photoAlt: 'Gustavo Rodríguez sonriendo, retrato sobre fondo oscuro', eyebrow: 'Angular + IA',
      hola: '¡hola!', rec: 'Angular MVD', term: '$ ng serve', building: 'construyendo', note: ['siempre', 'probando cosas'],
      tag: 'años construyendo software',
      ticker: ['Angular', 'TypeScript', 'Componentes', 'Charlas', 'Angular MVD', 'Node', 'APIs', 'IA', 'Agentes', 'MCP', 'Python'],
    },
    home: {
      ecoEyebrow: 'Ecosistema', ecoH: 'Todo parte de una buena guía.', ecoLede: 'Cuatro piezas, todas gratis, pensadas para recorrerse en orden o de a una.',
      eco: [
        { t: 'Recorridos', p: 'Rutas ordenadas, de cómo piensa el código a construir agentes. Sabés qué ver primero y qué después.', go: 'VER LOS RECORRIDOS' },
        { t: 'El canal', p: 'Las clases en video, gratis en YouTube, con el repositorio de cada episodio.', go: 'VER EL CANAL' },
        { t: 'Newsletter', p: 'Un correo cuando hay algo nuevo, con su repositorio. Sin relleno.', go: 'RECIBIR EL AVISO' },
        { t: 'Angular', p: 'Mis charlas y la comunidad Angular MVD.', go: 'VER ANGULAR' },
      ],
      soon: 'PRÓXIMAMENTE',
      principlesEyebrow: 'Lo que vas a ver en cada clase',
      quote: <>Te muestro lo que <em>hago</em>, no lo que digo que sé.</>,
      principles: [
        { dt: 'Código que corre', dd: 'Cada clase trae su repositorio y la versión de cada herramienta que usé.' },
        { dt: 'Las fallas a la vista', dd: 'Lo que sale mal enseña más que lo que sale bien, así que también lo muestro.' },
        { dt: 'Números, no adjetivos', dd: 'Costo, tiempo y errores medidos. Si no se puede medir, no se promete.' },
        { dt: 'Con criterio', dd: 'Si no sé algo, lo digo y lo investigo. Explicaciones claras sin perder rigor técnico.' },
      ],
      forEyebrow: 'Para quién es', forH: 'Un lugar con público definido, a propósito.',
      forYes: 'Es para vos si…', forNo: 'No es para vos si…',
      yes: ['Empezás de cero y querés entender cómo piensa el código.', 'Ya programás y querés profundizar con fundamentos y criterio.', 'Usás IA y querés entender qué pasa por debajo, o poder validar lo que hace por vos.'],
      no: ['Buscás atajos para automatizarlo todo sin entenderlo.', 'Querés promesas de dinero fácil o empleo garantizado.', 'Te interesan trucos sin fundamentos.'],
      projEyebrow: 'Proyectos personales', projH: 'Cosas que construyo para aprender.',
      projLede: 'Proyectos propios, separados de las empresas. Cada uno tiene su página, su estado y los artículos del blog que cuentan cómo avanza.',
      blogEyebrow: 'Del blog', blogH: 'Lo que voy escribiendo.', blogAll: 'Ver todos los artículos',
    },
    pillars: {
      eyebrow: 'Lo que hago', h: 'Angular de oficio. IA por curiosidad.',
      lede: 'Angular es de donde vengo y donde aporto a la comunidad. La IA es lo que estoy aprendiendo y enseñando hoy. Cada una tiene su página.',
      angular: { t: 'Angular', p: 'Charlas, Angular MVD y artículos. Todo lo que hago con Angular, en un solo lugar.', go: 'VER ANGULAR' },
      ai: { t: 'Inteligencia artificial', p: 'Recorridos, el canal y lo que construyo con agentes de IA, explicado desde la base.', go: 'VER IA' },
    },
    angularPage: {
      metaTitle: 'Angular', metaDesc: 'Gustavo Rodríguez y Angular: charlas con video y diapositivas, Angular MVD (la comunidad de Angular en Uruguay) y artículos.',
      eyebrow: 'Angular', h: 'Angular, desde Montevideo.',
      lede: 'Trabajo con Angular desde sus inicios. Organizo Angular MVD, la comunidad de Angular en Uruguay, y doy charlas sobre lo que aprendo.',
      facts: [{ v: 'Angular MVD', l: 'organizador desde nov 2026' }],
      talksN: 'charlas', talksEyebrow: 'Charlas', talksH: 'Charlas que di.', talksLede: 'Con el video cuando se grabó, y siempre con las diapositivas.',
      upcomingEyebrow: 'Próximas', upcomingNone: 'Todavía no hay una charla agendada. Si organizás un evento, me encantaría que me escribas.',
      communityEyebrow: 'Comunidad', communityH: 'Angular MVD.', communityLede: 'Me sumé a la organización en noviembre de 2026. Estos son los números de la comunidad en Meetup.',
      writingEyebrow: 'Escritura', writingH: 'Artículos de Angular.', writingEmpty: 'Los primeros artículos de Angular están en camino, en español y en inglés.', writingAll: 'Ver todo el blog',
      ossEyebrow: 'Open source', ossH: 'Código de Angular que compartí.',
      talkPhotoAlt: 'Gus dando una charla frente al público', talkPhotosLabel: 'Fotos de mis charlas', talkPhotoPrev: 'Foto anterior', talkPhotoNext: 'Foto siguiente', talkPhotoAlts: ['Gus presentando Angular 18 en una meetup de Angular MVD', 'Gus repasando la agenda en una meetup de Angular MVD', 'Gus presentando standalone components, directives y pipes en Angular Montevideo'], speakEyebrow: 'Para organizadores', speakH: '¿Querés que hable en tu evento?', speakLede: 'Meetups, conferencias o empresas: escribime y lo hablamos.',
      speakCta: 'Escribime',
      aiEyebrow: 'Inteligencia artificial', aiH: '¿Y la IA?', aiLede: 'Es lo que estoy aprendiendo y enseñando ahora: sin humo, desde la base y con código que podés correr.',
      aiPostH: 'Un agente desde cero', aiPostP: 'Python sin frameworks: un LLM, seis herramientas y un bucle que convierten tus reuniones en tareas.', aiPostGo: 'LEÉ EL ARTÍCULO',
      aiBaseH: 'IA, desde la base', aiBaseP: 'Qué hace un LLM por debajo, cómo funciona un agente y cómo validar lo que la IA hace por vos.', aiBaseGo: 'VER IA',
      toAi: 'Ver todo lo de IA →',
    },
    aiPage: {
      metaTitle: 'Inteligencia artificial', metaDesc: 'Gustavo Rodríguez e IA: recorridos de los básicos de programación a agentes y MCP y el canal, explicado desde la base.',
      eyebrow: 'Inteligencia artificial', h: 'IA, explicada desde la base.',
      lede: 'Recorridos, videos y proyectos para entender qué pasa por debajo: de cómo piensa el código a construir agentes. Todo gratis.',
      writingEyebrow: 'Escritura', writingH: 'Artículos de IA.', writingAll: 'Ver todo el blog',
      angularEyebrow: 'Angular', angularH: '¿Trabajás con Angular?', angularLede: 'Es mi otra mitad: lo uso desde sus inicios, doy charlas y organizo la comunidad en Uruguay.',
      angularTalks: (n: number) => `${n} charlas`, angularTalksP: 'Scully, standalone components, ng-content y Dynamic Component Loader, con diapositivas y video cuando se grabó.', angularTalksGo: 'MIRÁ LAS CHARLAS',
      angularMvdP: (m: string, e: string) => `La comunidad de Angular en Uruguay: ${m} miembros y ${e} eventos. La organizo desde noviembre.`, angularMvdGo: 'CONOCÉ LA COMUNIDAD',
      angularPostsH: 'Artículos de Angular', angularPostsP: 'Lo que aprendo en proyectos reales, escrito para que no te tropieces con lo mismo.', angularPostsGo: 'LEÉ LOS ARTÍCULOS',
      toAngular: 'Ver todo lo de Angular →',
    },
    routes: {
      eyebrow: 'Recorridos de aprendizaje', h: 'Los recorridos se vienen.',
      lede: 'Estoy preparando recorridos ordenados, de cómo piensa el código a construir agentes. Mientras tanto, lo que voy aprendiendo está en el blog y en los proyectos.',
      soon: 'Próximamente', req: 'Requisito', go: 'VER RECORRIDO', branch: 'Ramal · transversal',
      branchH: 'Proyectos reales, uno por mes', branchP: 'Lo que se aprende en la línea, aplicado a casos con repo, versiones y cifras.', branchGo: 'VER PROYECTOS',
    },
    about: {
      eyebrow: 'Sobre mí', h: 'Hola, soy Gus.',
      p: [
        <>Soy desarrollador de software en Uruguay y hace <strong>más de 17 años</strong> que construyo productos. Soy socio en Solcre, Dendra, Bloque y Soma, donde hacemos software, inteligencia artificial, marcas y sitios web.</>,
        <>Arranqué con PHP y Node, y trabajo con Angular desde sus inicios. Hoy trabajo con <strong>Angular e inteligencia artificial</strong>.</>,
        <>Siempre me gustó enseñar. Di charlas técnicas durante años y hoy organizo <a href="https://www.meetup.com/angular-mvd/" target="_blank" rel="noopener">Angular MVD</a>, la comunidad de Angular en Uruguay. Ahora quiero llevar esa costumbre más lejos: <strong>explicar con claridad, sin perder rigor</strong>, para quien empieza y para quien ya programa.</>,
      ],
      pLong: 'No sé todo, y lo digo. Lo que comparto lo probé antes: si algo falló, también lo vas a ver.',
      more: 'Más sobre mí', talks: 'Charlas anteriores', elsewhereH: 'Para seguir', toAngular: 'Charlas, comunidad y contenido de Angular', toAi: 'Recorridos y lo que construyo con IA', yt: 'Ver en YouTube ↗', ytShort: '▶ Ver en YouTube', slides: '↓ Descargar diapositivas',
      watchAria: (t: string) => `Ver el video de ${t}`,
      metaTitle: 'Sobre mí',
      metaDesc: 'Gustavo Rodríguez, desarrollador de software en Uruguay con más de 17 años construyendo productos. Organizador de Angular MVD. Socio en Solcre, Dendra, Bloque y Soma.',
    },
    certs: {
      eyebrow: 'Certificaciones', h: 'Aprendo, construyo y lo certifico.',
      lede: 'La experiencia se demuestra construyendo. Las certificaciones lo validan, y siempre hay una próxima.',
      soonTitle: (n: string) => `${n}: próximamente`, lockedAlt: (n: string) => `${n}, por desbloquear`,
      gridH: 'Lo que respalda la experiencia.', gridLede: 'Certificaciones oficiales, verificables en Credly.', verify: 'Verificar ↗',
    },
    xp: { eyebrow: 'Experiencia', h: 'Empresas donde construyo.', lede: 'Las empresas respaldan la experiencia. Los proyectos personales muestran la curiosidad.' },
    speak: {
      eyebrow: 'Charlas', h: 'Invitame a dar una charla.',
      lede: 'Meetups, conferencias o empresas. Contame de tu evento y te respondo.',
      name: 'Nombre', email: 'Email', event: 'Evento u organización', eventPh: 'Ej.: meetup de Angular, empresa, conferencia', message: 'Mensaje', messagePh: 'Fecha, público, tema que tenés en mente…',
      submit: 'Enviar invitación', sending: 'Enviando…', ok: '¡Gracias! Recibí tu mensaje y te respondo pronto.', error: 'No se pudo enviar. Probá de nuevo en un rato.', honeypot: 'No completes esto:',
    },
    news: {
      eyebrow: 'Un correo cuando hay algo nuevo', h: 'Te aviso cuando haya algo nuevo para leer.',
      lede: 'Un artículo nuevo o un avance de un proyecto. Sin relleno.', ok: '¡Listo! Te anoté. Te escribo cuando haya algo nuevo.',
      honeypot: 'No completes esto:', emailLabel: 'Tu email', placeholder: 'tu@email.com',
      soon: 'Muy pronto', sending: 'Enviando…', submit: 'Avisame', error: 'No se pudo enviar. Probá de nuevo en un rato.',
    },
    footer: { companies: 'Trayectoria empresarial', paths: 'Recorridos', elsewhere: 'En otros lados', about: 'Sobre mí', channel: 'El canal', projects: 'Proyectos', blog: 'Blog', newsletter: 'Invitame a una charla' },
    blog: {
      metaDesc: 'El blog de Gustavo Rodríguez: notas de lo que aprendo y construyo como desarrollador de software, con el código, los errores y los números.',
      h: 'Notas de lo que aprendo y construyo.', lede: 'Artículos cortos: el código, los errores y los números que no entran en un video.',
      filter: 'Filtrar por tema', all: 'Todos', example: 'Ejemplo', exampleLong: 'Artículo de ejemplo', read: 'LEER →',
      empty: <>Estoy escribiendo el primer artículo y en breve lo subo.</>,
      home: 'Inicio', project: 'Proyecto', helpful: '¿Te sirvió?', helpfulP: 'Un correo cuando publico algo nuevo, sin relleno.', notify: 'Avisame',
      next: 'Siguiente artículo', reading: 'de lectura', draft: 'Borrador', onlySpanish: '', rss: (n: string) => `Blog de ${n}`,
    },
    projects: {
      metaDesc: 'Proyectos personales de Gustavo Rodríguez: lo que construyo por mi cuenta para aprender, con la bitácora de cada versión.',
      eyebrow: 'Proyectos personales', h: 'Lo que construyo por mi cuenta.',
      lede: 'Proyectos propios, separados de las empresas. Cada uno tiene su página, su estado y los artículos del blog que cuentan cómo avanza.',
      see: 'VER PROYECTO →', personal: 'Proyecto personal', status: 'Estado', since: 'Desde', stack: 'Stack', log: 'Bitácora',
      learned: 'Lo que aprendí en el camino', links: 'Enlaces', follow: 'Seguir el proyecto', followP: 'Un correo cuando hay avances, sin relleno.',
      open: (l: string) => `Abrir ${l}`,
    },
    soon: { eyebrow: 'Próximamente', h: 'Esto todavía no está abierto.', lede: 'Los recorridos y el canal se vienen. Por ahora podés ver en qué estoy trabajando.', projects: 'Ver proyectos', home: 'Volver al inicio', title: 'Próximamente' },
    notFound: { eyebrow: 'Error 404', h: 'Esta página no existe.', lede: 'Puede que el link esté viejo o mal escrito.', home: 'Volver al inicio', projects: 'Ver proyectos' },
    liked: {
      hPost: '¿Te gustó este artículo?', hProject: '¿Te gustó este proyecto?',
      p: 'Regalame un aplauso (o diez) así sé qué te sirve, y seguime en mis redes para enterarte de lo que viene.',
      clap: 'Aplaudir', one: 'aplauso', many: 'aplausos', thanks: '¡Gracias!', follow: 'Seguime',
    },
    copy: { copy: 'Copiar', copied: 'Copiado', fallback: 'Seleccioná y copiá' },
  },
};

export const t = (loc: Locale) => DICT[loc];
