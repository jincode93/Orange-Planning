"use client";

import { Section, SectionHeader } from "@/components/layout/Section";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { techChallenges } from "@/data/content";

function ChallengeTable({ items }: { items: { challenge: string; description: string; value: string }[] }) {
  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>도전 과제</TableHead>
            <TableHead>설명</TableHead>
            <TableHead>포트폴리오 가치</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((item) => (
            <TableRow key={item.challenge}>
              <TableCell className="font-medium text-sm whitespace-nowrap">{item.challenge}</TableCell>
              <TableCell className="text-sm text-gray-600">{item.description}</TableCell>
              <TableCell>
                <Badge variant="secondary" className="text-xs whitespace-nowrap">{item.value}</Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

export function S14TechChallenges() {
  return (
    <Section id="tech-challenges" season="winter" fullHeight={false}>
      <SectionHeader number={14} title="파트별 기술 도전 과제" season="winter" />

      <Tabs defaultValue="design" className="w-full">
        <TabsList className="mb-8 w-full justify-start bg-transparent gap-1">
          <TabsTrigger value="design" className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700">
            디자인 파트
          </TabsTrigger>
          <TabsTrigger value="server" className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700">
            서버 파트
          </TabsTrigger>
          <TabsTrigger value="ios" className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700">
            iOS 파트
          </TabsTrigger>
        </TabsList>

        <TabsContent value="design">
          <ChallengeTable items={techChallenges.design} />
        </TabsContent>
        <TabsContent value="server">
          <ChallengeTable items={techChallenges.server} />
        </TabsContent>
        <TabsContent value="ios">
          <ChallengeTable items={techChallenges.ios} />
        </TabsContent>
      </Tabs>
    </Section>
  );
}
