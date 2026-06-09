import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Decodificador simple de JWT payload (solo lectura, sin verificación de firma)
function getTokenPayload(token: string | undefined): any {
  if (!token) return null;

  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;

    const base64Url = parts[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );

    return JSON.parse(jsonPayload);
  } catch (error) {
    return null;
  }
}

// Definición de rutas protegidas por rol
const PROTECTED_ROUTES: Record<string, string[]> = {
  "/dashboard": ["free", "premium", "admin"],
  "/dashboard/plans": ["free", "premium", "admin"],
  "/dashboard/transactions": ["free", "premium", "admin"],
  "/dashboard/reports": ["premium", "admin"],
  "/admin": ["admin"],
};

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. Obtener token del localStorage simulado en cookie (para desarrollo)
  // En producción, esto vendría de cookies HttpOnly del backend
  const authCookie = request.cookies.get("auth-storage")?.value;
  let user = null;

  if (authCookie) {
    try {
      const authData = JSON.parse(authCookie);
      user = authData.state?.user;
    } catch (error) {
      // Cookie corrupta, ignorar
    }
  }

  const userRole = user?.role;

  // 2. Rutas públicas (no requieren autenticación)
  const publicRoutes = ["/", "/login", "/register"];
  if (publicRoutes.includes(pathname)) {
    // Si está autenticado, redirigir a dashboard
    if (user) {
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }
    return NextResponse.next();
  }

  // 3. Rutas protegidas por autenticación
  const isProtectedRoute = Object.keys(PROTECTED_ROUTES).some((route) =>
    pathname.startsWith(route)
  );

  if (isProtectedRoute && !user) {
    // No está autenticado, redirigir a login
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // 4. Rutas protegidas por rol
  if (isProtectedRoute && user) {
    // Encontrar la ruta exacta protegida
    const matchedRoute = Object.keys(PROTECTED_ROUTES).find((route) =>
      pathname.startsWith(route)
    );

    if (matchedRoute) {
      const allowedRoles = PROTECTED_ROUTES[matchedRoute];

      if (!allowedRoles.includes(userRole)) {
        // Usuario no tiene rol permitido, redirigir a dashboard
        return NextResponse.redirect(new URL("/dashboard", request.url));
      }
    }
  }

  // 5. Si está autenticado en rutas públicas, redirigir a dashboard
  if (publicRoutes.includes(pathname) && user) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

// Configuración: aplica middleware solo a rutas específicas
export const config = {
  matcher: [
    /*
     * Match todas las rutas excepto:
     * - _next (Next.js internals)
     * - static (public assets)
     * - favicon.ico
     */
    "/((?!_next|static|favicon\\.ico).*)",
  ],
};
