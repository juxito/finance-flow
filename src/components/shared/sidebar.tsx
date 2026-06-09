"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/hooks";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib";
import {
  LayoutDashboard,
  Target,
  ArrowLeftRight,
  FileText,
  Settings,
  HelpCircle,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
} from "lucide-react";
import { Button } from "@/components/ui";

interface NavLink {
  href: string;
  label: string;
  icon: React.ReactNode;
  requiredRoles: ("free" | "premium" | "admin")[];
}

export function Sidebar() {
  const [isOpen, setIsOpen] = useState(false); // Mobile drawer open
  const [isCollapsed, setIsCollapsed] = useState(false); // Desktop collapse state
  const [isHovered, setIsHovered] = useState(false); // Hover expand state
  const [mounted, setMounted] = useState(false);

  const pathname = usePathname();
  const { user, logout, can } = useAuth();

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem("sidebarCollapsed");
    if (saved) {
      setIsCollapsed(saved === "true");
    }
  }, []);

  const toggleCollapse = () => {
    const nextCollapsed = !isCollapsed;
    setIsCollapsed(nextCollapsed);
    localStorage.setItem("sidebarCollapsed", String(nextCollapsed));
  };

  const navLinks: NavLink[] = [
    {
      href: ROUTES.DASHBOARD.HOME,
      label: "Dashboard",
      icon: <LayoutDashboard size={20} />,
      requiredRoles: ["free", "premium", "admin"],
    },
    {
      href: ROUTES.DASHBOARD.PLANS,
      label: "Mis Planes",
      icon: <Target size={20} />,
      requiredRoles: ["free", "premium", "admin"],
    },
    {
      href: ROUTES.DASHBOARD.TRANSACTIONS,
      label: "Transacciones",
      icon: <ArrowLeftRight size={20} />,
      requiredRoles: ["free", "premium", "admin"],
    },
    {
      href: ROUTES.DASHBOARD.REPORTS,
      label: "Reportes",
      icon: <FileText size={20} />,
      requiredRoles: ["premium", "admin"],
    },
    {
      href: ROUTES.ADMIN.HOME,
      label: "Admin",
      icon: <Settings size={20} />,
      requiredRoles: ["admin"],
    },
  ];

  const lowerLinks = [
    {
      href: "#",
      label: "Configuración",
      icon: <Settings size={20} />,
    },
    {
      href: "#",
      label: "Ayuda",
      icon: <HelpCircle size={20} />,
    },
  ];

  const filteredNavLinks = navLinks.filter((link) =>
    can(link.requiredRoles as ("free" | "premium" | "admin")[])
  );

  const isActive = (href: string) => pathname === href;

  // Sidebar is visually expanded if manually expanded OR hovered while collapsed
  const isExpanded = !isCollapsed || isHovered;

  // Get initials for user avatar
  const getInitials = () => {
    if (!user) return "JD";
    return `${user.first_name[0] || ""}${user.last_name[0] || ""}`.toUpperCase();
  };

  return (
    <>
      {/* Mobile Toggle Button */}
      <div className="md:hidden fixed top-0 left-0 z-40 p-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle sidebar"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </Button>
      </div>

      {/* Sidebar Overlay (Mobile) */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 md:hidden z-30 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Layout Spacer (Desktop) to occupy correct relative space in the main flex layout */}
      {mounted && (
        <div
          className={cn(
            "hidden md:block transition-all duration-300 flex-shrink-0 border-r border-border/10",
            isCollapsed ? "w-20" : "w-64"
          )}
        />
      )}

      {/* Sidebar Container */}
      <aside
        onMouseEnter={() => isCollapsed && setIsHovered(true)}
        onMouseLeave={() => isCollapsed && setIsHovered(false)}
        className={cn(
          "fixed left-0 top-0 h-screen bg-card border-r border-border shadow-lg transform transition-all duration-300 z-40 flex flex-col justify-between",
          // Mobile state
          isOpen ? "translate-x-0 w-64" : "-translate-x-full md:translate-x-0",
          // Desktop state
          mounted && (isExpanded ? "md:w-64 md:translate-x-0 shadow-2xl" : "md:w-20")
        )}
      >
        <div className="flex flex-col h-full overflow-hidden">
          {/* Logo/Header section */}
          <div className="h-16 flex items-center justify-between px-5 border-b border-border/80 flex-shrink-0">
            {isExpanded ? (
              <div className="flex items-center gap-3 animate-fade-in">
                {/* Logo Icon */}
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg shadow-md shadow-primary/20">
                  F
                </div>
                {/* Logo text */}
                <span className="text-lg font-bold text-foreground tracking-tight whitespace-nowrap">
                  FinanceFlow
                </span>
              </div>
            ) : (
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg mx-auto shadow-md shadow-primary/20 animate-fade-in">
                F
              </div>
            )}

            {/* Desktop Collapse Arrow Button */}
            {isExpanded && (
              <button
                onClick={toggleCollapse}
                className="hidden md:flex p-1.5 rounded-lg hover:bg-accent text-muted-foreground hover:text-foreground transition-colors"
                aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              >
                {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
              </button>
            )}
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 overflow-y-auto p-3 space-y-1 mt-4">
            {filteredNavLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "flex items-center rounded-lg transition-all duration-200 group/item",
                    isExpanded ? "px-4 py-3 gap-3 justify-start" : "p-3 justify-center",
                    active
                      ? "bg-primary text-primary-foreground shadow-md shadow-primary/10"
                      : "text-muted-foreground hover:bg-accent hover:text-foreground"
                  )}
                >
                  <div className={cn("flex-shrink-0 transition-transform duration-200", !active && "group-hover/item:scale-110")}>
                    {link.icon}
                  </div>
                  {isExpanded && (
                    <span className="font-medium text-sm whitespace-nowrap animate-fade-in">
                      {link.label}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Lower Section (Settings, Help, User Info) */}
          <div className="border-t border-border/80 p-3 space-y-4 flex-shrink-0 bg-card/50">
            {/* Lower Links */}
            <div className="space-y-1">
              {lowerLinks.map((link, idx) => (
                <Link
                  key={idx}
                  href={link.href}
                  className={cn(
                    "flex items-center rounded-lg text-muted-foreground hover:bg-accent hover:text-foreground transition-all duration-200 group/item",
                    isExpanded ? "px-4 py-2.5 gap-3 justify-start" : "p-2.5 justify-center"
                  )}
                >
                  <div className="flex-shrink-0 group-hover/item:scale-110 transition-transform">
                    {link.icon}
                  </div>
                  {isExpanded && (
                    <span className="text-sm font-medium whitespace-nowrap">
                      {link.label}
                    </span>
                  )}
                </Link>
              ))}
            </div>

            {/* User Info Avatar Card & Logout */}
            <div className="border-t border-border/50 pt-3">
              {user && (
                <div
                  className={cn(
                    "flex items-center rounded-lg transition-all",
                    isExpanded ? "justify-between bg-accent/30 p-2 border border-border/30" : "justify-center p-0"
                  )}
                >
                  {/* User Profile Info */}
                  <div className="flex items-center gap-2 overflow-hidden">
                    {/* Initials Avatar */}
                    <div className="w-9 h-9 rounded-full bg-primary/15 flex items-center justify-center border border-primary/20 text-primary font-semibold text-xs flex-shrink-0">
                      {getInitials()}
                    </div>
                    {isExpanded && (
                      <div className="flex flex-col text-left overflow-hidden min-w-0">
                        <p className="text-xs font-semibold text-foreground truncate">
                          {user.first_name} {user.last_name}
                        </p>
                        <p className="text-[10px] text-muted-foreground capitalize truncate">
                          {user.role === "free" ? "Plan Gratuito" : user.role === "premium" ? "Plan Premium" : "Administrador"}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Logout Icon */}
                  {isExpanded && (
                    <button
                      onClick={() => {
                        logout();
                        setIsOpen(false);
                      }}
                      className="p-1.5 rounded-md hover:bg-destructive/15 text-muted-foreground hover:text-destructive transition-colors flex-shrink-0"
                      title="Cerrar Sesión"
                    >
                      <LogOut size={16} />
                    </button>
                  )}
                </div>
              )}

              {/* Centered Logout when collapsed */}
              {!isExpanded && (
                <button
                  onClick={() => {
                    logout();
                    setIsOpen(false);
                  }}
                  className="w-full mt-2 p-2.5 rounded-lg hover:bg-destructive/15 text-muted-foreground hover:text-destructive transition-all flex items-center justify-center"
                  title="Cerrar Sesión"
                >
                  <LogOut size={20} />
                </button>
              )}
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
