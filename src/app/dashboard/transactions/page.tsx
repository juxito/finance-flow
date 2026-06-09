"use client";

import { useState } from "react";
import { useAuth, useFinance } from "@/hooks";
import { TransactionForm, DashboardLayout, Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components";
import { Trash2, Filter } from "lucide-react";

type FilterType = "all" | "expense" | "income" | "saving";

export default function TransactionsPage() {
  const { user } = useAuth();
  const { getUserTransactions, getCategories, deleteTransaction } = useFinance();

  const [filter, setFilter] = useState<FilterType>("all");
  const [refreshKey, setRefreshKey] = useState(0);

  const transactions = getUserTransactions(user?.id!);
  const categories = getCategories(user?.id!);

  const filteredTransactions = transactions.filter((t) => {
    if (filter === "all") return true;
    const category = categories.find((c) => c.id === t.category_id);
    return category?.type === filter;
  });

  const handleDelete = (transactionId: number) => {
    if (confirm("¿Estás seguro de que deseas eliminar esta transacción?")) {
      deleteTransaction(transactionId);
      setRefreshKey((prev) => prev + 1);
    }
  };

  const handleTransactionAdded = () => {
    setRefreshKey((prev) => prev + 1);
  };

  // Stats
  const expenseTransactions = transactions.filter((t) => {
    const cat = categories.find((c) => c.id === t.category_id);
    return cat?.type === "expense";
  });
  const expenseTotal = expenseTransactions.reduce((sum, t) => sum + t.amount, 0);
  const incomeTransactions = transactions.filter((t) => {
    const cat = categories.find((c) => c.id === t.category_id);
    return cat?.type === "income";
  });
  const incomeTotal = incomeTransactions.reduce((sum, t) => sum + t.amount, 0);

  return (
    <DashboardLayout>
      <div className="space-y-8" key={refreshKey}>
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Mis Transacciones</h1>
          <p className="text-muted-foreground mt-1">Registra, visualiza y gestiona todas tus transacciones</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Ingresos</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-green-600">${incomeTotal.toLocaleString()}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Gastos</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-red-600">${expenseTotal.toLocaleString()}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Balance</CardTitle>
            </CardHeader>
            <CardContent>
              <p className={`text-2xl font-bold ${incomeTotal - expenseTotal >= 0 ? "text-green-600" : "text-red-600"}`}>
                ${(incomeTotal - expenseTotal).toLocaleString()}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Add Transaction */}
        <Card>
          <CardHeader>
            <CardTitle>Registrar Nueva Transacción</CardTitle>
            <CardDescription>Agrega un nuevo ingreso o gasto</CardDescription>
          </CardHeader>
          <CardContent>
            <TransactionForm onTransactionAdded={handleTransactionAdded} />
          </CardContent>
        </Card>

        {/* Filter and List */}
        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <CardTitle>Historial de Transacciones</CardTitle>
                <CardDescription>Total: {filteredTransactions.length} transacciones</CardDescription>
              </div>
              <div className="flex gap-2 flex-wrap">
                <button
                  onClick={() => setFilter("all")}
                  className={`px-3 py-1 rounded-lg text-sm font-medium transition-all ${
                    filter === "all"
                      ? "bg-primary text-primary-foreground"
                      : "bg-accent text-foreground hover:bg-accent/80"
                  }`}
                >
                  Todas
                </button>
                <button
                  onClick={() => setFilter("expense")}
                  className={`px-3 py-1 rounded-lg text-sm font-medium transition-all ${
                    filter === "expense"
                      ? "bg-red-600 text-white"
                      : "bg-accent text-foreground hover:bg-accent/80"
                  }`}
                >
                  Gastos
                </button>
                <button
                  onClick={() => setFilter("income")}
                  className={`px-3 py-1 rounded-lg text-sm font-medium transition-all ${
                    filter === "income"
                      ? "bg-green-600 text-white"
                      : "bg-accent text-foreground hover:bg-accent/80"
                  }`}
                >
                  Ingresos
                </button>
                <button
                  onClick={() => setFilter("saving")}
                  className={`px-3 py-1 rounded-lg text-sm font-medium transition-all ${
                    filter === "saving"
                      ? "bg-blue-600 text-white"
                      : "bg-accent text-foreground hover:bg-accent/80"
                  }`}
                >
                  Ahorros
                </button>
              </div>
            </div>
          </CardHeader>

          <CardContent>
            {filteredTransactions.length > 0 ? (
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {filteredTransactions
                  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                  .map((transaction) => {
                    const category = categories.find((c) => c.id === transaction.category_id);
                    const isExpense = category?.type === "expense";

                    return (
                      <div
                        key={transaction.id}
                        className="flex items-center justify-between p-4 rounded-lg bg-accent/50 hover:bg-accent/75 transition-colors group"
                      >
                        <div className="flex items-center gap-3 flex-1">
                          <span className="text-2xl">{category?.icon}</span>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-foreground truncate">{transaction.description}</p>
                            <p className="text-xs text-muted-foreground">
                              {new Date(transaction.date).toLocaleDateString("es-ES", {
                                weekday: "short",
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <p className={`font-semibold text-lg ${isExpense ? "text-red-600" : "text-green-600"}`}>
                              {isExpense ? "-" : "+"}${transaction.amount.toLocaleString()}
                            </p>
                            <p className="text-xs text-muted-foreground">{category?.name}</p>
                          </div>

                          <button
                            onClick={() => handleDelete(transaction.id)}
                            className="p-2 rounded-lg bg-red-100 text-red-600 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-200"
                            title="Eliminar transacción"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
              </div>
            ) : (
              <div className="py-8 text-center">
                <p className="text-muted-foreground">No hay transacciones en este filtro.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
