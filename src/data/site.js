// Datos fijos del sitio. Perfil, proyectos, stack y blog vienen de Sanity.

export const YEARS = 9

export const CONTACT = {
  email: 'sebastian.henao1014@outlook.com',
  whatsappNumber: '+57 302 426 4291',
  whatsapp: (text = 'Hola Sebastián, vi tu portafolio y quiero contarte sobre un proceso de mi empresa.') =>
    `https://wa.me/573024264291?text=${encodeURIComponent(text)}`,
  linkedin: 'https://www.linkedin.com/in/sebastian-henao-cardona-90825217a/',
  github: 'https://github.com/seheca10',
}

// «Si hoy…» → «Te construyo…»
export const SERVICES = [
  {
    today: 'Llevas inventarios, visitas o solicitudes en papel, Excel o grupos de WhatsApp.',
    build: 'Una plataforma web donde cada registro tiene responsable, fotos, historial y un PDF firmado al final.',
    message: 'Hola Sebastián, quiero sacar del papel un proceso de mi empresa.',
  },
  {
    today: 'Escribes el mismo pedido en la tienda, en el ERP y en la factura.',
    build: 'La conexión entre tu tienda o app y Odoo, para que el pedido se registre una sola vez.',
    message: 'Hola Sebastián, necesito conectar mi tienda o app con mi ERP.',
  },
  {
    today: 'Tus vendedores o clientes necesitan hacer pedidos desde el celular.',
    build: 'Una app para Android e iOS conectada a tu inventario, con precios al por mayor y al detal.',
    message: 'Hola Sebastián, quiero una app móvil para mis clientes o vendedores.',
  },
  {
    today: 'Respondes por WhatsApp las mismas preguntas todo el día.',
    build: 'Un asistente con IA que contesta con la información de tu negocio, agenda citas y te pasa los casos difíciles.',
    message: 'Hola Sebastián, quiero un asistente con IA para mi negocio.',
  },
  {
    today: 'Tu página web es lenta o tienes que pagarle a alguien por cada cambio.',
    build: 'Un sitio rápido que tu equipo edita sin programador y que Google puede leer bien.',
    message: 'Hola Sebastián, necesito un sitio web nuevo.',
  },
]

export const PROCESS = [
  {
    step: 'Me cuentas cómo trabajan hoy',
    body: 'Reviso el proceso tal como es, con sus formatos y sus atajos. Muchas veces la mitad del problema se resuelve sin escribir código.',
  },
  {
    step: 'Te propongo qué construir primero',
    body: 'Un alcance por escrito, con fechas y precio. Empezamos por lo que más tiempo te quita.',
  },
  {
    step: 'Entrego por partes',
    body: 'Cada dos semanas tienes algo funcionando que puedes probar con tu equipo.',
  },
  {
    step: 'Lo pongo a andar contigo',
    body: 'Capacito a tu equipo, migro los datos que tengas y sigo pendiente mientras se acostumbran.',
  },
]

// Arte propio por caso (serie «Registro continuo», ver public/casos/FILOSOFIA.md)
export const CASE_ART = {
  'sistema-de-inventarios-de-propiedades': '/casos/inventarios.svg',
  'sistema-de-seguimiento-para-vendedores-en-terreno': '/casos/terreno.svg',
  'app-movil-e-commerce': '/casos/ecommerce.svg',
}

// Lo que cambió para el cliente, en palabras simples (por slug de Sanity)
export const CASE_NOTES = {
  'sistema-de-inventarios-de-propiedades': [
    'El acta se llena en el apartamento, desde el celular, con fotos de cada espacio.',
    'Arrendatario y propietario firman en la pantalla y el PDF llega a su correo.',
    'Si algo está dañado, se abre una solicitud de reparación con cotización y seguimiento.',
  ],
  'sistema-de-seguimiento-para-vendedores-en-terreno': [
    'Cada visita queda registrada con la ubicación real del vendedor.',
    'El sistema compara esa ubicación con la dirección del cliente.',
    'El gerente ve cuántas visitas terminan en venta, por vendedor y por zona.',
  ],
  'app-movil-e-commerce': [
    'Clientes al detal y mayoristas compran en la misma app, cada uno con su precio.',
    'Los pedidos se despachan dentro de Santiago de Chile.',
    'El catálogo se administra desde un panel web.',
  ],
}
