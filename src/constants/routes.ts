/**
 * Definición centralizada de rutas de la aplicación
 * Evita hardcoding y facilita cambios futuros
 */

export const ROUTES = {
  // Públicas
  PUBLIC: {
    HOME: "/",
    LOGIN: "/login",
    REGISTER: "/register",
  },

  // Dashboard
  DASHBOARD: {
    HOME: "/dashboard",
    PLANS: "/dashboard/plans",
    TRANSACTIONS: "/dashboard/transactions",
    REPORTS: "/dashboard/reports",
  },

  // Admin
  ADMIN: {
    HOME: "/admin",
  },
} as const;

/**
 * Rutas que requieren autenticación
 */
export const PROTECTED_ROUTES = [
  ROUTES.DASHBOARD.HOME,
  ROUTES.DASHBOARD.PLANS,
  ROUTES.DASHBOARD.TRANSACTIONS,
  ROUTES.DASHBOARD.REPORTS,
  ROUTES.ADMIN.HOME,
];

/**
 * Rutas públicas (accesibles sin autenticación)
 */
export const PUBLIC_ROUTES = [
  ROUTES.PUBLIC.HOME,
  ROUTES.PUBLIC.LOGIN,
  ROUTES.PUBLIC.REGISTER,
];
