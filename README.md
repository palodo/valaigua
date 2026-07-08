# Valaigua Essence

Sitio web corporativo de **Valaigua Essence**, especialistas en soluciones de tratamiento y purificación de agua ecológica. La web presenta la gama de productos, sus ventajas y un formulario para solicitar una demostración gratuita.

> Limpieza y purificación con agua y ozono: sin químicos, sin residuos.

## Tabla de contenidos

- [Características](#características)
- [Tecnologías](#tecnologías)
- [Requisitos previos](#requisitos-previos)
- [Instalación y desarrollo](#instalación-y-desarrollo)
- [Scripts disponibles](#scripts-disponibles)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Despliegue](#despliegue)

## Características

- **Landing page** de una sola página con secciones de héroe, productos, ventajas, sobre nosotros y contacto/demo.
- **Catálogo de productos**: purificadores, sistemas de ozono, fuentes de agua, descalcificadores, desincrustadores (Hidrocal) y enfriadores.
- **Páginas legales**: aviso legal, política de privacidad, política de cookies y política de empresa.
- **SPA** con enrutado en cliente mediante React Router.
- **Diseño responsive** y accesible con componentes de shadcn-ui y Tailwind CSS.
- **SEO básico** con metadatos Open Graph y Twitter Cards, y `robots.txt`.

## Tecnologías

- [Vite](https://vitejs.dev/) — bundler y servidor de desarrollo.
- [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/).
- [React Router](https://reactrouter.com/) — enrutado.
- [Tailwind CSS](https://tailwindcss.com/) + [shadcn-ui](https://ui.shadcn.com/) — estilos y componentes.
- [TanStack Query](https://tanstack.com/query) — gestión de estado asíncrono.
- [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/) — formularios y validación.

## Requisitos previos

- [Node.js](https://nodejs.org/) 18 o superior (recomendado instalarlo con [nvm](https://github.com/nvm-sh/nvm#installing-and-updating)).
- Un gestor de paquetes: `npm` (incluido con Node) o [`bun`](https://bun.sh/).

## Instalación y desarrollo

```sh
# 1. Clona el repositorio.
git clone <URL_DEL_REPOSITORIO>

# 2. Entra en el directorio del proyecto.
cd valaigua

# 3. Instala las dependencias.
npm install        # o: bun install

# 4. Arranca el servidor de desarrollo (http://localhost:8080).
npm run dev        # o: bun run dev
```

El servidor de desarrollo se sirve en el puerto **8080** con recarga automática.

## Scripts disponibles

| Script            | Descripción                                        |
| ----------------- | -------------------------------------------------- |
| `npm run dev`     | Arranca el servidor de desarrollo con HMR.         |
| `npm run build`   | Genera la build de producción en `dist/`.          |
| `npm run preview` | Sirve localmente la build de producción generada.  |
| `npm run lint`    | Ejecuta ESLint sobre el proyecto.                  |

## Estructura del proyecto

```
.
├── public/              # Recursos estáticos (favicon, robots.txt, _redirects)
├── src/
│   ├── assets/          # Imágenes de productos y del sitio
│   ├── components/      # Componentes de la interfaz
│   │   └── ui/          # Componentes base de shadcn-ui
│   ├── hooks/           # Hooks reutilizables
│   ├── lib/             # Utilidades
│   ├── pages/           # Páginas y rutas (Index, páginas legales, 404)
│   ├── App.tsx          # Configuración de rutas y providers
│   └── main.tsx         # Punto de entrada
├── index.html           # Plantilla HTML y metadatos
├── tailwind.config.ts   # Configuración de Tailwind
└── vite.config.ts       # Configuración de Vite
```

## Despliegue

El proyecto genera una web estática. Basta con publicar el contenido de `dist/` en cualquier hosting estático (Netlify, Vercel, Cloudflare Pages, etc.):

```sh
npm run build
```

El archivo `public/_redirects` incluye la regla necesaria para que el enrutado SPA funcione en hostings como Netlify (todas las rutas se redirigen a `index.html`).
