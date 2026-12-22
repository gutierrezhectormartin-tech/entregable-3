# Series Anime – Entregable 3

Frontend en **React 19 + TypeScript + Vite** para la API de series de anime del **Entregable 2**
(Express + Prisma + PostgreSQL). Sigue la misma estructura que el proyecto de clase (`app-react`, tag `paso-30`),
pero con **series** en vez de películas y con el **CRUD completo**: listar, ver, crear, editar y eliminar.

- Cualquiera puede ver el catálogo y el detalle de cada serie.
- Para **crear, editar o eliminar** hay que iniciar sesión: el JWT viaja en el header `Authorization`.
- Si el token vence (dura 1 hora), la app cierra la sesión y manda al login, que después vuelve a la página pedida.

## Requisitos: la API del Entregable 2 corriendo

En la carpeta del Entregable 2 (con Docker Desktop abierto):

```bash
npm run db:up    # Postgres en 127.0.0.1:5433
npm run dev      # API en http://localhost:3000
```

La API solo acepta pedidos desde `http://localhost:5173` (`CORS_ORIGEN` en su `.env`),
así que este frontend tiene que correr en ese puerto.

Usuario de ejemplo de la API: `usuario@anime.com` / `anime1234`.

## Arrancar el frontend

```bash
npm install
cp .env.example .env   # en PowerShell: Copy-Item .env.example .env
npm run dev            # http://localhost:5173
npm run build          # revisa los tipos con tsc y genera dist/
npm run lint           # oxlint
```

`.env`:

```
VITE_API_URL=http://localhost:3000/api
```

## CRUD de series

| Operación | Página | Ruta | Pedido a la API | Sesión |
|---|---|---|---|---|
| Listar | `Inicio` | `/` | `GET /api/series?limite=50&genero=...` | |
| Ver | `DetalleSerie` | `/series/:id` | `GET /api/series/:id` | |
| Crear | `NuevaSerie` | `/series/nueva` | `POST /api/series` → 201 | ✅ |
| Editar | `EditarSerie` | `/series/:id/editar` | `PUT /api/series/:id` | ✅ |
| Eliminar | botón en `DetalleSerie` | `/series/:id` | `DELETE /api/series/:id` → 204 | ✅ |

Además: registro (`POST /api/auth/register`), login (`POST /api/auth/login`), favoritas, búsqueda por título,
filtro por género (lo resuelve la API) y vista grid o lista.

Las favoritas se guardan en `localStorage` (siguen ahí al recargar) y, al eliminar una serie, sale de la lista.

Si la API está apagada, cada pantalla muestra "No se pudo conectar con la API" en vez de quedarse en blanco,
y los listados tienen un botón **Reintentar**.

Los formularios usan **React Hook Form + Zod**, con el mismo esquema que valida la API
(`src/esquemas/serie.esquema.ts`). Si la API igual responde un error, el mensaje general aparece abajo
del formulario y cada error de campo (`detalles.fieldErrors`) aparece debajo de su campo.

El estudio se elige en un `<select>` cargado con `GET /api/estudios` (no hace falta saber el id).

## Estructura

```text
src/
  main.tsx                   BrowserRouter + AuthProvider + App
  App.tsx                    rutas y favoritas
  auth/
    sesion.ts                tipo Sesion, reducer (LOGIN, LOGOUT), AuthContext y useAuth()
    AuthProvider.tsx         useReducer + localStorage
    RutaProtegida.tsx        sin sesión → /login (y después vuelve a la página pedida)
  hooks/
    useFetch.ts              GET con estado de carga, error, AbortController y reintentar
    usePedidoConToken.ts     POST, PUT y DELETE con el JWT; si la API responde 401 cierra la sesión
  esquemas/                  esquemas de Zod copiados de la API (series y auth)
  tipos/api.ts               lo que devuelve la API (Serie, Estudio, Pagina, ErrorApi) y API_URL
  componentes/
    Layout, Header, Footer, Seccion, Etiqueta, BotonFavorito
    Card, ListaSeries        catálogo
    FormularioSerie          un solo formulario para crear y para editar
  paginas/
    Inicio, DetalleSerie, NuevaSerie, EditarSerie, Favoritos,
    Login, Registro, AcercaDe, NoEncontrada
```

## Componentes

```text
main.tsx
└── BrowserRouter
    └── AuthProvider                   sesión: useReducer + localStorage
        └── App                        rutas y favoritas
            └── Layout                 Header + <Outlet /> + Footer
                ├── Inicio             /                     catálogo, búsqueda, género y vista
                ├── RutaProtegida
                │   ├── NuevaSerie     /series/nueva         FormularioSerie + POST
                │   └── EditarSerie    /series/:id/editar    FormularioSerie + PUT
                ├── DetalleSerie       /series/:id           detalle, Editar y Eliminar (DELETE)
                ├── Favoritos          /favoritos
                ├── AcercaDe           /acerca
                ├── Registro           /registro
                ├── Login              /login
                └── NoEncontrada       *
```
