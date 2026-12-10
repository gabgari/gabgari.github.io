// Todo el texto del sitio vive aquí. Edita este archivo para actualizar contenido.

export const perfil = {
  nombre: 'Ángel Gabriel',
  apellidos: 'García Rivera',
  corto: 'Gabriel García',
  rol: 'Estudiante de Ingeniería en Telecomunicaciones',
  escuela: 'UAEH',
  ubicacion: 'Hidalgo, México',
  intro:
    'Estudio Telecomunicaciones en la UAEH. Me interesan las redes, el desarrollo web y llevar a la práctica lo que veo en clase.',
  cv: '/docs/CV_Angel_Gabriel_Garcia_Rivera.pdf'
};

export const experiencia = [
  {
    periodo: '2026 — actual',
    puesto: 'Prácticas profesionales',
    lugar: 'Leganux.net',
    puntos: [
      'Apoyo en el desarrollo de APIs REST para sistemas web y móviles.',
      'Apoyo en la documentación y el mantenimiento del front-end y back-end de aplicaciones web y móviles.',
      'Apoyo en la implementación de bases de datos no relacionales con MongoDB.',
      'Desarrollo de sistemas web con Node.js y Express.',
      'Integración de inteligencia artificial en sistemas web.'
    ]
  },
  {
    periodo: 'Jun — Nov 2026',
    puesto: 'Servicio social',
    lugar: 'Dirección de Transporte Escolar Garzabús · UAEH',
    puntos: [
      'Automaticé procesos administrativos con Google Sheets y Apps Script para documentar y registrar las bitácoras de combustible de cada autobús.',
      'Apoyé en la instalación de equipos GPS en los autobuses.'
    ]
  }
];

export const proyectos = [
  {
    titulo: 'App Docente',
    tipo: 'App móvil',
    anio: '2026',
    img: '/img/docente.webp',
    imgFit: 'contain',
    desc: 'App que ayuda a docentes a preparar su planeación didáctica con apoyo de IA. Se probó en un piloto con 7 docentes.',
    tags: ['Flutter', 'Supabase', 'Gemini'],
    links: [
      { label: 'Ver sitio', href: 'https://gabgari.github.io/APP-DOCENTE/' },
      { label: 'Artículo (PDF)', href: '/docs/articulo-app-docente.pdf' }
    ]
  },
  {
    titulo: 'Shadow Bot',
    tipo: 'Prototipo IoT',
    anio: '2026',
    img: '/img/shadowbot.webp',
    imgFit: 'contain',
    desc: 'Vehículo de inspección controlado a distancia, con cámara en vivo y detección de objetos. Proyecto en equipo.',
    tags: ['ESP32', 'Python', 'Flutter'],
    links: [
      { label: 'Ver sitio', href: 'https://gabgari.github.io/SHADOW-BOT/' },
      { label: 'Código', href: 'https://github.com/gabgari/SHADOWBOT-codigo' },
      { label: 'Documento (PDF)', href: '/docs/shadowbot-ieee.pdf' }
    ]
  },
  {
    titulo: 'Universal Transcript',
    tipo: 'App de escritorio',
    anio: '2026',
    img: '/img/universal-transcript.webp',
    imgFit: 'cover',
    desc: 'Programa para Windows que transcribe en vivo lo que suena en la computadora: clases, reuniones o videos.',
    tags: ['Python', 'Whisper', 'Qt'],
    links: [
      { label: 'Ver sitio', href: 'https://gabgari.github.io/UniversalTranscript/' },
      { label: 'Documento (PDF)', href: '/docs/universal-transcript-ieee.pdf' }
    ]
  },
  {
    titulo: 'Administrador Barbershop',
    tipo: 'App web',
    anio: '2026',
    img: '/img/administrador-barbershop.webp',
    imgFit: 'cover',
    desc: 'Sistema para que los clientes agenden su cita desde el celular y el dueño vea la agenda de su equipo.',
    tags: ['React', 'Node.js', 'MongoDB'],
    links: [{ label: 'Ver sitio', href: 'https://gabgari.github.io/barberia-app/' }]
  }
];

export const habilidades = [
  {
    area: 'Telecom y redes',
    items: [
      'Fundamentos de redes (Cisco Networking Basics, en curso)',
      'Uso de osciloscopio y analizador de espectro',
      'Instalación de equipos GPS'
    ]
  },
  {
    area: 'Desarrollo',
    items: ['HTML y CSS', 'JavaScript y Node.js (básico)', 'Python (básico)', 'MongoDB', 'Git y GitHub']
  },
  {
    area: 'Herramientas',
    items: ['Google Sheets y Apps Script', 'Excel', 'Photoshop y Lightroom', 'Documentación técnica (formato IEEE)']
  },
  {
    area: 'Idiomas',
    items: ['Español — nativo', 'Inglés — B1']
  }
];

export const historia = [
  {
    cuando: '4–5 años',
    titulo: 'El aula de mi mamá',
    texto:
      'Mi mamá tomaba cursos de computación y me llevaba con ella. Cuando una máquina quedaba libre, pasaba horas en Paint preguntándome qué pasaba dentro de esa caja.'
  },
  {
    cuando: 'Secundaria',
    titulo: 'Diseño',
    texto: 'Aprendí por mi cuenta Photoshop y Lightroom haciendo banners, logos y headers.'
  },
  {
    cuando: 'Preparatoria',
    titulo: 'La decisión',
    texto: 'En la pandemia me la pasé investigando sobre el mundo IT. Ahí supe que quería estudiar ingeniería.'
  },
  {
    cuando: 'UAEH',
    titulo: 'Telecomunicaciones',
    texto: 'Circuitos, antenas, fibra óptica, redes y procesamiento de señales. Cambió mi forma de ver las cosas.'
  },
  {
    cuando: 'Hoy',
    titulo: 'Poner en práctica',
    texto: 'Servicio social en Garzabús, prácticas en Leganux.net y proyectos en equipo fuera del aula.'
  }
];

export const fotos = [
  { src: '/img/osciloscopio.jpg', pie: 'Osciloscopio R&S RTE 1102' },
  { src: '/img/analizador-espectro.jpg', pie: 'Analizador de espectro R&S FSH4' },
  { src: '/img/gps-autobus.jpg', pie: 'GPS en autobuses · servicio social' },
  { src: '/img/submarino-lora.jpg', pie: 'Submarino RC con LoRa · mi parte: el GPS' }
];

export const publicacion = {
  texto:
    'Primer autor de “Aplicación móvil con inteligencia artificial para la planeación docente alineada al currículo oficial mexicano”, Boletín Científico INVESTIGIUM, UAEH (2026).',
  href: '/docs/articulo-app-docente.pdf'
};

export const contacto = [
  { label: 'Correo', valor: 'gabbgari2003@gmail.com', href: 'mailto:gabbgari2003@gmail.com' },
  { label: 'Correo UAEH', valor: 'ga400926@uaeh.edu.mx', href: 'mailto:ga400926@uaeh.edu.mx' },
  {
    label: 'LinkedIn',
    valor: 'Ángel Gabriel García Rivera',
    href: 'https://www.linkedin.com/in/angel-gabriel-garcia-rivera-aa9963389/'
  },
  { label: 'GitHub', valor: 'github.com/gabgari', href: 'https://github.com/gabgari' }
];
