import { create } from "zustand";
import { persist } from "zustand/middleware";
import { FinancialPlan, Transaction, Category, CategoryBudget, PlanTerm, RuleType } from "@/types";

interface FinanceState {
  plans: FinancialPlan[];
  transactions: Transaction[];
  categories: Category[];

  // Actions
  createPlan: (plan: Omit<FinancialPlan, "id" | "created_at">) => FinancialPlan;
  activatePlan: (planId: number, userId: number) => void;
  deletePlan: (planId: number) => void;
  updatePlan: (planId: number, updates: Partial<Omit<FinancialPlan, "id">>) => void;

  addTransaction: (transaction: Omit<Transaction, "id" | "created_at">) => Transaction;
  deleteTransaction: (transactionId: number) => void;
  getTransactionsByCategory: (categoryId: number) => Transaction[];
  getTransactionsByPeriod: (startDate: string, endDate: string) => Transaction[];

  addCategory: (category: Omit<Category, "id">) => Category;
  getCategories: (userId?: number) => Category[];

  clearAllData: () => void;
}

// Categorías predeterminadas del sistema
const DEFAULT_CATEGORIES: Category[] = [
  {
    id: 1,
    name: "Comida",
    icon: "utensils",
    color: "#F59E0B",
    type: "expense",
    is_system_default: true,
  },
  {
    id: 2,
    name: "Transporte",
    icon: "car",
    color: "#3B82F6",
    type: "expense",
    is_system_default: true,
  },
  {
    id: 3,
    name: "Servicios",
    icon: "zap",
    color: "#8B5CF6",
    type: "expense",
    is_system_default: true,
  },
  {
    id: 4,
    name: "Entretenimiento",
    icon: "film",
    color: "#EC4899",
    type: "expense",
    is_system_default: true,
  },
  {
    id: 5,
    name: "Salud",
    icon: "heart",
    color: "#EF4444",
    type: "expense",
    is_system_default: true,
  },
  {
    id: 6,
    name: "Ahorro",
    icon: "piggy-bank",
    color: "#10B981",
    type: "saving",
    is_system_default: true,
  },
  {
    id: 7,
    name: "Ingreso",
    icon: "trending-up",
    color: "#059669",
    type: "income",
    is_system_default: true,
  },
];

export const useFinanceStore = create<FinanceState>()(
  persist(
    (set, get) => ({
      plans: [],
      transactions: [],
      categories: [...DEFAULT_CATEGORIES],

      createPlan: (plan) => {
        const newPlan: FinancialPlan = {
          ...plan,
          id: Math.max(0, ...get().plans.map((p) => p.id)) + 1,
          created_at: new Date().toISOString(),
        };

        set((state) => ({
          plans: [...state.plans, newPlan],
        }));

        return newPlan;
      },

      activatePlan: (planId, userId) => {
        set((state) => ({
          plans: state.plans.map((plan) => {
            // Desactivar otros planes del usuario
            if (plan.user_id === userId && plan.id !== planId) {
              return { ...plan, is_active: false };
            }
            // Activar el plan seleccionado
            if (plan.id === planId) {
              return { ...plan, is_active: true };
            }
            return plan;
          }),
        }));
      },

      deletePlan: (planId) => {
        set((state) => ({
          plans: state.plans.filter((plan) => plan.id !== planId),
        }));
      },

      updatePlan: (planId, updates) => {
        set((state) => ({
          plans: state.plans.map((plan) =>
            plan.id === planId ? { ...plan, ...updates } : plan
          ),
        }));
      },

      addTransaction: (transaction) => {
        const newTransaction: Transaction = {
          ...transaction,
          id: Math.max(0, ...get().transactions.map((t) => t.id)) + 1,
          created_at: new Date().toISOString(),
        };

        set((state) => ({
          transactions: [...state.transactions, newTransaction],
        }));

        return newTransaction;
      },

      deleteTransaction: (transactionId) => {
        set((state) => ({
          transactions: state.transactions.filter((t) => t.id !== transactionId),
        }));
      },

      getTransactionsByCategory: (categoryId) => {
        return get().transactions.filter((t) => t.category_id === categoryId);
      },

      getTransactionsByPeriod: (startDate, endDate) => {
        return get().transactions.filter((t) => {
          const txDate = new Date(t.date);
          return txDate >= new Date(startDate) && txDate <= new Date(endDate);
        });
      },

      addCategory: (category) => {
        const newCategory: Category = {
          ...category,
          id: Math.max(0, ...get().categories.map((c) => c.id)) + 1,
        };

        set((state) => ({
          categories: [...state.categories, newCategory],
        }));

        return newCategory;
      },

      getCategories: (userId?: number) => {
        const state = get();
        // Retornar categorías del sistema + personalizadas del usuario
        return state.categories.filter(
          (c) => c.is_system_default || c.user_id === userId
        );
      },

      clearAllData: () => {
        set({
          plans: [],
          transactions: [],
          categories: [...DEFAULT_CATEGORIES],
        });
      },
    }),
    {
      name: "finance-storage", // Clave para localStorage
    }
  )
);
