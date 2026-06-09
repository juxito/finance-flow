"use client";

import { useAuth } from "@/hooks";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Sidebar } from "./sidebar";
import { Navbar } from "./navbar";
import { OnboardingModal } from "./onboarding-modal";
import { ROUTES } from "@/constants/routes";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const { user, isAuthenticated } = useAuth();
  const router = useRouter();
  const [showOnboarding, setShowOnboarding] = useState(false);

  // Protección: redirigir a login si no está autenticado
  useEffect(() => {
    if (!isAuthenticated()) {
      router.push(ROUTES.PUBLIC.LOGIN);
    }
  }, [isAuthenticated, router]);

  // Check if onboarding is needed
  useEffect(() => {
    if (user) {
      const completed = localStorage.getItem(`hasCompletedOnboarding_${user.id}`);
      if (completed !== "true") {
        const timer = setTimeout(() => setShowOnboarding(true), 800);
        return () => clearTimeout(timer);
      }
    }
  }, [user]);

  // Mientras se verifica la autenticación, mostrar pantalla de carga
  if (!user) {
    return (
      <div className="flex items-center justify-center h-screen bg-background">
        <div className="text-center bg-card p-8 rounded-xl shadow-lg border border-border/50">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground font-medium">Cargando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col md:ml-0 overflow-hidden">
        {/* Navbar */}
        <Navbar />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 transition-all duration-300">
          <div className="max-w-7xl mx-auto w-full">
            {children}
          </div>
        </main>
      </div>

      {/* Onboarding Wizard */}
      <OnboardingModal open={showOnboarding} onOpenChange={setShowOnboarding} />
    </div>
  );
}
