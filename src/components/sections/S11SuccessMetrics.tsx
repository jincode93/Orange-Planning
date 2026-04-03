"use client";

import { Section, SectionHeader } from "@/components/layout/Section";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { successMetrics } from "@/data/content";

export function S11SuccessMetrics() {
  return (
    <Section id="success-metrics" season="autumn" fullHeight={false}>
      <SectionHeader number={11} title="성공 지표" season="autumn" />

      <Tabs defaultValue="ut" className="w-full">
        <TabsList className="mb-8 w-full justify-start bg-transparent gap-1">
          <TabsTrigger value="ut" className="data-[state=active]:bg-amber-50 data-[state=active]:text-amber-700">
            UT 단계 지표
          </TabsTrigger>
          <TabsTrigger value="launch" className="data-[state=active]:bg-amber-50 data-[state=active]:text-amber-700">
            서비스 출시 후
          </TabsTrigger>
        </TabsList>

        <TabsContent value="ut">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>가설</TableHead>
                  <TableHead>측정 방법</TableHead>
                  <TableHead>성공 기준</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {successMetrics.ut.map((m) => (
                  <TableRow key={m.hypothesis}>
                    <TableCell className="font-medium text-sm">{m.hypothesis}</TableCell>
                    <TableCell className="text-sm text-gray-600">{m.method}</TableCell>
                    <TableCell className="text-sm text-amber-700 font-medium">{m.criteria}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </TabsContent>

        <TabsContent value="launch">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>지표</TableHead>
                  <TableHead>설명</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {successMetrics.postLaunch.map((m) => (
                  <TableRow key={m.metric}>
                    <TableCell className="font-medium text-sm">{m.metric}</TableCell>
                    <TableCell className="text-sm text-gray-600">{m.description}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </TabsContent>
      </Tabs>
    </Section>
  );
}
