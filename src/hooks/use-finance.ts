"use client";

import { useFinanceStore } from "@/store/use-finance-store";
import { FinancialPlan, Transaction, Category, PlanTerm, RuleType } from "@/types";

/**
 * Hook para acceder a datos financieros y acciones
 * Proporciona acceso a planes, transacciones, categorías y operaciones
 */
export function useFinance() {
  const plans = useFinanceStore((state) => state.plans);
  const transactions = useFinanceStore((state) => state.transactions);
  const categories = useFinanceStore((state) => state.categories);

  const createPlan = useFinanceStore((state) => state.createPlan);
  const activatePlan = useFinanceStore((state) => state.activatePlan);
  const deletePlan = useFinanceStore((state) => state.deletePlan);
  const updatePlan = useFinanceStore((state) => state.updatePlan);

  const addTransaction = useFinanceStore((state) => state.addTransaction);
  const deleteTransaction = useFinanceStore((state) => state.deleteTransaction);
  const getTransactionsByCategory = useFinanceStore((state) => state.getTransactionsByCategory);
  const getTransactionsByPeriod = useFinanceStore((state) => state.getTransactionsByPeriod);

  const addCategory = useFinanceStore((state) => state.addCategory);
  const getCategories = useFinanceStore((state) => state.getCategories);

  const clearAllData = useFinanceStore((state) => state.clearAllData);

  /**
   * Obtiene los planes del usuario
   * @param userId ID del usuario
   * @returns Array de planes
   */
  const getUserPlans = (userId: number): FinancialPlan[] => {
    return plans.filter((p) => p.user_id === userId);
  };

  /**
   * Obtiene el plan activo del usuario
   * @param userId ID del usuario
   * @returns El plan activo o null
   */
  const getActivePlan = (userId: number): FinancialPlan | null => {
    return getUserPlans(userId).find((p) => p.is_active) || null;
  };

  /**
   * Obtiene las transacciones del usuario
   * @param userId ID del usuario
   * @returns Array de transacciones
   */
  const getUserTransactions = (userId: number): Transaction[] => {
    return transactions.filter((t) => t.user_id === userId);
  };

  /**
   * Obtiene el total gastado en el mes actual por categoría
   * @param userId ID del usuario
   * @param categoryId ID de la categoría
   * @returns Monto total
   */
  const getMonthlySpendingByCategory = (userId: number, categoryId: number): number => {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

    return getUserTransactions(userId)
      .filter(
        (t) =>
          t.category_id === categoryId &&
          new Date(t.date) >= startOfMonth &&
          new Date(t.date) <= endOfMonth
      )
      .reduce((sum, t) => sum + t.amount, 0);
  };

  /**
   * Obtiene el resumen de gastos del mes (total gastado por categoría)
   * @param userId ID del usuario
   * @returns Objeto con categorías y totales
   */
  const getMonthlySpendingSummary = (userId: number): Record<string, number> => {
    const summary: Record<string, number> = {};

    getCategories(userId).forEach((cat) => {
      summary[cat.name] = getMonthlySpendingByCategory(userId, cat.id);
    });

    return summary;
  };

  /**
   * Obtiene el porcentaje de presupuesto gastado en una categoría
   * @param spent Cantidad gastada
   * @param budget Presupuesto asignado
   * @returns Porcentaje (0-100+)
   */
  const getBudgetPercentage = (spent: number, budget: number): number => {
    if (budget === 0) return 0;
    return (spent / budget) * 100;
  };

  /**
   * Calcula el total de ingresos del mes
   * @param userId ID del usuario
   * @returns Total de ingresos
   */
  const getMonthlyIncome = (userId: number): number => {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

    return getUserTransactions(userId)
      .filter(
        (t) =>
          t.category_id === 7 && // ID de categoría "Ingreso"
          new Date(t.date) >= startOfMonth &&
          new Date(t.date) <= endOfMonth
      )
      .reduce((sum, t) => sum + t.amount, 0);
  };

  /**
   * Calcula el total de gastos del mes
   * @param userId ID del usuario
   * @returns Total de gastos
   */
  const getMonthlyExpenses = (userId: number): number => {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

    return getUserTransactions(userId)
      .filter(
        (t) =>
          t.category_id !== 7 && // Excluir ingresos
          new Date(t.date) >= startOfMonth &&
          new Date(t.date) <= endOfMonth
      )
      .reduce((sum, t) => sum + t.amount, 0);
  };

  return {
    // Estado
    plans,
    transactions,
    categories,

    // Acciones de Planes
    createPlan,
    activatePlan,
    deletePlan,
    updatePlan,

    // Acciones de Transacciones
    addTransaction,
    deleteTransaction,
    getTransactionsByCategory,
    getTransactionsByPeriod,

    // Acciones de Categorías
    addCategory,
    getCategories,

    // Limpiar datos
    clearAllData,

    // Utilidades
    getUserPlans,
    getActivePlan,
    getUserTransactions,
    getMonthlySpendingByCategory,
    getMonthlySpendingSummary,
    getBudgetPercentage,
    getMonthlyIncome,
    getMonthlyExpenses,
  };
}
