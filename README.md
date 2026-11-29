# Lab 15 · Mini Marketplace (Node.js + Next.js)

Desarrollo de Aplicaciones Web Avanzado — Conexión Backend-Frontend.
Aplicación fullstack para gestionar productos: API REST en Express + Sequelize sobre MySQL (Railway) y frontend en Next.js 16.

| | URL |
|---|---|
| Aplicación web (Vercel) | https://lab15-marketplace.vercel.app |
| API (Render) | https://lab15-backend-marketplace.onrender.com |
| Repositorio backend | https://github.com/JasonGomezzz/lab15-dawa/tree/main/backend-marketplace |
| Repositorio frontend | https://github.com/JasonGomezzz/lab15-dawa/tree/main/frontend-marketplace |

> La API usa el plan gratuito de Render: tras un rato sin uso se suspende y la primera petición puede tardar ~50 s.

## Estructura

```
lab15-dawa/
├── backend-marketplace/     API REST (Express 5, Sequelize 6, MySQL)
│   ├── src/config/          conexión a la BD y configuración JWT
│   ├── src/models/          Role, User, Category, Product y relaciones
│   ├── src/controllers/     auth, productos y categorías
│   ├── src/middlewares/     authenticate y authorize(rol)
│   ├── src/routes/          /api/auth, /api/products, /api/categories
│   ├── src/utils/           validaciones, respuestas y bootstrap de roles/admin
│   ├── database/seed.sql    categorías y productos de prueba
│   └── docs/                colección de Postman
├── frontend-marketplace/    Next.js 16 (App Router, TypeScript, Tailwind 4)
│   └── src/
│       ├── proxy.ts         control de acceso por rol (antes "middleware")
│       ├── app/(auth)/      login, registro y server actions de sesión
│       ├── app/admin/       CRUD de productos (solo ADMIN)
│       ├── app/products/    ficha de producto
│       ├── components/      Navbar, Footer, formularios, imagen de producto
│       └── lib/             sesión (cookie httpOnly), JWT y cliente de la API
└── render.yaml              blueprint de despliegue del backend
```

## Ejecutar en local

Requisitos: Node 18.18 o superior y una base MySQL (se usó Railway con su *TCP Proxy* público).

```bash
# Backend
cd backend-marketplace
cp .env.example .env        # completar datos de MySQL, JWT_SECRET y admin
npm install
npm run dev                 # http://localhost:3001 — crea tablas, roles y admin
mysql -h HOST -P PUERTO -u root -p railway < database/seed.sql

# Frontend (otra terminal)
cd frontend-marketplace
cp .env.example .env.local  # misma JWT_SECRET que el backend
npm install
npm run dev                 # http://localhost:3000
```

## API

| Método | Ruta | Acceso |
|---|---|---|
| POST | `/api/auth/register` | público (siempre crea CUSTOMER) |
| POST | `/api/auth/login` | público, devuelve JWT |
| GET | `/api/auth/me` | con sesión |
| GET | `/api/products?categoryId=` | CUSTOMER, ADMIN |
| GET | `/api/products/:id` | CUSTOMER, ADMIN |
| POST · PUT · DELETE | `/api/products[/:id]` | ADMIN |
| GET | `/api/categories` | CUSTOMER, ADMIN |

Respuestas con el formato `{ success, message, data }` y códigos 400, 401, 403, 404 y 409 según el caso.
La colección `backend-marketplace/docs/marketplace.postman_collection.json` incluye un *login* que guarda el token para las demás peticiones.

## TAREA

**1. Autenticación y seguridad**
- Tablas `roles` y `users`; contraseñas con bcrypt y política mínima (8+ caracteres, letras y números).
- El registro público solo crea clientes; el administrador se crea al arrancar desde `ADMIN_EMAIL` / `ADMIN_PASSWORD`.
- La API valida token y rol en cada ruta (`authenticate` + `authorize('ADMIN')`).
- Frontend con páginas de login y registro. El JWT se guarda en una cookie **httpOnly** y `proxy.ts` aplica la matriz:

| Rol | Páginas |
|---|---|
| Sin sesión | `/login`, `/register` |
| CUSTOMER | `/`, `/products/[id]` |
| ADMIN | `/`, `/products/[id]`, `/admin` |

**2. Ampliación de datos** — tabla `categories`; columnas `CategoryId` e `ImageUrl` en `products`; filtro por categoría en el catálogo y campos de categoría e imagen en el panel admin.

**3. Despliegue** — backend en Render (`render.yaml`), frontend en Vercel (raíz `frontend-marketplace`).

**4. CORS** — el backend solo acepta los orígenes de `CORS_ORIGINS` (dominio de Vercel y `localhost:3000`).

## Desviaciones respecto al enunciado

- **Next.js 16 trae `cacheComponents` activado.** Las lecturas sin caché (`fetch`, cookies, `params`, `usePathname`) van dentro de `<Suspense>`, y el año del footer se calcula con `'use cache'`, porque `new Date()` rompe el prerender.
- **`middleware.ts` → `proxy.ts`**: Next 16 renombró la convención.
- **El admin usa *server actions*** en lugar de `fetch` desde el navegador: así el token nunca sale de la cookie httpOnly.
- **`nodemon`** se agregó como dependencia de desarrollo (el `package.json` del enunciado no lo incluía) y `engines` pasó de `18.x` a `>=18.18`.
- **Precios**: el enunciado muestra `$` en la tabla del admin; se usa `S/` (formato `es-PE`).
- **Script SQL**: el documento no traía el script adjunto; se escribió `database/seed.sql` (idempotente, en UTF-8).
- **Imágenes** de Wikimedia Commons (licencias libres). Algunas son de un modelo cercano al producto, por ejemplo Sony WH-CH510 para el CH520.

## Conclusiones (borrador)

1. Separar backend y frontend obliga a definir un contrato claro (`{ success, message, data }`); con ese formato el frontend muestra directamente los mensajes de error del servidor.
2. Railway expone dos hosts: `mysql.railway.internal` solo funciona dentro de su red, y para conectarse desde otra máquina hay que activar el *TCP Proxy* público.
3. La seguridad no puede quedarse en ocultar botones: el proxy de Next protege las páginas, pero quien realmente decide es la API, que valida token y rol en cada petición.
4. Guardar el JWT en una cookie httpOnly y llamar a la API desde server actions evita exponer el token al JavaScript del navegador, a cambio de compartir `JWT_SECRET` entre ambos servicios.
5. Next.js 16 cambió varias convenciones (proxy, `cacheComponents`, `params` como `Promise`), así que el código de referencia del laboratorio no compila tal cual y hay que leer la documentación de la versión instalada.
