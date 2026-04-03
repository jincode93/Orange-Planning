import { Navigation } from "@/components/layout/Navigation";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { S01ServiceEssence } from "@/components/sections/S01ServiceEssence";
import { S02ProblemDefinition } from "@/components/sections/S02ProblemDefinition";
import { S03AcademicEvidence } from "@/components/sections/S03AcademicEvidence";
import { S04TargetUsers } from "@/components/sections/S04TargetUsers";
import { S05ServicePrinciples } from "@/components/sections/S05ServicePrinciples";
import { S06CoreFeatures } from "@/components/sections/S06CoreFeatures";
import { S07UTDecisions } from "@/components/sections/S07UTDecisions";
import { S08UserScenario } from "@/components/sections/S08UserScenario";
import { S09CompetitorAnalysis } from "@/components/sections/S09CompetitorAnalysis";
import { S10RevenueModel } from "@/components/sections/S10RevenueModel";
import { S11SuccessMetrics } from "@/components/sections/S11SuccessMetrics";
import { S12UTPlan } from "@/components/sections/S12UTPlan";
import { S13RiskAwareness } from "@/components/sections/S13RiskAwareness";
import { S14TechChallenges } from "@/components/sections/S14TechChallenges";
import { S15FutureConsiderations } from "@/components/sections/S15FutureConsiderations";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navigation />
      <main>
        <S01ServiceEssence />
        <S02ProblemDefinition />
        <S03AcademicEvidence />
        <S04TargetUsers />
        <S05ServicePrinciples />
        <S06CoreFeatures />
        <S07UTDecisions />
        <S08UserScenario />
        <S09CompetitorAnalysis />
        <S10RevenueModel />
        <S11SuccessMetrics />
        <S12UTPlan />
        <S13RiskAwareness />
        <S14TechChallenges />
        <S15FutureConsiderations />
      </main>
    </>
  );
}
