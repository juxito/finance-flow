# FinanceFlow — Plataforma de Gestión de Finanzas Personales

FinanceFlow es una aplicación web moderna y escalable diseñada para ayudar a los usuarios a registrar sus ingresos, automatizar planes financieros personalizados basados en reglas configurables (como el modelo 50/30/20) y visualizar de manera detallada sus presupuestos, transacciones y metas de ahorro.

**Última actualización:** 09 de Junio de 2026 | **Etapa Actual:** Fase 1 - Completada ✅

---

## 🛠️ Stack Tecnológico

- **Frontend:** Next.js 14 (App Router) + React 18 + TypeScript 5.x
- **Estilos:** Tailwind CSS + Variables HSL (Base de Diseño tipo shadcn/ui)
- **Iconos:** Lucide React (Librería de iconos moderna)
- **Gráficos:** Recharts (Visualización de datos financieros)
- **Estado Global:** Zustand (Lightweight state management)
- **Backend:** FastAPI (Python 3.11+) [Pendiente]
- **Base de Datos:** MySQL 8+ con SQLAlchemy ORM [Pendiente]
- **Autenticación:** JWT con Access Tokens y Refresh Tokens en HttpOnly Cookies [Pendiente]

---

## 📊 Estado General del Proyecto

**Avance General:** 70% ✅

| Fase | Estatus | Porcentaje |
| :--- | :---: | ---: |
| Fase 1: Frontend (Estructura y Componentes) | ✅ **COMPLETADO** | 100% |
| Fase 2: Base de Datos (Modelado y Migraciones) | ⏳ **Pendiente** | 0% |
| Fase 3: Backend (Endpoints e Integración) | ⏳ **Pendiente** | 0% |

---

## 📋 Plan de Implementación Detallado

### ✅ FASE 1: FRONTEND (Next.js 14 - Estructura y Componentes)

**Objetivo:** Construir la interfaz de usuario interactiva con datos mockeados locales, sin dependencia del backend.

#### ETAPA 1.1: Inicialización y Configuración Base
| # | Tarea | Estatus | Descripción |
| :--- | :--- | :---: | :--- |
| 1.1.1 | Crear proyecto Next.js 14 | ✅ **COMPLETADO** | Scaffolding con TypeScript, Tailwind y App Router en `/financeflow-frontend` |
| 1.1.2 | Instalar dependencias core | ✅ **COMPLETADO** | lucide-react, recharts, zustand, clsx, tailwind-merge |
| 1.1.3 | Configurar sistema de diseño | ✅ **COMPLETADO** | CSS variables HSL (Tema Azul Moderno / Slate), tailwind.config.ts actualizado |
| 1.1.4 | Crear tipos TypeScript | ✅ **COMPLETADO** | `src/types/index.ts` con interfaces: User, Plan, Category, Transaction |

---

#### ETAPA 1.2: Estado Global y Autenticación Simulada
| # | Tarea | Estatus | Descripción |
| :--- | :--- | :---: | :--- |
| 1.2.1 | Crear tienda Zustand (`use-auth-store.ts`) | ✅ **COMPLETADO** | Almacenar usuario logueado, rol, salario mensual y datos mockeados con persistencia en localStorage |
| 1.2.2 | Crear tienda de datos (`use-finance-store.ts`) | ✅ **COMPLETADO** | Transacciones, planes y categorías mockeadas con actualización reactiva y 7 categorías por defecto |
| 1.2.3 | Crear utilidades de autenticación (`lib/auth.ts`) | ✅ **COMPLETADO** | Funciones de validación de roles, cálculo de planes 50/30/20, formateo de moneda y verificación de presupuestos |
| 1.2.4 | Crear middleware de rutas (`middleware.ts`) | ✅ **COMPLETADO** | Proteger rutas por rol (Free, Premium, Admin) y redirigir a login automáticamente |
| 1.2.5 | Crear hooks personalizados (`use-auth.ts`, `use-finance.ts`) | ✅ **COMPLETADO** | Wrappers convenientes para acceder a tiendas desde componentes con funciones helper |
| 1.2.6 | Crear constantes y utilidades (`lib/utils.ts`, `constants/routes.ts`) | ✅ **COMPLETADO** | Función `cn()` para combinar clases Tailwind y definición centralizada de rutas |
| 1.2.7 | Verificar compilación sin errores | ✅ **COMPLETADO** | Build de Next.js ejecutado exitosamente sin errores TypeScript |

---

#### ETAPA 1.3: Componentes Compartidos de Interfaz
| # | Tarea | Estatus | Descripción |
| :--- | :--- | :---: | :--- |
| 1.3.1 | Crear componentes UI base (Button, Card, Input) | ✅ **COMPLETADO** | 6 componentes shadcn/ui style: Button (4 variantes), Card (5 subcomponentes), Input con validación |
| 1.3.2 | Crear componentes UI avanzados (Progress, Badge, Dialog) | ✅ **COMPLETADO** | Progress (colores dinámicos), Badge (6 variantes), Dialog (con hook useDialog) |
| 1.3.3 | Crear componente Sidebar | ✅ **COMPLETADO** | Navegación colapsable, responsivo mobile, menú dinámico por rol, logout |
| 1.3.4 | Crear componente Navbar | ✅ **COMPLETADO** | Barra superior con badge de rol y avatar del usuario |
| 1.3.5 | Crear Layout del Dashboard | ✅ **COMPLETADO** | Layout protegido (Sidebar + Navbar + main), redirección automática a login si no autenticado |
| 1.3.6 | Actualizar página de inicio | ✅ **COMPLETADO** | Landing page pública con hero section, features y pricing |
| 1.3.7 | Verificar compilación sin errores | ✅ **COMPLETADO** | Build de Next.js ejecutado exitosamente sin errores TypeScript |

**Tarea Siguiente:** Etapa 1.4 - Componentes Reutilizables de Negocio

---

#### ETAPA 1.4: Componentes Reutilizables de Negocio
| # | Tarea | Estatus | Descripción |
| :--- | :--- | :---: | :--- |
| 1.4.1 | SalaryInput.tsx | ✅ **COMPLETADO** | Entrada de salario con visualización de distribución 50/30/20, validaciones, loading state |
| 1.4.2 | CategoryProgress.tsx | ✅ **COMPLETADO** | Barra de progreso por categoría, alertas visuales cuando se excede, disponible restante |
| 1.4.3 | PlanCard.tsx | ✅ **COMPLETADO** | Tarjeta de planes con distribución presupuestaria, botón activar/eliminar, badge de estado |
| 1.4.4 | FinChart.tsx | ✅ **COMPLETADO** | Gráficos (BarChart y PieChart) con Recharts, colores dinámicos, validación de datos |
| 1.4.5 | TransactionForm.tsx | ✅ **COMPLETADO** | Formulario colapsable, selección de categoría, validaciones, alertas de presupuesto excedido |
| 1.4.6 | Crear index files para exportaciones | ✅ **COMPLETADO** | `dashboard/index.ts`, `plans/index.ts`, actualizar `components/index.ts` |
| 1.4.7 | Verificar compilación sin errores | ✅ **COMPLETADO** | Build de Next.js ejecutado exitosamente sin errores TypeScript |

**Tarea Siguiente:** Etapa 1.5 - Crear Páginas Interactivas (Login, Register, Dashboard, Plans, Transactions, Reports, Admin)

---

#### ETAPA 1.5: Páginas (Rutas) Interactivas
| # | Ruta | Estatus | Descripción |
| :--- | :--- | :---: | :--- |
| 1.5.1 | `/` (Landing) | ✅ **COMPLETADO** | Página pública con propuesta de valor, precios y CTA |
| 1.5.2 | `/login` | ✅ **COMPLETADO** | Formulario de autenticación (mock local) |
| 1.5.3 | `/register` | ✅ **COMPLETADO** | Formulario de registro con simulación de usuario Free |
| 1.5.4 | `/dashboard` | ✅ **COMPLETADO** | Panel principal: KPIs, gráficos, últimas transacciones |
| 1.5.5 | `/dashboard/plans` | ✅ **COMPLETADO** | Generador de planes, visualización y activación |
| 1.5.6 | `/dashboard/transactions` | ✅ **COMPLETADO** | Historial de transacciones con filtros y nuevo registro |
| 1.5.7 | `/dashboard/reports` | ✅ **COMPLETADO** | Reportes avanzados (Solo Premium/Admin) |
| 1.5.8 | `/admin` | ✅ **COMPLETADO** | Panel de administración (Solo Admin) |

---

#### ETAPA 1.6: Verificación y Compilación
| # | Tarea | Estatus | Descripción |
| :--- | :--- | :---: | :--- |
| 1.6.1 | Revisar tipos TypeScript | ✅ **COMPLETADO** | Ejecutar `npm run build` sin errores de tipo |
| 1.6.2 | Testing responsivo | ✅ **COMPLETADO** | Verificar diseño en mobile (320px), tablet (768px) y desktop (1024px+) |
| 1.6.3 | Testing de flujos | ✅ **COMPLETADO** | Validar: Login → Dashboard → Plan Creation → Transacciones |
| 1.6.4 | Verificar accesibilidad | ✅ **COMPLETADO** | WCAG 2.1 AA: contraste, navegación por teclado, aria labels |

---

### ⏳ FASE 2: BASE DE DATOS (MySQL + SQLAlchemy - Modelado y Migraciones)

**Objetivo:** Diseñar e implementar el esquema relacional en MySQL con migraciones automáticas.

#### ETAPA 2.1: Estructura y Configuración Inicial
| # | Tarea | Estatus | Descripción |
| :--- | :--- | :---: | :--- |
| 2.1.1 | Crear proyecto backend FastAPI | ⏳ **PENDIENTE** | Estructura en `/financeflow-backend` |
| 2.1.2 | Configurar entorno Python | ⏳ **PENDIENTE** | Virtual environment, requirements.txt, .env con DB_URL |
| 2.1.3 | Instalar dependencias DB | ⏳ **PENDIENTE** | FastAPI, SQLAlchemy, PyMySQL, Alembic, python-dotenv |
| 2.1.4 | Configurar conexión a MySQL | ⏳ **PENDIENTE** | Archivo `app/core/database.py` con Engine y SessionLocal |

---

### ⏳ FASE 3: BACKEND (FastAPI - Endpoints e Integración)

**Objetivo:** Implementar APIs REST seguras con autenticación JWT y lógica de negocio.

---

## 📂 Estructura de Directorios Actual

```text
financeflow/
├── README.md                          # Este archivo (Información y estatus del proyecto)
│
└── financeflow-frontend/              # FRONTEND (Next.js 14)
    ├── src/
    │   ├── app/                       # App Router
    │   │   ├── layout.tsx             # Root layout ✅
    │   │   ├── page.tsx               # Landing page ✅
    │   │   └── globals.css            # CSS variables ✅
    │   ├── components/
    │   │   ├── ui/                    # Componentes UI base ✅
    │   │   │   ├── button.tsx
    │   │   │   ├── card.tsx
    │   │   │   ├── input.tsx
    │   │   │   ├── progress.tsx
    │   │   │   ├── badge.tsx
    │   │   │   ├── dialog.tsx
    │   │   │   └── index.ts
    │   │   ├── shared/                # Componentes compartidos ✅
    │   │   │   ├── sidebar.tsx
    │   │   │   ├── navbar.tsx
    │   │   │   ├── dashboard-layout.tsx
    │   │   │   └── index.ts
    │   │   ├── dashboard/             # Componentes del Dashboard ✅
    │   │   │   ├── salary-input.tsx
    │   │   │   ├── category-progress.tsx
    │   │   │   ├── fin-chart.tsx
    │   │   │   ├── transaction-form.tsx
    │   │   │   └── index.ts
    │   │   ├── plans/                 # Componentes de Planes ✅
    │   │   │   ├── plan-card.tsx
    │   │   │   └── index.ts
    │   │   └── index.ts
    │   ├── hooks/
    │   │   ├── use-auth.ts            # ✅
    │   │   ├── use-finance.ts         # ✅
    │   │   └── index.ts
    │   ├── lib/
    │   │   ├── auth.ts                # ✅
    │   │   ├── utils.ts               # ✅
    │   │   └── index.ts
    │   ├── store/
    │   │   ├── use-auth-store.ts      # ✅
    │   │   ├── use-finance-store.ts   # ✅
    │   │   └── index.ts
    │   ├── types/
    │   │   └── index.ts               # ✅
    │   ├── constants/
    │   │   └── routes.ts              # ✅
    │   └── middleware.ts              # ✅
    ├── tailwind.config.ts             # ✅
    ├── tsconfig.json
    └── package.json
```

---

## 🚀 Instrucciones de Inicio Rápido

### Levantar el Frontend (Desarrollo)

```bash
cd financeflow-frontend
npm install                # Solo la primera vez
npm run dev               # Servidor en http://localhost:3000
```

### Compilación para Producción (Frontend)

```bash
cd financeflow-frontend
npm run build             # Genera optimizaciones
npm run start             # Sirve la versión compilada
```

---

## 📝 Notas Importantes para Continuidad

- **Sesión Actual:** Se completó la Etapa 1.6 (Verificación, Compilación y Reajuste de Estilos/Sidebar/Onboarding) y se finalizó la Fase 1.
- **Próxima Prioridad:** Fase 2 - Base de Datos (Modelado relacional y migraciones en MySQL) y Fase 3 - Backend (FastAPI).
- **Arquitectura Modular:** Cada componente está aislado en su carpeta correspondiente para facilitar mantenimiento y testing.
- **Mock Data:** Durante Fase 1, los datos se almacenan localmente en Zustand. El backend se integra en Fase 3.
- **Git:** Proyecto inicializado con `.git`. Hacer commits después de cada etapa completada.

---

## 👥 Roles y Permisos

| Rol | Planes Activos | Categorías Personalizadas | Reportes Avanzados | Gestión de Usuarios |
| :--- | :---: | :---: | :---: | :---: |
| **Free** | 1 (máximo) | ❌ No | ❌ No | ❌ No |
| **Premium** | Ilimitados | ✅ Sí | ✅ Sí | ❌ No |
| **Admin** | Ilimitados | ✅ Sí | ✅ Sí | ✅ Sí |

---

**Proyecto Iniciado:** 09 de Junio de 2026
