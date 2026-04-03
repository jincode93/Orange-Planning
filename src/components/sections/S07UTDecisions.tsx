"use client";

import { Section, SectionHeader } from "@/components/layout/Section";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { utDecisions } from "@/data/content";

export function S07UTDecisions() {
  return (
    <Section id="ut-decisions" season="summer">
      <SectionHeader number={7} title="UT에서 결정할 사항" season="summer" />

      <p className="mb-8 text-sm text-gray-500">
        디자인 팀의 프로토타입과 Maze를 활용하여 아래 항목을 UT에서 검증 후 확정한다.
      </p>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>결정 사항</TableHead>
              <TableHead>A안</TableHead>
              <TableHead>B안</TableHead>
              <TableHead>검증 방법</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {utDecisions.map((d) => (
              <TableRow key={d.item}>
                <TableCell className="font-medium">{d.item}</TableCell>
                <TableCell className="text-sm text-emerald-700 bg-emerald-50/50">{d.optionA}</TableCell>
                <TableCell className="text-sm text-blue-700 bg-blue-50/50">{d.optionB}</TableCell>
                <TableCell className="text-sm text-gray-500">{d.method}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Section>
  );
}
