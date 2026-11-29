# frontend-marketplace

Frontend del Mini Marketplace (Lab 15 - DAWA) hecho con Next.js 16, TypeScript y Tailwind CSS 4.

## Ejecutar

```bash
cp .env.example .env.local   # URL de la API
npm install
npm run dev                  # http://localhost:3000
```

El backend (`../backend-marketplace`) debe estar corriendo en `http://localhost:3001`.

## Páginas

| Ruta | Descripción |
|---|---|
| `/` | Catálogo de productos (Server Component, datos sin caché) |
| `/products/[id]` | Ficha de un producto, con 404 propio si no existe |
| `/admin` | CRUD de productos (Client Component) |

## Notas sobre Next.js 16

El proyecto viene con `cacheComponents` activado, por eso difiere un poco del código del enunciado:

- Las lecturas sin caché (`fetch` con `no-store`, `params`, `usePathname`) van dentro de `<Suspense>` con un esqueleto de carga.
- El año del footer se calcula en una función con `'use cache'`; un `new Date()` directo rompe el prerender.
- `params` es una `Promise` y se tipa con `PageProps<'/products/[id]'>`.
