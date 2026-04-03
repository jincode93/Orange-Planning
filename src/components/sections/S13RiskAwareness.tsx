"use client";

import { Section, SectionHeader } from "@/components/layout/Section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { riskAwareness } from "@/data/content";
import { cn } from "@/lib/utils";

export function S13RiskAwareness() {
  return (
    <Section id="risk-awareness" season="winter">
      <SectionHeader number={13} title="리스크 인식" season="winter" />

      <div className="grid gap-6 md:grid-cols-2">
        {riskAwareness.map((risk) => (
          <Card key={risk.risk} className="border-0 shadow-sm">
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between gap-2">
                <CardTitle className="text-base">{risk.risk}</CardTitle>
                <Badge
                  variant="outline"
                  className={cn(
                    "shrink-0 text-xs",
                    risk.severity === "높음"
                      ? "border-red-200 text-red-600 bg-red-50"
                      : "border-amber-200 text-amber-600 bg-amber-50"
                  )}
                >
                  {risk.severity}
                </Badge>
              </div>
              <p className="text-xs text-gray-400">{risk.description}</p>
            </CardHeader>
            <CardContent>
              <div className="rounded-md bg-blue-50 p-3">
                <p className="text-xs font-medium text-blue-600 mb-1">대응 방향</p>
                <p className="text-sm text-gray-700">{risk.mitigation}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}
