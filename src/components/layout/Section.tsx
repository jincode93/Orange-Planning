"use client";

import { cn } from "@/lib/utils";
import { type Season, seasonConfig } from "@/lib/constants";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

interface SectionProps {
  id: string;
  season: Season;
  children: React.ReactNode;
  className?: string;
  fullHeight?: boolean;
}

export function Section({ id, season, children, className, fullHeight = true }: SectionProps) {
  const { ref, isVisible } = useScrollAnimation(0.1);
  const config = seasonConfig[season];

  return (
    <section
      id={id}
      ref={ref}
      className={cn(
        config.bg,
        fullHeight && "min-h-screen",
        "flex items-center justify-center px-6 py-20 md:px-12 lg:px-24",
        className
      )}
    >
      <div
        className={cn(
          "w-full max-w-5xl transition-all duration-700 ease-out",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        )}
      >
        {children}
      </div>
    </section>
  );
}

interface SectionHeaderProps {
  number: number;
  title: string;
  season: Season;
}

export function SectionHeader({ number, title, season }: SectionHeaderProps) {
  const config = seasonConfig[season];

  return (
    <div className="mb-12">
      <span className={cn("text-sm font-medium tracking-widest uppercase", config.accent)}>
        {String(number).padStart(2, "0")}
      </span>
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 md:text-4xl font-serif">
        {title}
      </h2>
    </div>
  );
}
