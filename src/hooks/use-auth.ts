"use client";

import { useAuthStore } from "@/store/use-auth-store";
import { UserRole } from "@/types";
import { hasPermission } from "@/lib/auth";

/**
 * Hook para acceder al estado de autenticación y acciones
 * Proporciona acceso a usuario, loading, error y funciones de autenticación
 */
export function useAuth() {
  const user = useAuthStore((state) => state.user);
  const isLoading = useAuthStore((state) => state.isLoading);
  const error = useAuthStore((state) => state.error);
  const login = useAuthStore((state) => state.login);
  const logout = useAuthStore((state) => state.logout);
  const register = useAuthStore((state) => state.register);
  const updateSalary = useAuthStore((state) => state.updateSalary);
  const clearError = useAuthStore((state) => state.clearError);

  /**
   * Verifica si el usuario actual tiene un rol específico
   * @param role Rol a verificar
   * @returns boolean
   */
  const hasRole = (role: UserRole): boolean => {
    return user?.role === role;
  };

  /**
   * Verifica si el usuario tiene permisos para acciones
   * @param requiredRoles Roles permitidos
   * @returns boolean
   */
  const can = (requiredRoles: UserRole[]): boolean => {
    return hasPermission(user?.role || null, requiredRoles);
  };

  /**
   * Verifica si el usuario está autenticado
   * @returns boolean
   */
  const isAuthenticated = (): boolean => {
    return !!user;
  };

  /**
   * Obtiene el nombre completo del usuario
   * @returns string
   */
  const getFullName = (): string => {
    if (!user) return "";
    return `${user.first_name} ${user.last_name}`;
  };

  return {
    // Estado
    user,
    isLoading,
    error,

    // Acciones
    login,
    logout,
    register,
    updateSalary,
    clearError,

    // Utilidades
    hasRole,
    can,
    isAuthenticated,
    getFullName,
  };
}
