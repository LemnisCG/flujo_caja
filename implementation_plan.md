# Setup del Stack: Backend (Node.js + TypeORM + TS) + Frontend (Next.js + TS)

## Contexto

El proyecto `flujo_caja` tiene dos carpetas vacías (`backend/` y `frontend/`). Necesitamos:
1. **Instalar y configurar** las dependencias de cada lado
2. **Establecer la arquitectura y estructura de carpetas** para que puedas construir el proyecto sobre bases sólidas

---

## Parte 1: Instalación y Configuración

### Backend (`backend/`)

#### Dependencias a instalar

| Categoría | Paquetes | Propósito |
|:---|:---|:---|
| **Runtime** | `typescript`, `ts-node`, `tsx` | Compilación y ejecución TS |
| **ORM** | `typeorm`, `reflect-metadata`, `pg` | TypeORM + driver PostgreSQL |
| **HTTP** | `http` (nativo Node.js) | Servidor HTTP puro (sin framework) |
| **Config** | `dotenv` | Variables de entorno |
| **Dev** | `@types/node`, `nodemon` | Tipos y auto-reload |

#### Archivos de configuración

- `tsconfig.json` — TypeScript estricto, target ES2022, decorators habilitados
- `.env` — Variables de entorno (DB_HOST, DB_PORT, DB_USER, DB_PASS, DB_NAME)
- `package.json` — Scripts: `dev`, `build`, `start`, `migration:generate`, `migration:run`
- `nodemon.json` — Watch de archivos `.ts`

---

### Frontend (`frontend/`)

Se creará con `npx create-next-app@latest` con las siguientes opciones:
- ✅ TypeScript
- ✅ ESLint
- ✅ App Router
- ✅ `src/` directory
- ❌ Tailwind (no lo pediste)
- ❌ Turbopack (estabilidad)

---

## Parte 2: Arquitectura y Guía de Ingeniería

### 🏗️ Patrón recomendado: **Feature-Based Architecture** (Organización por dominio)

En lugar de agrupar por tipo de archivo (todos los controllers juntos, todos los services juntos), agrupas por **feature/dominio de negocio**. Cada módulo contiene todo lo que necesita.

> [!IMPORTANT]
> **¿Por qué Feature-Based y no Layered?**
> - En proyectos medianos/grandes, la organización por capas (layered) genera navegación caótica — modificar una feature te obliga a saltar entre 5+ carpetas.
> - Feature-Based mantiene todo lo relacionado junto: cuando tocas "flujo de caja", solo navegas dentro de `src/modules/cash-flow/`.

### Backend — Estructura de Carpetas

```text
backend/
├── src/
│   ├── modules/                    # 🎯 Módulos por dominio de negocio
│   │   ├── cash-flow/              # Ejemplo: módulo de flujo de caja
│   │   │   ├── entities/           #   Entidades TypeORM (tablas)
│   │   │   │   └── cash-flow.entity.ts
│   │   │   ├── repositories/       #   Acceso a datos (abstracción sobre TypeORM)
│   │   │   │   └── cash-flow.repository.ts
│   │   │   ├── services/           #   Lógica de negocio pura
│   │   │   │   └── cash-flow.service.ts
│   │   │   ├── controllers/        #   Manejo de HTTP req/res
│   │   │   │   └── cash-flow.controller.ts
│   │   │   ├── dto/                #   Data Transfer Objects (validación)
│   │   │   │   ├── create-cash-flow.dto.ts
│   │   │   │   └── update-cash-flow.dto.ts
│   │   │   └── cash-flow.routes.ts #   Rutas del módulo
│   │   └── users/                  # Otro módulo de ejemplo
│   │       ├── entities/
│   │       ├── repositories/
│   │       ├── services/
│   │       ├── controllers/
│   │       ├── dto/
│   │       └── users.routes.ts
│   │
│   ├── common/                     # 🔧 Código compartido
│   │   ├── middlewares/            #   Middleware global (auth, logging, cors)
│   │   ├── utils/                  #   Funciones helper reutilizables
│   │   ├── errors/                 #   Clases de error personalizadas
│   │   └── types/                  #   Tipos TypeScript globales
│   │
│   ├── config/                     # ⚙️ Configuración
│   │   ├── env.ts                  #   Parseo y validación de env vars
│   │   └── constants.ts            #   Constantes de la app
│   │
│   ├── database/                   # 🗄️ Base de datos
│   │   ├── data-source.ts          #   Configuración de TypeORM DataSource
│   │   ├── migrations/             #   Migraciones auto-generadas
│   │   └── seeds/                  #   Datos iniciales (opcional)
│   │
│   ├── router.ts                   # Enrutador central (agrega todas las rutas)
│   ├── app.ts                      # Instancia del servidor HTTP
│   └── server.ts                   # Entry point (arranca el servidor)
│
├── .env                            # Variables de entorno (NO committear)
├── .env.example                    # Template de variables
├── nodemon.json
├── tsconfig.json
└── package.json
```

### Frontend — Estructura de Carpetas

```text
frontend/
├── public/                         # Assets estáticos
├── src/
│   ├── app/                        # 🚦 App Router (SOLO routing y layouts)
│   │   ├── layout.tsx              #   Layout raíz
│   │   ├── page.tsx                #   Página de inicio
│   │   ├── (auth)/                 #   Route group: páginas de auth
│   │   │   ├── login/page.tsx
│   │   │   └── register/page.tsx
│   │   ├── dashboard/              #   Ruta /dashboard
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   └── loading.tsx         #   Skeleton de carga
│   │   └── cash-flow/              #   Ruta /cash-flow
│   │       ├── page.tsx
│   │       └── [id]/page.tsx       #   Ruta dinámica
│   │
│   ├── features/                   # 🎯 Módulos por feature (lógica + UI)
│   │   ├── auth/
│   │   │   ├── components/         #   Componentes específicos de auth
│   │   │   ├── hooks/              #   Hooks específicos de auth
│   │   │   └── services/           #   Llamadas API de auth
│   │   └── cash-flow/
│   │       ├── components/
│   │       ├── hooks/
│   │       └── services/
│   │
│   ├── components/                 # 🧩 Componentes UI compartidos
│   │   ├── ui/                     #   Componentes base (Button, Input, Modal)
│   │   └── layout/                 #   Componentes de layout (Sidebar, Header)
│   │
│   ├── lib/                        # 📚 Inicialización de librerías
│   │   └── api.ts                  #   Cliente HTTP (fetch wrapper)
│   │
│   ├── hooks/                      # 🪝 Hooks globales reutilizables
│   ├── utils/                      # 🔧 Funciones helper
│   └── types/                      # 📝 Tipos TypeScript globales
│
├── .env.local                      # Variables de entorno
├── next.config.ts
├── tsconfig.json
└── package.json
```

---

### 🎨 Estrategia de Renderizado (CSR vs SSR vs SSG)

> [!IMPORTANT]
> **Para una app de Flujo de Caja (dashboard financiero), la recomendación es un enfoque híbrido:**

| Página | Estrategia | Razón |
|:---|:---|:---|
| **Login/Register** | SSR | Necesita validar cookies/sesión en el servidor |
| **Dashboard** | SSR + CSR | El layout se renderiza en servidor; los datos en tiempo real se cargan en cliente |
| **Formularios de entrada** | CSR (`'use client'`) | Alta interactividad (inputs, validación, estados) |
| **Reportes estáticos** | SSG/ISR | Contenido que no cambia frecuentemente |
| **Tablas de transacciones** | CSR | Paginación, filtros, sorting — todo interactivo |

**Regla general en App Router:**
1. Todo componente es **Server Component** por defecto (se ejecuta en el servidor)
2. Solo agregas `'use client'` en el componente más "hoja" posible que necesite interactividad
3. Los Server Components NO pueden usar `useState`, `useEffect`, ni event handlers

---

### 🧱 Patrones Clave a Estudiar

#### 1. Repository Pattern (Backend)
```typescript
// El servicio NO conoce TypeORM directamente
// Solo habla con la interfaz del repositorio
interface ICashFlowRepository {
  findAll(): Promise<CashFlow[]>;
  findById(id: string): Promise<CashFlow | null>;
  create(data: CreateCashFlowDto): Promise<CashFlow>;
}
```
**Beneficio:** Puedes cambiar de TypeORM a otra cosa sin tocar la lógica de negocio.

#### 2. Thin Controllers (Backend)
```typescript
// ❌ MAL: Lógica de negocio en el controller
handleRequest(req, res) {
  const items = await dataSource.getRepository(CashFlow).find();
  const total = items.reduce((sum, i) => sum + i.amount, 0);
  res.json({ items, total });
}

// ✅ BIEN: Controller delega al service
handleRequest(req, res) {
  const result = await cashFlowService.getSummary();
  res.json(result);
}
```

#### 3. Server Components vs Client Components (Frontend)
```typescript
// ✅ Server Component (default) — fetch directo, sin 'use client'
async function DashboardPage() {
  const data = await fetch('http://localhost:3001/api/cash-flow');
  return <CashFlowTable data={data} />;
}

// ✅ Client Component — solo donde hay interactividad
'use client';
function CashFlowForm() {
  const [amount, setAmount] = useState(0);
  // ...formulario interactivo
}
```

#### 4. Inversión de Dependencias
```text
Controller → Service → Repository (interfaz) → TypeORM (implementación)
     ↓            ↓              ↓
  HTTP layer   Business      Data access
               logic         (abstracted)
```
Las dependencias siempre apuntan hacia adentro. El core de negocio no conoce HTTP ni la DB directamente.

---

### 📋 Temas que te recomiendo estudiar

| Tema | Prioridad | Recurso |
|:---|:---|:---|
| TypeORM Entities & Relations | 🔴 Alta | [typeorm.io/entities](https://typeorm.io/entities) |
| TypeORM Migrations | 🔴 Alta | [typeorm.io/migrations](https://typeorm.io/migrations) |
| Repository Pattern en TS | 🟡 Media | Buscar "Repository Pattern TypeScript" |
| Next.js App Router (Server Components) | 🔴 Alta | [nextjs.org/docs/app](https://nextjs.org/docs/app) |
| Node.js HTTP nativo | 🔴 Alta | [nodejs.org/api/http](https://nodejs.org/api/http.html) |
| Clean Architecture | 🟡 Media | Robert C. Martin — adaptado a Node.js |
| Zod (validación de schemas) | 🟢 Opcional | [zod.dev](https://zod.dev) |

---

## Proposed Changes

### Backend Setup

#### [NEW] `backend/package.json`
Inicialización con `npm init -y` y configuración de scripts.

#### [NEW] `backend/tsconfig.json`
TypeScript estricto con soporte para decorators (requerido por TypeORM).

#### [NEW] `backend/.env` y `backend/.env.example`
Variables de entorno para conexión a PostgreSQL.

#### [NEW] `backend/nodemon.json`
Configuración para hot-reload en desarrollo.

#### [NEW] `backend/src/database/data-source.ts`
Configuración del DataSource de TypeORM.

#### [NEW] `backend/src/server.ts`
Entry point del servidor.

#### [NEW] `backend/src/app.ts`
Instancia del servidor HTTP nativo.

#### [NEW] `backend/src/router.ts`
Enrutador central.

### Frontend Setup

#### [NEW] `frontend/` (via create-next-app)
Proyecto Next.js generado con TypeScript, App Router, y directorio `src/`.

---

## Verification Plan

### Automated Tests
```bash
# Backend: compilación exitosa
cd backend && npx tsc --noEmit

# Frontend: build exitoso
cd frontend && npm run build
```

### Manual Verification
- Backend arranca sin errores con `npm run dev`
- Frontend arranca sin errores con `npm run dev`
- Estructura de carpetas coincide con lo documentado
