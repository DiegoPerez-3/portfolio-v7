import jotaHardware from '../assets/work/jota-hardware.webp?url';
import pitt from '../assets/work/pitt.webp?url';
import muruna from '../assets/work/muruna.webp?url';
import perfumeria from '../assets/work/perfumeria.webp?url';
import estancia from '../assets/work/estancia.webp?url';

export type Language = 'es' | 'en';
export type Translate = (es: string, en: string) => string;
export const translate =
  (language: Language): Translate =>
  (es, en) =>
    language === 'en' ? en : es;

export const links = {
  github: 'https://github.com/DiegoPerez-3',
  linkedin: 'https://www.linkedin.com/in/diego-javier-perez-84575a350/',
  coderhouse: 'https://view.pok.tech/c/44b7771a-0b0d-4949-941c-974a7873a55f',
  // Add the public repository URL when Pulso is released.
  pulso: null,
} as const satisfies Record<string, string | null>;

export type ProjectId = 'delta-pos' | 'delta-gastronomia' | 'pulso';
export type Screenshots = Record<ProjectId, { src: string; width: number; height: number }>;

export interface Project {
  id: ProjectId;
  name: string;
  kind: string;
  status: string;
  line: string;
  summary: string;
  problem: string;
  role: string;
  decision: string;
  features: string[];
  stack: string[];
  caption: string;
  alt: string;
  link: string | null;
}

export function getProjects(t: Translate): Project[] {
  return [
    {
      id: 'delta-pos',
      name: 'DeltaNube POS',
      kind: t('Punto de venta', 'Retail POS'),
      status: 'Windows + Web',
      line: t('La caja sigue funcionando sin internet.', 'Checkout keeps working offline.'),
      summary: t(
        'El cajero puede cobrar, imprimir el ticket y actualizar el stock aunque se caiga la conexión. Cuando se restablece la conexión, la caja sincroniza las ventas con el servidor.',
        'Cashiers can take payments, print receipts and update stock during an outage. Once the connection returns, the register syncs sales with the server.',
      ),
      problem: t(
        'Si una tienda pierde la conexión en mitad de un turno, la fila sigue creciendo. Además, al cerrar la caja hay que poder reconstruir cada movimiento.',
        'When a store loses its internet connection mid-shift, customers keep lining up. Staff still need a record of every transaction when they close the register.',
      ),
      role: t(
        'Diseñé la caja y el panel de administración. Implementé la aplicación de Windows, la API, la sincronización entre sucursales y las pruebas de integración y de extremo a extremo.',
        'I designed the register and admin dashboard. I built the Windows app and API, implemented synchronization across stores and wrote integration and end-to-end tests.',
      ),
      decision: t(
        'Separé el registro de la venta de su envío al servidor. La aplicación guarda los datos en SQLite y mantiene una cola persistente de operaciones pendientes de sincronizar.',
        'I designed the app to save each sale in SQLite before sending it to the server. A persistent queue tracks which transactions still need to sync.',
      ),
      features: [
        t('Apertura, cobros y cierre de caja', 'Register opening, payments and cash reconciliation'),
        t('Inventario y compras por sucursal', 'Inventory and purchasing by store'),
        t(
          'Facturación electrónica con ARCA e impresión térmica',
          'Electronic invoicing through Argentina’s tax agency (ARCA) and thermal receipt printing',
        ),
      ],
      stack: [
        'TypeScript',
        'React',
        'Electron',
        'NestJS',
        'PostgreSQL',
        'SQLite',
        'Prisma',
        'Redis',
        'BullMQ',
        'Docker',
        'Playwright',
      ],
      caption: t('Caja y cobro', 'Checkout'),
      alt: t(
        'Caja de DeltaNube POS con buscador de productos, carrito y total a cobrar.',
        'DeltaNube POS register with product search, cart and payment total.',
      ),
      link: 'https://www.deltanubeweb.com/pos/',
    },
    {
      id: 'delta-gastronomia',
      name: 'Delta Nube Gastronomía',
      kind: t('Restaurantes', 'Restaurants'),
      status: t('Aplicación de escritorio', 'Desktop app'),
      line: t(
        'De la mesa a la cocina y de ahí a la caja.',
        'From the table to the kitchen and the register.',
      ),
      summary: t(
        'El equipo toma pedidos desde el móvil, envía comandas a cocina y cobra en caja. El mismo programa organiza las mesas, los pedidos para llevar y el reparto.',
        'Staff take orders on their phones, send tickets to the kitchen and collect payment at the register. The same app tracks tables, pickup and delivery.',
      ),
      problem: t(
        'Una pizza puede tener dos mitades con precios y extras distintos. Si cambia el menú, el importe de un pedido ya tomado debe mantenerse.',
        'A pizza can have two halves with different prices and toppings. A menu update should never change what a customer owes on an existing order.',
      ),
      role: t(
        'Desarrollé el plano editable del salón, la toma de pedidos y los flujos de cobro y devolución. Conecté las comandas con la cola de impresión térmica.',
        'I built the floor plan editor and the interfaces for orders, payments and refunds. I also connected kitchen orders to the thermal printer queue.',
      ),
      decision: t(
        'Guardé el precio y los extras de cada mitad dentro del pedido. Al cobrar, la aplicación usa esos valores y registra el pago y el cierre en una sola transacción.',
        'I stored the price and toppings for each half with the order. At checkout, the app uses those values to calculate the total. It records the payment and closes the order in a single transaction.',
      ),
      features: [
        t('Plano por sectores y pedidos desde el móvil', 'Floor plan by section and mobile ordering'),
        t(
          'Pagos combinados y devoluciones con registro de auditoría',
          'Split payments and an audit trail for refunds',
        ),
        t('Informes por turno, producto y canal de venta', 'Reports by shift, product and sales channel'),
      ],
      stack: ['TypeScript', 'React', 'Electron', 'SQLite', 'Playwright', 'Vite'],
      caption: t('Pedido para llevar', 'Pickup order'),
      alt: t(
        'Pedido de prueba en Gastronomía con la carta, el detalle de una pizza y el botón de cobro.',
        'Sample pickup order with the menu, pizza details and checkout controls.',
      ),
      link: 'https://www.deltanubeweb.com/gastronomia/',
    },
    {
      id: 'pulso',
      name: 'Pulso',
      kind: t('Proyecto personal', 'Personal project'),
      status: links.pulso ? t('Código abierto', 'Open source') : t('En desarrollo', 'In development'),
      line: t(
        'Volver a un proyecto y saber por dónde seguir.',
        'Pick up a project right where you left off.',
      ),
      summary: t(
        'Creé una aplicación para Windows que reúne tareas, clientes, cobros y vencimientos. Al abrir un proyecto puedo retomar la siguiente tarea pendiente, incluso sin conexión.',
        'I built a Windows app to track tasks, clients, payments and deadlines. Opening a project takes me back to the next unfinished task, even offline.',
      ),
      problem: t(
        'Para saber qué quedaba por entregar y qué servicio tocaba renovar, tenía que cruzar listas de tareas con varias hojas de cálculo.',
        'I had to cross-check task lists against spreadsheets to see which client projects still needed work and which services were up for renewal.',
      ),
      role: t(
        'Diseñé el editor de listas y la navegación por teclado. Implementé la importación desde Excel, las copias de seguridad y el dictado local con un atajo global de Windows.',
        'I designed the checklist editor and keyboard navigation. I implemented Excel imports, backups and on-device dictation with a system-wide Windows shortcut.',
      ),
      decision: t(
        'Separé las listas y los servicios de los proyectos para poder reasignarlos sin duplicar tareas ni perder el historial de pagos. La aplicación guarda los datos en una base de datos SQLite local.',
        'I modeled checklists and services independently of projects so I could reassign them without duplicating tasks or losing payment history. SQLite keeps the data on the device.',
      ),
      features: [
        t('Listas reordenables con ratón o teclado', 'Checklists you can reorder by mouse or keyboard'),
        t('Calendario de entregas y renovaciones', 'Delivery and renewal calendar'),
        t(
          'Verificación de cada copia de seguridad antes de reemplazar la anterior',
          'Verification of each local backup before it replaces the previous one',
        ),
      ],
      stack: ['React', 'TypeScript', 'Tauri', 'Rust', 'SQLite', 'Vite'],
      caption: t('Proyectos · Datos de ejemplo', 'Projects · Sample data'),
      alt: t(
        'Vista de proyectos de Pulso con progreso por lista y la próxima tarea de un proyecto de ejemplo.',
        'Pulso projects view with checklist progress and the next task in a sample project.',
      ),
      link: links.pulso,
    },
  ];
}

export function getSites(t: Translate) {
  return [
    {
      title: 'Jota Hardware',
      desktop: jotaHardware,
      url: 'https://jotahardware.pages.dev/',
      description: t(
        'Landing page de armado y reparación de PC con pedidos de presupuesto por WhatsApp.',
        'Landing page for custom PC builds and repairs, with quote requests via WhatsApp.',
      ),
    },
    {
      title: 'PITT Burgers',
      desktop: pitt,
      url: 'https://pittburgers.com/',
      description: t(
        'Carta y pedidos a domicilio. El restaurante gestiona los precios y la disponibilidad desde su panel.',
        'Online menu and delivery orders. Staff update prices and availability from a dashboard.',
      ),
    },
    {
      title: 'La Muruna',
      desktop: muruna,
      url: 'https://lamuruna.com/',
      description: t(
        'Carta de pizzas y lomos con un carrito que prepara el pedido para enviarlo por WhatsApp.',
        'Pizza and steak sandwich menu. Customers can send their cart directly to the restaurant via WhatsApp.',
      ),
    },
    {
      title: 'Perfumería Mayorista',
      desktop: perfumeria,
      url: 'https://perfumeria-mayorista.com/',
      description: t(
        'Tienda B2B con catálogo público y precios mayoristas para comercios registrados.',
        'B2B store with a public catalog and wholesale pricing for registered retailers.',
      ),
    },
    {
      title: 'Estancia Bonita',
      desktop: estancia,
      url: 'https://estanciabonita.com.ar/',
      description: t(
        'Sitio de cabañas en San Rafael con galería, tarifas y consultas de disponibilidad por WhatsApp.',
        'Cabin rentals in San Rafael with a photo gallery, rates and availability inquiries via WhatsApp.',
      ),
    },
  ];
}

export function getCapabilities(t: Translate) {
  return [
    {
      label: 'Frontend',
      title: t('Interfaces web', 'Web interfaces'),
      statement: t(
        'Diseño pantallas que se adaptan al dispositivo, desde una carta en el móvil hasta una caja que se maneja con teclado.',
        'I design interfaces for different devices, from mobile menus to checkout screens that cashiers can use with a keyboard.',
      ),
      tools: ['React', 'Next.js', 'TypeScript', 'Astro', 'Vite', 'Tailwind CSS'],
    },
    {
      label: 'Backend',
      title: t('APIs y permisos', 'APIs and permissions'),
      statement: t(
        'Desarrollo APIs REST, separo los datos de cada negocio y proceso en segundo plano las tareas que pueden esperar.',
        'I build REST APIs, isolate each business’s data and move non-urgent work to background jobs.',
      ),
      tools: ['Node.js', 'NestJS', 'Express', 'Zod', 'BullMQ'],
    },
    {
      label: t('Datos', 'Data'),
      title: t('Modelos de datos', 'Data modeling'),
      statement: t(
        'Uso bases de datos relacionales para ventas y cobros. Guardo los datos sin conexión en el equipo y los archivos privados en un servicio de almacenamiento de objetos.',
        'I use relational databases for sales and payments, local storage for offline work and object storage for private files.',
      ),
      tools: ['PostgreSQL', 'Prisma', 'SQLite', 'Redis', 'MinIO', 'S3'],
    },
    {
      label: t('Escritorio', 'Desktop'),
      title: t('Software de escritorio', 'Desktop software'),
      statement: t(
        'Integro aplicaciones de Windows con impresoras térmicas, atajos globales y modelos de reconocimiento de voz que se ejecutan en el equipo.',
        'I integrate Windows apps with thermal printers, system-wide shortcuts and on-device speech recognition.',
      ),
      tools: ['Electron', 'Tauri', 'Rust', 'SQL.js'],
    },
    {
      label: t('Pruebas', 'Testing'),
      title: t('Pruebas automatizadas', 'Automated testing'),
      statement: t(
        'Pruebo las reglas de negocio de forma aislada y verifico flujos completos, como registrar una venta y cerrar la caja.',
        'I test business rules in isolation and check complete workflows, such as recording a sale and closing a register.',
      ),
      tools: ['Vitest', 'Playwright', 'Testing Library', 'CI'],
    },
    {
      label: t('Despliegue', 'Deployment'),
      title: t('Despliegue y operación', 'Deployment and operations'),
      statement: t(
        'Preparo servicios en contenedores, compruebo su estado y configuro copias de seguridad para poder recuperar datos.',
        'I deploy containerized services, monitor their health and set up backups for data recovery.',
      ),
      tools: ['Docker', 'Docker Compose', 'Caddy', 'VPS'],
    },
  ];
}

export function getExperience(t: Translate) {
  return [
    {
      organization: 'Delta Nube',
      role: t('Cofundador y desarrollador full stack', 'Co-founder and Full-Stack Developer'),
      date: t('Marzo de 2026 – actualidad', 'March 2026 – present'),
      description: t(
        'Fundé Delta Nube con mi hermano. Diseño e implemento software para comercios y restaurantes, desde el modelo de datos hasta la instalación.',
        'I co-founded Delta Nube with my brother. I design and build software for retailers and restaurants, from designing the database to installing the software.',
      ),
      details: [
        t('DeltaNube POS con ventas sin conexión', 'Offline checkout in DeltaNube POS'),
        t('Pedidos y cobros en Delta Nube Gastronomía', 'Orders and payments in Delta Nube Gastronomía'),
        t(
          'Sitios web para restaurantes, tiendas y alojamientos',
          'Restaurant, retail and vacation rental websites',
        ),
      ],
    },
    {
      organization: 'PixelForge',
      role: t('Desarrollador web · Colaborador', 'Web Developer · Collaborator'),
      date: t('Marzo de 2026 – octubre de 2026', 'March 2026 – October 2026'),
      description: t(
        'Colaboré con el equipo en la definición de requisitos, desarrollé el frontend y ajusté cada entrega según los comentarios de los clientes.',
        'I helped the team define requirements, built frontend features and refined each release based on client feedback.',
      ),
      details: [
        t(
          'Catálogo de calzado con filtros y pedidos por WhatsApp',
          'Footwear catalog with filters and WhatsApp orders',
        ),
        t(
          'Invitación digital con confirmaciones y elección de menú',
          'Digital invitation with RSVPs and meal selection',
        ),
      ],
    },
  ];
}

export function getEducation(t: Translate) {
  return [
    {
      organization: 'Coderhouse',
      role: t('Diplomatura en Full Stack Web Developer', 'Full-Stack Web Development Program'),
      date: t('18 de diciembre de 2026', 'December 18, 2026'),
      duration: t('750 horas', '750 hours'),
      description: t(
        'Estudié JavaScript, React y Python. Cursé tres módulos de backend que abarcaron desarrollo, diseño y arquitectura. También estudié pruebas de software, metodologías ágiles, ciberseguridad e inteligencia artificial.',
        'Coursework included JavaScript, React, Python and three backend modules covering development, design and architecture. I also studied software testing, agile methods, cybersecurity and AI.',
      ),
      credential: links.coderhouse,
    },
    {
      organization: t('Educación secundaria técnica', 'Technical secondary school'),
      role: t('Técnico mecánico', 'Mechanical Technician'),
      date: t('Título obtenido', 'Completed'),
      description: t(
        'Formación práctica en mecánica, medición y resolución de problemas técnicos.',
        'Hands-on training in mechanics, measurement and technical troubleshooting.',
      ),
    },
    {
      organization: 'Universidad Nacional de Cuyo',
      role: t('Estudios de Geología', 'Geology coursework'),
      date: t('Dos años cursados', 'Two years of study'),
      description: t(
        'La carrera me permitió practicar la observación y el análisis científico.',
        'My coursework focused on observation and scientific analysis.',
      ),
    },
  ];
}
