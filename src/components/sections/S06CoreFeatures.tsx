"use client";

import { Section, SectionHeader } from "@/components/layout/Section";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { coreFeatures } from "@/data/content";
import { cn } from "@/lib/utils";
import { seasonConfig } from "@/lib/constants";

function FeatureCard({ title, details }: { title: string; details: string[] }) {
  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-1.5">
          {details.map((d, i) => (
            <li key={i} className="text-sm text-gray-600 leading-relaxed flex gap-2">
              <span className="text-gray-300 shrink-0">·</span>
              {d}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

export function S06CoreFeatures() {
  const config = seasonConfig.summer;

  return (
    <Section id="core-features" season="summer" fullHeight={false}>
      <SectionHeader number={6} title="핵심 기능" season="summer" />

      <Tabs defaultValue="must" className="w-full">
        <TabsList className="mb-8 w-full justify-start bg-transparent gap-1">
          <TabsTrigger value="must" className="data-[state=active]:bg-emerald-50 data-[state=active]:text-emerald-700">
            Must Have <Badge variant="secondary" className="ml-2 text-xs">MVP</Badge>
          </TabsTrigger>
          <TabsTrigger value="should" className="data-[state=active]:bg-emerald-50 data-[state=active]:text-emerald-700">
            Should Have
          </TabsTrigger>
          <TabsTrigger value="could" className="data-[state=active]:bg-emerald-50 data-[state=active]:text-emerald-700">
            Could Have
          </TabsTrigger>
        </TabsList>

        <TabsContent value="must">
          <div className="grid gap-6 md:grid-cols-3">
            {coreFeatures.mustHave.map((f) => (
              <FeatureCard key={f.title} {...f} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="should">
          <div className="grid gap-6 md:grid-cols-2">
            {coreFeatures.shouldHave.map((f) => (
              <FeatureCard key={f.title} {...f} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="could">
          <div className="grid gap-6 md:grid-cols-3">
            {coreFeatures.couldHave.map((f) => (
              <FeatureCard key={f.title} {...f} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </Section>
  );
}
