import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Volvemos a Inter, totalmente compatible en Next.js 14
import "@/app/globals.css"; 
import { cn } from "@/lib/utils";

// Configuramos Inter pasándole la variable CSS que espera shadcn/ui
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans", // Mapea exactamente a la variable de tu globals.css
});

export const metadata: Metadata = {
  title: "FinanceFlow - Gestor Financiero Personal",
  description: "Gestiona tus finanzas personales con FinanceFlow. Crea planes, registra transacciones y visualiza tus gastos.",
  keywords: ["finanzas", "presupuesto", "dinero", "ahorro"],
  authors: [{ name: "FinanceFlow Team" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // Reemplazamos geist.variable por inter.variable
    <html lang="es" suppressHydrationWarning className={cn("dark", inter.variable)}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.classList.add('dark');
                } else {
                  document.documentElement.classList.remove('dark');
                }
              } catch (_) {}
            `,
          }}
        />
      </head>
      <body className="font-sans antialiased bg-background text-foreground min-h-screen">
        {children}
      </body>
    </html>
  );
}