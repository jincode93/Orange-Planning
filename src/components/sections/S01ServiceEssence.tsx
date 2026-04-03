"use client";

import { Section } from "@/components/layout/Section";
import { serviceEssence } from "@/data/content";
import { cn } from "@/lib/utils";
import { seasonConfig } from "@/lib/constants";

export function S01ServiceEssence() {
  const config = seasonConfig.spring;

  return (
    <Section id="service-essence" season="spring" className="text-center">
      <div className="space-y-10">
        <div className="space-y-4">
          <p className={cn("text-sm font-medium tracking-widest uppercase", config.accent)}>
            기획서
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 md:text-5xl lg:text-6xl font-serif">
            {serviceEssence.serviceName}
          </h1>
          <p className="text-sm text-gray-400">
            서비스명 후보: {serviceEssence.nameCandidates}
          </p>
        </div>

        <blockquote className="mx-auto max-w-2xl text-lg leading-relaxed text-gray-600 md:text-xl">
          &ldquo;{serviceEssence.oneLiner}&rdquo;
        </blockquote>

        <p className="mx-auto max-w-2xl text-sm leading-relaxed text-gray-500">
          {serviceEssence.coreValue}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-6">
          {serviceEssence.formula.map((item, i) => (
            <div key={item.label} className="flex items-center gap-3">
              <div className={cn("rounded-lg px-5 py-3 text-center", config.accentBg)}>
                <p className="text-sm font-semibold text-gray-900">{item.label}</p>
                <p className={cn("text-xs mt-0.5", config.accent)}>{item.sub}</p>
              </div>
              {i < serviceEssence.formula.length - 1 && (
                <span className="text-xl font-light text-gray-300">
                  {i === serviceEssence.formula.length - 2 ? "=" : "+"}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
