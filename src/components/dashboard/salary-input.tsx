"use client";

import { useState } from "react";
import { useAuth } from "@/hooks";
import { isValidPassword } from "@/lib";
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Input } from "@/components/ui";
import { AlertCircle, CheckCircle } from "lucide-react";

interface SalaryInputProps {
  onSalaryUpdated?: () => void;
}

export function SalaryInput({ onSalaryUpdated }: SalaryInputProps) {
  const { user, updateSalary } = useAuth();
  const [salary, setSalary] = useState<string>(user?.monthly_net_salary.toString() || "");
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    const numSalary = parseFloat(salary);

    // Validaciones
    if (!salary.trim()) {
      setMessage({ type: "error", text: "Por favor ingresa un monto." });
      return;
    }

    if (isNaN(numSalary) || numSalary < 0) {
      setMessage({ type: "error", text: "El monto debe ser un número positivo." });
      return;
    }

    if (numSalary === 0) {
      setMessage({ type: "error", text: "El salario no puede ser 0." });
      return;
    }

    // Simular delay de red
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 500));

    try {
      updateSalary(numSalary);
      setMessage({ type: "success", text: `Salario actualizado a $${numSalary.toLocaleString()}` });
      onSalaryUpdated?.();
    } catch (error) {
      setMessage({ type: "error", text: "Error al actualizar el salario. Intenta nuevamente." });
    } finally {
      setIsLoading(false);
    }
  };

  const salaryNum = parseFloat(salary) || 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Tu Salario Mensual Neto</CardTitle>
        <CardDescription>
          Ingresa tu ingreso neto mensual para generar tu plan financiero automático.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Salary Input */}
          <div className="relative">
            <span className="absolute left-3 top-10 text-muted-foreground font-medium">$</span>
            <Input
              type="number"
              placeholder="0.00"
              value={salary}
              onChange={(e) => setSalary(e.target.value)}
              disabled={isLoading}
              className="pl-8"
              step="0.01"
              min="0"
            />
          </div>

          {/* Display calculated breakdown */}
          {salaryNum > 0 && (
            <div className="grid grid-cols-3 gap-3 p-3 bg-secondary/50 rounded-lg">
              <div className="text-center">
                <p className="text-xs text-muted-foreground">Necesidades (50%)</p>
                <p className="font-semibold text-sm">${(salaryNum * 0.5).toLocaleString()}</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-muted-foreground">Deseos (30%)</p>
                <p className="font-semibold text-sm">${(salaryNum * 0.3).toLocaleString()}</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-muted-foreground">Ahorro (20%)</p>
                <p className="font-semibold text-sm">${(salaryNum * 0.2).toLocaleString()}</p>
              </div>
            </div>
          )}

          {/* Message */}
          {message && (
            <div
              className={`flex items-center gap-2 p-3 rounded-lg text-sm ${
                message.type === "success"
                  ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                  : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
              }`}
            >
              {message.type === "success" ? (
                <CheckCircle size={16} />
              ) : (
                <AlertCircle size={16} />
              )}
              {message.text}
            </div>
          )}

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full"
            disabled={isLoading || !salary.trim()}
            isLoading={isLoading}
          >
            Guardar Salario
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
