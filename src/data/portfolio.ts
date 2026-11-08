// Fuente principal: portfolio-v5/src/content/site.ts y src/types/content.ts.
// Los estados y las cifras describen el alcance documentado allí; no se han inventado resultados.
// No hay correo, URL de WhatsApp, CV ni enlaces públicos de producto confirmados en la fuente.
// Las tres imágenes heredadas son visuales conceptuales generados, no capturas del producto.

export interface Profile {
  name: string;
  role: string;
  location: string;
  github: string;
  linkedin: string;
  availability: string;
  bio: string;
  about: string;
  philosophy: string;
  languages: string[];
  contactNote: string;
  opportunities: string;
}

export interface Project {
  id: 'delta-pos' | 'delta-hub' | 'delta-voz';
  name: string;
  kind: string;
  summary: string;
  problem: string;
  solution: string;
  role: string;
  status: string;
  statusLabel: string;
  theme: string;
  challenge: string;
  decision: string;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  visualNote: string;
  stack: string[];
  features: string[];
  evidence?: string[];
  attribution?: string;
  publicNote?: string;
  link: string | null;
}

export interface CommercialProject {
  title: string;
  clientType: string;
  description: string;
  details: string[];
}

export interface Capability {
  title: string;
  statement: string;
  tools: string[];
}

export interface TimelineItem {
  organization: string;
  role: string;
  date: string;
  description: string;
  details: string[];
}

export interface AIWorkflow {
  title: string;
  description: string;
  steps: string[];
  tools: string[];
}

const assetBase = import.meta.env.BASE_URL;

export const profile: Profile = {
  "name": "Diego Pérez",
  "role": "Desarrollador full stack y creador de productos digitales",
  "location": "Argentina",
  "github": "https://github.com/DiegoPerez-3",
  "linkedin": "https://www.linkedin.com/in/diego-javier-perez-84575a350/",
  "availability": "Disponible para roles remotos y proyectos freelance seleccionados",
  "bio": "Construyo productos para la web y el escritorio. De la primera idea a la arquitectura, la interfaz y la entrega.",
  "about": "Mi recorrido combina formación mecánica, pensamiento científico, cuatro años a cargo de la operación diaria de un comercio y desarrollo de software. Trabajar directamente con ventas, caja, stock y proveedores aportó el contexto práctico que después dio forma a DeltaNube POS.",
  "philosophy": "Trabajo sobre producto, arquitectura, datos, backend, frontend, software que se ejecuta en el dispositivo, testing y entrega. El resultado es software que se comporta como un sistema coherente.",
  "languages": [
    "Español",
    "Inglés fluido"
  ],
  "contactNote": "LinkedIn es actualmente la vía más directa para contactarme.",
  "opportunities": "Estoy disponible para oportunidades full-time, part-time, contratos y proyectos freelance seleccionados con equipos remotos."
};

export const projects: Project[] = [
  {
    "id": "delta-pos",
    "name": "DeltaNube POS",
    "kind": "Producto SaaS propio",
    "summary": "Un punto de venta para Windows y web que mantiene al comercio operativo sin conexión y centraliza sucursales, stock y flujos fiscales.",
    "problem": "La operación de un comercio no puede detenerse con la conexión, pero la gestión necesita una vista confiable de terminales, cajas y sucursales.",
    "solution": "Una aplicación de escritorio local guarda las ventas y encola operaciones, mientras una plataforma central asíncrona reconcilia datos, permisos, inventario y reportes.",
    "role": "Diseño y desarrollo de punta a punta: caja, administración, backend, modelo de datos, aplicación de escritorio, sincronización, integración fiscal, despliegue y pruebas automatizadas.",
    "status": "Desarrollo avanzado. Edición desktop y entorno central preparados, actualmente en validación con un pequeño grupo piloto antes de producción.",
    "challenge": "Preservar continuidad transaccional local sin perder auditoría ni crear conflictos inseguros cuando vuelve la conexión.",
    "decision": "Tratar la operación offline como arquitectura de primera clase, con cola local persistente y sincronización asíncrona explícita.",
    "image": `${assetBase}projects/delta-pos.webp`,
    "imageAlt": "Mockup generado de DeltaNube POS con caja, impresión térmica y sincronización",
    "stack": [
      "TypeScript",
      "React",
      "Electron",
      "NestJS",
      "PostgreSQL",
      "Prisma",
      "Redis",
      "BullMQ",
      "SQLite",
      "Docker",
      "Playwright"
    ],
    "features": [
      "Aplicación Windows que funciona sin internet",
      "Cola local persistente",
      "Multiempresa y multisucursal",
      "Inventario y compras",
      "Caja y cobros",
      "Flujo fiscal ARCA",
      "Impresión térmica",
      "Pruebas unitarias, integración y E2E"
    ],
    "evidence": [
      "El alcance implementado incluye pruebas unitarias, de integración y end-to-end.",
      "Una cola local persistente y sincronización asíncrona explícita sostienen la operación durante una caída de conexión.",
      "El alcance del producto incluye flujo fiscal ARCA e impresión térmica.",
      "El modelo de datos cubre múltiples empresas y sucursales, inventario, compras, caja y cobros."
    ],
    "statusLabel": "En validación piloto",
    "theme": "Continuidad",
    "imageWidth": 1500,
    "imageHeight": 1000,
    "visualNote": "Visual conceptual generado; no es una captura auténtica del producto.",
    "link": null,
    "publicNote": "DeltaNube POS todavía no tiene repositorio público, demo ni capturas auténticas disponibles. Este caso documenta el alcance implementado, la arquitectura, las decisiones y la cobertura de pruebas sin presentar el visual conceptual como evidencia del producto."
  },
  {
    "id": "delta-hub",
    "name": "Delta Nube Hub",
    "kind": "Producto full stack propio",
    "summary": "Un workspace colaborativo que integra documentación, proyectos, tareas, archivos, comentarios, bases personalizadas y operación en un sistema.",
    "problem": "La documentación, la ejecución y la coordinación se fragmentan cuando los equipos deben unir herramientas aisladas.",
    "solution": "Una plataforma aislada por workspace con páginas jerárquicas, vistas de proyecto, archivos privados, permisos, búsqueda, notificaciones y exportaciones asíncronas.",
    "role": "Arquitectura e implementación integral de autenticación, autorización, modelo de datos, backend, UI, pruebas automatizadas y preparación operativa.",
    "status": "MVP técnicamente completo en desarrollo avanzado. Funcional en local y con activos de despliegue preparados.",
    "challenge": "Mantener permisos, aislamiento y manejo de conflictos consistentes entre documentos, proyectos, archivos y bases personalizables.",
    "decision": "Aplicar autorización por workspace en el servidor y diseñar módulos sobre primitivas operativas compartidas, no funciones desconectadas.",
    "image": `${assetBase}projects/delta-hub.webp`,
    "imageAlt": "Mockup generado de Delta Nube Hub con jerarquía, kanban y bases estructuradas",
    "stack": [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "Prisma 7",
      "PostgreSQL",
      "Better Auth",
      "MinIO",
      "Tiptap",
      "Vitest",
      "Playwright"
    ],
    "features": [
      "Workspaces personales y compartidos",
      "Autorización server-side",
      "Páginas jerárquicas enriquecidas",
      "Kanban y calendario",
      "Bases personalizadas tipadas",
      "Archivos privados compatibles con S3",
      "Búsqueda y notificaciones",
      "Exportaciones asíncronas y backups"
    ],
    "evidence": [
      "20 archivos de pruebas unitarias",
      "8 archivos de integración",
      "7 archivos end-to-end",
      "CI y documentación técnica y operativa"
    ],
    "statusLabel": "MVP funcional en local",
    "theme": "Coordinación",
    "imageWidth": 1500,
    "imageHeight": 1000,
    "visualNote": "Visual conceptual generado; no es una captura auténtica del producto.",
    "link": null
  },
  {
    "id": "delta-voz",
    "name": "DeltaNube VOZ",
    "kind": "Producto desktop basado en open source",
    "summary": "Una app desktop multiplataforma para dictado local, activada globalmente y capaz de pegar la transcripción privada en la aplicación activa.",
    "problem": "La escritura por voz debe ser rápida y útil sin exigir que el audio se envíe a un servicio externo en la nube.",
    "solution": "Atajos globales, captura local, detección de voz y modelos en el dispositivo convierten el habla en texto dentro de un flujo desktop mantenible.",
    "role": "Adaptación independiente y evolución de producto: rebranding completo, UI, empaquetado, migración compatible de datos, mantenimiento desktop, configuración y dictado local.",
    "status": "En desarrollo, versión 0.1.0. Existe configuración de build e instaladores; publicación independiente, actualizaciones remotas y firma de producción siguen pendientes.",
    "challenge": "Coordinar captura de audio, ejecución de modelos, atajos globales y pegado automático entre sistemas operativos preservando privacidad local.",
    "decision": "Mantener la transcripción local por defecto y tratar empaquetado, compatibilidad y migración como trabajo central de producto.",
    "image": `${assetBase}projects/delta-voz.webp`,
    "imageAlt": "Mockup generado de DeltaNube VOZ con micrófono, onda de audio y flujo de transcripción local",
    "stack": [
      "Rust",
      "Tauri 2",
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Whisper",
      "ONNX",
      "SQLite",
      "CPAL",
      "Silero VAD"
    ],
    "features": [
      "Dictado offline",
      "Modelos de voz locales",
      "Push-to-talk global",
      "Pegado automático",
      "Grabaciones opcionales",
      "Diccionario personal",
      "22 idiomas",
      "Windows, macOS y Linux"
    ],
    "attribution": "Transparencia: DeltaNube VOZ es una adaptación independiente de un proyecto open source. La base heredada no se presenta como trabajo original; mi contribución abarca cambios de producto, rebranding, compatibilidad, preparación de distribución y evolución continua.",
    "statusLabel": "En desarrollo · v0.1.0",
    "theme": "Privacidad",
    "imageWidth": 1500,
    "imageHeight": 1000,
    "visualNote": "Visual conceptual generado; no es una captura auténtica del producto.",
    "link": null
  }
];

export const commercialProjects: CommercialProject[] = [
  {
    "title": "Invitación digital para casamiento",
    "clientType": "Colaboración con PixelForge",
    "description": "Una experiencia mobile-first que integra movimiento, música, RSVP, selección de menú y datos de invitados.",
    "details": [
      "Formularios y RSVP",
      "Gestión de invitados",
      "Datos conectados a planilla"
    ]
  },
  {
    "title": "Catálogo para zapatería",
    "clientType": "Colaboración con PixelForge",
    "description": "Un catálogo administrable con filtros y conversión intencional por WhatsApp en lugar de un checkout convencional.",
    "details": [
      "Administración de productos",
      "Filtros",
      "Flujo comercial por WhatsApp"
    ]
  },
  {
    "title": "Colección de sitios comerciales",
    "clientType": "Colaboración con PixelForge",
    "description": "Sitios responsive para indumentaria, calzado y empresas de servicios de internet y televisión.",
    "details": [
      "De requisitos a entrega",
      "Diseño de UI",
      "Flujo ágil iterativo"
    ]
  },
  {
    "title": "Sitio para cabañas",
    "clientType": "Delta Nube",
    "description": "Un sitio turístico de cinco páginas preparado para galería, servicios, ubicación y futuros enlaces de reserva.",
    "details": [
      "Estructura multipágina",
      "Sistema visual turístico",
      "Espacios multimedia reemplazables"
    ]
  }
];

export const capabilities: Capability[] = [
  {
    "title": "Interfaces de producto",
    "statement": "UI de aplicaciones responsive, sistemas de interacción y PWAs construidos alrededor de flujos reales.",
    "tools": [
      "React",
      "Next.js",
      "TypeScript",
      "Vite",
      "Tailwind CSS"
    ]
  },
  {
    "title": "Backend y acceso",
    "statement": "APIs REST, autenticación, autorización, jobs, límites multi-tenant y sincronización offline.",
    "tools": [
      "Node.js",
      "NestJS",
      "Express",
      "Zod",
      "BullMQ"
    ]
  },
  {
    "title": "Sistemas de datos",
    "statement": "Modelos relacionales, almacenamiento local, caché y objetos privados elegidos según el modelo operativo.",
    "tools": [
      "PostgreSQL",
      "Prisma",
      "SQLite",
      "Redis",
      "MinIO",
      "S3"
    ]
  },
  {
    "title": "Desktop y operación sin conexión",
    "statement": "Apps Windows y multiplataforma donde el software se ejecuta en el dispositivo, se conecta con hardware y sigue siendo útil ante una conexión inestable.",
    "tools": [
      "Electron",
      "Tauri",
      "Rust (aplicado)",
      "SQL.js",
      "PWA"
    ]
  },
  {
    "title": "Sistemas de calidad",
    "statement": "Cobertura unitaria, de integración y end-to-end respaldada por flujos prácticos de regresión y QA.",
    "tools": [
      "Vitest",
      "Playwright",
      "Testing Library",
      "CI"
    ]
  },
  {
    "title": "Entrega y operación",
    "statement": "Servicios en contenedores, reverse proxy, health checks, backups y preparación mantenible para VPS.",
    "tools": [
      "Docker",
      "Docker Compose",
      "Caddy",
      "VPS",
      "Hostinger"
    ]
  }
];

export const experience: TimelineItem[] = [
  {
    "organization": "PixelForge",
    "role": "Desarrollador web · Colaboración profesional",
    "date": "Desde marzo de 2026",
    "description": "Colaboración profesional continua entregando sitios para clientes desde requisitos hasta implementación.",
    "details": [
      "Entrega autónoma de UI y frontend",
      "Selección de tecnologías",
      "Trello, dailies y trabajo ágil iterativo"
    ]
  },
  {
    "organization": "Delta Nube",
    "role": "Cofundador · Desarrollador full stack",
    "date": "Desde marzo de 2026",
    "description": "Una marca creada junto con mi hermano, con decisiones de producto compartidas y una participación personal fuerte en la entrega de software.",
    "details": [
      "Productos propios y soluciones para clientes",
      "Arquitectura, diseño y desarrollo",
      "Hosting, despliegue y mantenimiento"
    ]
  }
];

export const education: TimelineItem[] = [
  {
    "organization": "Coderhouse",
    "role": "Diplomatura Full Stack",
    "date": "Septiembre de 2025 a la actualidad",
    "description": "Formación estructurada con foco en frontend, backend, práctica ágil y calidad de software.",
    "details": [
      "JavaScript, React.js y Python",
      "HTML, CSS y Backend I",
      "Scrum, metodologías ágiles y QA testing"
    ]
  },
  {
    "organization": "Educación secundaria técnica",
    "role": "Técnico mecánico",
    "date": "Título completado",
    "description": "Base técnica en sistemas, mecánica, medición y resolución práctica de problemas.",
    "details": []
  },
  {
    "organization": "Universidad Nacional de Cuyo",
    "role": "Estudios de Licenciatura en Geología",
    "date": "Dos años cursados, carrera no completada",
    "description": "Estudios universitarios que fortalecieron la observación analítica y el razonamiento científico.",
    "details": []
  }
];

export const aiWorkflow: AIWorkflow = {
  "title": "La IA acelera. El criterio es mío.",
  "description": "Uso agentes de IA, flujos reutilizables, contexto del proyecto y validaciones repetidas para acelerar trabajo complejo. La arquitectura, el criterio de producto, la revisión, las pruebas y la calidad final siguen bajo mi responsabilidad.",
  "steps": [
    "Definir el problema",
    "Preparar el contexto",
    "Construir con apoyo de IA",
    "Probar en iteraciones",
    "Revisar y responder"
  ],
  "tools": [
    "OpenAI Codex",
    "Antigravity",
    "Agentes de código",
    "Subagentes",
    "Flujos reutilizables para agentes",
    "Contexto del proyecto",
    "Validación iterativa"
  ]
};
