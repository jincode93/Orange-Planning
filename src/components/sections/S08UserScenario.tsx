"use client";

import { Section, SectionHeader } from "@/components/layout/Section";
import { userScenario } from "@/data/content";
import { cn } from "@/lib/utils";
import { seasonConfig } from "@/lib/constants";

export function S08UserScenario() {
  const config = seasonConfig.summer;

  return (
    <Section id="user-scenario" season="summer" fullHeight={false}>
      <SectionHeader number={8} title="사용자 시나리오" season="summer" />

      <div className="relative">
        {/* 세로 연결선 */}
        <div className="absolute left-5 top-0 bottom-0 w-px bg-emerald-200 md:left-6" />

        <div className="space-y-8">
          {userScenario.map((step, i) => (
            <div key={step.step} className="relative flex gap-6 md:gap-8">
              {/* 스텝 번호 */}
              <div className={cn(
                "relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold md:h-12 md:w-12",
                config.accentBg, config.accent
              )}>
                {step.step}
              </div>

              {/* 콘텐츠 */}
              <div className="pb-2 pt-1 space-y-2 flex-1">
                <h3 className="font-semibold text-gray-900">{step.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{step.description}</p>
                <p className={cn("text-xs font-medium", config.accent)}>
                  핵심: {step.core}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
