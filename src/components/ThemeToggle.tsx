"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Moon, Sun, Monitor } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="w-24 h-10" />;
  }

  return (
    <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg border border-slate-200 dark:border-slate-700">
      <button
        onClick={() => setTheme("light")}
        className={cn(
          "p-2 rounded-md transition-all",
          theme === "light"
            ? "bg-white dark:bg-slate-700 shadow-sm text-blue-500"
            : "text-slate-500 hover:text-slate-900 dark:hover:text-slate-300"
        )}
      >
        <Sun className="w-4 h-4" />
      </button>
      <button
        onClick={() => setTheme("system")}
        className={cn(
          "p-2 rounded-md transition-all",
          theme === "system"
            ? "bg-white dark:bg-slate-700 shadow-sm text-blue-500"
            : "text-slate-500 hover:text-slate-900 dark:hover:text-slate-300"
        )}
      >
        <Monitor className="w-4 h-4" />
      </button>
      <button
        onClick={() => setTheme("dark")}
        className={cn(
          "p-2 rounded-md transition-all",
          theme === "dark"
            ? "bg-white dark:bg-slate-700 shadow-sm text-blue-500"
            : "text-slate-500 hover:text-slate-900 dark:hover:text-slate-300"
        )}
      >
        <Moon className="w-4 h-4" />
      </button>
    </div>
  );
}
