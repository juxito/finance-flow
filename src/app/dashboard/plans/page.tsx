"use client";

import { useState } from "react";
import { useAuth, useFinance } from "@/hooks";
import { PlanCard, DashboardLayout, Card, CardContent, CardDescription, CardHeader, CardTitle, Button, Input } from "@/components";
import { Plus, AlertCircle } from "lucide-react";

export default function PlansPage() {
  const { user } = useAuth();
  const { plans, createPlan, getActivePlan, getMonthlyIncome, activatePlan, deletePlan } = useFinance();

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [planName, setPlanName] = useState("");
  const [monthlyIncome, setMonthlyIncome] = useState("");
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const userPlan = getActivePlan(user?.id!);
  const userMonthlyIncome = getMonthlyIncome(user?.id!) || user?.monthly_net_salary || 0;

  const handleActivatePlan = (planId: number) => {
    activatePlan(planId, user?.id!);
    setRefreshKey((prev) => prev + 1);
  };

  const handleDeletePlan = (planId: number) => {
    if (confirm("¿Estás seguro de que deseas eliminar este plan?")) {
      deletePlan(planId);
      setRefreshKey((prev) => prev + 1);
    }
  };

  const handleCreatePlan = (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    if (!planName.trim()) {
      setMessage({ type: "error", text: "Ingresa un nombre para el plan." });
      return;
    }

    if (!monthlyIncome.trim()) {
      setMessage({ type: "error", text: "Ingresa el ingreso mensual." });
      return;
    }

    const income = parseFloat(monthlyIncome);
    if (isNaN(income) || income <= 0) {
      setMessage({ type: "error", text: "El ingreso debe ser mayor a 0." });
      return;
    }

    const newPlan = {
      user_id: user?.id!,
      name: planName,
      term: "short" as const,
      rule_type: "50_30_20" as const,
      is_active: plans.filter((p) => p.user_id === user?.id).length === 0,
      budgets: [],
    };

    createPlan(newPlan);
    setMessage({ type: "success", text: "Plan creado exitosamente." });
    setPlanName("");
    setMonthlyIncome("");
    setTimeout(() => setShowCreateForm(false), 1000);
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Mis Planes Financieros</h1>
          <p className="text-muted-foreground mt-1">Crea y gestiona tus planes presupuestarios</p>
        </div>

        {/* Current Active Plan */}
        {userPlan && (
          <Card className="border-2 border-primary/50 bg-primary/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle size={20} className="text-primary" />
                Plan Activo Actual
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Nombre</p>
                  <p className="font-semibold text-foreground">{userPlan.name}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Ingreso</p>
                  <p className="font-semibold text-foreground">${userMonthlyIncome.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Necesidades (50%)</p>
                  <p className="font-semibold text-green-600">
                    ${(userMonthlyIncome * 0.5).toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Deseos (30%)</p>
                  <p className="font-semibold text-blue-600">
                    ${(userMonthlyIncome * 0.3).toLocaleString()}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Create New Plan Form */}
        {!showCreateForm ? (
          <Button onClick={() => setShowCreateForm(true)} className="w-full sm:w-auto">
            <Plus size={18} className="mr-2" />
            Crear Nuevo Plan
          </Button>
        ) : (
          <Card>
            <CardHeader>
              <CardTitle>Crear Nuevo Plan</CardTitle>
              <CardDescription>Define los parámetros para tu nuevo plan financiero</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleCreatePlan} className="space-y-4">
                {message && (
                  <div
                    className={`flex items-start gap-2 p-3 rounded-lg text-sm ${
                      message.type === "success"
                        ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                        : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                    }`}
                  >
                    <AlertCircle size={16} className="mt-0.5 flex-shrink-0" />
                    <span>{message.text}</span>
                  </div>
                )}

                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Nombre del Plan</label>
                  <Input
                    placeholder="Ej: Plan Verano 2026"
                    value={planName}
                    onChange={(e) => setPlanName(e.target.value)}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Ingreso Mensual</label>
                  <Input
                    type="number"
                    placeholder="5000"
                    value={monthlyIncome}
                    onChange={(e) => setMonthlyIncome(e.target.value)}
                    step="100"
                    min="0"
                  />
                </div>

                <div className="flex gap-2">
                  <Button type="submit" className="flex-1">
                    Crear Plan
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1"
                    onClick={() => {
                      setShowCreateForm(false);
                      setPlanName("");
                      setMonthlyIncome("");
                      setMessage(null);
                    }}
                  >
                    Cancelar
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Plans Grid */}
        <div>
          <h2 className="text-xl font-semibold text-foreground mb-4">Todos tus Planes</h2>
          {plans.filter((p) => p.user_id === user?.id).length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" key={refreshKey}>
              {plans
                .filter((p) => p.user_id === user?.id)
                .map((plan) => (
                  <PlanCard
                    key={plan.id}
                    plan={plan}
                    onActivate={handleActivatePlan}
                    onDelete={handleDeletePlan}
                  />
                ))}
            </div>
          ) : (
            <Card>
              <CardContent className="py-8 text-center">
                <p className="text-muted-foreground">No tienes planes aún. ¡Crea uno para comenzar!</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
