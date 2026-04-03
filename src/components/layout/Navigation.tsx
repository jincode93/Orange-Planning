"use client";

import { cn } from "@/lib/utils";
import { sections, seasonConfig } from "@/lib/constants";
import { useActiveSection } from "@/hooks/useActiveSection";

export function Navigation() {
  const activeId = useActiveSection();

  const handleClick = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="fixed right-6 top-1/2 z-50 hidden -translate-y-1/2 flex-col items-end gap-2 lg:flex">
      {sections.map((section) => {
        const isActive = activeId === section.id;
        const config = seasonConfig[section.season];

        return (
          <button
            key={section.id}
            onClick={() => handleClick(section.id)}
            className="group flex items-center gap-3"
            aria-label={section.title}
          >
            <span
              className={cn(
                "text-xs font-medium opacity-0 transition-opacity duration-200 group-hover:opacity-100",
                isActive ? "opacity-100 text-gray-900" : "text-gray-500"
              )}
            >
              {section.shortTitle}
            </span>
            <span
              className={cn(
                "block rounded-full transition-all duration-300",
                isActive
                  ? cn("h-3 w-3", config.accent.replace("text-", "bg-"))
                  : "h-2 w-2 bg-gray-300 group-hover:bg-gray-400"
              )}
            />
          </button>
        );
      })}
    </nav>
  );
}
