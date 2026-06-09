"use client";

import { useAuth } from "@/hooks";
import { useRouter } from "next/navigation";
import { DashboardLayout, Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components";
import { AlertCircle, Users, BarChart3, Settings } from "lucide-react";
import { useEffect, useState } from "react";

export default function AdminPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Check if user is admin
  if (mounted && user?.role !== "admin") {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center min-h-screen">
          <Card className="w-full max-w-md border-2 border-red-200 bg-red-50 dark:bg-red-950">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-red-800 dark:text-red-200">
                <AlertCircle size={20} />
                Acceso Denegado
              </CardTitle>
            </CardHeader>
            <CardContent className="text-red-700 dark:text-red-300">
              <p>Solo los administradores pueden acceder a esta sección.</p>
              <p className="mt-2 text-sm">Serás redirigido al dashboard.</p>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Panel de Administración</h1>
          <p className="text-muted-foreground mt-1">Gestión completa de FinanceFlow</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Users size={16} className="text-blue-600" />
                Usuarios Totales
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-foreground">3</p>
              <p className="text-xs text-muted-foreground mt-1">Demo: 1 Free, 1 Premium, 1 Admin</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <BarChart3 size={16} className="text-green-600" />
                Planes Activos
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-foreground">3</p>
              <p className="text-xs text-muted-foreground mt-1">Creados por usuarios</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <AlertCircle size={16} className="text-yellow-600" />
                Ingresos (Demo)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-foreground">$15,000</p>
              <p className="text-xs text-muted-foreground mt-1">Simulados esta sesión</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Settings size={16} className="text-purple-600" />
                Versión
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-foreground">1.4</p>
              <p className="text-xs text-muted-foreground mt-1">Etapa 1.4 - Completada</p>
            </CardContent>
          </Card>
        </div>

        {/* Admin Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Users Management */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users size={20} />
                Gestión de Usuarios
              </CardTitle>
              <CardDescription>Información sobre usuarios del sistema</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2">
                {[
                  { email: "user@financeflow.com", role: "Free", status: "Activo" },
                  { email: "premium@financeflow.com", role: "Premium", status: "Activo" },
                  { email: "admin@financeflow.com", role: "Admin", status: "Activo" },
                ].map((u) => (
                  <div key={u.email} className="flex items-center justify-between p-3 rounded-lg bg-accent/50">
                    <div>
                      <p className="font-medium text-foreground">{u.email}</p>
                      <p className="text-xs text-muted-foreground">{u.role}</p>
                    </div>
                    <span className="px-2 py-1 rounded text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                      {u.status}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* System Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings size={20} />
                Configuración del Sistema
              </CardTitle>
              <CardDescription>Parámetros de la aplicación</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2">
                {[
                  { label: "Modo Demo", value: "Activado" },
                  { label: "Persistencia", value: "LocalStorage" },
                  { label: "Tema", value: "Dark Mode Soportado" },
                  { label: "Backend", value: "Pendiente Fase 3" },
                ].map((setting, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-accent/50">
                    <p className="text-foreground">{setting.label}</p>
                    <p className="text-sm font-medium text-muted-foreground">{setting.value}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Database & Backup Info */}
        <Card>
          <CardHeader>
            <CardTitle>Estado del Sistema</CardTitle>
            <CardDescription>Información técnica y estado de la aplicación</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="font-semibold text-foreground mb-2">Arquitectura Frontend</p>
                <ul className="space-y-1 text-muted-foreground">
                  <li>• Framework: Next.js 14 (App Router)</li>
                  <li>• UI: React 18 + Tailwind CSS</li>
                  <li>• State: Zustand + LocalStorage</li>
                  <li>• Charts: Recharts</li>
                </ul>
              </div>
              <div>
                <p className="font-semibold text-foreground mb-2">Próximas Etapas</p>
                <ul className="space-y-1 text-muted-foreground">
                  <li>• Etapa 1.5: Páginas Interactivas ✅</li>
                  <li>• Etapa 1.6: Verificación Build</li>
                  <li>• Fase 2: Base de Datos (Pendiente)</li>
                  <li>• Fase 3: Backend (Pendiente)</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Notice */}
        <Card className="border-2 border-yellow-200 bg-yellow-50 dark:bg-yellow-950">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-yellow-800 dark:text-yellow-200">
              <AlertCircle size={20} />
              Nota de Desarrollo
            </CardTitle>
          </CardHeader>
          <CardContent className="text-yellow-700 dark:text-yellow-300 space-y-2">
            <p>
              FinanceFlow está actualmente en <strong>Fase 1 (Frontend)</strong>, Etapa 1.4-1.5. El backend aún no está
              implementado.
            </p>
            <p>
              Todos los datos se guardan en <strong>LocalStorage</strong> del navegador. Los datos se perderán al limpiar
              el almacenamiento del navegador.
            </p>
            <p>Las 3 cuentas de demo están hardcodeadas para pruebas rápidas.</p>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
