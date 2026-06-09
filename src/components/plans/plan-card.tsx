"use client";

import { FinancialPlan } from "@/types";
import { Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, Badge } from "@/components/ui";
import { TrendingUp, Trash2 } from "lucide-react";

interface PlanCardProps {
  plan: FinancialPlan;
  onActivate: (planId: number) => void;
  onDelete: (planId: number) => void;
  isLoading?: boolean;
}

export function PlanCard({ plan, onActivate, onDelete, isLoading = false }: PlanCardProps) {
  const termLabels: Record<"short" | "medium" | "long", string> = {
    short: "3-6 Meses",
    medium: "1-2 Años",
    long: "3-5 Años",
  };

  const totalAllocated = plan.budgets.reduce((sum, b) => sum + b.allocated_amount, 0);

  return (
    <Card
      className={`relative overflow-hidden transition-all ${
        plan.is_active
          ? "border-primary border-2 shadow-md bg-primary/5"
          : "hover:shadow-md"
      }`}
    >
      {/* Active Badge */}
      {plan.is_active && (
        <div className="absolute top-4 right-4">
          <Badge variant="default">Activo ✓</Badge>
        </div>
      )}

      <CardHeader>
        <div className="pr-20">
          <CardTitle className="flex items-center gap-2">
            <TrendingUp size={20} />
            {plan.name}
          </CardTitle>
          <CardDescription>
            {termLabels[plan.term]} • Regla: {plan.rule_type === "50_30_20" ? "50/30/20" : "Personalizado"}
          </CardDescription>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Budget Distribution */}
        <div className="space-y-2">
          <p className="text-xs font-semibold text-muted-foreground uppercase">Distribución de Presupuesto</p>
          {plan.budgets.map((budget, idx) => (
            <div key={idx} className="flex items-center justify-between text-sm">
              <span className="text-foreground">{budget.category_name}</span>
              <div className="flex items-center gap-3">
                <span className="text-xs text-muted-foreground w-12 text-right">
                  {budget.allocated_percentage.toFixed(1)}%
                </span>
                <span className="font-semibold w-24 text-right">
                  ${budget.allocated_amount.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Total */}
        <div className="pt-2 border-t border-border">
          <div className="flex items-center justify-between font-semibold">
            <span>Total Asignado</span>
            <span className="text-lg text-primary">
              ${totalAllocated.toLocaleString("en-US", { minimumFractionDigits: 2 })}
            </span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="flex gap-2 flex-col sm:flex-row">
        <Button
          className="flex-1"
          variant={plan.is_active ? "outline" : "default"}
          onClick={() => onActivate(plan.id)}
          disabled={plan.is_active || isLoading}
          isLoading={isLoading}
        >
          {plan.is_active ? "Plan Activo" : "Activar Plan"}
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            if (confirm(`¿Eliminar el plan "${plan.name}"?`)) {
              onDelete(plan.id);
            }
          }}
          disabled={isLoading}
        >
          <Trash2 size={16} />
        </Button>
      </CardFooter>
    </Card>
  );
}
