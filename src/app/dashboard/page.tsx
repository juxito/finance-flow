"use client";

import { useAuth, useFinance } from "@/hooks";
import {
  SalaryInput,
  CategoryProgress,
  FinChart,
  TransactionForm,
  DashboardLayout,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components";
import { TrendingUp, Wallet, Target, AlertCircle } from "lucide-react";

export default function DashboardPage() {
  const { user } = useAuth();
  const { getActivePlan, getMonthlyExpenses, getMonthlyIncome, getCategories, getUserTransactions } =
    useFinance();

  const plan = getActivePlan(user?.id!);
  const monthlySpending = getMonthlyExpenses(user?.id!);
  const monthlyIncome = getMonthlyIncome(user?.id!);
  const savings = monthlyIncome - monthlySpending;
  const spendingRate = monthlyIncome > 0 ? (monthlySpending / monthlyIncome) * 100 : 0;
  const categories = getCategories(user?.id!);
  const transactions = getUserTransactions(user?.id!);

  // Group transactions by category for chart
  const transactionsByCategory = categories
    .filter((cat) => cat.type === "expense")
    .map((cat) => ({
      name: cat.name,
      value: transactions
        .filter((t) => t.category_id === cat.id && new Date(t.date).getMonth() === new Date().getMonth())
        .reduce((sum, t) => sum + t.amount, 0),
    }))
    .filter((item) => item.value > 0);

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Panel de Control</h1>
          <p className="text-muted-foreground mt-1">
            Bienvenido, <span className="font-semibold">{user?.first_name}</span>
          </p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Total Income */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <TrendingUp size={16} className="text-green-600" />
                Ingresos
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">${monthlyIncome.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground mt-1">Este mes</p>
            </CardContent>
          </Card>

          {/* Total Spending */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Wallet size={16} className="text-red-600" />
                Gastos
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">${monthlySpending.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground mt-1">{spendingRate.toFixed(1)}% del ingreso</p>
            </CardContent>
          </Card>

          {/* Savings */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Target size={16} className="text-primary" />
                Ahorros
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${savings >= 0 ? "text-green-600" : "text-red-600"}`}>
                ${savings.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground mt-1">Disponible</p>
            </CardContent>
          </Card>

          {/* Plan Status */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <AlertCircle size={16} className="text-yellow-600" />
                Plan
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{plan?.name || "Sin Plan"}</div>
              <p className="text-xs text-muted-foreground mt-1">
                {user?.role === "premium" ? "Premium" : "Gratuito"}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Salary & Charts - Left Side (2 cols) */}
          <div className="lg:col-span-2 space-y-6">
            {/* Salary Input */}
            <Card>
              <CardHeader>
                <CardTitle>Configurar Ingreso Mensual</CardTitle>
                <CardDescription>Define tu salario neto para optimizar presupuesto</CardDescription>
              </CardHeader>
              <CardContent>
                <SalaryInput onSalaryUpdated={() => {}} />
              </CardContent>
            </Card>

            {/* Spending by Category Chart */}
            {transactionsByCategory.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Gasto por Categoría</CardTitle>
                  <CardDescription>Distribución de gastos este mes</CardDescription>
                </CardHeader>
                <CardContent>
                  <FinChart data={transactionsByCategory} type="pie" title="Gasto por Categoría" height={300} />
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar - Right Side (1 col) */}
          <div className="space-y-6">
            {/* Transaction Form */}
            <TransactionForm />

            {/* Category Progress */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Presupuesto por Categoría</CardTitle>
                <CardDescription>Estado de límites</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {categories
                  .filter((cat) => cat.type === "expense")
                  .slice(0, 5)
                  .map((cat) => (
                    <CategoryProgress
                      key={cat.id}
                      categoryName={cat.name}
                      categoryIcon={cat.icon}
                      spent={transactions
                        .filter((t) => t.category_id === cat.id && new Date(t.date).getMonth() === new Date().getMonth())
                        .reduce((sum, t) => sum + t.amount, 0)}
                      allocated={1000} // Dummy value; from plan in production
                    />
                  ))}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Recent Transactions */}
        {transactions.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Transacciones Recientes</CardTitle>
              <CardDescription>Últimas 10 transacciones registradas</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {transactions
                  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                  .slice(0, 10)
                  .map((transaction) => {
                    const category = categories.find((c) => c.id === transaction.category_id);
                    return (
                      <div key={transaction.id} className="flex items-center justify-between p-3 rounded-lg bg-accent/50">
                        <div className="flex items-center gap-3 flex-1">
                          <span className="text-xl">{category?.icon}</span>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-foreground truncate">{transaction.description}</p>
                            <p className="text-xs text-muted-foreground">
                              {new Date(transaction.date).toLocaleDateString("es-ES", {
                                weekday: "short",
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                              })}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-foreground">${transaction.amount.toLocaleString()}</p>
                          <p className="text-xs text-muted-foreground">{category?.name}</p>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}
