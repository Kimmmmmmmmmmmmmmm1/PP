import chessSimulGif from '../assets/ChessSimul.gif';
import exammakerGif from '../assets/Exammaker.gif';
import { WIREFRAME_DATA } from './profile';
import type {
  Case01Doc,
  Case02Doc,
  Case03Doc,
  Case04Doc,
  ClosingDoc,
  CoverLetterDoc,
  DocumentsData,
  SheetMetaMap,
} from './types';

export const SHEET_META: SheetMetaMap = {
  coverletter: { badge: '자기소개서', title: '김동현 자기소개서' },
  'case-01': { badge: '01 · WORD COOKIES!®', title: 'Word Cookies!® 역기획 상세 정리' },
  'case-02': { badge: '02 · 스팀 출시 준비 · 밸런싱', title: '블런더 투 브릴리언트 전체 보기' },
  'case-03': { badge: '03 · 보드게임 Unity 구현', title: '한글 워드 전체 보기' },
  'case-04': { badge: '04 · TypeScript + AI', title: 'ExamMaker 전체 보기' },
  closing: { badge: '★ STAGE CLEAR', title: '마무리 및 연락처' },
};

export const COVER_LETTER_DOC: CoverLetterDoc = {
  id: 'coverletter',
  label: '자기소개서 · COVER LETTER',
  title: '취미로 시작해 스팀 출시 준비까지, 이제는 유저와 서비스를 끝까지 챙기는 게임 PM으로',
  sections: [
    {
      heading: '1. 게임메이커와 게임잼에서 시작된 게임 제작의 즐거움',
      body: '초등학교에서 중학교 시절, ‘게임메이커(GameMaker)’라는 툴을 우연히 접하면서 직접 게임을 만드는 취미를 갖게 되었습니다. 처음에는 간단한 조작이나 화면을 띄우는 것만으로도 재미있었고, 이후에는 네이버 카페에서 열리는 소규모 게임잼에 틈틈이 참가하며 짧은 기간 안에 게임 하나를 완성해 올리는 경험을 쌓았습니다. 다른 사람들이 제가 만든 게임을 직접 해보고 댓글로 피드백을 남겨 줄 때의 보람이 컸고, 자연스럽게 취미를 계속 발전시킬 수 있었습니다.',
    },
    {
      heading: '2. 대학 진학 이후, 취미를 직업으로 구체화한 과정',
      body: '대학(아주대학교 디지털미디어학과)에 진학한 뒤에는 취미에 머무르지 않고 게임을 전문적으로 만들고 다루는 일을 직업으로 삼고 싶다는 목표가 분명해졌습니다. 본격적으로 Unity와 C#을 익히며 9개월 동안 체스 로그라이크 ‘블런더 투 브릴리언트(블블)’를 직접 제작해 현재 스팀 출시를 앞두고 있으며, 3개월 동안 원래 있던 오프라인 보드게임을 Unity로 직접 옮긴 ‘한글 워드’를 구현하며 단어 검증 로직과 PlayFab 리더보드·멀티플레이 기능까지 붙여 보았습니다. 특히 스팀 출시를 준비하는 과정에서 감에만 의존하지 않으려고 대량의 자동화 헤드리스 시뮬레이터를 직접 만들어 돌려보며 스테이지 난이도와 재화 밸런스를 잡아 본 경험은, 유저 행동을 숫자로 확인하는 습관을 만들어 주었습니다.',
    },
    {
      heading: '3. 비트망고 모바일 퍼즐 사업 PM에 지원하는 이유',
      body: '게임을 직접 만들어 보니 좋은 게임을 완성하는 것만큼이나, 출시 이후 유저가 어디서 재미를 느끼고 어디서 멈추는지 살펴 개선하는 일이 중요하다는 걸 실감했습니다. 비트망고의 ‘Word Cookies!®’를 비롯한 퍼즐 게임을 직접 플레이하며 전면 광고 없는 쾌적한 구조와 라이브 이벤트 구성을 분석해 보았고, 개발과 데이터 구조를 이해하는 장점을 살려 개발·디자인·운영팀과 바로 소통할 수 있는 사업 PM으로 성장하고 싶습니다. 또한 학원·과외 현장의 반복 업무를 줄이기 위해 TypeScript와 JSON 입출력 기반의 AI 시험지 제작 툴(ExamMaker)을 직접 만들어 본 것처럼, AI 도구를 실무에 맞게 활용해 빠르게 정리하고 검증하는 실습생이 되겠습니다.',
    },
  ],
};

export const CASE_01_DOC: Case01Doc = {
  id: 'case-01',
  label: '01 · 역기획 상세 정리 — 비트망고 「Word Cookies!®」',
  title: '전면 광고 없는 강점은 지키고, Oven Race 이탈과 $1.99 공백을 단계적 퍼널로 보완하기',
  overviewTitle: '1. 역기획 개요',
  overviewItems: [
    { label: '대상 게임', text: '비트망고(Bitmango) 대표 모바일 워드 퍼즐 「Word Cookies!®」' },
    {
      label: '목적',
      text: '모바일 퍼즐 게임 사업 PM 핵심 업무(직접 플레이 기반 문제 포착 → 경쟁작·SKU 비교 → 수익화·이벤트 개선안 설계 → 협업 스펙 및 검증 지표 수립)를 실무 수준으로 증명',
    },
    {
      label: '작성 원칙',
      text: '내부 데이터 없이 추정할 수 없는 가상 매출 예측은 배제하고, 직접 플레이 경험·공식 헬프센터 스펙·미국 앱스토어 인기 상위 SKU 등 외부에서 검증 가능한 팩트와 A/B 테스트 검증 설계 중심으로 구성',
    },
  ],
  coreValueTitle: '2. 현황 파악 및 핵심 문제 진단 — 지켜야 할 강점 (Core Value)',
  coreValues: [
    {
      heading: '방대한 콘텐츠 볼륨:',
      body: ' 30,000개 이상의 스테이지와 정기적인 신규 레벨 업데이트로 장기 리텐션 기반 확보',
    },
    {
      heading: '본편 플레이 흐름의 쾌적함:',
      body: " 공식 스토어 핵심 소구점으로 '본편 스테이지 간 강제 전면 광고 없음(No Interstitial Ads)'을 유지하여, 경쟁 워드 퍼즐 대비 방해 없는 플레이 경험 제공",
    },
  ],
  diagnosisTitle: '직접 플레이와 스토어 분석에서 포착한 두 가지 빈틈',
  diagnosisItems: [
    {
      heading: "1) Oven Race의 '진입-실패' 간 UX 및 수익화 단절",
      phenomenon:
        '본편은 시간 제한 없이 느긋하게 단어를 찾는 리듬인 반면, 평일 이벤트인 Oven Race는 60초 안에 여러 단계를 연속 클리어해야 하는 압박형 타임어택 구조다. 진입 단계에서는 10코인 지불 또는 리워드 광고(RV) 시청 무료 참가를 이미 지원해 진입 문턱을 낮춰 두었다.',
      problem:
        '진입부에는 RV를 적극 활용하면서도, 정작 1~2단어만 남기고 시간이 종료(실패)되는 시점에는 100코인 이어하기와 처음부터 재도전만 존재한다. 코인이 부족한 유저는 아까움과 피로감으로 이벤트에서 즉시 이탈하기 쉬우며, 이미 진입부에서 학습된 RV 문법이나 소액 구제 동선으로 연결되지 못한다.',
    },
    {
      heading: '2) 미국 앱스토어 인기 SKU 기준 소액 가격대($1.99) 공백',
      phenomenon:
        '미국 앱스토어 인기 Top 10 인앱 상품 중 소액 구간($0.99 ~ $4.99)을 확인한 결과, $0.99(1종: 240 coins) 다음으로 $2.99(3종: Piggy Bank, 720 coins, Weekend sale), $3.99(1종: Hard Level Bundle), $4.99(2종: 1340 coins, Premium Pass) 순으로 구성되어 있으며 주력 코인·번들 라인업에 $1.99 구간이 비어 있다.',
      problem:
        '무과금 유저가 실패 직후 첫 결제를 고려할 때 $0.99(240코인 단품)는 번들 매력이 낮고, $2.99는 입문 심리적 저항선이 발생한다. 경쟁작이 $1.99 소액 번들로 첫 결제 문턱을 낮추는 것과 대조적이다.',
    },
  ],
  skuChartTitle: '미국 앱스토어 인기 Top 10 소액 구간($0.99~$4.99) SKU 분포 — Word Cookies!®',
  skuChartNote:
    '$0.99(1종: 240 coins) · $1.99(공백) · $2.99(3종: Piggy Bank, 720 coins, Weekend sale) · $3.99(1종: Hard Level Bundle) · $4.99(2종: 1340 coins, Premium Pass)',
  benchmarkTitle: '3. 글로벌 경쟁 퍼즐 3종 비교 (본편·이벤트 층위 분리)',
  benchmarkIntro:
    "장르 문법이 다른 매치3 퍼즐(Royal Match)은 '실패 직후 맥락형 수익화' 벤치마크 대상으로 한정하여, 본편과 이벤트(실패 발생 구간)를 분리해 비교했다.",
  benchmarkHeaders: [
    { text: '비교 항목' },
    { text: 'Word Cookies!® (비트망고)', tone: 'accent' },
    { text: 'Wordscapes (워드 퍼즐)' },
    { text: 'Royal Match (매치3 벤치마크)' },
  ],
  benchmarkRows: [
    {
      label: '콘텐츠 볼륨',
      cells: [
        [{ text: '30,000+', strong: true }, ' 스테이지 (정기 업데이트)'],
        ['정규 6,000+ 스테이지 및 Master Levels 순환'],
        ['신규 스테이지 지속 업데이트'],
      ],
    },
    {
      label: '[본편] 광고 방식',
      cells: [
        [{ text: '스테이지 간 전면 광고 없음', strong: true }, ' (RV 위주)'],
        ['스테이지 간 전면 광고 노출'],
        ['광고 없음 (IAP 중심)'],
      ],
    },
    {
      label: '[본편] 실패 여부',
      cells: [['시간·횟수 제한 없음 (이완형)'], ['시간·횟수 제한 없음 (이완형)'], ['이동 횟수 제한 (실패가 코어 루프)']],
    },
    {
      label: '[이벤트/실패] 선택지',
      cells: [
        ['Oven Race 진입 시 RV 지원 / 실패 시 100코인 이어하기·재도전'],
        ['Mt. Fortune 등 별도 미니게임에서 코인·RV 활용'],
        ['실패 직후 코인 이어하기 + 맥락형 소액 구제 팩'],
      ],
    },
    {
      label: '미국 스토어 소액 SKU',
      cells: [
        ['$0.99 / $2.99 / $3.99 ', { text: '(인기 코인·번들 중 $1.99 공백)', bold: true, tone: 'accent' }],
        [{ text: '$1.99 번들 운영', strong: true }, ' (Milestone Premium Rewards 등)'],
        ['실패 맥락에 맞춘 소액 구제 번들 적극 운영'],
      ],
    },
  ],
  benchmarkConclusion:
    "본편의 핵심 강점인 '스테이지 간 전면 광고 없음'은 그대로 유지하되, 이미 실패와 긴장감이 발생하는 Oven Race 타임오버 구간에 한해 Royal Match식 맥락형 구제 동선을 워드 퍼즐 문법(RV + $1.99 번들)에 맞게 이식하는 것이 가장 적합하다.",
  wireframeTitle: '4. 구체적 개선 제안 (As-Is vs To-Be 화면 비교)',
  wireframe: WIREFRAME_DATA,
  funnelTitle: 'To-Be · 카니발라이제이션 방어형 단계적 퍼널',
  funnelIntro:
    '무료 RV와 유료 $1.99 팩을 동시에 띄우면 무료 광고 쏠림으로 IAP 전환이 무너지고, 기존 100코인 이어하기 유저까지 무료 RV로 이탈해 코인 소모(Sink)가 감소하는 자기잠식이 발생한다. 또한 상시 상점에 $1.99를 추가할 경우 의도된 가격 앵커링 상품($2.99 Piggy Bank, Weekend Sale 등)의 매출을 잠식할 위험이 있다. 이를 방지하기 위해 보유 코인·실패 차수·과금 이력에 따라 노출을 엄격히 격리·분기한다.',
  funnelSteps: [
    {
      heading: '1. 보유 코인 100 이상 (기존 코인 소모처 보호)',
      headingTone: 'ink1',
      body: ['기존과 동일하게 ', { text: '100코인 이어하기만 우선 노출', strong: true, tone: 'ink1' }, '하여 인게임 재화 소모(Sink)를 잠식하지 않음.'],
    },
    {
      heading: '2. 보유 코인 100 미만 · 1차 시간 초과 (제안 A: RV +15초 연장)',
      headingTone: 'slate',
      body: [
        '자발적 리워드 광고 시청 시 ',
        { text: '+15초 연장 제공(라운드당 1회)', strong: true, tone: 'ink1' },
        '. 진입부에서 이미 쓰이는 RV 경험을 실패 지점으로 자연스럽게 연결해 무과금 유저의 완주율과 IAA 수익을 동시 보완.',
      ],
    },
    {
      heading: "3. 보유 코인 100 미만 · RV 사용 후 재실패 또는 당일 RV 소진 (제안 B: $1.99 Chef's Rescue Pack)",
      headingTone: 'accent',
      body: [
        '상시 상점이 아닌 진행률 70% 이상 재실패 직후 팝업으로만 ',
        { text: '격리 노출(1일 1회 · 비과금/소과금 타깃 한정)', strong: true, tone: 'ink1' },
        '하여 기존 $2.99 상시 상품과의 가격 간섭을 최소화.',
      ],
    },
  ],
  pricingTitle: "$1.99 Chef's Rescue Pack 구성 및 단가 근거",
  pricingItems: [
    {
      heading: '정가 기준선:',
      body: [
        ' 미국 앱스토어 코인 단가는 240 coins = $0.99(달러당 약 242코인), 720 coins = $2.99(달러당 약 241코인). 이를 $1.99로 단순 환산하면 약 480코인에 해당.',
      ],
    },
    {
      heading: '제안 구성:',
      body: [
        ' ',
        { text: '해당 라운드 즉시 +15초 자동 연장 + 480코인 + 부스터 2종(Hint 1개, Pick 1개) + Boosted Time 15분', strong: true, tone: 'ink1' },
      ],
    },
    {
      heading: '설계 의도 · 즉시 연장 포함:',
      body: [' 결제 직후 다시 100코인 이어하기를 눌러야 하는 이중 마찰을 제거해 실패 구제 경험을 완결.'],
    },
    {
      heading: '설계 의도 · 단가 및 아이템 역할 분리:',
      body: [
        ' 코인 수량만으로 상점 정가 단가(달러당 약 241코인)를 충족시켜 $0.99 단품 대비 명확한 업셀 동기를 부여한다. Hint·Pick은 즉시 활용(이벤트 내 사용 제한 시 본편·다음 라운드 이월 활용 확인 후 조정)하며, Boosted Time 15분은 60초 라운드 구제용이 아니라 클리어 직후 본편 및 연속 플레이 세션 연장을 유도하는 리텐션 장치로 배치한다(최종 구성비는 사내 부스터 코인 원가 기준 1.5~2배 가치로 조정).',
      ],
    },
  ],
  specTitle: '5. 개발·디자인팀 협의용 라이브옵스 적용 조건표',
  specHeaders: [
    { text: '항목' },
    { text: '노출 조건 (Trigger)' },
    { text: '노출 제한 (Cap)' },
    { text: '개발·디자인 협업 포인트' },
  ],
  specRows: [
    {
      label: 'RV +15초 연장',
      cells: [
        ['Oven Race 2단계 이상 · 보유 코인 100 미만 · 1차 시간 초과'],
        ['라운드당 1회 (일일 상한 협의)'],
        ['기존 진입부 RV SDK 호출 로직 재활용, 본편 UX 무영향'],
      ],
    },
    {
      label: '$1.99 Rescue Pack',
      cells: [
        ['진행률 70% 이상 · 보유 코인 100 미만 · RV 연장 소진 후 재실패'],
        ['1일 1회 (비과금/소과금 격리 노출)'],
        ['결제 완료 콜백에 즉시 +15초 연장 트리거 연동, 기존 번들 팝업 템플릿 재활용으로 클라·UI 공수 최소화'],
      ],
    },
  ],
  abTitle: 'A/B 테스트 검증 지표 (성공 지표 vs 가드레일 지표)',
  abHeaders: [{ text: '구분' }, { text: '측정 지표' }, { text: '검증 목적' }],
  abRows: [
    {
      label: '핵심 지표 (KPI)',
      labelTone: 'accent',
      cells: [
        [{ text: 'Oven Race 완주율 / $1.99 첫 구매 전환율 / 이벤트 참여자 D7 리텐션', strong: true }],
        ['이탈 완화 및 소액 첫 결제 전환 효과 검증'],
      ],
    },
    {
      label: '가드레일 지표 (Guardrail)',
      labelTone: 'slate',
      cells: [
        ['기존 100코인 이어하기 사용률 및 코인 소모량'],
        ['무료 RV 도입으로 인한 기존 코인 Sink 잠식 여부 감시'],
      ],
    },
    {
      label: '가드레일 지표 (Guardrail)',
      labelTone: 'slate',
      cells: [
        ['$2.99·$4.99 기존 상품 구매율 및 매출 변화'],
        ['$1.99 격리 노출이 상위 가격대 다운셀링을 유발하는지 감시'],
      ],
    },
    {
      label: '종합 지표 (North Star)',
      labelTone: 'ink1',
      cells: [
        [{ text: 'ARPDAU (IAA + IAP 합산 순증 여부)', strong: true }],
        ['광고·인앱 간 단순 이동이 아닌 순수 수익 증대 확인'],
      ],
    },
  ],
  effectsTitle: '6. 기대 효과 (논리적 방향성)',
  effectsItems: [
    {
      heading: '무과금 유저:',
      headingTone: 'slate',
      body: ' 보유 코인이 부족해 포기하던 라운드를 RV로 한 번 더 도전하게 되어 이벤트 완주율 개선 및 IAA(리워드 광고) 노출 증대',
    },
    {
      heading: '잠재 과금 유저:',
      headingTone: 'accent',
      body: ' 기존 코인 소모처와 $2.99 상시 상품을 잠식하지 않는 격리된 재실패 맥락에서 $1.99 즉시 구제 번들을 경험하며 첫 결제 문턱 완화 및 세션 연장 유도',
    },
  ],
};

export const CASE_02_DOC: Case02Doc = {
  id: 'case-02',
  label: '02 · 블런더 투 브릴리언트 · 스팀 출시 준비 중 (9개월)',
  title: '체스 로그라이크를 제작해 스팀 출시를 앞두고, 대량의 자동화 헤드리스 시뮬레이터로 밸런스를 잡은 기록',
  trailerBtnLabel: '▶ 트레일러 영상 보기',
  editorBtnLabel: '영상 링크 설정',
  trailerPlaceholder: 'https://youtu.be/... 게임 트레일러 링크 입력',
  body: [
    '9개월 동안 체스 로그라이크 게임을 기획·개발해 현재 스팀 출시를 기다리고 있습니다. 이 섹션은 그 제작 과정 중에서도 ',
    { text: '스팀 출시 전 스테이지 난이도와 재화 밸런스를 다듬었던 작업', strong: true, tone: 'ink1' },
    '입니다. 사람이 직접 테스트 플레이만 해서는 중반부에 승률이 확 꺾이거나 재화가 마르는 구간을 전부 잡기 어려워서, 원하는 시뮬레이션 판 수를 자유롭게 설정해 돌릴 수 있는 대량의 자동화 헤드리스 시뮬레이터를 만들어 데이터를 확인하며 수치를 조정했습니다.',
  ],
  simulatorMediaTitle: '대량의 자동화 헤드리스 시뮬레이터 구동 화면 (Blunder to Brilliant)',
  simulatorMediaSrc: chessSimulGif,
  simulatorMediaCaption:
    '난이도 계수·경제 수치·유물/인장 데이터를 JSON으로 불러와 원하는 시뮬레이션 판 수를 설정해 대량으로 자동 실행하고, 스테이지별 생존율과 주요 패배 원인을 실시간 집계하는 자체 제작 헤드리스 밸런싱 툴',
  chartTitle: '시뮬레이션 기반 밸런스 조정 전후 (스테이지별 클리어율 변화)',
};

export const CASE_03_DOC: Case03Doc = {
  id: 'case-03',
  label: '03 · 한글 워드 · 기존 보드게임 Unity 구현 (3개월 · Unity / C# / PlayFab)',
  title: '원래 있던 보드게임을 Unity로 직접 구현하며 단어 검증부터 리더보드·멀티플레이까지 붙여본 시도',
  intro:
    '3개월 동안 원래 있던 오프라인 보드게임을 Unity와 C#으로 직접 구현해 본 프로젝트입니다. 보드게임의 규칙과 재미를 디지털 환경으로 옮기면서, 한글 단어 판정과 온라인 경쟁 요소가 실제 게임 안에서 어떻게 맞물리는지 직접 부딪히며 익혔습니다.',
  pillars: [
    {
      heading: '1. 기존 보드게임 규칙의 디지털화 · 한글 단어 검증',
      body: '오프라인 보드게임에서는 플레이어끼리 합의해 넘어가던 단어 판정을 디지털에서는 시스템이 즉시 처리해야 했습니다. 한글의 넓은 음절 조합과 사전 표제어 범위를 정리해 검증 로직을 짜면서, 보너스 단어 인정이나 힌트 UX가 플레이 만족도에 미치는 영향을 직접 겪었습니다.',
    },
    {
      heading: '2. PlayFab 리더보드와 멀티플레이',
      body: '혼자 푸는 퍼즐에 목표 의식을 주기 위해 PlayFab을 붙여 점수 저장과 랭킹 보드를 구현했고, 다른 유저와 붙는 멀티플레이 모드도 함께 개발했습니다. 매칭 대기 시간, 점수 동기화, 비정상 점수 차단 등 라이브 운영에서 챙겨야 할 포인트를 몸으로 익혔습니다.',
    },
    {
      heading: '3. PM 관점에서 남은 감각',
      body: '클라이언트와 서버(PlayFab)를 직접 만져봤기 때문에, 이벤트나 상품 개선안을 낼 때 기존 데이터만 바꿔서 바로 할 수 있는지, 새로 개발이 필요한지 감을 잡을 수 있습니다. 개발팀과 일정·스펙을 조율할 때 현실적인 안을 들고 갈 수 있는 밑바탕이 되었습니다.',
    },
  ],
  uploadSlots: [
    { imageKey: 'case3a', alt: '한글 워드 플레이 화면', placeholder: '+ 한글 워드 플레이 화면 올리기' },
    { imageKey: 'case3b', alt: '한글 워드 리더보드 화면', placeholder: '+ 리더보드 · 멀티플레이 화면 올리기' },
  ],
};

export const CASE_04_DOC: Case04Doc = {
  id: 'case-04',
  label: '04 · ExamMaker · TypeScript + JSON + AI 제작 툴',
  title: 'TypeScript와 JSON 입출력으로 AI 문제 제작을 바로 편집·출력하게 만든 도구',
  intro: [
    '학원과 과외에서 학생들 시험지를 매번 직접 타이핑하고 서식을 맞추는 게 번거로워서, ',
    { text: 'TypeScript 기반', strong: true, tone: 'ink1' },
    '으로 직접 만든 시험지 작성 프로그램입니다. 시험지 전체를 ',
    { text: 'JSON 형식으로 내보내고 불러오는 기능', strong: true, tone: 'ink1' },
    '을 붙여, AI에게 정해진 JSON 규격으로 문제를 만들게 한 뒤 프로그램에 바로 불러와 검수하고 인쇄할 수 있게 했습니다.',
  ],
  demoMediaTitle: 'ExamMaker 실제 구동 화면 (AI JSON 불러오기 → 시험지 편집 · 인쇄)',
  demoMediaSrc: exammakerGif,
  demoMediaCaption:
    'AI가 생성한 JSON 파일을 ExamMaker로 바로 불러와 시험지 레이아웃으로 자동 변환하고 검수·인쇄하는 실제 워크플로우',
  callouts: [
    {
      heading: '왜 JSON + TypeScript로 만들었나',
      headingTone: 'ink1',
      body: 'AI가 만든 텍스트를 매번 복사·붙여넣기 하면 서식이 깨지고 오타 검수가 번거롭습니다. TypeScript 인터페이스로 문제·보기·정답·해설 구조를 고정하고 JSON 불러오기를 붙이니, 생성부터 수정·출력까지 흐름이 하나로 이어졌습니다.',
    },
    {
      heading: '게임 사업 PM 업무로 연결되는 지점',
      headingTone: 'slate',
      body: '모바일 게임의 이벤트 조건, 상품 구성, 다국어 문구도 결국 정해진 JSON이나 테이블 형식으로 관리됩니다. 반복되는 문서·데이터 초안 작업에 AI를 안전하게 끼워 넣어 검수 시간을 줄이는 방식으로 실무에 바로 보탬이 되겠습니다.',
    },
  ],
};

export const CLOSING_DOC: ClosingDoc = {
  id: 'closing',
  label: '마무리',
  title: '직접 해보고, 숫자로 확인하고, 팀과 바로 맞춰가겠습니다.',
  body: '비트망고에서 맡게 될 퍼즐 게임을 누구보다 오래 플레이해 보면서 유저가 어디서 멈추는지 먼저 찾겠습니다. 작은 개선이라도 근거를 정리해 팀과 나누고, 실제 반응까지 끝까지 챙기는 실습생이 되겠습니다.',
};

export const DOCUMENTS_DATA: DocumentsData = {
  coverletter: COVER_LETTER_DOC,
  'case-01': CASE_01_DOC,
  'case-02': CASE_02_DOC,
  'case-03': CASE_03_DOC,
  'case-04': CASE_04_DOC,
  closing: CLOSING_DOC,
};
