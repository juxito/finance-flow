"use client";

import { Progress, Badge } from "@/components/ui";
import { AlertCircle, TrendingUp } from "lucide-react";
import { getBudgetPercentage, isBudgetExceeded } from "@/lib";

interface CategoryProgressProps {
  categoryName: string;
  categoryIcon: React.ReactNode;
  spent: number;
  allocated: number;
  color?: string;
}

export function CategoryProgress({
  categoryName,
  categoryIcon,
  spent,
  allocated,
  color = "#4F46E5",
}: CategoryProgressProps) {
  const percentage = getBudgetPercentage(spent, allocated);
  const isExceeded = isBudgetExceeded(spent, allocated);
  const remaining = Math.max(0, allocated - spent);

  // Determinar color de la barra basado en porcentaje
  let progressColor: "primary" | "success" | "warning" | "destructive" = "primary";
  if (percentage >= 100) progressColor = "destructive";
  else if (percentage >= 80) progressColor = "warning";

  return (
    <div className="space-y-3 p-4 border border-border rounded-lg bg-card hover:shadow-md transition-shadow">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${color}20` }}>
            {categoryIcon}
          </div>
          <div>
            <p className="font-medium text-sm">{categoryName}</p>
            {isExceeded && (
              <Badge variant="destructive" size="sm" className="mt-1">
                ¡Límite Excedido!
              </Badge>
            )}
          </div>
        </div>
        <span className="text-xs font-semibold text-muted-foreground">
          {Math.round(percentage)}%
        </span>
      </div>

      {/* Progress Bar */}
      <Progress value={percentage} color={progressColor} showLabel={false} />

      {/* Amounts */}
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div>
          <p className="text-muted-foreground">Gastado</p>
          <p className="font-semibold">${spent.toLocaleString("en-US", { minimumFractionDigits: 2 })}</p>
        </div>
        <div className={isExceeded ? "text-destructive" : ""}>
          <p className="text-muted-foreground">Presupuesto</p>
          <p className="font-semibold">${allocated.toLocaleString("en-US", { minimumFractionDigits: 2 })}</p>
        </div>
      </div>

      {/* Alert or Remaining */}
      {isExceeded ? (
        <div className="flex items-center gap-2 p-2 rounded bg-destructive/10 text-destructive text-xs">
          <AlertCircle size={14} />
          <span>Excedido por ${(spent - allocated).toLocaleString("en-US", { minimumFractionDigits: 2 })}</span>
        </div>
      ) : (
        <div className="flex items-center gap-2 p-2 rounded bg-green-100/50 dark:bg-green-900/30 text-green-700 dark:text-green-300 text-xs">
          <TrendingUp size={14} />
          <span>${remaining.toLocaleString("en-US", { minimumFractionDigits: 2 })} disponible</span>
        </div>
      )}
    </div>
  );
}
