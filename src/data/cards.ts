import chessSimulPoster from '../assets/ChessSimul-poster.jpg';
import chessSimulVideo from '../assets/ChessSimul.mp4';
import exammakerPoster from '../assets/Exammaker-poster.jpg';
import exammakerVideo from '../assets/Exammaker.mp4';
import hangulPlayPoster from '../assets/hangul-play-poster.jpg';
import synergyNetworkImg from '../assets/synergy-network.jpg';
import wcHintCoinsImg from '../assets/wc-hint-coins.jpg';
import wcOvenRaceImg from '../assets/wc-ovenrace-continue.jpg';
import wcShopBundleImg from '../assets/wc-shop-bundle.jpg';
import { WIREFRAME_DATA } from './profile';
import type { CardData, CardId } from './types';

export const CARD_C1_DIAG: CardData = {
  id: 'c1-diag',
  kind: 'boxes',
  label: '01-1 · 현황 진단 & Core Value',
  labelTone: 'accent',
  boxPadding: 'md',
  boxes: [
    {
      heading: '강점 (Core Value)',
      headingTone: 'ink1',
      body: '30,000+ 스테이지 볼륨, 본편 스테이지 간 강제 전면 광고 없음(자발적 RV 중심).',
    },
    {
      heading: '상점 실측 · 단일 과제 집중',
      headingTone: 'accent',
      body: '₩3,300·₩6,600 특가와 ₩9,900~₩44,000+ 번들이 탄탄함. 신상품 추가보다 기존 상점 전환을 부르는 코인 Sink 정상화가 핵심.',
    },
  ],
  evidenceImages: [
    {
      src: wcShopBundleImg,
      alt: '상점 현금 힌트 번들 실측',
      caption: '₩9,900~₩44,000 상시 힌트 번들 라인업',
    },
  ],
};

export const CARD_C1_SKU: CardData = {
  id: 'c1-sku',
  kind: 'boxes',
  label: '01-2 · 실측 병목 발견',
  labelTone: 'slate',
  boxPadding: 'md',
  boxes: [
    {
      heading: '병목 1 · 코인 Sink 불균형',
      headingTone: 'ink1',
      body: '본편 힌트(100·200·300코인) 대비 오븐 레이스 이어하기는 횟수 무제한 15코인(+30초) 고정(최저가 1/6 이하)으로 무료 코인이 소진되지 않음.',
    },
    {
      heading: '병목 2 · 실패 구간 RV 공백',
      headingTone: 'accent',
      body: '진입(10코인/1일 1회 RV)과 달리 8/14 타임오버 팝업에 RV가 없어 코인 Hoarding 무과금층이 그대로 이탈.',
    },
  ],
  evidenceImages: [
    {
      src: wcHintCoinsImg,
      alt: '본편 Vanilla 04 어려움 힌트 단가',
      caption: '본편 우측 자발적 RV, 힌트 단가(100·200·300코인)',
    },
    {
      src: wcOvenRaceImg,
      alt: '오븐 레이스 타임오버 팝업 실측',
      caption: '진입 10코인 차감, 타임오버 팝업',
    },
  ],
};

export const CARD_C1_BENCH: CardData = {
  id: 'c1-bench',
  kind: 'table',
  label: '01-3 · 글로벌 퍼즐 3종 비교 (본편·이벤트 분리)',
  labelTone: 'accent',
  headers: [
    { text: '비교 항목', className: 'w-16' },
    { text: 'Word Cookies!', tone: 'accent' },
    { text: 'Wordscapes' },
    { text: 'Royal Match' },
  ],
  rows: [
    {
      label: '콘텐츠 볼륨',
      labelMuted: true,
      cells: [
        { content: [{ text: '30,000+', strong: true }] },
        { content: ['6,000+ · Master'] },
        { content: ['지속 업데이트'] },
      ],
    },
    {
      label: '[본편] 광고',
      labelMuted: true,
      cells: [
        { content: [{ text: '전면 광고 없음', strong: true }, { br: true }, '(RV 위주)'] },
        { content: ['전면 광고 노출'] },
        { content: ['광고 없음'] },
      ],
    },
    {
      label: '[본편] 소모',
      labelMuted: true,
      cells: [
        { content: ['제한 없음 ·', { br: true }, '100~300 힌트'] },
        { content: ['제한 없음 ·', { br: true }, '코인 힌트'] },
        { content: ['이동 횟수 제한'] },
      ],
    },
    {
      label: '[이벤트/실패]',
      labelMuted: true,
      cells: [
        { content: ['진입 1일 1회 RV ·', { br: true }, '고정 15코인'] },
        { content: ['Mt. Fortune 등', { br: true }, '코인·RV'] },
        { content: ['실패 직후', { br: true }, '점증 코인 이어하기'] },
      ],
    },
  ],
};

export const CARD_C1_SOL: CardData = {
  id: 'c1-sol',
  kind: 'boxes',
  label: '01-4 · 개선 제안 — 2트랙 & 카니발라이제이션 방어',
  labelTone: 'slate',
  boxPadding: 'md',
  boxes: [
    {
      heading: '제안 1 · 점증형 이어하기 (15 → 30 → 50코인)',
      headingTone: 'ink1',
      body: '1회차(15코인)는 유지하고 반복 비용을 상향해 코인 Sink 정상화 및 상점 번들 전환 유도. 3회차(50코인)도 본편 최저가 힌트(100)의 절반이라 반발 최소화.',
    },
    {
      heading: '제안 2 · 세그먼트 격리 RV (+30초)',
      headingTone: 'slate',
      body: '비과금·미소비 세그먼트의 달성률 70% 이상 1차 타임오버 시 라운드당 1회만 +30초 연장 RV를 격리 노출해 기존 코인 소비층 잠식을 방어.',
    },
  ],
};

export const CARD_C1_WF: CardData = {
  id: 'c1-wf',
  kind: 'wireframe',
  label: '01-5 · 인게임 화면 비교 — As-Is / To-Be',
  labelTone: 'accent',
  wireframe: WIREFRAME_DATA,
};

export const CARD_C1_SPEC: CardData = {
  id: 'c1-spec',
  kind: 'table',
  label: '01-6 · 협업 스펙표 & A/B 테스트 검증 지표',
  labelTone: 'slate',
  headers: [{ text: '구분' }, { text: '조건 / 지표' }, { text: '제한 / 목적' }],
  rows: [
    {
      label: '점증 이어하기',
      cells: [{ content: ['타임오버 시 15→30→50코인'] }, { content: ['3회 이후 50 고정 · 테이블 수정'] }],
    },
    {
      label: '세그먼트 격리 RV (+30초)',
      cells: [{ content: ['70%↑·비과금·미소비 1차'] }, { content: ['판당 1회 · 진입 RV SDK 재활용'] }],
    },
    {
      label: '핵심 KPI',
      cells: [{ content: ['1인당 코인 소모량 · 이벤트 완주율 · RV 시청률'], colSpan: 2 }],
    },
    {
      label: '가드레일 · NS',
      cells: [{ content: ['재방문/이탈률 · 기존 15코인 사용률 · ARPDAU(IAA+IAP 순증)'], colSpan: 2 }],
    },
  ],
};

export const CARD_C2_STORY: CardData = {
  id: 'c2-story',
  kind: 'trailer-story',
  label: '02-1 · Blunder to Brilliant',
  labelTone: 'accent',
  title: '직접 제작·스팀 출시 준비 과정에서 잡은 밸런스',
  body: [
    '체스 로그라이크 게임을 처음부터 끝까지 만들어 현재 ',
    { text: '스팀 출시를 기다리고', strong: true, tone: 'ink1' },
    ' 있습니다. 중반부 난이도 벽과 재화 부족을 잡기 위해, ',
    { text: '대량의 자동화 헤드리스 시뮬레이터', strong: true, tone: 'ink1' },
    '를 직접 만들어 데이터를 확인하며 수치를 다듬었습니다.',
  ],
};

export const CARD_C2_CHART: CardData = {
  id: 'c2-chart',
  kind: 'chart',
  label: '02-2 · 자동화 헤드리스 시뮬레이터 & 밸런스',
  labelTone: 'slate',
  subtitle: '원하는 판 수를 설정해 돌리는 대량 헤드리스 시뮬레이션',
  chartKind: 'balance',
  chartImage: {
    src: synergyNetworkImg,
    alt: 'Blunder to Brilliant 시너지 클러스터 네트워크 그래프',
    caption: '시뮬레이션 기반 시너지 네트워크 그래프',
  },
  media: {
    src: chessSimulVideo,
    poster: chessSimulPoster,
    alt: 'Blunder to Brilliant 자동화 헤드리스 시뮬레이터 구동 영상',
    toggleLabels: ['시뮬레이터 영상', '시너지 그래프'],
  },
};

export const CARD_C3_OVERVIEW: CardData = {
  id: 'c3-overview',
  kind: 'paragraphs',
  label: '03-1 · 한글 워드',
  labelTone: 'accent',
  title: '원래 있던 보드게임을 직접 구현한 시도',
  paragraphs: [
    [
      '원래 있던 오프라인 보드게임의 규칙과 재미를 ',
      { text: '직접 디지털로 구현', strong: true, tone: 'ink1' },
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
      { text: '② Photon 멀티플레이:', strong: true, tone: 'ink1' },
      ' 다른 유저와 대전할 수 있도록 온라인 멀티플레이를 구현했습니다.',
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
    { imageKey: 'case3a', alt: '한글 워드 플레이', poster: hangulPlayPoster, placeholderLines: ['+ 플레이 화면', '올리기'] },
    { imageKey: 'case3b', alt: '한글 워드 리더보드', placeholderLines: ['+ 리더보드·대전', '올리기'] },
  ],
};

export const CARD_C4_STORY: CardData = {
  id: 'c4-story',
  kind: 'paragraphs',
  label: '04-1 · ExamMaker',
  labelTone: 'accent',
  title: 'AI가 만든 문제를 편집해 시험지로 출력하는 도구',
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
    src: exammakerVideo,
    poster: exammakerPoster,
    alt: 'ExamMaker AI JSON 시험지 변환 및 인쇄 영상',
    toggleLabels: ['실행 영상', 'JSON 구조'],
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
