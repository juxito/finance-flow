"use client";

import Link from "next/link";
import { useAuth } from "@/hooks";
import { ROUTES } from "@/constants/routes";
import { Button } from "@/components";
import { ArrowRight, TrendingUp } from "lucide-react";

export default function Home() {
  const { isAuthenticated } = useAuth();

  // Si está autenticado, redirigir al dashboard
  if (isAuthenticated()) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <p className="text-muted-foreground">Redirigiendo...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/20">
      {/* Navigation */}
      <nav className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-primary">FinanceFlow</h1>
          <div className="flex gap-3">
            <Link href={ROUTES.PUBLIC.LOGIN}>
              <Button variant="outline" size="sm">
                Iniciar Sesión
              </Button>
            </Link>
            <Link href={ROUTES.PUBLIC.REGISTER}>
              <Button size="sm">
                Registrarse
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-20 md:py-32 text-center">
        <div className="mb-8 inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-2">
          <TrendingUp size={16} className="text-primary" />
          <span className="text-sm text-primary font-medium">
            Gestión financiera simplificada
          </span>
        </div>

        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
          Tu Gestor Financiero
          <span className="block text-primary">Personal Inteligente</span>
        </h1>

        <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-12">
          FinanceFlow te ayuda a registrar tus ingresos, crear planes financieros personalizados
          y visualizar tus gastos en tiempo real. Toma control de tu dinero hoy.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href={ROUTES.PUBLIC.REGISTER} className="w-full sm:w-auto">
            <Button size="lg" className="w-full">
              Empezar Gratis
              <ArrowRight size={18} className="ml-2" />
            </Button>
          </Link>
          <Link href={ROUTES.PUBLIC.LOGIN} className="w-full sm:w-auto">
            <Button variant="outline" size="lg" className="w-full">
              Tengo una Cuenta
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-20">
        <h2 className="text-3xl font-bold text-center mb-16">
          ¿Por qué elegirnos?
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Planes Personalizados",
              description:
                "Crea planes financieros automáticos basados en la regla 50/30/20 o personaliza según tus necesidades.",
            },
            {
              title: "Presupuestos Inteligentes",
              description:
                "Recibe alertas cuando excedas tu presupuesto y toma mejores decisiones financieras.",
            },
            {
              title: "Reportes Detallados",
              description:
                "Visualiza tus gastos, ingresos y ahorros con gráficos interactivos y exportables.",
            },
          ].map((feature, idx) => (
            <div
              key={idx}
              className="p-6 rounded-lg border border-border bg-card hover:shadow-lg transition-shadow"
            >
              <h3 className="text-lg font-semibold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-20">
        <h2 className="text-3xl font-bold text-center mb-16">
          Planes para Todos
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              name: "Gratuito",
              price: "$0",
              description: "Perfecto para comenzar",
              features: ["1 plan activo", "Categorías básicas", "Dashboard simple"],
              highlight: false,
            },
            {
              name: "Premium",
              price: "$9.99",
              description: "El más popular",
              features: [
                "Planes ilimitados",
                "Categorías personalizadas",
                "Reportes avanzados",
                "Exportar PDF",
              ],
              highlight: true,
            },
            {
              name: "Admin",
              price: "Contactar",
              description: "Para empresas",
              features: [
                "Todo de Premium",
                "Gestión de usuarios",
                "APIs",
                "Soporte prioritario",
              ],
              highlight: false,
            },
          ].map((plan, idx) => (
            <div
              key={idx}
              className={`p-8 rounded-lg border transition-all ${
                plan.highlight
                  ? "border-primary bg-primary/5 shadow-lg scale-105"
                  : "border-border bg-card"
              }`}
            >
              {plan.highlight && (
                <div className="mb-4">
                  <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                    Recomendado
                  </span>
                </div>
              )}
              <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
              <p className="text-muted-foreground text-sm mb-4">{plan.description}</p>
              <p className="text-3xl font-bold mb-6">{plan.price}</p>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button
                className="w-full"
                variant={plan.highlight ? "default" : "outline"}
              >
                Empezar
              </Button>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center text-muted-foreground">
          <p>&copy; 2026 FinanceFlow. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
