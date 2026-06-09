"use client";

import { useState } from "react";
import { useAuth, useFinance } from "@/hooks";
import { Category } from "@/types";
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  Badge,
} from "@/components/ui";
import { AlertCircle, CheckCircle, Plus, X } from "lucide-react";

interface TransactionFormProps {
  onTransactionAdded?: () => void;
}

export function TransactionForm({ onTransactionAdded }: TransactionFormProps) {
  const { user } = useAuth();
  const { addTransaction, getCategories, getMonthlySpendingByCategory } = useFinance();

  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error" | "warning"; text: string } | null>(null);

  // Form state
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);

  const categories = getCategories(user?.id);
  const expenseCategories = categories.filter((c) => c.type === "expense" || c.type === "saving");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    // Validaciones
    if (!amount.trim()) {
      setMessage({ type: "error", text: "Por favor ingresa un monto." });
      return;
    }

    if (!selectedCategory) {
      setMessage({ type: "error", text: "Por favor selecciona una categoría." });
      return;
    }

    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      setMessage({ type: "error", text: "El monto debe ser mayor a 0." });
      return;
    }

    // Obtener el plan activo para validar presupuesto
    const selectedCat = categories.find((c) => c.id === selectedCategory);

    // Simular delay de red
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 300));

    try {
      addTransaction({
        user_id: user!.id,
        category_id: selectedCategory,
        category: selectedCat,
        amount: numAmount,
        description: description.trim() || `Transacción ${selectedCat?.name}`,
        date: new Date().toISOString(),
      });

      const monthlySpending = getMonthlySpendingByCategory(user!.id, selectedCategory);

      // Verificar si se excedió el presupuesto
      if (monthlySpending > 1000) {
        // Valor dummy; en producción vendría del plan activo
        setMessage({
          type: "warning",
          text: `Transacción registrada. ¡Cuidado! Has gastado más de lo previsto en ${selectedCat?.name}.`,
        });
      } else {
        setMessage({
          type: "success",
          text: `Transacción de $${numAmount.toLocaleString()} registrada exitosamente.`,
        });
      }

      // Reset form
      setAmount("");
      setDescription("");
      setSelectedCategory(null);

      onTransactionAdded?.();

      // Cerrar después de 2 segundos si fue exitosa
      setTimeout(() => {
        if (message?.type === "success") {
          setIsOpen(false);
        }
      }, 2000);
    } catch (error) {
      setMessage({ type: "error", text: "Error al registrar la transacción." });
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) {
    return (
      <Button onClick={() => setIsOpen(true)} className="w-full">
        <Plus size={18} className="mr-2" />
        Nueva Transacción
      </Button>
    );
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
        <div>
          <CardTitle>Registrar Transacción</CardTitle>
          <CardDescription>Agrega un nuevo gasto o ingreso</CardDescription>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            setIsOpen(false);
            setMessage(null);
          }}
        >
          <X size={18} />
        </Button>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Amount */}
          <div className="relative">
            <span className="absolute left-3 top-3 text-muted-foreground font-medium">$</span>
            <Input
              type="number"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              disabled={isLoading}
              className="pl-8"
              step="0.01"
              min="0"
            />
          </div>

          {/* Category Selection */}
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">Categoría</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-48 overflow-y-auto">
              {expenseCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`p-2 rounded-lg border-2 transition-all text-sm font-medium flex items-center gap-2 ${
                    selectedCategory === cat.id
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-background hover:border-primary/50"
                  }`}
                >
                  <span className="text-lg">{cat.icon}</span>
                  <span className="truncate">{cat.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">Descripción (opcional)</label>
            <Input
              type="text"
              placeholder="Ej: Almuerzo en restaurante"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              disabled={isLoading}
            />
          </div>

          {/* Message */}
          {message && (
            <div
              className={`flex items-start gap-2 p-3 rounded-lg text-sm ${
                message.type === "success"
                  ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                  : message.type === "warning"
                  ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                  : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
              }`}
            >
              {message.type === "success" || message.type === "warning" ? (
                <CheckCircle size={16} className="mt-0.5 flex-shrink-0" />
              ) : (
                <AlertCircle size={16} className="mt-0.5 flex-shrink-0" />
              )}
              <span>{message.text}</span>
            </div>
          )}

          {/* Buttons */}
          <div className="flex gap-2 pt-2">
            <Button
              type="submit"
              className="flex-1"
              disabled={isLoading || !amount.trim() || !selectedCategory}
              isLoading={isLoading}
            >
              Registrar
            </Button>
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => setIsOpen(false)}
              disabled={isLoading}
            >
              Cancelar
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
