"use client";

import { Section, SectionHeader } from "@/components/layout/Section";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { utPlan } from "@/data/content";
import { cn } from "@/lib/utils";
import { seasonConfig } from "@/lib/constants";

export function S12UTPlan() {
  const config = seasonConfig.autumn;

  return (
    <Section id="ut-plan" season="autumn" fullHeight={false}>
      <SectionHeader number={12} title="UT 계획" season="autumn" />

      <div className="space-y-10">
        <p className="text-sm text-gray-600 leading-relaxed">{utPlan.goal}</p>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-gray-900">대상자 조건</h3>
          <ul className="space-y-1.5">
            {utPlan.participants.map((p, i) => (
              <li key={i} className="text-sm text-gray-600 flex gap-2">
                <span className="text-gray-300">·</span>{p}
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-gray-900">Maze 블록 설계</h3>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-16">블록</TableHead>
                  <TableHead>유형</TableHead>
                  <TableHead>내용</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {utPlan.mazeBlocks.map((b) => (
                  <TableRow key={b.block}>
                    <TableCell>
                      <Badge variant="outline" className="text-xs">{b.block}</Badge>
                    </TableCell>
                    <TableCell className="text-sm font-medium">{b.type}</TableCell>
                    <TableCell className="text-sm text-gray-600">{b.content}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-gray-900">타임라인</h3>
          <div className="space-y-3">
            {utPlan.timeline.map((t, i) => (
              <div key={i} className="flex gap-4 items-start">
                <span className={cn("text-sm font-medium whitespace-nowrap min-w-[120px]", config.accent)}>
                  {t.date}
                </span>
                <span className="text-sm text-gray-600">{t.task}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
