import { UserRole } from "@/types";

/**
 * Función para validar si un usuario tiene permiso para acceder a una ruta
 * @param userRole Rol del usuario autenticado
 * @param requiredRoles Roles permitidos para la ruta
 * @returns boolean - true si el usuario tiene permiso
 */
export function hasPermission(userRole: UserRole | null, requiredRoles: UserRole[]): boolean {
  if (!userRole) return false;
  return requiredRoles.includes(userRole);
}

/**
 * Determina las rutas disponibles según el rol del usuario
 * @param role Rol del usuario
 * @returns array de rutas accesibles
 */
export function getAccessibleRoutes(role: UserRole): string[] {
  const baseRoutes = ["/dashboard", "/dashboard/transactions", "/dashboard/plans"];

  const roleRoutes: Record<UserRole, string[]> = {
    free: [...baseRoutes],
    premium: [...baseRoutes, "/dashboard/reports"],
    admin: [...baseRoutes, "/dashboard/reports", "/admin"],
  };

  return roleRoutes[role] || [];
}

/**
 * Valida si un usuario Free puede crear más planes
 * @param activePlansCount Cantidad de planes activos del usuario
 * @param userRole Rol del usuario
 * @returns boolean - true si puede crear más planes
 */
export function canCreatePlan(activePlansCount: number, userRole: UserRole): boolean {
  if (userRole === "free") {
    return activePlansCount === 0;
  }
  return true; // Premium y Admin pueden crear ilimitados
}

/**
 * Genera un mensaje de error apropiado para intentos de acceso
 * @param role Rol del usuario
 * @param feature Características que intenta acceder
 * @returns string - mensaje personalizado
 */
export function getAccessDeniedMessage(role: UserRole | null, feature: string): string {
  if (!role) {
    return "Debes iniciar sesión para acceder a esta característica.";
  }

  if (role === "free") {
    return `"${feature}" está disponible solo para usuarios Premium. Actualiza tu plan para acceder.`;
  }

  return `No tienes permiso para acceder a "${feature}".`;
}

/**
 * Calcula el plan financiero automático basado en regla 50/30/20
 * @param salary Salario mensual neto
 * @returns Distribución de presupuesto
 */
export function calculatePlan50_30_20(salary: number): Record<string, number> {
  return {
    needs: salary * 0.5, // 50% Necesidades
    wants: salary * 0.3, // 30% Deseos
    savings: salary * 0.2, // 20% Ahorro
  };
}

/**
 * Valida un correo electrónico
 * @param email Email a validar
 * @returns boolean
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Valida una contraseña (mínimo 6 caracteres para desarrollo, en prod usar reglas más estrictas)
 * @param password Contraseña a validar
 * @returns boolean
 */
export function isValidPassword(password: string): boolean {
  return password.length >= 6;
}

/**
 * Formatea un valor monetario a string localizado
 * @param amount Monto a formatear
 * @param currency Código de moneda (ej: 'USD')
 * @returns string formateado
 */
export function formatCurrency(amount: number, currency: string = "USD"): string {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency,
  }).format(amount);
}

/**
 * Calcula el monto gastado en una categoría durante un período
 * @param transactions Array de transacciones
 * @param categoryId ID de la categoría
 * @param startDate Fecha inicio del período
 * @param endDate Fecha fin del período
 * @returns monto total gastado
 */
export function calculateCategorySpending(
  transactions: any[],
  categoryId: number,
  startDate: string,
  endDate: string
): number {
  const start = new Date(startDate);
  const end = new Date(endDate);

  return transactions
    .filter((t) => {
      const txDate = new Date(t.date);
      return (
        t.category_id === categoryId &&
        txDate >= start &&
        txDate <= end &&
        t.amount > 0 // Solo gastos (no ingresos)
      );
    })
    .reduce((sum, t) => sum + t.amount, 0);
}

/**
 * Comprueba si el presupuesto de una categoría ha sido excedido
 * @param spent Cantidad gastada
 * @param budget Presupuesto asignado
 * @returns boolean - true si se excedió
 */
export function isBudgetExceeded(spent: number, budget: number): boolean {
  return spent > budget;
}

/**
 * Calcula el porcentaje de uso del presupuesto
 * @param spent Cantidad gastada
 * @param budget Presupuesto asignado
 * @returns número entre 0 y 100+
 */
export function getBudgetPercentage(spent: number, budget: number): number {
  if (budget === 0) return 0;
  return (spent / budget) * 100;
}
