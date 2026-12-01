export const siteMeta = {
  fullName: "Miguel Angel Chavarria Coronado",
  shortName: "Miguel Angel",
  professionalName: "Miguel Angel Coronado",
  title: "Ingeniero de Sistemas",
  role: "Ingeniero de Sistemas | Desarrollador de Software & DevOps | QA Specialist",
  headline: "Desarrollo de software de alta calidad, infraestructura ágil y despliegues estables en producción",
  bio: "Egresado de Ingeniería de Sistemas de la Universidad para el Desarrollo y la Innovación (UDI), en etapa final de titulación. Experiencia práctica en desarrollo de software, aseguramiento de calidad (QA), infraestructura y despliegue de aplicaciones en producción. Poseo experiencia administrando servidores VPS, configuración de dominios y DNS, despliegue y gestión de aplicaciones mediante Dokploy, Git/GitHub y entornos Linux. He implementado proyectos web llevados a producción para clientes, participando desde la arquitectura e infraestructura hasta el despliegue, mantenimiento y soporte continuo.",
  bioShort: "Ingeniero de Sistemas por la UDI (Licenciatura, defensa aprobada con 89/100). Desarrollo software, aseguro su calidad y lo llevo a producción sobre servidores VPS Linux.",
  location: "Santa Cruz, Bolivia (Urb. El Quior / Plan 3000)",
  locationShort: "Santa Cruz, Bolivia",
  englishLevel: "Inglés Intermedio (Formación Universitaria Avanzada)",
  driverLicense: "Licencia de Conducir: Categoría M",
  email: "miguelangelchavarriacoronado@gmail.com",
  phone: "+59165000711",
  phoneDisplay: "(+591) 65000711",
  whatsappUrl: "https://wa.me/59165000711?text=Hola%20Miguel%20Angel,%20vi%20tu%20portafolio%20y%20me%20gustar%C3%ADa%20contactar%20contigo.",
  github: "https://github.com/Mikishan65",
  githubUser: "Mikishan65",
  linkedin: "https://www.linkedin.com/in/miguel-chavarria-2ba25429b/",
  portfolioUrl: "https://mikishan65.github.io/Portafolio/",
  avatar: "assets/profile-miguel.png",
  cvUrl: "Doc/CV-Miguel-Egresado.pdf",
  cvFileName: "Miguel Angel Chavarria Coronado CV 2026.pdf"
};

export const navItems = [
  { id: "about", label: "Sobre mí" },
  { id: "experience", label: "Experiencia" },
  { id: "certifications", label: "Certificaciones" },
  { id: "education", label: "Educación" },
  { id: "technologies", label: "Tecnologías" },
  { id: "projects", label: "Proyectos" },
  { id: "highlights", label: "Competencias" },
  { id: "contact", label: "Contacto" }
];

export const heroHighlights = [
  { icon: "fa-solid fa-user-graduate", text: "Ingeniero de Sistemas (UDI)" },
  { icon: "fa-solid fa-server", text: "DevOps & VPS Linux" },
  { icon: "fa-solid fa-clipboard-check", text: "QA & Testing (Jira/Zephyr)" },
  { icon: "fa-solid fa-code", text: "Full Stack (Web & Mobile)" },
  { icon: "fa-solid fa-id-card", text: "Licencia Cat. M" }
];

export const heroStats = [
  { value: "4", label: "Pasantías y Exp. Laboral" },
  { value: "9+", label: "Certificaciones & Cursos" },
  { value: "54", label: "Materias UDI Aprobadas" },
  { value: "100%", label: "Orientado a Producción" }
];

export const aboutFocus = [
  "Capacidad de aprendizaje acelerado, resolución autónoma de problemas y pensamiento analítico.",
  "Experiencia administrando servidores VPS, dominios, DNS y despliegues continuos con Dokploy y Linux.",
  "Desarrollo full stack combinando frontend intuitivo, backend sólido (MVC/APIs) y bases de datos relacionales.",
  "Aseguramiento de calidad (QA) riguroso con Jira y Zephyr para garantizar entregas estables sin regresiones.",
  "Trabajo en equipo con metodologías ágiles Scrum/Kanban y control de versiones profesional en Git/GitHub."
];

export const profilePillars = [
  {
    icon: "fa-solid fa-server",
    title: "DevOps & Servidores",
    desc: "Administración de VPS Linux, Dokploy, DNS, dominios, Docker y despliegue a producción de clientes."
  },
  {
    icon: "fa-solid fa-vial-circle-check",
    title: "Aseguramiento de Calidad (QA)",
    desc: "Testing funcional, diseño de matrices de prueba, gestión de incidencias con Jira y Zephyr certificado por DATEC."
  },
  {
    icon: "fa-solid fa-laptop-code",
    title: "Desarrollo Web & Móvil",
    desc: "Arquitecturas MVC, React Native, Angular, PHP, JavaScript, C# y consumo de REST APIs."
  },
  {
    icon: "fa-solid fa-network-wired",
    title: "Redes & Datos",
    desc: "Conocimientos sólidos en Cisco CCNA (1, 2 y 3), PostgreSQL, MySQL, SQL Server y BI."
  }
];

export const experienceEntries = [
  {
    id: "exp-udi",
    hito: true,
    icon: "fa-solid fa-user-graduate",
    color: "#d7ef72",
    role: "Licenciatura en Ingeniería de Sistemas",
    company: "Universidad para el Desarrollo y la Innovación (UDI)",
    period: "Noviembre 2026",
    location: "Santa Cruz, Bolivia",
    summary: "Defensa del proyecto de grado «Aymara-Voz: Traductor IA en tiempo real» aprobada con 89/100 (Distinguido).",
    tasks: [],
    tags: ["Proyecto de grado", "IA", "UDI"]
  },
  {
    id: "exp-ccepcoin",
    icon: "fa-solid fa-server",
    color: "#d7ef72",
    role: "Desarrollador de Software / DevOps Freelance",
    company: "Proyectos en Producción (ccepcoin.tech)",
    summary: "Despliegue y mantenimiento de aplicaciones web en VPS Linux con Dokploy, Docker y SSL. Disponibilidad del 99.98%.",
    badge: "Producción & Cloud VPS",
    period: "Marzo 2026 – Noviembre 2026",
    location: "Santa Cruz, Bolivia",
    liveUrl: "https://ccepcoin.tech/",
    proof: "Despliegue activo en servidor VPS Linux con Dokploy v0.9, Docker y SSL con 99.98% de disponibilidad.",
    tasks: [
      "Despliegue y puesta en marcha de aplicaciones web en servidores VPS y entornos de producción de alta disponibilidad (ccepcoin.tech).",
      "Configuración completa de dominios, subdominios, registros DNS y certificados SSL/HTTPS con Let's Encrypt.",
      "Gestión integral de infraestructura y despliegue continuo mediante Dokploy, Docker, Git/GitHub y entornos Linux.",
      "Participación activa desde la arquitectura e infraestructura inicial hasta el mantenimiento, versionado y soporte en producción."
    ],
    tags: ["VPS Linux", "Dokploy", "Docker", "DNS / SSL", "Git / GitHub", "ccepcoin.tech", "Producción"]
  },
  {
    id: "exp-sofia",
    icon: "fa-solid fa-laptop-code",
    color: "#ff5b35",
    role: "Pasante de Desarrollo",
    company: "Sofia MamaYaTech",
    summary: "Desarrollo iterativo en equipo con Scrum: sprints, documentación y módulos corporativos.",
    badge: "Desarrollo Ágil & Scrum",
    period: "Junio 2025 – Diciembre 2025",
    location: "Santa Cruz, Bolivia",
    proof: "Desarrollo iterativo en equipo multidisciplinario cumpliendo entregables y sprints de arquitectura empresarial.",
    tasks: [
      "Lectura analítica de documentación técnica y seguimiento de la estructura y estándares empresariales.",
      "Aplicación rigurosa de metodología ágil Scrum para la planificación de sprints y entregas iterativas.",
      "Colaboración en equipo para la construcción y optimización de módulos corporativos de software."
    ],
    tags: ["Scrum", "Arquitectura Empresarial", "Trabajo en Equipo", "Desarrollo Web"]
  },
  {
    id: "exp-datec",
    icon: "fa-solid fa-clipboard-check",
    color: "#00f2fe",
    role: "Pasante QA (Control de Calidad de Software)",
    company: "DATEC Ltda.",
    summary: "Pruebas funcionales y gestión de incidencias en Jira y Zephyr. Certificación oficial de la pasantía.",
    badge: "Acreditación Oficial DATEC",
    period: "Diciembre 2024 – Marzo 2025",
    location: "Santa Cruz, Bolivia",
    proof: "Certificación corporativa oficial DATEC Ltda. con 0 regresiones funcionales en testing.",
    tasks: [
      "Ejecución de pruebas funcionales de software y gestión del ciclo de vida de incidencias en Jira y Zephyr.",
      "Diseño de casos de prueba y propuesta de mejoras continuas en las buenas prácticas de testing.",
      "Práctica empresarial completada con éxito y certificada oficialmente en el área de Control de Calidad de Software."
    ],
    tags: ["QA Testing", "Jira", "Zephyr", "Pruebas Funcionales", "Control de Calidad"]
  },
  {
    id: "exp-hospital",
    icon: "fa-solid fa-heart-pulse",
    color: "#bbb5ec",
    role: "Pasante de Desarrollo",
    company: "Hospital Oncológico Boliviano",
    summary: "Módulo de flujo documental en MVC, en uso real por el personal administrativo.",
    badge: "Sector Salud & MVC",
    period: "Julio 2024 – Noviembre 2024",
    location: "Santa Cruz, Bolivia",
    proof: "Módulo hospitalario en operación real para personal administrativo y trazabilidad médica.",
    tasks: [
      "Construcción e implementación del módulo de seguimiento de flujo documental bajo arquitectura MVC.",
      "Brindé soporte técnico continuo a usuarios y ejecuté pruebas funcionales en entorno operativo real."
    ],
    tags: ["Arquitectura MVC", "PHP", "Flujo Documental", "Soporte Técnico", "Testing"]
  }
];

export const certificationsList = [
  {
    title: "Licenciatura en Ingeniería de Sistemas",
    issuer: "Universidad para el Desarrollo y la Innovación (UDI)",
    issuerShort: "UDI",
    date: "26 Noviembre 2026",
    icon: "fa-solid fa-user-graduate",
    category: "Académico",
    badgeColor: "#d7ef72",
    featured: true,
    description: "Defensa del proyecto de grado «Aymara-Voz: Traductor IA en tiempo real», aprobada con 89/100 (Distinguido)."
  },
  {
    title: "Fundamentos de Python 1",
    issuer: "Cisco Networking Academy & OpenEDG Python Institute / Universidad UDI",
    issuerShort: "Cisco · OpenEDG",
    date: "09 Octubre 2025",
    icon: "fa-brands fa-python",
    category: "Programación & Backend",
    badgeColor: "#306998",
    description: "Dominio de fundamentos de programación estructurada, sintaxis, estructuras de datos, modularidad y POO en Python."
  },
  {
    title: "JavaScript Essentials 1",
    issuer: "Cisco Networking Academy & JS Institute",
    issuerShort: "Cisco · JS Institute",
    date: "16 Mayo 2024",
    icon: "fa-brands fa-js",
    category: "Frontend & Web",
    badgeColor: "#f7df1e",
    description: "Competencias fundamentales de JavaScript moderno, lógica algorítmica, manipulación del DOM y funciones dinámicas."
  },
  {
    title: "CCNAv7: Introduction to Networks",
    issuer: "Cisco Networking Academy",
    issuerShort: "Cisco",
    date: "08 Febrero 2023",
    icon: "fa-solid fa-network-wired",
    category: "Redes & Comunicaciones",
    badgeColor: "#049fd9",
    description: "Arquitectura de redes, modelos OSI y TCP/IP, direccionamiento IPv4/IPv6, conmutación y configuración de routers Cisco."
  },
  {
    title: "IT Essentials: PC Hardware and Software",
    issuer: "Cisco Networking Academy",
    issuerShort: "Cisco",
    date: "19 Julio 2022",
    icon: "fa-solid fa-microchip",
    category: "Infraestructura & Soporte",
    badgeColor: "#00b4d8",
    description: "Hardware de computadoras, sistemas operativos, seguridad informática básica, mantenimiento preventivo y resolución de problemas."
  },
  {
    title: "Certificado de Pasantía en Control de Calidad de Software",
    issuer: "DATEC Ltda.",
    issuerShort: "DATEC Ltda.",
    date: "12 Marzo 2025",
    icon: "fa-solid fa-clipboard-check",
    category: "Aseguramiento de Calidad (QA)",
    badgeColor: "#00f2fe",
    description: "Certificación corporativa oficial que acredita el desempeño en control de calidad, testing funcional y gestión con Jira/Zephyr."
  },
  {
    title: "UDI NextGEN 2025: Ciencia e Innovación Tecnológica",
    issuer: "Universidad para el Desarrollo y la Innovación (UDI)",
    issuerShort: "UDI",
    date: "12 Noviembre 2025",
    icon: "fa-solid fa-lightbulb",
    category: "Innovación & Tecnología",
    badgeColor: "#ff0844",
    description: "Participación en conferencias de ciencia, desarrollo tecnológico de vanguardia e intercambio de experiencias en innovación."
  },
  {
    title: "Ciclo de Talleres de Actualización en Análisis Clínicos",
    issuer: "Univ. Autónoma Gabriel René Moreno (UAGRM / Oscar Nogales)",
    issuerShort: "UAGRM",
    date: "31 Mayo 2025",
    icon: "fa-solid fa-microscope",
    category: "Formación Multidisciplinaria",
    badgeColor: "#ff8c00",
    description: "40 horas académicas de capacitación en procedimientos analíticos rigurosos, buenas prácticas de laboratorio y protocolos técnicos."
  },
  {
    title: "Bachiller en Humanidades",
    issuer: "Unidad Educativa Boliviano Holandés / Juancito Pinto",
    issuerShort: "Unidad Educativa",
    date: "Diciembre 2021",
    icon: "fa-solid fa-graduation-cap",
    category: "Educación Secundaria",
    badgeColor: "#4facfe",
    description: "Título oficial de Bachiller en Humanidades con bases sólidas en ciencias exactas y humanísticas."
  },
  {
    title: "Cursos de Robótica",
    issuer: "Fundación INFOCAL",
    issuerShort: "INFOCAL",
    date: "Gestión 2016",
    icon: "fa-solid fa-robot",
    category: "Robótica & Electrónica",
    badgeColor: "#9d4edd",
    description: "Capacitación práctica en circuitos, principios de sensores, controladores y lógica de automatización temprana."
  }
];

export const educationEntries = [
  {
    icon: "fa-solid fa-building-columns",
    title: "Universidad para el Desarrollo y la Innovación (UDI)",
    subtitle: "Licenciatura en Ingeniería de Sistemas",
    detail: "Egresado en etapa final de titulación. Plan de Estudios 360 culminado con 54 materias aprobadas. Hitos de excelencia en Taller de Grado I & II (99 pts), Práctica Laboral (99 pts) y Desarrollo Web (100 pts).",
    period: "2022 – 2026",
    statusBadge: "Defensa aprobada · 89/100"
  },
  {
    icon: "fa-solid fa-school",
    title: "Unidad Educativa Boliviano Holandés / Juancito Pinto",
    subtitle: "Bachillerato en Humanidades",
    detail: "Certificado de egreso y Título de Bachiller con formación integral en lógica y ciencias.",
    period: "Graduación: Dic 2021",
    statusBadge: "Completado"
  },
  {
    icon: "fa-solid fa-robot",
    title: "Fundación INFOCAL",
    subtitle: "Formación Técnica en Robótica",
    detail: "Bases de programación, automatización y circuitos electrónicos.",
    period: "Gestión 2016",
    statusBadge: "Completado"
  }
];

export const academicHighlights = [
  {
    subject: "Desarrollo Web I",
    score: "100 / 100",
    note: "Desarrollo de aplicaciones web modernas, arquitectura cliente-servidor y APIs"
  },
  {
    subject: "Taller de Grado II",
    score: "99 / 100",
    note: "Proyecto de titulación y solución tecnológica integral de grado"
  },
  {
    subject: "Práctica Laboral",
    score: "99 / 100",
    note: "Desempeño sobresaliente en entorno empresarial real"
  },
  {
    subject: "Paradigma Orientado a Objetos",
    score: "96 / 100",
    note: "Diseño modular de clases, patrones de software y encapsulamiento"
  },
  {
    subject: "Gerencia de TI",
    score: "95 / 100",
    note: "Estrategias de gobierno tecnológico, gestión de servicios y proyectos de TI"
  },
  {
    subject: "Auditoría de Sistemas",
    score: "93 / 100",
    note: "Evaluación de controles de seguridad, integridad y continuidad operativa"
  },
  {
    subject: "Gerencia de Data Center",
    score: "90 / 100",
    note: "Infraestructura crítica, virtualización, alta disponibilidad y climatización"
  },
  {
    subject: "Seguridad Informática",
    score: "85 / 100",
    note: "Protección de infraestructura, análisis de vulnerabilidades y ciberseguridad"
  }
];

// Tecnologías del stack. Fuentes: CV egresado 2026, CV 2026, proyectos y experiencia.
// `short` es la etiqueta de la burbuja; `detail` es lo que se muestra al tocarla.
export const technologies = [
  { icon: "fa-brands fa-python", color: "#306998", name: "Python", short: "Python", detail: "Certificado Cisco / Python Institute. Scripts, automatización y APIs", category: "backend" },
  { icon: "fa-brands fa-js", color: "#f7df1e", name: "JavaScript (ES6+)", short: "JavaScript", detail: "Certificado JS Institute. Frontend dinámico y manipulación del DOM", category: "frontend" },
  { icon: "fa-solid fa-code", color: "#3178c6", name: "TypeScript", short: "TypeScript", detail: "Tipado estático para aplicaciones web y móviles con React y Angular", category: "frontend" },
  { icon: "fa-brands fa-react", color: "#61dafb", name: "React", short: "React", detail: "Interfaces reactivas y componentes reutilizables para la web", category: "frontend" },
  { icon: "fa-brands fa-react", color: "#2eaadf", name: "React Native (Expo)", short: "React Native · Expo", detail: "Desarrollo de aplicaciones móviles multiplataforma con Expo", category: "frontend" },
  { icon: "fa-brands fa-angular", color: "#dd0031", name: "Angular", short: "Angular", detail: "Aplicaciones SPA, componentes reactivos y servicios", category: "frontend" },
  { icon: "fa-brands fa-php", color: "#777bb4", name: "PHP", short: "PHP", detail: "Arquitecturas MVC, backend modular y REST APIs", category: "backend" },
  { icon: "fa-brands fa-laravel", color: "#ff2d20", name: "Laravel", short: "Laravel", detail: "Aplicaciones web MVC con PHP: rutas, modelos y APIs REST", category: "backend" },
  { icon: "fa-brands fa-java", color: "#e76f00", name: "Java (Spring Boot)", short: "Java · Spring Boot", detail: "Servicios backend empresariales con Java y Spring Boot", category: "backend" },
  { icon: "fa-brands fa-node-js", color: "#68a063", name: "Node.js", short: "Node.js", detail: "Backends y APIs REST con JavaScript en el servidor", category: "backend" },
  { icon: "fa-solid fa-cubes", color: "#44b78b", name: "Django", short: "Django", detail: "Aplicaciones web en Python con el patrón MVT", category: "backend" },
  { icon: "fa-brands fa-microsoft", color: "#8a6cf0", name: ".NET (C#)", short: ".NET · C#", detail: "Software de escritorio WinForms y servicios con .NET y C#", category: "backend" },
  { icon: "fa-solid fa-fire", color: "#ffca28", name: "Firebase", short: "Firebase", detail: "Base de datos en tiempo real, chat y geolocalización para una app móvil", category: "backend" },
  { icon: "fa-brands fa-bootstrap", color: "#a78bfa", name: "Bootstrap", short: "Bootstrap", detail: "Maquetación responsive rápida para interfaces web", category: "frontend" },
  { icon: "fa-brands fa-linux", color: "#fcc624", name: "Linux & VPS", short: "Linux · VPS", detail: "Administración de servidores, SSH, permisos y scripts", category: "devops" },
  { icon: "fa-brands fa-docker", color: "#2496ed", name: "Docker", short: "Docker", detail: "Contenedores para empaquetar y desplegar aplicaciones", category: "devops" },
  { icon: "fa-solid fa-server", color: "#00f2fe", name: "Dokploy", short: "Dokploy", detail: "Despliegues continuos en VPS, con dominios y certificados SSL", category: "devops" },
  { icon: "fa-solid fa-network-wired", color: "#049fd9", name: "Redes Cisco (CCNA 1, 2, 3)", short: "Cisco CCNA", detail: "Enrutamiento, switching, IPv4/IPv6 y topologías de red", category: "devops" },
  { icon: "fa-solid fa-globe", color: "#4facfe", name: "DNS & Dominios", short: "DNS · SSL", detail: "Gestión de zonas DNS, subdominios, SSL y hosting a producción", category: "devops" },
  { icon: "fa-solid fa-list-check", color: "#ff0844", name: "Jira & Zephyr", short: "Jira · Zephyr", detail: "Gestión de casos de prueba y ciclo de vida de bugs (QA)", category: "qa" },
  { icon: "fa-solid fa-database", color: "#336791", name: "PostgreSQL & MySQL", short: "PostgreSQL · MySQL", detail: "Modelado relacional, triggers, stored procedures y optimización", category: "database" },
  { icon: "fa-solid fa-database", color: "#cc2927", name: "SQL Server & SQLite", short: "SQL Server · SQLite", detail: "Bases de datos empresariales y embebidas, con consultas e índices", category: "database" },
  { icon: "fa-brands fa-github", color: "#e2e8f0", name: "Git & GitHub", short: "Git · GitHub", detail: "Control de versiones, flujos GitFlow y colaboración en equipo", category: "tools" }
];

export const projects = [
  {
    icon: "fa-solid fa-cloud-arrow-up",
    title: "CCEP Coin: Infraestructura VPS, Dokploy & Producción",
    description: "Despliegue a producción de plataforma web en servidor VPS Linux (ccepcoin.tech). Configuración de zonas DNS, subdominios, certificados SSL/HTTPS, integración continua con Git/GitHub y administración mediante Dokploy y Docker.",
    tags: ["VPS Linux", "Dokploy", "Docker", "DNS / SSL", "ccepcoin.tech", "Producción"],
    liveUrl: "https://ccepcoin.tech/",
    isLive: true,
    statusLabel: "En Producción"
  },
  {
    icon: "fa-solid fa-folder-tree",
    title: "Plataforma Web MVC & Flujo Documental Hospitalario",
    description: "Sistema web modular desarrollado bajo arquitectura MVC con panel administrativo, control de acceso por roles y trazabilidad de flujo documental para el sector salud.",
    tags: ["PHP", "MVC", "MySQL", "Seguridad", "API REST", "Testing"],
    isLive: false,
    statusLabel: "Hospital Oncológico"
  },
  {
    icon: "fa-solid fa-paw",
    title: "App Match para Mascotas (Mobile)",
    description: "Aplicación móvil desarrollada en React Native y Firebase que conecta dueños de mascotas mediante perfiles interactivos, chat en tiempo real y geolocalización.",
    tags: ["React Native", "Firebase", "Mobile App", "UI / UX", "Mobile"],
    isLive: false,
    statusLabel: "Mobile App"
  },
  {
    icon: "fa-solid fa-utensils",
    title: "Restaurante By Dosier",
    description: "Sistema web para reservas de mesas, gestión de pedidos y control de inventario en tiempo real para servicio gastronómico con interface reactiva.",
    tags: ["Web App", "JavaScript ES6+", "MySQL", "Bootstrap", "Frontend"],
    isLive: false,
    statusLabel: "Web App"
  },
  {
    icon: "fa-solid fa-database",
    title: "Arquitectura & Optimización de Bases de Datos",
    description: "Diseño y administración de bases de datos relacionales en PostgreSQL y MySQL con procedimientos almacenados, vistas indexadas, triggers y consultas analíticas.",
    tags: ["PostgreSQL", "MySQL", "BI", "Stored Procedures", "Optimización"],
    isLive: false,
    statusLabel: "Database"
  },
  {
    icon: "fa-solid fa-boxes-stacked",
    title: "Sistema de Inventario & Reportes en C#",
    description: "Software de escritorio WinForms (.NET) conectado a SQL Server con generación automática de reportes estadísticos, gestión de almacén y control de stock.",
    tags: ["C#", ".NET", "SQL Server", "WinForms", "Desktop"],
    isLive: false,
    statusLabel: "Desktop"
  }
];

export const stackSkills = [
  "Desarrollo Full Stack (Frontend + Backend + Mobile)",
  "Administración de VPS Linux, Dokploy y Entornos de Producción",
  "Aseguramiento de Calidad (QA), Testing Funcional y Jira / Zephyr",
  "Configuración de Dominios, Subdominios y Zonas DNS",
  "Redes de Computadoras y Protocolos Cisco CCNA (1, 2 y 3)",
  "Arquitectura de Software MVC, REST APIs y Clean Code",
  "Modelado y Administración de Bases de Datos (PostgreSQL, MySQL, SQL Server)",
  "Metodologías Ágiles Scrum / Kanban y Control de Versiones con Git"
];

export const socialLinks = [
  {
    icon: "fa-brands fa-whatsapp",
    label: "WhatsApp",
    href: "https://wa.me/59165000711?text=Hola%20Miguel%20Angel,%20vi%20tu%20portafolio%20y%20me%20gustar%C3%ADa%20conversar."
  },
  {
    icon: "fa-brands fa-github",
    label: "GitHub",
    href: "https://github.com/Mikishan65"
  },
  {
    icon: "fa-brands fa-linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/miguel-chavarria-2ba25429b/"
  },
  {
    icon: "fa-solid fa-envelope",
    label: "Correo",
    href: "mailto:miguelangelchavarriacoronado@gmail.com"
  },
  {
    icon: "fa-solid fa-phone",
    label: "Teléfono",
    href: "tel:+59165000711"
  }
];
