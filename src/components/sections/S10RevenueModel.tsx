"use client";

import { Section, SectionHeader } from "@/components/layout/Section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { revenueModel } from "@/data/content";
import { cn } from "@/lib/utils";
import { seasonConfig } from "@/lib/constants";

export function S10RevenueModel() {
  const config = seasonConfig.autumn;

  return (
    <Section id="revenue-model" season="autumn">
      <SectionHeader number={10} title="수익 모델" season="autumn" />

      <div className="grid gap-6 md:grid-cols-2">
        {revenueModel.map((item) => (
          <Card key={item.source} className="border-0 shadow-sm">
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between gap-2">
                <CardTitle className="text-base">{item.source}</CardTitle>
                <Badge variant="outline" className="shrink-0 text-xs">{item.timing}</Badge>
              </div>
              <p className={cn("text-xs font-medium", config.accent)}>{item.role}</p>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 leading-relaxed">{item.detail}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}
