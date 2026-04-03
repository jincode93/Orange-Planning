"use client";

import { Section, SectionHeader } from "@/components/layout/Section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { academicEvidence } from "@/data/content";
import { cn } from "@/lib/utils";
import { seasonConfig } from "@/lib/constants";

export function S03AcademicEvidence() {
  const config = seasonConfig.spring;

  return (
    <Section id="academic-evidence" season="spring">
      <SectionHeader number={3} title="학술적 근거" season="spring" />

      <div className="grid gap-6 md:grid-cols-2">
        {academicEvidence.map((evidence) => (
          <Card key={evidence.title} className="border-0 shadow-sm">
            <CardHeader className="pb-3">
              <p className={cn("text-xs font-medium", config.accent)}>{evidence.author}</p>
              <CardTitle className="text-lg">{evidence.title}</CardTitle>
              <p className="text-xs text-gray-400">{evidence.subtitle}</p>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-gray-600 leading-relaxed">{evidence.description}</p>
              <div className={cn("rounded-md p-3 text-sm", config.accentBg)}>
                <span className={cn("font-medium", config.accent)}>→ </span>
                <span className="text-gray-700">{evidence.implication}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}
