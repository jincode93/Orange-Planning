"use client";

import { Section, SectionHeader } from "@/components/layout/Section";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Separator } from "@/components/ui/separator";
import { problemDefinition } from "@/data/content";
import { cn } from "@/lib/utils";
import { seasonConfig } from "@/lib/constants";

export function S02ProblemDefinition() {
  const config = seasonConfig.spring;

  return (
    <Section id="problem-definition" season="spring" fullHeight={false}>
      <SectionHeader number={2} title="문제 정의" season="spring" />

      <div className="space-y-16">
        {/* 핵심 문제 */}
        <div className="space-y-8">
          <h3 className={cn("text-xl font-semibold tracking-widest uppercase", config.accent)}>핵심 문제</h3>
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="text-sm font-medium text-gray-400">누가</p>
              <p className="text-gray-700">{problemDefinition.main.who}</p>
              <p className="text-sm font-medium text-gray-400 pt-2">어떤 상황에서</p>
              <p className="text-gray-700">{problemDefinition.main.situation}</p>
              <p className="text-sm font-medium text-gray-400 pt-2">핵심 고통</p>
              <p className="text-gray-700">{problemDefinition.main.pain}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-400 mb-3">현재 해결 방법과 한계</p>
              <Table className="table-fixed w-full">
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-2/5">방법</TableHead>
                    <TableHead className="w-3/5">한계</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {problemDefinition.currentSolutions.map((s) => (
                    <TableRow key={s.method}>
                      <TableCell className="font-medium text-sm whitespace-normal break-keep">{s.method}</TableCell>
                      <TableCell className="text-sm text-gray-600 whitespace-normal break-keep">{s.limit}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
          <div className={cn("rounded-lg p-5 border-l-4", config.accentBg, "border-rose-300")}>
            <p className="text-sm text-gray-700">{problemDefinition.main.gap}</p>
          </div>
        </div>

        <Separator />

        {/* 메커니즘 */}
        <div className="space-y-4">
          <h3 className={cn("text-xl font-semibold tracking-widest uppercase", config.accent)}>핵심 메커니즘</h3>
          <h4 className="text-lg font-semibold text-gray-900">{problemDefinition.mechanism.title}</h4>
          <p className="text-gray-700 leading-relaxed">{problemDefinition.mechanism.description}</p>
          <div className={cn("rounded-lg p-5 border-l-4", config.accentBg, "border-rose-300")}>
            <p className="text-sm font-medium text-gray-800">{problemDefinition.mechanism.role}</p>
          </div>
        </div>

        <Separator />

        {/* 왜 절기인가 */}
        <div className="space-y-6">
          <h3 className={cn("text-xl font-semibold tracking-widest uppercase", config.accent)}>왜 절기인가</h3>
          <div className="grid gap-6 md:grid-cols-3">
            {problemDefinition.whySolarTerms.map((item, i) => (
              <div key={i} className="space-y-2">
                <p className={cn("text-3xl font-bold", config.accent)}>{i + 1}</p>
                <h4 className="font-semibold text-gray-900">{item.title}</h4>
                <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        {/* Why Now */}
        <div className="space-y-8">
          <h3 className={cn("text-xl font-semibold tracking-widest uppercase", config.accent)}>Why Now?</h3>
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-gray-900">간극이 점점 벌어지고 있다</h4>
            {problemDefinition.whyNow.map((text, i) => (
              <p key={i} className="text-gray-700 leading-relaxed">{text}</p>
            ))}
          </div>
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-gray-900">수요는 검증되어 있다</h4>
            <div className="grid gap-3 md:grid-cols-2">
              {problemDefinition.stats.map((stat, i) => (
                <div key={i} className={cn("rounded-lg p-4 text-sm text-gray-700", config.accentBg)}>
                  {stat}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
