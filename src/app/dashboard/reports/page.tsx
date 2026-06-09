"use client";

import { useAuth, useFinance } from "@/hooks";
import { DashboardLayout, Card, CardContent, CardDescription, CardHeader, CardTitle, FinChart } from "@/components";
import { AlertCircle, TrendingUp, PieChart, BarChart3 } from "lucide-react";

export default function ReportsPage() {
  const { user } = useAuth();
  const { getUserTransactions, getCategories } = useFinance();

  // Check if user has access (Premium or Admin)
  if (user?.role !== "premium" && user?.role !== "admin") {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center min-h-screen">
          <Card className="w-full max-w-md border-2 border-yellow-200 bg-yellow-50 dark:bg-yellow-950">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-yellow-800 dark:text-yellow-200">
                <AlertCircle size={20} />
                Acceso Restringido
              </CardTitle>
            </CardHeader>
            <CardContent className="text-yellow-700 dark:text-yellow-300">
              <p>Los reportes avanzados están disponibles solo para usuarios Premium y Administradores.</p>
              <p className="mt-2 text-sm">Actualiza tu plan para acceder a esta sección.</p>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    );
  }

  const transactions = getUserTransactions(user?.id!);
  const categories = getCategories(user?.id!);
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  // Monthly spending by category
  const spendingByCategory = categories
    .filter((cat) => cat.type === "expense")
    .map((cat) => ({
      name: cat.name,
      value: transactions
        .filter((t) => {
          const date = new Date(t.date);
          return (
            t.category_id === cat.id &&
            date.getMonth() === currentMonth &&
            date.getFullYear() === currentYear
          );
        })
        .reduce((sum, t) => sum + t.amount, 0),
    }))
    .filter((item) => item.value > 0)
    .sort((a, b) => b.value - a.value);

  // Income by category
  const incomeByCategory = categories
    .filter((cat) => cat.type === "income")
    .map((cat) => ({
      name: cat.name,
      value: transactions
        .filter((t) => {
          const date = new Date(t.date);
          return (
            t.category_id === cat.id &&
            date.getMonth() === currentMonth &&
            date.getFullYear() === currentYear
          );
        })
        .reduce((sum, t) => sum + t.amount, 0),
    }))
    .filter((item) => item.value > 0);

  // Monthly trend (last 6 months) - only spending
  const monthlyTrend = Array.from({ length: 6 }, (_, i) => {
    const monthDate = new Date();
    monthDate.setMonth(monthDate.getMonth() - (5 - i));
    const month = monthDate.getMonth();
    const year = monthDate.getFullYear();

    const monthTransactions = transactions.filter((t) => {
      const date = new Date(t.date);
      return date.getMonth() === month && date.getFullYear() === year;
    });

    const spent = monthTransactions
      .filter((t) => {
        const cat = categories.find((c) => c.id === t.category_id);
        return cat?.type === "expense";
      })
      .reduce((sum, t) => sum + t.amount, 0);

    return {
      name: monthDate.toLocaleDateString("es-ES", { month: "short", year: "2-digit" }),
      value: spent,
    };
  });

  // Total stats
  const totalSpent = spendingByCategory.reduce((sum, cat) => sum + cat.value, 0);
  const totalIncome = incomeByCategory.reduce((sum, cat) => sum + cat.value, 0);
  const topCategory = spendingByCategory[0];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Reportes Avanzados</h1>
          <p className="text-muted-foreground mt-1">Análisis detallado de tus finanzas - Disponible para Premium y Admin</p>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <TrendingUp size={16} className="text-red-600" />
                Gasto Total (Mes)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-foreground">${totalSpent.toLocaleString()}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <TrendingUp size={16} className="text-green-600" />
                Ingreso Total (Mes)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-foreground">${totalIncome.toLocaleString()}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <AlertCircle size={16} className="text-yellow-600" />
                Categoría Mayor
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-foreground">{topCategory?.name || "N/A"}</p>
              <p className="text-xs text-muted-foreground">${topCategory?.value.toLocaleString() || 0}</p>
            </CardContent>
          </Card>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Spending by Category */}
          {spendingByCategory.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart size={20} />
                  Gasto por Categoría
                </CardTitle>
                <CardDescription>Distribución de gastos este mes</CardDescription>
              </CardHeader>
              <CardContent>
                <FinChart data={spendingByCategory} type="pie" title="Gasto por Categoría" height={300} />
              </CardContent>
            </Card>
          )}

          {/* Income by Category */}
          {incomeByCategory.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart size={20} />
                  Ingreso por Categoría
                </CardTitle>
                <CardDescription>Fuentes de ingresos este mes</CardDescription>
              </CardHeader>
              <CardContent>
                <FinChart data={incomeByCategory} type="pie" title="Ingreso por Categoría" height={300} />
              </CardContent>
            </Card>
          )}
        </div>

        {/* Monthly Trend */}
        {monthlyTrend.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 size={20} />
                Tendencia de los Últimos 6 Meses
              </CardTitle>
              <CardDescription>Comparación de ingresos vs gastos</CardDescription>
            </CardHeader>
            <CardContent>
              <FinChart data={monthlyTrend} type="bar" title="Tendencia de los Últimos 6 Meses" height={300} />
            </CardContent>
          </Card>
        )}

        {/* Detailed Category Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Detalles por Categoría</CardTitle>
            <CardDescription>Análisis detallado de gastos e ingresos</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Expenses */}
              {spendingByCategory.length > 0 && (
                <div>
                  <h3 className="font-semibold text-red-600 mb-3">Gastos</h3>
                  <div className="space-y-2">
                    {spendingByCategory.map((cat) => (
                      <div key={cat.name} className="flex items-center justify-between p-3 rounded-lg bg-accent/50">
                        <span className="font-medium text-foreground">{cat.name}</span>
                        <div className="text-right">
                          <p className="font-semibold text-foreground">${cat.value.toLocaleString()}</p>
                          <p className="text-xs text-muted-foreground">
                            {((cat.value / totalSpent) * 100).toFixed(1)}% del total
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Incomes */}
              {incomeByCategory.length > 0 && (
                <div>
                  <h3 className="font-semibold text-green-600 mb-3">Ingresos</h3>
                  <div className="space-y-2">
                    {incomeByCategory.map((cat) => (
                      <div key={cat.name} className="flex items-center justify-between p-3 rounded-lg bg-accent/50">
                        <span className="font-medium text-foreground">{cat.name}</span>
                        <div className="text-right">
                          <p className="font-semibold text-foreground">${cat.value.toLocaleString()}</p>
                          <p className="text-xs text-muted-foreground">
                            {((cat.value / (totalIncome || 1)) * 100).toFixed(1)}% del total
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
