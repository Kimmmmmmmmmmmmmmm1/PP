import chessSimulGif from '../assets/ChessSimul.gif';
import exammakerGif from '../assets/Exammaker.gif';
import { WIREFRAME_DATA } from './profile';
import type { CardData, CardId } from './types';

export const CARD_C1_DIAG: CardData = {
  id: 'c1-diag',
  kind: 'boxes',
  label: '01-1 · Word Cookies!® 직접 플레이 분석',
  labelTone: 'accent',
  title: '30,000+ 스테이지 · 전면 광고 없는 강점 속 두 가지 빈틈',
  boxPadding: 'lg',
  boxes: [
    {
      heading: '① Oven Race 진입-실패 간 UX·수익화 단절',
      headingTone: 'ink1',
      body: '진입은 10코인/RV 무료 참가를 지원하면서, 60초 타임오버 시엔 100코인·재도전만 남아 코인 부족 시 즉시 이탈합니다.',
    },
    {
      heading: '② 미국 Top 10 SKU 기준 $1.99 가격대 공백',
      headingTone: 'ink1',
      body: '$0.99(1종) 다음이 $2.99(3종)라 주력 번들에 $1.99가 비어 있어 첫 결제 심리적 저항이 발생합니다.',
    },
  ],
};

export const CARD_C1_SKU: CardData = {
  id: 'c1-sku',
  kind: 'chart',
  label: '01-2 · 미국 앱스토어 인기 SKU ($0.99~$4.99)',
  labelTone: 'accent',
  subtitle: '미국 Top 10 인기 소액 SKU 중 $1.99 공백',
  chartKind: 'sku',
};

export const CARD_C1_BENCH: CardData = {
  id: 'c1-bench',
  kind: 'table',
  label: '01-3 · 글로벌 퍼즐 3종 비교 (본편·이벤트 분리)',
  labelTone: 'accent',
  headers: [
    { text: '항목', className: 'w-14' },
    { text: 'Word Cookies!', tone: 'accent' },
    { text: 'Wordscapes' },
    { text: 'Royal Match' },
  ],
  rows: [
    {
      label: '본편 광고',
      labelMuted: true,
      cells: [
        { content: [{ text: '전면 광고 없음', strong: true }] },
        { content: ['매판 전면 광고'] },
        { content: ['광고 없음 (IAP)'] },
      ],
    },
    {
      label: '실패/이벤트',
      labelMuted: true,
      cells: [
        { content: ['진입 RV / 100코인'] },
        { content: ['미니게임 코인·RV'] },
        { content: ['코인 + 구제 팩'] },
      ],
    },
    {
      label: '소액 SKU',
      labelMuted: true,
      cells: [
        { content: ['$0.99 / $2.99 / $3.99', { br: true }, { text: '($1.99 공백)', bold: true, tone: 'accent' }] },
        { content: [{ text: '$1.99 번들', strong: true }, ' 운영'] },
        { content: ['맥락형 소액 팩'] },
      ],
    },
    {
      label: '볼륨',
      labelMuted: true,
      cells: [
        { content: [{ text: '30,000+', strong: true }, ' 스테이지'] },
        { content: ['6,000+ 스테이지'] },
        { content: ['지속 업데이트'] },
      ],
    },
  ],
  footer: [
    '본편 ',
    { text: 'No Interstitial', strong: true, tone: 'ink1' },
    '은 유지하고, Oven Race 실패 구간에만 ',
    { text: 'RV + $1.99 구제 팩', strong: true, tone: 'accent' },
    '을 이식합니다.',
  ],
};

export const CARD_C1_SOL: CardData = {
  id: 'c1-sol',
  kind: 'boxes',
  label: '01-4 · 카니발라이제이션 방어 퍼널 & $1.99 설계',
  labelTone: 'slate',
  boxPadding: 'md',
  boxes: [
    {
      heading: '1단계 (코인 ≥ 100) · 기존 코인 Sink 보호',
      headingTone: 'ink1',
      body: '기존 100코인 이어하기만 노출해 인게임 재화 소모를 잠식하지 않습니다.',
    },
    {
      heading: '2단계 (코인 < 100 · 1차 초과) · 제안 A: RV +15초',
      headingTone: 'slate',
      body: '진입부 RV 문법을 연결해 판당 1회 연장(완주율·IAA 보완).',
    },
    {
      heading: "3단계 (RV 소진 재실패) · 제안 B: $1.99 Chef's Rescue Pack",
      headingTone: 'accent',
      body: '즉시 +15초 + 480코인(달러당 약 241코인) + Hint·Pick + Boosted Time 15분 (1일 1회 격리).',
    },
  ],
};

export const CARD_C1_WF: CardData = {
  id: 'c1-wf',
  kind: 'wireframe',
  label: '01-5 · 인게임 화면 비교 (As-Is / To-Be 분기)',
  labelTone: 'accent',
  wireframe: WIREFRAME_DATA,
};

export const CARD_C1_SPEC: CardData = {
  id: 'c1-spec',
  kind: 'table',
  label: '01-6 · 개발·디자인 협업 스펙 & A/B 검증 지표',
  labelTone: 'slate',
  intro: '자기잠식 방어를 위해 노출 조건·상한과 가드레일 지표를 함께 정의했습니다.',
  headers: [{ text: '항목' }, { text: '조건 · 측정 지표' }, { text: '제한 · 목적' }],
  rows: [
    {
      label: 'RV +15초',
      cells: [{ content: ['2단계↑ · 코인<100 · 1차 초과'] }, { content: ['라운드 1회'] }],
    },
    {
      label: '$1.99 팩',
      cells: [{ content: ['진행 70%↑ · 코인<100 · RV 소진'] }, { content: ['1일 1회 격리'] }],
    },
    {
      label: 'KPI',
      cells: [{ content: ['Oven Race 완주율 · $1.99 첫 구매율 · D7 · ARPDAU'], colSpan: 2 }],
    },
    {
      label: '가드레일',
      cells: [{ content: ['100코인 Sink 및 $2.99·$4.99 매출 잠식 여부 감시'], colSpan: 2 }],
    },
  ],
  footer: ['기존 번들 팝업 템플릿·진입부 RV SDK 재활용으로 클라·UI 공수 최소화'],
};

export const CARD_C2_STORY: CardData = {
  id: 'c2-story',
  kind: 'trailer-story',
  label: '02-1 · 블런더 투 브릴리언트 (9개월 · 스팀 출시 예정)',
  labelTone: 'accent',
  title: '직접 제작·스팀 출시 준비 과정에서 잡은 밸런스',
  body: [
    '체스 로그라이크 게임을 처음부터 끝까지 만들어 현재 ',
    { text: '스팀 출시를 기다리고', strong: true, tone: 'ink1' },
    ' 있습니다. 중반부 난이도 벽과 재화 부족을 잡기 위해, ',
    { text: '대량의 자동화 헤드리스 시뮬레이터', strong: true, tone: 'ink1' },
    '를 직접 만들어 데이터를 확인하며 수치를 다듬었습니다.',
  ],
  trailerBtnLabel: '▶ 트레일러 영상',
  editorBtnLabel: '영상 링크 설정',
  placeholder: '트레일러 URL 붙여넣기',
};

export const CARD_C2_CHART: CardData = {
  id: 'c2-chart',
  kind: 'chart',
  label: '02-2 · 자동화 헤드리스 시뮬레이터 & 밸런스',
  labelTone: 'slate',
  subtitle: '원하는 판 수를 설정해 돌리는 대량 헤드리스 시뮬레이션',
  chartKind: 'balance',
  media: {
    src: chessSimulGif,
    alt: '블런더 투 브릴리언트 자동화 헤드리스 시뮬레이터 구동 GIF',
    toggleLabels: ['시뮬레이터 GIF', '전후 차트'],
  },
};

export const CARD_C3_OVERVIEW: CardData = {
  id: 'c3-overview',
  kind: 'paragraphs',
  label: '03-1 · 한글 워드 (3개월 · 기존 보드게임 Unity 구현)',
  labelTone: 'accent',
  title: '원래 있던 보드게임을 Unity로 직접 구현한 시도',
  paragraphs: [
    [
      '원래 있던 오프라인 보드게임의 규칙과 재미를 ',
      { text: 'Unity·C#으로 직접 구현', strong: true, tone: 'ink1' },
      '해 봤습니다. 사람끼리 판정하던 규칙을 디지털로 옮기며 ',
      { text: '정답 외 유효 단어(보너스 단어) 판정', strong: true, tone: 'ink1' },
      '과 힌트 배분이 재미를 크게 좌우한다는 걸 겪었습니다.',
    ],
    ['보드게임에서는 통하는 단어인데 디지털에서 막히는 불만을 줄이려고 사전 필터링과 스테이지 배치를 여러 번 손봤습니다.'],
  ],
};

export const CARD_C3_TECH: CardData = {
  id: 'c3-tech',
  kind: 'paragraphs',
  label: '03-2 · 단어 검증 · 리더보드 · 멀티플레이',
  labelTone: 'slate',
  paragraphs: [
    [
      { text: '① 단어 검증 로직:', strong: true, tone: 'ink1' },
      ' 사전 데이터를 불러와 입력 단어를 빠르게 대조하고 예외 케이스를 처리했습니다.',
    ],
    [
      { text: '② PlayFab 리더보드:', strong: true, tone: 'ink1' },
      ' 유저 점수 기록·순위표를 연동해 다시 접속할 동기를 만들었습니다.',
    ],
    [
      { text: '③ 멀티플레이 구현:', strong: true, tone: 'ink1' },
      ' 대전 모드를 붙이며 동기화·매칭 대기·어뷰징 방지를 고민했습니다. 덕분에 개발 공수를 이해하며 기획을 조율할 수 있습니다.',
    ],
  ],
};

export const CARD_C3_SCREENS: CardData = {
  id: 'c3-screens',
  kind: 'screens',
  label: '03-3 · 한글 워드 실제 화면 캡처',
  labelTone: 'slate',
  slots: [
    { imageKey: 'case3a', alt: '한글 워드 플레이', placeholderLines: ['+ 플레이 화면', '올리기'] },
    { imageKey: 'case3b', alt: '한글 워드 리더보드', placeholderLines: ['+ 리더보드·대전', '올리기'] },
  ],
};

export const CARD_C4_STORY: CardData = {
  id: 'c4-story',
  kind: 'paragraphs',
  label: '04-1 · ExamMaker (TypeScript · JSON)',
  labelTone: 'accent',
  title: 'TypeScript와 JSON으로 만든 AI 시험지 툴',
  paragraphs: [
    [
      { text: '만든 이유:', strong: true, tone: 'ink1' },
      ' 학원·과외에서 학생들 시험지를 매번 직접 치고 편집하는 게 번거로워 TypeScript로 직접 개발했습니다.',
    ],
    [
      { text: '핵심 기능:', strong: true, tone: 'accent' },
      ' 시험지 데이터를 ',
      { text: 'JSON으로 내보내고 불러오는 기능', strong: true, tone: 'ink1' },
      '을 구현해, AI로 뽑은 문제를 바로 불러와 다듬고 인쇄합니다.',
    ],
  ],
};

export const CARD_C4_FLOW: CardData = {
  id: 'c4-flow',
  kind: 'code',
  label: '04-2 · AI JSON 시험지 변환·인쇄 & 실무 활용',
  labelTone: 'slate',
  code: { title: '중간고사 대비', q: '...', ans: 2 },
  note: [
    { text: 'PM 실무 연결:', strong: true, tone: 'ink1' },
    ' TypeScript 타입으로 JSON 구조를 고정해 두면 AI 결과물이 틀어지지 않습니다. 게임의 이벤트·상품·다국어 테이블 초안 관리에도 똑같이 써먹을 수 있습니다.',
  ],
  media: {
    src: exammakerGif,
    alt: 'ExamMaker AI JSON 시험지 변환 및 인쇄 GIF',
    toggleLabels: ['실행 GIF', 'JSON 구조'],
  },
};

export const CARD_GOAL: CardData = {
  id: 'goal-card',
  kind: 'goal',
  label: '★ STAGE CLEAR · 마무리',
  labelTone: 'slate',
  badge: 'CLEAR',
  title: '직접 해보고, 숫자로 확인하고, 팀과 맞춰가겠습니다.',
  body: '끝까지 플레이해 주셔서 감사합니다. 맡게 될 퍼즐 게임을 누구보다 오래 해보며 작은 개선부터 차근차근 쌓아가겠습니다.',
};

export const CARDS_DATA: Record<CardId, CardData> = {
  'c1-diag': CARD_C1_DIAG,
  'c1-sku': CARD_C1_SKU,
  'c1-bench': CARD_C1_BENCH,
  'c1-sol': CARD_C1_SOL,
  'c1-wf': CARD_C1_WF,
  'c1-spec': CARD_C1_SPEC,
  'c2-story': CARD_C2_STORY,
  'c2-chart': CARD_C2_CHART,
  'c3-overview': CARD_C3_OVERVIEW,
  'c3-tech': CARD_C3_TECH,
  'c3-screens': CARD_C3_SCREENS,
  'c4-story': CARD_C4_STORY,
  'c4-flow': CARD_C4_FLOW,
  'goal-card': CARD_GOAL,
};
