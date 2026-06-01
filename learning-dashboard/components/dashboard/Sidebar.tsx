"use client";

import { motion } from "framer-motion";
import { BookOpen, Home, Settings, BarChart3 } from "lucide-react";
import { useState } from "react";

const navItems = [
  { label: "Dashboard", icon: Home },
  { label: "Courses", icon: BookOpen },
  { label: "Activity", icon: BarChart3 },
  { label: "Settings", icon: Settings },
];

export function Sidebar() {
  const [active, setActive] = useState("Dashboard");

  return (
    <>
      <nav className="hidden border-r border-white/10 bg-black/40 p-5 backdrop-blur-xl lg:flex lg:flex-col lg:justify-between">
        <div>
          <h2 className="text-xl font-bold text-white">MYF</h2>

          <ul className="mt-10 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = active === item.label;

              return (
                <li key={item.label}>
                  <button
                    onClick={() => setActive(item.label)}
                    className="relative flex w-full items-center gap-3 rounded-xl p-3 text-sm text-zinc-400 transition-colors hover:text-white"
                  >
                    {isActive && (
                      <motion.span
                        layoutId="active-nav"
                        className="absolute inset-0 rounded-xl bg-cyan-500/10"
                        transition={{
                          type: "spring",
                          stiffness: 350,
                          damping: 28,
                        }}
                      />
                    )}

                    <Icon className="relative z-10 h-5 w-5" />
                    <span className="relative z-10">{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      <nav className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 gap-2 rounded-2xl border border-white/10 bg-black/80 p-2 backdrop-blur-xl lg:hidden">
        {navItems.slice(0, 4).map((item) => {
          const Icon = item.icon;
          const isActive = active === item.label;

          return (
            <button
              key={item.label}
              onClick={() => setActive(item.label)}
              className="relative rounded-xl p-3 text-zinc-400"
              aria-label={item.label}
            >
              {isActive && (
                <motion.span
                  layoutId="active-mobile-nav"
                  className="absolute inset-0 rounded-xl bg-cyan-500/15"
                />
              )}

              <Icon className="relative z-10 h-5 w-5" />
            </button>
          );
        })}
      </nav>
    </>
  );
}