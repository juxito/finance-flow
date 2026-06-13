"use client";

import { useState } from "react";
import { useAuth, useFinance } from "@/hooks";
import { Dialog, DialogContent, Button, Input, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui";
import { Sparkles, Wallet, Award, CheckCircle, ChevronRight } from "lucide-react";
import { cn } from "@/lib";

interface OnboardingModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function OnboardingModal({ open, onOpenChange }: OnboardingModalProps) {
  const { user, updateSalary } = useAuth();
  const { createPlan } = useFinance();

  const [step, setStep] = useState(1);
  const [salaryInput, setSalaryInput] = useState("");
  const [selectedPlanType, setSelectedPlanType] = useState<"50_30_20" | "free">("50_30_20");
  const [errorMsg, setErrorMsg] = useState("");

  const handleNext = () => {
    setErrorMsg("");

    if (step === 2) {
      const salary = parseFloat(salaryInput);
      if (isNaN(salary) || salary <= 0) {
        setErrorMsg("Por favor ingresa un salario válido mayor a 0.");
        return;
      }
      // Update salary in store
      updateSalary(salary);
    }

    if (step === 3) {
      // Create initial plan based on selected type
      if (selectedPlanType === "50_30_20") {
        createPlan({
          user_id: user?.id || 1,
          name: "Plan Inicial 50/30/20",
          term: "short",
          rule_type: "50_30_20",
          is_active: true,
          budgets: [],
        });
      } else {
        createPlan({
          user_id: user?.id || 1,
          name: "Mi Presupuesto Libre",
          term: "short",
          rule_type: "custom",
          is_active: true,
          budgets: [],
        });
      }
    }

    if (step === 4) {
      // Complete onboarding
      localStorage.setItem(`hasCompletedOnboarding_${user?.id || 1}`, "true");
      onOpenChange(false);
      return;
    }

    setStep((prev) => prev + 1);
  };

  //const handleClose = () => {
  //  // If they close it, we still want to let them complete it or close it
  //  localStorage.setItem(`hasCompletedOnboarding_${user?.id || 1}`, "true");
  //  onOpenChange(false);
  //};
  // 1. Borra la función handleClose vieja y escribe esta en su lugar:
  const handleOpenChangeInternal = (isOpening: boolean) => {
    // Si isOpening es false, significa que el usuario está cerrando el modal
    if (!isOpening) {
      localStorage.setItem(`hasCompletedOnboarding_${user?.id || 1}`, "true");
    }
    // Ejecutamos la función que viene desde las propiedades del componente
    onOpenChange(isOpening);
  };

  const currentSalary = parseFloat(salaryInput) || 0;

  return (
    // 2. Aquí cambiamos onOpenChange para que use nuestra nueva función interna
    <Dialog open={open} onOpenChange={handleOpenChangeInternal}>
      
      {/* 3. Aquí quitamos por completo la propiedad onClose que causaba el error */}
      <DialogContent className="sm:max-w-md max-w-lg">
        
        {/* El resto de tu código de las barras de progreso y los pasos se queda igual... */}
        <div className="w-full bg-accent h-1.5 rounded-full overflow-hidden absolute top-0 left-0">
        {/* Progress Bar */}
          <div
            className="bg-primary h-full transition-all duration-500"
            style={{ width: `${(step / 4) * 100}%` }}
          />
        </div>

        <DialogHeader>
          <DialogTitle>Configuración Inicial</DialogTitle> 
          <DialogDescription>
            Personalicemos tu experiencia en FinanceFlow.
          </DialogDescription>
        </DialogHeader>

        {/* Step Indicator */}
        <div className="flex justify-center items-center gap-2 mt-4 mb-4">
          {[1, 2, 3, 4].map((s) => (
            <div
              key={s}
              className={cn(
                "w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold border transition-all duration-300",
                s === step
                  ? "bg-primary text-primary-foreground border-primary shadow-sm"
                  : s < step
                  ? "bg-primary/20 text-primary border-primary/30"
                  : "bg-muted text-muted-foreground border-border"
              )}
            >
              {s}
            </div>
          ))}
        </div>

        {/* Step Contents */}
        <div className="py-2 min-h-[260px] flex flex-col justify-between">
          {/* STEP 1: WELCOME */}
          {step === 1 && (
            <div className="text-center space-y-4 animate-fade-in">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto border border-primary/25 text-primary">
                <Sparkles size={32} className="animate-pulse" />
              </div>
              <h2 className="text-2xl font-bold text-foreground">Welcome to FinanceFlow</h2>
              <p className="text-sm text-muted-foreground max-w-sm mx-auto leading-relaxed">
                Let&apos;s set up your personal finance dashboard in just a few steps. This will help us personalize your experience.
              </p>
            </div>
          )}

          {/* STEP 2: SALARY */}
          {step === 2 && (
            <div className="space-y-4 animate-fade-in">
              <div className="text-center space-y-2">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto border border-primary/25 text-primary">
                  <Wallet size={24} />
                </div>
                <h2 className="text-xl font-bold text-foreground">Ingreso Neto Mensual</h2>
                <p className="text-xs text-muted-foreground max-w-xs mx-auto">
                  Define tu ingreso mensual neto para optimizar tus presupuestos automáticos.
                </p>
              </div>

              <div className="space-y-2 pt-2">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
                  Ingreso Mensual ($)
                </label>
                <Input
                  type="number"
                  placeholder="Ej: 3000"
                  value={salaryInput}
                  onChange={(e) => {
                    setSalaryInput(e.target.value);
                    if (errorMsg) setErrorMsg("");
                  }}
                  className="text-lg py-3 text-center"
                />
                {errorMsg && (
                  <p className="text-xs text-destructive font-medium text-center">{errorMsg}</p>
                )}
              </div>
            </div>
          )}

          {/* STEP 3: SELECT PLAN */}
          {step === 3 && (
            <div className="space-y-4 animate-fade-in">
              <div className="text-center space-y-2">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto border border-primary/25 text-primary">
                  <Award size={24} />
                </div>
                <h2 className="text-xl font-bold text-foreground">Regla de Presupuesto</h2>
                <p className="text-xs text-muted-foreground max-w-xs mx-auto">
                  Elige cómo quieres que FinanceFlow organice tus límites mensuales.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 pt-2">
                {/* Plan 50/30/20 */}
                <button
                  type="button"
                  onClick={() => setSelectedPlanType("50_30_20")}
                  className={cn(
                    "text-left p-3.5 rounded-xl border-2 transition-all flex flex-col gap-1.5",
                    selectedPlanType === "50_30_20"
                      ? "border-primary bg-primary/5 shadow-md shadow-primary/5"
                      : "border-border hover:bg-accent/50"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-foreground">Modelo 50/30/20 (Recomendado)</span>
                    <span className="w-2.5 h-2.5 rounded-full bg-primary" />
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Distribuye: 50% en Necesidades básicas, 30% en Deseos personales y 20% en Ahorros/Metas.
                  </p>
                </button>

                {/* Plan Libre */}
                <button
                  type="button"
                  onClick={() => setSelectedPlanType("free")}
                  className={cn(
                    "text-left p-3.5 rounded-xl border-2 transition-all flex flex-col gap-1.5",
                    selectedPlanType === "free"
                      ? "border-primary bg-primary/5 shadow-md"
                      : "border-border hover:bg-accent/50"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-foreground">Presupuesto Libre</span>
                    {selectedPlanType === "free" && <span className="w-2.5 h-2.5 rounded-full bg-primary" />}
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Tú decides los límites para cada una de tus categorías manualmente sin reglas fijas.
                  </p>
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: SUMMARY */}
          {step === 4 && (
            <div className="space-y-4 animate-fade-in">
              <div className="text-center space-y-2">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto border border-primary/25 text-primary">
                  <CheckCircle size={24} />
                </div>
                <h2 className="text-xl font-bold text-foreground">¡Todo Configurado!</h2>
                <p className="text-xs text-muted-foreground">
                  Aquí tienes una proyección de tu plan seleccionado.
                </p>
              </div>

              <div className="bg-accent/40 rounded-xl p-4 border border-border/40 space-y-3">
                <div className="flex justify-between items-center text-sm border-b border-border/30 pb-2">
                  <span className="text-muted-foreground">Ingreso Mensual:</span>
                  <span className="font-bold text-foreground">${currentSalary.toLocaleString()}</span>
                </div>

                <div className="flex justify-between items-center text-sm border-b border-border/30 pb-2">
                  <span className="text-muted-foreground">Regla Presupuestaria:</span>
                  <span className="font-bold text-foreground">
                    {selectedPlanType === "50_30_20" ? "Regla 50/30/20" : "Presupuesto Libre"}
                  </span>
                </div>

                {selectedPlanType === "50_30_20" && (
                  <div className="space-y-2 pt-1">
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      Proyección de Límites:
                    </p>
                    <div className="grid grid-cols-3 gap-2 text-center text-xs">
                      <div className="p-2 bg-green-500/10 rounded-lg border border-green-500/20">
                        <p className="text-[10px] text-green-600 font-medium">Necesidades (50%)</p>
                        <p className="font-bold text-foreground">${(currentSalary * 0.5).toLocaleString()}</p>
                      </div>
                      <div className="p-2 bg-blue-500/10 rounded-lg border border-blue-500/20">
                        <p className="text-[10px] text-blue-600 font-medium">Deseos (30%)</p>
                        <p className="font-bold text-foreground">${(currentSalary * 0.3).toLocaleString()}</p>
                      </div>
                      <div className="p-2 bg-purple-500/10 rounded-lg border border-purple-500/20">
                        <p className="text-[10px] text-purple-600 font-medium">Ahorros (20%)</p>
                        <p className="font-bold text-foreground">${(currentSalary * 0.2).toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Action Button */}
          <div className="pt-6">
            <Button onClick={handleNext} className="w-full flex items-center justify-center gap-1.5 py-2.5">
              {step === 4 ? "Comenzar" : "Continue"}
              {step < 4 && <ChevronRight size={16} />}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
