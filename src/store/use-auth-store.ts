import { create } from "zustand";
import { persist } from "zustand/middleware";
import { User, UserRole } from "@/types";

interface AuthState {
  user: User | null;
  isLoading: boolean;
  error: string | null;

  // Actions
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  register: (email: string, password: string, firstName: string, lastName: string) => Promise<void>;
  updateSalary: (salary: number) => void;
  clearError: () => void;
}

// Mock users database (solo para desarrollo/demostración)
const MOCK_USERS: Record<string, { password: string; user: User }> = {
  "user@financeflow.com": {
    password: "password123",
    user: {
      id: 1,
      email: "user@financeflow.com",
      first_name: "Juan",
      last_name: "Pérez",
      role: "free",
      monthly_net_salary: 2500,
      is_active: true,
      created_at: new Date().toISOString(),
    },
  },
  "premium@financeflow.com": {
    password: "password123",
    user: {
      id: 2,
      email: "premium@financeflow.com",
      first_name: "María",
      last_name: "García",
      role: "premium",
      monthly_net_salary: 5000,
      is_active: true,
      created_at: new Date().toISOString(),
    },
  },
  "admin@financeflow.com": {
    password: "password123",
    user: {
      id: 3,
      email: "admin@financeflow.com",
      first_name: "Admin",
      last_name: "System",
      role: "admin",
      monthly_net_salary: 0,
      is_active: true,
      created_at: new Date().toISOString(),
    },
  },
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isLoading: false,
      error: null,

      login: async (email: string, password: string) => {
        set({ isLoading: true, error: null });

        // Simular delay de red
        await new Promise((resolve) => setTimeout(resolve, 500));

        const mockUser = MOCK_USERS[email];

        if (!mockUser || mockUser.password !== password) {
          set({
            isLoading: false,
            error: "Email o contraseña incorrectos.",
            user: null,
          });
          return;
        }

        set({
          user: mockUser.user,
          isLoading: false,
          error: null,
        });
      },

      logout: () => {
        set({ user: null, error: null });
      },

      register: async (email: string, password: string, firstName: string, lastName: string) => {
        set({ isLoading: true, error: null });

        // Simular delay de red
        await new Promise((resolve) => setTimeout(resolve, 500));

        // Validación básica: email ya existe
        if (MOCK_USERS[email]) {
          set({
            isLoading: false,
            error: "El email ya está registrado.",
            user: null,
          });
          return;
        }

        // Crear nuevo usuario con rol FREE por defecto
        const newUser: User = {
          id: Math.max(...Object.values(MOCK_USERS).map((u) => u.user.id)) + 1,
          email,
          first_name: firstName,
          last_name: lastName,
          role: "free",
          monthly_net_salary: 0,
          is_active: true,
          created_at: new Date().toISOString(),
        };

        // Guardar en mock database
        MOCK_USERS[email] = { password, user: newUser };

        set({
          user: newUser,
          isLoading: false,
          error: null,
        });
      },

      updateSalary: (salary: number) => {
        set((state) => ({
          user: state.user
            ? {
                ...state.user,
                monthly_net_salary: salary,
              }
            : null,
        }));
      },

      clearError: () => set({ error: null }),
    }),
    {
      name: "auth-storage", // Clave para localStorage
      partialize: (state) => ({ user: state.user }), // Solo persistir usuario (no isLoading ni error)
    }
  )
);
