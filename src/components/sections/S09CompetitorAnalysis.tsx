"use client";

import { Section, SectionHeader } from "@/components/layout/Section";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { competitorAnalysis } from "@/data/content";
import { cn } from "@/lib/utils";
import { seasonConfig } from "@/lib/constants";

export function S09CompetitorAnalysis() {
  const config = seasonConfig.autumn;

  return (
    <Section id="competitor-analysis" season="autumn" fullHeight={false}>
      <SectionHeader number={9} title="경쟁사 분석" season="autumn" />

      <div className="space-y-8">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>서비스명</TableHead>
                <TableHead>유형</TableHead>
                <TableHead>이 서비스와의 차이</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {competitorAnalysis.competitors.map((c) => (
                <TableRow key={c.name}>
                  <TableCell className="font-medium whitespace-nowrap">{c.name}</TableCell>
                  <TableCell className="text-sm text-gray-500 whitespace-nowrap">{c.type}</TableCell>
                  <TableCell className="text-sm text-gray-600">{c.diff}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className={cn("rounded-lg p-6 border-l-4 border-amber-400", config.accentBg)}>
          <p className="text-sm font-medium text-gray-400 mb-2">우리의 차별점</p>
          <p className="text-base font-medium text-gray-800 leading-relaxed">
            {competitorAnalysis.differentiation}
          </p>
        </div>
      </div>
    </Section>
  );
}
