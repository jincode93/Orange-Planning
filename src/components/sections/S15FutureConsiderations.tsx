"use client";

import { Section, SectionHeader } from "@/components/layout/Section";
import { futureConsiderations, serviceEssence } from "@/data/content";
import { cn } from "@/lib/utils";
import { seasonConfig } from "@/lib/constants";

export function S15FutureConsiderations() {
  const config = seasonConfig.winter;

  return (
    <Section id="future-considerations" season="winter">
      <SectionHeader number={15} title="향후 검토 사항" season="winter" />

      <div className="space-y-10">
        <div className="space-y-4">
          {futureConsiderations.map((item, i) => (
            <div key={i} className="flex gap-4 items-start">
              <span className={cn("text-sm font-bold shrink-0 w-5", config.accent)}>
                {i + 1}
              </span>
              <div>
                <p className="font-medium text-gray-900 text-sm">{item.item}</p>
                <p className="text-sm text-gray-500">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-200 pt-10 text-center space-y-4">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {serviceEssence.formula.map((item, i) => (
              <div key={item.label} className="flex items-center gap-3">
                <span className="text-sm font-medium text-gray-600">{item.label}</span>
                {i < serviceEssence.formula.length - 1 && (
                  <span className="text-gray-300">
                    {i === serviceEssence.formula.length - 2 ? "=" : "+"}
                  </span>
                )}
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-400 pt-4">
            이 기획서는 기획 논의 + 디자인 팀 와이어프레임/UT 설계 + 팀 회의록을 종합하여 작성한 최종 통합본입니다.
          </p>
        </div>
      </div>
    </Section>
  );
}
