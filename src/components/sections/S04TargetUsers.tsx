"use client";

import { Section, SectionHeader } from "@/components/layout/Section";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { targetUsers } from "@/data/content";
import { cn } from "@/lib/utils";
import { seasonConfig } from "@/lib/constants";

export function S04TargetUsers() {
  const config = seasonConfig.spring;

  return (
    <Section id="target-users" season="spring" fullHeight={false}>
      <SectionHeader number={4} title="타겟 사용자" season="spring" />

      <div className="space-y-8">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-medium", config.accent, config.accentBg)}>주 타겟</span>
            <p className="text-gray-700">{targetUsers.primary}</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600">부 타겟</span>
            <p className="text-gray-500 text-sm">{targetUsers.secondary}</p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {targetUsers.personas.map((persona) => (
            <Card key={persona.name} className="border-0 shadow-sm">
              <CardHeader className="pb-2">
                <div className="flex items-baseline gap-2">
                  <span className="text-lg font-bold text-gray-900">{persona.name}</span>
                  <span className="text-sm text-gray-400">{persona.age}세 · {persona.occupation}</span>
                </div>
                <p className="text-sm text-gray-500 leading-relaxed">{persona.description}</p>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className={cn("rounded-md p-3", config.accentBg)}>
                  <p className="text-xs font-medium text-gray-400 mb-1">핵심 감정</p>
                  <p className="text-sm text-gray-700 leading-relaxed italic">&ldquo;{persona.coreEmotion}&rdquo;</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-gray-400 mb-1">원하는 것</p>
                  <p className={cn("text-sm font-medium", config.accent)}>{persona.desire}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  );
}
