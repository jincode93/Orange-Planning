export type Season = "spring" | "summer" | "autumn" | "winter";

export interface SectionMeta {
  id: string;
  number: number;
  title: string;
  shortTitle: string;
  season: Season;
}

export const sections: SectionMeta[] = [
  { id: "service-essence", number: 1, title: "서비스 본질", shortTitle: "본질", season: "spring" },
  { id: "problem-definition", number: 2, title: "문제 정의", shortTitle: "문제", season: "spring" },
  { id: "academic-evidence", number: 3, title: "학술적 근거", shortTitle: "근거", season: "spring" },
  { id: "target-users", number: 4, title: "타겟 사용자", shortTitle: "타겟", season: "spring" },
  { id: "service-principles", number: 5, title: "서비스 원칙", shortTitle: "원칙", season: "summer" },
  { id: "core-features", number: 6, title: "핵심 기능", shortTitle: "기능", season: "summer" },
  { id: "ut-decisions", number: 7, title: "UT 결정사항", shortTitle: "UT", season: "summer" },
  { id: "user-scenario", number: 8, title: "사용자 시나리오", shortTitle: "시나리오", season: "summer" },
  { id: "competitor-analysis", number: 9, title: "경쟁사 분석", shortTitle: "경쟁사", season: "autumn" },
  { id: "revenue-model", number: 10, title: "수익 모델", shortTitle: "수익", season: "autumn" },
  { id: "success-metrics", number: 11, title: "성공 지표", shortTitle: "지표", season: "autumn" },
  { id: "ut-plan", number: 12, title: "UT 계획", shortTitle: "UT계획", season: "autumn" },
  { id: "risk-awareness", number: 13, title: "리스크 인식", shortTitle: "리스크", season: "winter" },
  { id: "tech-challenges", number: 14, title: "기술 도전 과제", shortTitle: "기술", season: "winter" },
  { id: "future-considerations", number: 15, title: "향후 검토", shortTitle: "향후", season: "winter" },
];

export const seasonConfig: Record<Season, { bg: string; accent: string; accentBg: string }> = {
  spring: { bg: "bg-stone-50", accent: "text-rose-600", accentBg: "bg-rose-50" },
  summer: { bg: "bg-white", accent: "text-emerald-600", accentBg: "bg-emerald-50" },
  autumn: { bg: "bg-neutral-50", accent: "text-amber-600", accentBg: "bg-amber-50" },
  winter: { bg: "bg-slate-50", accent: "text-blue-600", accentBg: "bg-blue-50" },
};
