"use client";

import { useAuth, useTheme } from "@/hooks";
import { Badge } from "@/components/ui";
import { User, Search, Bell, Sun, Moon } from "lucide-react";
import { useEffect, useState } from "react";

export function Navbar() {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <nav className="sticky top-0 z-30 w-full bg-card/80 backdrop-blur-sm border-b border-border shadow-sm transition-colors duration-300">
      <div className="h-16 px-4 md:px-6 flex items-center justify-between gap-4">
        {/* Left: Search Bar */}
        <div className="flex-1 max-w-md relative hidden sm:block">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search transactions, budgets..."
            className="w-full pl-10 pr-4 py-2 text-sm rounded-lg bg-accent/50 border border-border focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors text-foreground placeholder:text-muted-foreground/60"
          />
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-4 ml-auto">
          {/* Notifications Bell */}
          <button className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-colors" aria-label="Notifications">
            <Bell size={20} />
          </button>

          {/* Theme Toggler */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
            aria-label="Toggle theme"
          >
            {mounted && theme === "dark" ? (
              <Sun size={20} className="text-yellow-500 animate-pulse" />
            ) : (
              <Moon size={20} />
            )}
          </button>

          {user && (
            <div className="flex items-center gap-3 border-l border-border pl-4">
              <div className="flex flex-col text-right hidden md:flex">
                <span className="text-sm font-medium text-foreground">
                  {user.first_name} {user.last_name}
                </span>
                <span className="text-xs text-muted-foreground capitalize">
                  {user.role === "free" ? "Gratuito" : user.role === "premium" ? "Premium ⭐" : "Admin"}
                </span>
              </div>

              {/* User Avatar */}
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
                <User size={20} className="text-primary" />
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
