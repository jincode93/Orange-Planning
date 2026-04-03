"use client";

import { Section, SectionHeader } from "@/components/layout/Section";
import { servicePrinciples } from "@/data/content";
import { cn } from "@/lib/utils";
import { seasonConfig } from "@/lib/constants";

export function S05ServicePrinciples() {
  const config = seasonConfig.summer;

  return (
    <Section id="service-principles" season="summer">
      <SectionHeader number={5} title="서비스 원칙" season="summer" />

      <div className="space-y-8">
        {servicePrinciples.map((principle, i) => (
          <div key={i} className="flex gap-6 items-start">
            <span className={cn("text-4xl font-bold shrink-0 w-12", config.accent, "opacity-30")}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="space-y-1.5 pt-1">
              <h3 className="text-lg font-semibold text-gray-900">{principle.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{principle.description}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
