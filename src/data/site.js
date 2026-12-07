// Datos fijos del sitio. El contenido editable (perfil, proyectos, stack, blog) sigue viniendo de Sanity.

export const YEARS = 9

export const CONTACT = {
  email: 'sebastian.henao1014@outlook.com',
  whatsappNumber: '+57 302 426 4291',
  whatsapp: (text = 'Hola Sebastián, vi tu portafolio y quiero conversar sobre un proyecto.') =>
    `https://wa.me/573024264291?text=${encodeURIComponent(text)}`,
  linkedin: 'https://www.linkedin.com/in/sebastian-henao-cardona-90825217a/',
  github: 'https://github.com/seheca10',
  location: 'Manizales, Colombia',
  timezone: 'America/Bogota',
}

export const SERVICES = [
  {
    title: 'Software a medida',
    lead: 'Para equipos que operan con papel, Excel y WhatsApp.',
    body: 'Digitalizo procesos operativos como inventarios, visitas en campo, PQRS, agendamiento y aprobaciones en plataformas web con roles, trazabilidad, PDFs automáticos y firma electrónica.',
    tags: ['Laravel', 'Livewire', 'MySQL'],
    message: 'Hola Sebastián, quiero digitalizar un proceso de mi empresa.',
  },
  {
    title: 'Integraciones y APIs',
    lead: 'Para empresas que escriben los mismos datos en tres sistemas.',
    body: 'Conecto tienda, app y CRM con Odoo ERP, pasarelas de pago y servicios externos. La información fluye sola, sin doble digitación.',
    tags: ['Odoo', 'REST', 'Webhooks'],
    message: 'Hola Sebastián, necesito integrar mis sistemas.',
  },
  {
    title: 'Apps móviles y e-commerce',
    lead: 'Para vender y operar desde el celular.',
    body: 'Apps en React Native y tiendas con precios por mayor y detalle, catálogo administrable y despachos, conectadas a un backend sólido en la nube.',
    tags: ['React Native', 'Expo', 'AWS'],
    message: 'Hola Sebastián, quiero una app móvil o tienda en línea.',
  },
  {
    title: 'Automatización con IA',
    lead: 'Para dejar de responder lo mismo cien veces al día.',
    body: 'Asistentes que atienden por WhatsApp, agendan citas, consultan tu inventario o extraen datos de documentos, integrados con los sistemas que ya usas.',
    tags: ['Agentes', 'RAG', 'WhatsApp'],
    message: 'Hola Sebastián, me interesa automatizar procesos con IA.',
  },
  {
    title: 'Sitios de alto rendimiento',
    lead: 'Para marcas que necesitan una web rápida que su equipo pueda editar.',
    body: 'Sitios en Astro con CMS (Sanity o WordPress), SEO técnico y Core Web Vitals en verde.',
    tags: ['Astro', 'Sanity', 'WordPress'],
    message: 'Hola Sebastián, necesito un sitio web rápido y administrable.',
  },
]

export const PROCESS = [
  { step: 'Diagnóstico', body: 'Entiendo cómo funciona hoy tu operación, dónde se pierde tiempo y qué vale la pena automatizar primero.' },
  { step: 'Arquitectura', body: 'Diseño la solución, el alcance y el plan de entregas. Sabes qué recibes, cuándo y cuánto cuesta.' },
  { step: 'Construcción', body: 'Entregas cortas que puedes probar, con pruebas automatizadas y código documentado.' },
  { step: 'Acompañamiento', body: 'Puesta en producción, capacitación a tu equipo y soporte mientras el sistema crece.' },
]

export const SECTORS = [
  'Inmobiliario',
  'Logística y ventas en campo',
  'E-commerce',
  'Belleza y bienestar',
  'Eventos y ticketing',
  'Educación',
  'Importación y distribución',
]

// Ilustraciones propias (docs/imagenes/generar.mjs) que reemplazan las imágenes de Sanity
export const ARTE = {
  'sistema-de-inventarios-de-propiedades': '/img/caso-inventarios.svg',
  'sistema-de-seguimiento-para-vendedores-en-terreno': '/img/caso-terreno.svg',
  'app-movil-e-commerce': '/img/caso-ecommerce.svg',
  'de-procesos-manuales-a-plataformas-escalables-como-la-arquitectura-de-software-reduce-costos-operativos': '/img/blog-procesos.svg',
}
export const arteDe = (slug) => ARTE[typeof slug === 'object' ? slug?.current : slug] ?? null
