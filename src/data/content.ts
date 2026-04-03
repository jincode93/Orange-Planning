// S01: 서비스 본질
export const serviceEssence = {
  serviceName: "절기 기반 계절 경험 큐레이션 서비스",
  nameCandidates: "Temfour, Pitch, Peakcle!, Peakture!, Seasonall, Chalkak, PicPeak, Peaktime 등",
  oneLiner:
    "계절이 지나가기 전에 행동하게 만들어, 1년을 돌아봤을 때 \"내 삶이 이렇게 다채로웠구나\" 하는 충만감을 주는 서비스.",
  coreValue:
    "이 서비스는 기록 앱이 아니다. \"일상에서 계절을 다시 느끼게 해주는 서비스\"이다. 기록은 계절 경험을 남기기 위한 수단이며, 절기는 그 경험의 리듬을 제공하는 컨셉이다.",
  formula: [
    { label: "절기 미션", sub: "계기" },
    { label: "사진 기록", sub: "행동" },
    { label: "캘린더 아카이빙", sub: "축적" },
    { label: "계절 충만감", sub: "가치" },
  ],
};

// S02: 문제 정의
export const problemDefinition = {
  main: {
    who: "20~30대 도시 생활자(직장인, 대학생)",
    situation:
      "바쁜 일상에 치여 계절이 바뀌는 줄도 모르고 지나간다. 벚꽃이 필 때는 몰랐는데, 벚꽃이 지고 나서 SNS에서 남들의 벚꽃 사진을 보고 \"나는 왜 못 봤지?\"를 느낀다.",
    pain: "\"뒤늦은 후회\"는 계절을 즐기고 싶은 마음이 없어서가 아니다. 마음은 있지만 시간이 없고, 계기가 없어서 행동으로 이어지지 않는 것이다.",
    gap: "기존 서비스들은 \"지금 벚꽃 시즌이에요\"라고 알려주지만, 알려주는 것(awareness)과 행동하는 것(action) 사이의 간극을 메워주지 못한다.",
  },
  currentSolutions: [
    { method: "인스타그램 제철 콘텐츠 소비", limit: "알려주기만 할 뿐, 행동으로 연결되지 않음. 오히려 후회를 유발" },
    { method: "일반 다이어리/기록 앱", limit: "계절 맥락 없음. \"오늘 뭘 쓰지?\" → 계기 부족 → 기록 포기" },
    { method: "스마트폰 캘린더", limit: "생산성 중심. 계절을 경험하고 기록하는 용도가 아님" },
    { method: "날씨/위치 기반 앱", limit: "계절의 시간 제한성(희소성)을 활용하지 못함" },
  ],
  mechanism: {
    title: "의도-행동 간극 (Intention-Action Gap)",
    description:
      "사람들은 \"이번 봄에는 벚꽃 보러 가야지\"라는 의도를 가지지만, 제한된 주의력과 바쁜 일상 속에서 실제 행동으로 이어지지 않는다.",
    role: "이 서비스의 역할은 넛지(Nudge)이다. 단순히 \"벚꽃 시즌이에요\"가 아니라, \"출근길에 벚꽃 한 장 찍어보세요\"라는 구체적 행동으로 바꿔주는 것.",
  },
  whySolarTerms: [
    { title: "시간 제한의 자연스러운 체감", desc: "절기는 약 15일이면 끝난다. \"지금 아니면 1년을 기다려야 한다\"는 행동 동기를 제공한다." },
    { title: "매번 새로운 계기 제공", desc: "24절기는 각각 고유한 테마(봄비, 매실, 첫서리 등)를 가지고 있어 1년 내내 다른 경험을 제안할 수 있다." },
    { title: "이미 존재하는 문화적 공감대", desc: "\"제철코어\"라는 단어가 최근 트렌드가 된 것이지, 계절감에 대한 사람들의 갈증은 원래부터 있었다." },
  ],
  whyNow: [
    "도시화·실내 근무 비중의 지속적 증가로, 계절 변화를 체감할 기회가 구조적으로 줄어들고 있다.",
    "SNS가 일상화되면서, \"남들의 경험을 보고 내 경험의 부재를 자각하는\" 패턴이 점점 강해지고 있다.",
  ],
  stats: [
    "캐치테이블 '방어/대방어' 검색량: 9월 대비 11월 837.5배 급증, 20대가 53.5%로 1위",
    "2025년 진해군항제 방문객 320만 명 돌파",
    "여의도 벚꽃길 하루 평균 100만 명 인파",
    "트렌드모니터: 10명 중 7명이 \"계절마다 특색 있는 음식, 활동을 즐기는 편\"",
    "Z세대는 계절 초입에 \"제철 콘텐츠\"를 적극 소비 (Careet 2025)",
    "Hootsuite 2026: FOMO 기반 실시간 경험 마케팅 + 꾸미지 않은 기록 콘텐츠 가치 상승",
  ],
};

// S03: 학술적 근거
export const academicEvidence = [
  {
    title: "주의 회복 이론",
    subtitle: "Attention Restoration Theory",
    author: "Kaplan (1995)",
    description: "자연 환경에 노출되면 일상의 주의 피로에서 회복된다. 40초간 녹색 지붕을 바라보는 것만으로도 주의력 회복 효과.",
    implication: "\"출근길에 벚꽃 사진 한 장 찍기\" 같은 짧은 자연 접촉 미션이 심리적 회복 효과까지 줄 수 있다.",
  },
  {
    title: "마이크로 리추얼 연구",
    subtitle: "Micro-Ritual Study",
    author: "약 18,000명 대상 연구",
    description: "하루 5~10분의 즐거운 활동을 일주일간 반복하면 행복감 증가, 스트레스 감소. \"일관성이 강도를 이긴다.\"",
    implication: "절기 미션은 거창한 이벤트가 아니라 \"일상 동선 안에서 할 수 있는 작은 의식\"이어야 한다.",
  },
  {
    title: "계절적 FOMO와 손실 회피",
    subtitle: "Seasonal FOMO & Loss Aversion",
    author: "행동경제학 기반",
    description: "지각된 희소성이 FOMO를 증폭시키며, 사람들은 새로운 것을 얻는 것보다 놓치는 것에 더 강하게 반응한다.",
    implication: "이 서비스는 FOMO가 발생하기 전에 행동을 유도하는 선제적 넛지.",
  },
  {
    title: "넛지 이론",
    subtitle: "Nudge Theory",
    author: "Thaler & Sunstein (2008)",
    description: "선택지를 제거하지 않으면서 의사결정 환경을 재설계하여 행동을 유도. PNAS 메타분석에서 효과 확인.",
    implication: "이 서비스의 미션 알림이 바로 의도-행동 간극을 메우는 넛지이다.",
  },
];

// S04: 타겟 사용자
export const targetUsers = {
  primary: "바쁜 일상에서 계절을 즐기고 싶지만, 시간이 없고 계기가 없어서 행동으로 옮기지 못하는 20~30대 도시 생활자",
  secondary: "계절 변화에 관심이 많고, 사진·영상을 가족·지인과 공유하는 문화를 가진 중년층",
  traits: [
    "계절이 바뀌는 줄 모르고 지나가는 바쁜 직장인·대학생",
    "SNS에서 남들의 제철 경험을 보고 \"나도 하고 싶었는데...\" 아쉬움을 느끼는 사람",
    "기록을 시작하고 싶지만 계기 부족으로 포기의 패턴을 반복하는 사람",
    "매일 기록하겠다고 마음먹지만 하루 빠지면 결국 포기하게 되는 사람",
  ],
  personas: [
    {
      name: "이수진",
      age: 28,
      occupation: "사무직",
      description: "평일 9 to 6 근무, 출퇴근은 지하철. 점심시간에 잠깐 밖에 나가는 게 전부.",
      coreEmotion: "지난 봄, 인스타에서 직장 동료가 올린 벚꽃 사진을 봤는데 이미 벚꽃이 거의 진 시점이었다. \"나도 올해는 꼭 보러 가야지 했는데...\"",
      desire: "거창한 계획 없이도, 일상 속에서 \"이번 계절에 나는 이걸 했다\"라고 말할 수 있는 경험.",
    },
    {
      name: "박준혁",
      age: 32,
      occupation: "개발자",
      description: "재택근무 비중이 높아 하루 종일 집에서 모니터만 봄.",
      coreEmotion: "어느 날 창밖을 보니 단풍이 이미 지고 있었다. \"올해도 가을을 통째로 놓쳤구나.\"",
      desire: "누군가 \"오늘은 이거 해보세요\"라고 구체적으로 알려주는 것.",
    },
    {
      name: "최예은",
      age: 25,
      occupation: "대학생",
      description: "학기 중에는 과제와 알바로 바쁘고, 방학에도 자취방에서 보내는 시간이 많음.",
      coreEmotion: "친구들 인스타에 매실청 담그는 사진이 올라왔을 때, \"나도 해보고 싶었는데 이미 매실 철이 지났네.\"",
      desire: "혼자서도 부담 없이 계절을 즐길 수 있는 가이드.",
    },
  ],
};

// S05: 서비스 원칙
export const servicePrinciples = [
  { title: "죄책감을 절대 주지 않는다", description: "놓친 절기는 실패가 아니다. 앱이 \"아직 미션을 안 하셨어요\"라고 지적하지 않는다. 아쉬움은 사용자가 스스로 느끼는 영역으로 남겨둔다." },
  { title: "미션은 \"해야 할 일\"이 아니라 \"해볼 만한 제안\"이다", description: "미션을 다 하게 만드는 것이 목표가 아니다. 절기가 끝나기 전에 최소 하나라도 경험하게 만드는 것이 핵심이다." },
  { title: "혼자서, 일상 동선 안에서 할 수 있어야 한다", description: "미션은 혼자 할 수 있는 것으로 설계한다. 혼자 할 수 있는 건 여러 명이 해도 좋지만, 여러 명이 해야 하는 건 혼자 하면 오히려 외로움이 된다." },
  { title: "미션 수행 자체가 보상이다", description: "뱃지나 포인트가 아니라, \"매일 지나치던 길에 벚꽃이 이렇게 예뻤나?\" 하는 일상을 새롭게 보는 경험 자체가 즉각적 만족이 되어야 한다." },
  { title: "사진으로 계절을 남긴다", description: "기록의 핵심은 사진이다. 사진이 있어야 계절감이 담기고, 나중에 아카이브를 돌아볼 때 그때의 경험이 되살아난다. 사진 필수 + 한 줄 메모 선택." },
];

// S06: 핵심 기능
export const coreFeatures = {
  mustHave: [
    {
      title: "절기 미션 추천 + 사용자 선택",
      details: [
        "절기마다 미션 목록을 추천. 사용자가 원하는 미션을 자유롭게 선택",
        "매일 추천 미션을 노출하되, 사용자가 목록에서 직접 골라 수행",
        "미션 부여 UI: 카드형(A안) vs 모달형(B안) → UT A/B 테스트 후 결정",
      ],
    },
    {
      title: "사진 기록 + 한 줄 메모",
      details: [
        "미션 수행 후 사진 업로드(필수) + 한 줄 메모(선택)로 기록 완료",
        "사진 형태는 자유: 직접 촬영, 음식 사진, 스크린 캡쳐 등",
        "최소 입력, 최소 탭으로 기록의 허들을 낮춤",
      ],
    },
    {
      title: "캘린더 기반 아카이빙",
      details: [
        "24절기 기준 15일 단위 달력 형태",
        "미션 수행하면 해당 날짜 칸에 사진이 아카이빙",
        "기록이 쌓이는 것이 시각적으로 보이는 구조",
        "레이아웃: 캘린더 형식(1안) vs 5x3 그리드(2안) → UT 결정",
      ],
    },
  ],
  shouldHave: [
    { title: "절기별 리포트 카드", details: ["절기 끝날 때 \"이번 절기 나의 기록\" 요약 카드 자동 생성", "SNS 공유 가능 → 바이럴 도구"] },
    { title: "캘린더 꾸미기", details: ["미션 달성 시 스티커·배경 등 아이템 지급", "최소한의 보상 요소"] },
  ],
  couldHave: [
    { title: "연간 아카이브 리포트", details: ["1년 기록 총결산 \"나의 2026년 계절 리포트\"", "유료 프리미엄 기능"] },
    { title: "다른 사용자의 계절 활동 탐색", details: ["커뮤니티/소셜 요소", "UT Q8 결과에 따라 도입 여부 검토"] },
    { title: "날씨 기반 미션 추천", details: ["사용자 위치의 실시간 날씨 데이터 반영"] },
    { title: "이벤트성 미션", details: ["첫눈, 벚꽃 개화 등 한정 미션 자동 발생"] },
    { title: "iOS 위젯", details: ["홈/잠금 화면에서 현재 절기 + 미션 미리보기"] },
  ],
};

// S07: UT 결정사항
export const utDecisions = [
  { item: "캘린더 레이아웃", optionA: "캘린더 형식", optionB: "5x3 그리드 형식", method: "A/B 선호도 테스트" },
  { item: "미션 부여 UI", optionA: "카드형", optionB: "모달형", method: "A/B 선호도 테스트" },
  { item: "소셜/탐색 기능 필요성", optionA: "프라이빗 유지", optionB: "다른 사용자 활동 탐색 추가", method: "Q8 응답 분석" },
  { item: "미션 매력도", optionA: "-", optionB: "-", method: "미션 확인 후 행동 의향 평가" },
  { item: "기록 부담감", optionA: "-", optionB: "-", method: "사후 설문 부담감 평가" },
];

// S08: 사용자 시나리오
export const userScenario = [
  {
    step: 1,
    title: "계기 — 선제적 넛지",
    description: "퇴근 후 폰을 보는데 앱 알림: \"오늘부터 곡우(穀雨)예요. 봄비가 내리는 절기, 곡우가 5일 남았어요.\"",
    core: "\"OO 시즌이에요\"가 아니라, 시간 제한을 체감하게 만든다",
  },
  {
    step: 2,
    title: "미션 확인 + 선택",
    description: "앱을 열면 곡우 절기 미션 목록이 보임. \"봄비 소리 듣기\", \"출근길에 새싹 찾아 사진 찍기\", \"제철 딸기 먹어보기\" 등",
    core: "모두 혼자서, 일상 동선 안에서 할 수 있는 것",
  },
  {
    step: 3,
    title: "행동 + 사진 기록",
    description: "\"봄비 소리 듣기\" 선택 → 점심시간에 창문을 열고 빗소리를 들으며 사진 한 장 촬영. 한 줄 메모: \"오늘 처음으로 봄비 냄새를 제대로 맡았다\"",
    core: "사진 필수. 미션이 \"일상을 새롭게 보는 경험\"이 된다",
  },
  {
    step: 4,
    title: "캘린더에 아카이빙",
    description: "미션 완료! 캘린더 해당 날짜 칸에 사진이 기록됨. 기록이 쌓일수록 캘린더가 채워지는 것이 눈에 보임.",
    core: "시각적으로 축적이 보이는 구조",
  },
  {
    step: 5,
    title: "절기 리포트 — 단기 가치 + 바이럴",
    description: "15일 후 절기 끝. \"이번 곡우, 당신은 3개의 봄을 경험했어요\" 리포트 카드 생성. 인스타 스토리에 공유 → 친구가 보고 앱 다운로드",
    core: "스포티파이 Wrapped 전략 벤치마크",
  },
  {
    step: 6,
    title: "장기 가치 — 충만감",
    description: "1년이 지나면 24절기 아카이브 완성. \"올해 이런 걸 했었구나\" → 자기 삶에 대한 충만감.",
    core: "최종 목표: 1년을 돌아봤을 때의 충만감",
  },
];

// S09: 경쟁사 분석
export const competitorAnalysis = {
  competitors: [
    { name: "투두메이트, Planit", type: "일정관리앱", diff: "생산성 중심. 계절 맥락 없음. \"뭘 해야 할지\" 제안하지 않음" },
    { name: "One Year", type: "감성 일기 앱", diff: "미니멀 기록. 절기·미션 없음. 기록의 계기를 제공하지 않음" },
    { name: "꼬박 일기", type: "다이어리앱", diff: "감정 표현 중심. 계절 연계 없음. 행동 유도 없음" },
    { name: "Day One", type: "다이어리앱", diff: "범용 기록 앱. 시간 제한성(희소성)을 활용하지 못함" },
    { name: "비리얼(BeReal)", type: "소셜", diff: "매일 동시 촬영 재미. 계절 맥락 없음. 매일 해야 하는 부담감" },
    { name: "인스타그램", type: "SNS", diff: "제철 정보는 풍부하나, 알림→행동 전환 없음. 오히려 뒤늦은 후회 유발" },
    { name: "Forest", type: "집중앱", diff: "게이미피케이션 + 감성 보상 성공 사례. 단, 기록 기능 없음" },
  ],
  differentiation:
    "인스타그램이 \"계절이 지나간 후 후회를 만드는 공간\"이라면, 이 서비스는 \"계절이 지나가기 전에 경험하게 만드는 공간\"이다.",
};

// S10: 수익 모델
export const revenueModel = [
  { source: "절기별 리포트 (무료)", timing: "런칭부터", role: "바이럴 → 신규 유저 유입", detail: "절기 끝날 때마다 SNS 공유용 리포트 카드 자동 생성. 연 24회 바이럴 접점" },
  { source: "연간 아카이브 리포트 (유료)", timing: "서비스 1년 후", role: "프리미엄 수익", detail: "\"나의 2026년 계절 리포트\". 절기별 리포트가 예고편 역할" },
  { source: "절기 스폰서십", timing: "사용자 확보 후", role: "확장 수익", detail: "\"이번 절기는 ○○이 함께합니다\" 형태의 브랜디드 스폰서십" },
  { source: "광고 기반 수익 (미정)", timing: "팀 논의 후 결정", role: "기본 수익", detail: "서비스 분위기를 해치지 않는 방식으로 팀 논의 후 구체화" },
];

// S11: 성공 지표
export const successMetrics = {
  ut: [
    { hypothesis: "사용자는 \"계절을 놓친 후회\"에 공감한다", method: "사전 설문 공감도 (5점 척도)", criteria: "4인 중 3인 이상 4점 이상" },
    { hypothesis: "절기 미션을 보고 \"해볼 만하다\"고 느낀다", method: "사후 설문 미션 매력도 (5점 척도)", criteria: "평균 3.5점 이상" },
    { hypothesis: "사진 기록 과정이 부담스럽지 않다", method: "사후 설문 부담감 역질문 (5점 척도)", criteria: "평균 4점 이상" },
    { hypothesis: "실제 사용 의향이 있다", method: "사후 설문 사용 의향 (5점 척도)", criteria: "4인 중 3인 이상 4점 이상" },
    { hypothesis: "핵심 흐름이 직관적이다", method: "태스크 완료율 (Maze)", criteria: "75% 이상" },
  ],
  postLaunch: [
    { metric: "절기당 미션 참여율", description: "1절기(15일) 동안 미션을 1개 이상 수행한 사용자 비율" },
    { metric: "절기별 리포트 공유율", description: "리포트 생성 후 SNS 공유까지 이어진 비율" },
    { metric: "절기 리텐션", description: "연속 2절기 이상 미션 수행한 사용자 비율" },
    { metric: "사용자 감정 만족도", description: "절기 종료 후 만족도 설문 (정성적)" },
  ],
};

// S12: UT 계획
export const utPlan = {
  goal: "프로토타입을 통해 서비스 전제 검증(핵심 감정 공감, 미션 매력도)과 사용성 검증(핵심 흐름 직관성) 및 A/B 테스트(캘린더 레이아웃, 미션 부여 UI)를 진행한다.",
  participants: [
    "최소 4인 이상",
    "20~30대 직장인 또는 대학생",
    "SNS(인스타그램 등) 주 1회 이상 사용",
    "스크리닝: \"최근 1년 안에 '이번 시즌에 OO 못 했네...' 하고 아쉬웠던 경험이 있나요?\" → \"예\"",
  ],
  mazeBlocks: [
    { block: 1, type: "Welcome Screen", content: "테스트 안내" },
    { block: 2, type: "사전 질문", content: "제철/계절 챙기는 정도, 활동 정보 경로, 어려운 점, 작년 활동, 기록 방식" },
    { block: 3, type: "사전 질문 (Open)", content: "작년에 아쉽게 놓쳤던 계절 활동" },
    { block: 4, type: "Mission 테스트", content: "Task 1: 미션 인증 사진 확인 / Task 2: 미션 내용 확인 / Task 3: 미션 참여" },
    { block: 5, type: "A/B 테스트", content: "캘린더 vs 그리드, 카드형 vs 모달형" },
    { block: 6, type: "사후 질문", content: "미션 매력도, 기록 부담감, 사용 의향, 기대 기능" },
    { block: 7, type: "사후 질문 (Open)", content: "불편하거나 궁금한 점" },
    { block: 8, type: "Thank You", content: "감사 인사" },
  ],
  timeline: [
    { date: "~4/6 (일)", task: "피그마 프로토타입 완성 + Maze 세팅" },
    { date: "~4/9 (수)", task: "UT 대상자 리크루팅 완료 (4인+)" },
    { date: "~4/10 (목) 자정", task: "UT 사전 과제 노션 템플릿 제출" },
    { date: "4/11~4/16", task: "UT 진행 (Maze 테스트 배포 및 응답 수집)" },
    { date: "4/17~", task: "UT 결과 분석 및 미확정 사항 결정" },
  ],
};

// S13: 리스크 인식
export const riskAwareness = [
  { risk: "콘텐츠 소진", severity: "높음" as const, description: "24절기별 미션, 2년차부터 반복 가능성", mitigation: "사용자 생성 미션, AI 기반 미션 추천, 날씨 기반 동적 미션 등 검토" },
  { risk: "핵심 가치 체감까지 시간이 오래 걸림", severity: "높음" as const, description: "1년 아카이브의 충만감", mitigation: "절기별 리포트로 15일 단위의 단기 가치 제공" },
  { risk: "앱이 오히려 후회를 유발할 위험", severity: "중간" as const, description: "놓친 절기 = 실패 인식", mitigation: "서비스 원칙 \"죄책감을 절대 주지 않는다\"를 UX 전반에 적용" },
  { risk: "사진 필수가 기록의 허들이 될 수 있음", severity: "중간" as const, description: "사진 촬영 부담", mitigation: "미션 자체를 사진으로 남기기 쉬운 것 위주로 설계. 스크린 캡쳐도 허용" },
];

// S14: 기술 도전 과제
export const techChallenges = {
  design: [
    { challenge: "절기별 비주얼 시스템 설계", description: "하나의 디자인 시스템으로 24가지 계절감을 표현하는 방법 설계", value: "디자인 시스템 설계 역량" },
    { challenge: "감정을 유발하는 UX 라이팅", description: "\"죄책감을 주지 않는다\"는 원칙을 모든 터치포인트에 반영", value: "UX 라이팅 전문성" },
    { challenge: "절기별 리포트 카드 템플릿", description: "SNS 공유를 전제로 한 리포트 카드 디자인", value: "바이럴 디자인 + 템플릿 시스템" },
  ],
  server: [
    { challenge: "절기 기반 스케줄링 시스템", description: "매년 날짜가 다른 24절기를 천문 데이터 기반으로 관리", value: "도메인 특화 스케줄링 시스템" },
    { challenge: "미션 추천/배포 로직", description: "미션 난이도 배분, 사용자 자유 선택 기반 배포", value: "추천 시스템 설계" },
    { challenge: "리포트 생성 엔진", description: "절기별/연간 사용자 기록 데이터 자동 집계", value: "데이터 집계 파이프라인" },
    { challenge: "날씨 기반 미션 추천 (확장)", description: "사용자 위치 기반 실시간 날씨 데이터 연동", value: "외부 API 연동 + 추천 알고리즘" },
  ],
  ios: [
    { challenge: "절기 전환 애니메이션/인터랙션", description: "절기가 바뀔 때 \"계절이 바뀌는 느낌\"을 SwiftUI 기반 커스텀 트랜지션으로 구현", value: "SwiftUI 커스텀 애니메이션" },
    { challenge: "카메라 + 기록 UX 최적화", description: "사진 촬영 → 한 줄 메모 → 기록 완료까지를 최소 탭으로 구현", value: "네이티브 기능 최적화" },
    { challenge: "캘린더 커스텀 UI", description: "절기 단위로 구분되고 사진이 아카이빙되는 커스텀 캘린더 뷰", value: "복잡한 커스텀 UI 컴포넌트" },
    { challenge: "다이나믹 아일랜드 활용", description: "현재 절기 D-day, 미션 상태를 Live Activity + 다이나믹 아일랜드로 표시", value: "ActivityKit + 다이나믹 아일랜드" },
    { challenge: "위젯 (확장)", description: "홈/잠금 화면에서 현재 절기 + 미션 미리보기", value: "WidgetKit 활용" },
  ],
};

// S15: 향후 검토 사항
export const futureConsiderations = [
  { item: "팀 한 문장 합의", description: "\"이 서비스를 한 문장으로 말하면?\"에 대한 팀원 전체 합의 진행" },
  { item: "온보딩 타입 분류", description: "MBTI 스타일 사용자 타입 분류 → 맞춤 미션 제공 여부 팀 논의 후 결정" },
  { item: "소셜/탐색 기능", description: "UT Q8 결과 분석 후 도입 여부 결정" },
  { item: "서비스 네이밍", description: "서비스 방향 확정 후 후보 중 최종 결정" },
  { item: "스포티파이 Wrapped 전략", description: "절기별/연간 리포트 설계 시 벤치마크" },
  { item: "방향 A 기획안", description: "\"기록 습관 형성 중심\" 대안 기획서를 팀 논의 자료로 활용" },
];
