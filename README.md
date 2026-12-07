# Portafolio: Sebastian Henao Cardona

Sitio personal y blog técnico, en vivo en **[sebastian-henao-cardona.netlify.app](https://sebastian-henao-cardona.netlify.app)**.

Sitio estático construido con **Astro** y **Tailwind CSS**. Todo el contenido (perfil, experiencia, habilidades, proyectos, artículos y testimonios) se administra desde **Sanity CMS**, así que se actualiza sin tocar código.

## Stack

| Capa | Tecnología |
|---|---|
| Framework | Astro 7 (SSG) |
| Estilos | Tailwind CSS 4 con tokens en `@theme`: estilo editorial (papel, tinta y naranja señal) |
| Tipografía | Fraunces (sin cursivas) (titulares), Inter (texto) y JetBrains Mono (etiquetas) |
| CMS | Sanity (consultas GROQ, Portable Text para el blog) |
| Imágenes | Sanity Image CDN con formato automático (`@sanity/image-url`) |
| Hosting | Netlify, con reconstrucción en cada *push* |

## Características

- **Generación estática** de la página principal, el blog y cada artículo (`getStaticPaths`), con tiempos de carga mínimos.
- **Contenido 100 % administrable** desde Sanity Studio.
- **Renderizado de Portable Text** con estilos propios para títulos, listas y citas.
- **SEO**: `title` y `description` por página, Open Graph para compartir en LinkedIn y WhatsApp, URL canónica y `lang="es"`.
- **Navegación responsive**: barra superior fija en escritorio y menú desplegable en móvil (sin JavaScript).
- Secciones: Hero · Sectores · Servicios · Proceso · Trabajo · Stack · Escritos · Contacto.
- Detalles: reloj en vivo con la hora de Colombia, aparición al hacer scroll, cinta animada y respeto a `prefers-reduced-motion`.
- Ilustraciones propias en `public/img/`, generadas con `node docs/imagenes/generar.mjs`; reemplazan las imágenes de Sanity según el slug (`ARTE` en `src/data/site.js`).
- Datos fijos (contacto, servicios, proceso) en `src/data/site.js`; el resto viene de Sanity.

## Estructura

```
src/
├── components/
│   ├── home/        # Hero, Marquee, Services, Process, Projects, Stack, LatestPosts, Contact
│   ├── blog/        # PostRow
│   └── layouts/     # Navbar, Footer
├── layouts/Layout.astro   # <head> con SEO y Open Graph
├── pages/
│   ├── index.astro
│   └── blog/        # índice y [slug] generado desde Sanity
└── utils/           # cliente de Sanity y constructor de URLs de imagen
```

## Desarrollo local

```bash
npm install
```

Crea un archivo `.env`:

```env
PUBLIC_SANITY_PROJECT_ID=tu_project_id
PUBLIC_SANITY_DATASET=production
```

```bash
npm run dev      # http://localhost:4321
npm run build    # genera /dist
```

## Contacto

¿Buscas a alguien que convierta procesos manuales en software? [Escríbeme por WhatsApp](https://wa.me/573024264291) o visita [mi LinkedIn](https://www.linkedin.com/in/sebastian-henao-cardona-90825217a/).
