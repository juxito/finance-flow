"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/hooks";
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Input } from "@/components/ui";
import { AlertCircle, CheckCircle, Mail, Lock, Loader2 } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { login, user, isLoading, error } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [localLoading, setLocalLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Demo credentials hint
  const demoUsers = [
    { email: "user@financeflow.com", role: "Free" },
    { email: "premium@financeflow.com", role: "Premium" },
    { email: "admin@financeflow.com", role: "Admin" },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    // Validations
    if (!email.trim()) {
      setMessage({ type: "error", text: "Por favor ingresa tu correo." });
      return;
    }

    if (!password.trim()) {
      setMessage({ type: "error", text: "Por favor ingresa tu contraseña." });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMessage({ type: "error", text: "Por favor ingresa un correo válido." });
      return;
    }

    setLocalLoading(true);
    await login(email, password);
    setLocalLoading(false);

    // Check if login was successful by checking if user is now set
    // The store will handle the error message
  };

  // 1. Monitor for successful login (¡Este Effect ya hace todo el trabajo perfectamente!)
  useEffect(() => {
    if (user && !localLoading) {
      setMessage({ type: "success", text: "¡Bienvenido! Redirigiendo..." });
      const timer = setTimeout(() => {
        router.push("/dashboard");
      }, 1000);
      
      return () => clearTimeout(timer); // Limpieza óptima del timer
    }
  }, [user, localLoading, router]);

  // 2. Display any errors from the auth store
  useEffect(() => {
    if (error) {
      setMessage({ type: "error", text: error });
    }
  }, [error]);

  const handleDemoLogin = (demoEmail: string) => {
    setEmail(demoEmail);
    setPassword("password123"); // Demo password
  };

  // 3. Control pasivo del renderizado:
  // Si ya hay un usuario logueado, detenemos el renderizado del formulario aquí de forma segura.
  // Dejamos que el useEffect de arriba se encargue de la redirección real.
  if (user) {
    return null; 
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-background/80 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-foreground">FinanceFlow</h1>
          <p className="text-muted-foreground">Gestiona tus finanzas de forma inteligente</p>
        </div>

        {/* Login Card */}
        <Card>
          <CardHeader>
            <CardTitle>Iniciar Sesión</CardTitle>
            <CardDescription>Ingresa tus credenciales para continuar</CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            {/* Message Alert */}
            {message && (
              <div
                className={`flex items-start gap-2 p-3 rounded-lg text-sm ${
                  message.type === "success"
                    ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                    : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                }`}
              >
                {message.type === "success" ? (
                  <CheckCircle size={16} className="mt-0.5 flex-shrink-0" />
                ) : (
                  <AlertCircle size={16} className="mt-0.5 flex-shrink-0" />
                )}
                <span>{message.text}</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email Input */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Correo Electrónico</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                  <Input
                    type="email"
                    placeholder="tu@correo.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={localLoading}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Contraseña</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                  <Input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={localLoading}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <Button type="submit" className="w-full" disabled={localLoading} isLoading={localLoading}>
                {localLoading ? "Iniciando sesión..." : "Iniciar Sesión"}
              </Button>
            </form>

            {/* Divider */}
            <div className="relative my-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">Demo Credentials</span>
              </div>
            </div>

            {/* Demo Users */}
            <div className="space-y-2">
              <p className="text-xs font-medium text-muted-foreground">Prueba con estas cuentas:</p>
              {demoUsers.map((user) => (
                <button
                  key={user.email}
                  type="button"
                  onClick={() => handleDemoLogin(user.email)}
                  className="w-full p-2 text-left text-sm rounded-lg border border-border hover:bg-accent transition-colors"
                >
                  <div className="font-mono text-xs">{user.email}</div>
                  <div className="text-xs text-muted-foreground">Rol: {user.role}</div>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center space-y-2">
          <p className="text-sm text-muted-foreground">
            ¿No tienes cuenta?{" "}
            <Link href="/register" className="text-primary hover:underline font-medium">
              Regístrate
            </Link>
          </p>
          <Link href="/" className="text-xs text-muted-foreground hover:underline">
            Volver a inicio
          </Link>
        </div>
      </div>
    </div>
  );
}
