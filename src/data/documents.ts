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
import {
  BLUNDER_TO_BRILLIANT_PROFILE,
  EXAMMAKER_PROFILE,
  HANGUL_WORD_PROFILE,
} from './projectProfiles';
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
  'case-02': { badge: '02 · 스팀 출시 준비 · 밸런싱', title: 'Blunder to Brilliant 전체 보기' },
  'case-03': { badge: '03 · 보드게임 구현', title: '한글 워드 전체 보기' },
  'case-04': { badge: '04 · AI 시험지 제작', title: 'ExamMaker 전체 보기' },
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
      body: '대학(아주대학교 디지털미디어학과)에 진학한 뒤에는 취미에 머무르지 않고 게임을 전문적으로 만들고 다루는 일을 직업으로 삼고 싶다는 목표가 분명해졌습니다. 체스 로그라이크 ‘Blunder to Brilliant’를 직접 제작해 현재 스팀 출시를 앞두고 있으며, 원래 있던 오프라인 보드게임 ‘한글 워드’를 디지털로 구현하며 단어 검증 로직과 온라인 기능을 붙여 보았습니다. 특히 스팀 출시를 준비하는 과정에서 감에만 의존하지 않으려고 대량의 자동화 헤드리스 시뮬레이터를 직접 만들어 돌려보며 스테이지 난이도와 재화 밸런스를 잡아 본 경험은, 유저 행동을 숫자로 확인하는 습관을 만들어 주었습니다.',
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
  title: '오븐 레이스 코인 소모 정상화 및 세그먼트 격리 RV 도입',
  overviewTitle: '1. 역기획 개요',
  overviewItems: [
    { label: '대상 게임', text: '비트망고 대표 모바일 워드 퍼즐 「Word Cookies!®」' },
    {
      label: '목적',
      text: '기존 상점 번들 구조를 전제로 직접 플레이 실측을 통해 포착한 재화 소모불균형과 실패 구간 RV 공백을 진단하고, 단일 과제 중심의 라이브옵스·A/B 검증 스펙을 제시',
    },
    {
      label: '작성 원칙',
      text: '검증되지 않은 가설·가상 매출 예측을 배제하고, 인게임 직접 플레이 실측 스크린샷 3종(상점 번들·본편 힌트 단가·오븐 레이스 이어하기)을 1차 근거로 구성',
    },
  ],
  coreValueTitle: '2. 현황 진단 & Core Value (지켜야 할 강점 및 상점 실측)',
  coreValues: [
    {
      heading: '강점 :',
      body: ' 30,000+ 스테이지의 방대한 콘텐츠 볼륨을 바탕으로, 본편 스테이지 간 강제 전면 광고 없이 자발적 리워드 광고(RV) 중심의 쾌적한 플레이 흐름을 유지한다.',
    },
    {
      heading: '상점 실측 · 단일 과제 집중:',
      body: ' 인게임 상점에 ₩3,300 · ₩6,600 특가 번들과 ₩9,900(1,200코인+각 2개) · 오트밀 번들 ₩22,000(2,940코인+각 5개) · 땅콩 번들 ₩44,000(6,240코인+각 7개) 등 상시 힌트 번들이 이미 촘촘히 구성되어 있다. 따라서 억지 신상품 추가보다 기존 상점으로의 전환 압력을 만드는 재화 소모처 정상화가 핵심 과제다.',
    },
  ],
  shopEvidence: {
    src: wcShopBundleImg,
    alt: 'Word Cookies!® 인게임 상점 현금 힌트 번들 실측 화면',
    caption: '상점 상시 힌트 번들 라인업 (₩9,900~₩44,000)',
  },
  bottleneckTitle: '실측 병목 발견 (본편 힌트 단가 vs 오븐 레이스 이어하기)',
  bottleneckRule:
    '오븐 레이스 규칙: 평일 60초 단일 라운드 목표 단어 달성 이벤트로, 진입 시 10코인(실측 528 → 518코인) 또는 1일 1회 리워드 광고(RV)를 지원한다.',
  bottlenecks: [
    {
      heading: '병목 1 · 코인 소모 불균형:',
      body: ' 본편(Vanilla 04 어려움 기준) 즉시 힌트 1회 소모 단가는 뒤집개 100 · 손가락 200 · 요술봉 300코인인 반면, 오븐 레이스 타임오버 이어하기는 횟수 무제한 15코인(+30초)으로 고정되어 있다. 최저가 힌트의 1/6 이하 수준이라 무료 코인이 충분히 소진되지 않는다.',
    },
    {
      heading: '병목 2 · 실패 구간 RV 공백:',
      body: ' 진입부에는 1일 1회 RV가 이미 구현되어 있으나, 8/14 달성(6개 남음)처럼 아깝게 실패한 타임오버 팝업에는 RV 선택지가 없어 코인을 아끼는무과금층이 광고 시청 없이 그대로 이탈한다.',
    },
  ],
  bottleneckEvidence: [
    {
      src: wcHintCoinsImg,
      alt: 'Word Cookies!® 본편 Vanilla 04 어려움 힌트 단가 및 우측 RV 선물 상자 실측 화면',
      caption: '본편 우측 자발적 RV, 힌트 단가(100·200·300코인)',
    },
    {
      src: wcOvenRaceImg,
      alt: 'Word Cookies!® 오븐 레이스 타임오버 팝업 및 진입 10코인 차감 실측 화면',
      caption: '진입 10코인 차감, 타임오버 팝업',
    },
  ],
  benchmarkTitle: '3. 글로벌 경쟁 퍼즐 3종 비교 (본편·이벤트 층위 분리)',
  benchmarkIntro: '본편의 플레이 리듬과 이벤트/실패 구간의 수익화·소모 문법을 분리해 3종을 비교했다.',
  benchmarkHeaders: [
    { text: '비교 항목' },
    { text: 'Word Cookies!®', tone: 'accent' },
    { text: 'Wordscapes (워드 퍼즐)' },
    { text: 'Royal Match (매치3 벤치마크)' },
  ],
  benchmarkRows: [
    {
      label: '콘텐츠 볼륨',
      cells: [[{ text: '30,000+', strong: true }, ' 스테이지'], ['6,000+ 및 Master Levels 순환'], ['지속 업데이트']],
    },
    {
      label: '광고 방식',
      cells: [[{ text: '전면 광고 없음', strong: true }, ' (자발적 RV 위주)'], ['스테이지 간 전면 광고 노출'], ['광고 없음']],
    },
    {
      label: '실패·소모 구조',
      cells: [['제한 없음 · 100~300코인 힌트'], ['제한 없음 · 코인 힌트 소모'], ['이동 횟수 제한 (실패가 코어 루프)']],
    },
    {
      label: '선택지',
      cells: [
        ['진입 1일 1회 RV · 실패 고정 15코인(+30초)'],
        ['Mt. Fortune 등 미니게임 코인·RV 활용'],
        ['실패 직후 점증 코인 이어하기'],
      ],
    },
  ],
  proposalTitle: '4. 구체적 개선 제안 — 2트랙 및 카니발라이제이션 방어',
  proposalIntro:
    '기존 상점 번들로의 전환 동기를 살리면서 기존 코인 소비 유저의 자기잠식(Cannibalization)을 막기 위해, 코인 소비량과 실패 차수에 따라 노출을 엄격히 분리한다.',
  proposals: [
    {
      heading: '제안 1 · 점증형 이어하기 (15 → 30 → 50코인):',
      headingTone: 'ink1',
      body: [
        ' 1회차 비용(15코인)은 유지해 초반 진입 부담을 없애되, 반복 이어하기 비용을 단계적으로 상향해 ',
        { text: '코인 Sink 정상화 및 기존 상점 번들로의 자연스러운 전환', strong: true, tone: 'ink1' },
        '을 유도한다. 3회차(50코인)도 본편 최저가 힌트(100코인)의 절반 수준이라 유저 반발을 최소화할 수 있다.',
      ],
    },
    {
      heading: '제안 2 · 세그먼트 격리 RV (+30초):',
      headingTone: 'slate',
      body: [
        ' 유료 이어하기와 동일한 ',
        { text: '+30초 연장 RV를 제공', strong: true, tone: 'ink1' },
        '하되, 기존 코인 소비 유저의 RV 이탈(자기잠식)을 막기 위해 ',
        { text: '비과금·코인 미소비 세그먼트 대상, 달성률 70% 이상 1차 타임오버 시 라운드당 1회만 격리 노출', strong: true, tone: 'ink1' },
        '한다.',
      ],
    },
  ],
  wireframeTitle: '오븐 레이스 화면 비교 (As-Is vs To-Be)',
  wireframe: WIREFRAME_DATA,
  specTitle: '5. 개발·디자인팀 협의용 라이브옵스 적용 조건표',
  specHeaders: [{ text: '항목' }, { text: '노출 조건' }, { text: '노출 제한' }, { text: '개발·디자인 협업 포인트' }],
  specRows: [
    {
      label: '점증형 이어하기',
      cells: [
        ['오븐 레이스 타임오버 시 횟수별 차등 적용 (15 → 30 → 50코인)'],
        ['3회차 이후 50코인 고정'],
        ['서버 밸런스 테이블 수정만으로 적용, 클라 공수 최소'],
      ],
    },
    {
      label: '세그먼트 격리 RV (+30초)',
      cells: [
        ['달성률 70% 이상 · 비과금/코인 미소비 세그먼트 · 1차 타임오버'],
        ['라운드당 1회 (일일 상한 협의)'],
        ["기존 진입부 '1일 1회 RV' SDK 및 Cap 로직 재활용"],
      ],
    },
  ],
  abTitle: 'A/B 테스트 검증 지표 (핵심 KPI vs 가드레일)',
  abHeaders: [{ text: '구분' }, { text: '측정 지표' }, { text: '검증 목적' }],
  abRows: [
    {
      label: '핵심 KPI',
      labelTone: 'accent',
      cells: [
        [{ text: '오븐 레이스 1인당 코인 소모량 / 이벤트 완주율 / RV 시청률', strong: true }],
        ['재화 Sink 정상화 및 실패 구간 IAA 증대 확인'],
      ],
    },
    {
      label: '가드레일 지표',
      labelTone: 'slate',
      cells: [
        ['오븐 레이스 재방문율 및 이탈률 변화'],
        ['점증형 비용(15→30→50코인) 도입에 따른 유저 반발 감시'],
      ],
    },
    {
      label: '가드레일 지표',
      labelTone: 'slate',
      cells: [
        ['기존 15코인 이어하기 사용률 변화'],
        ['세그먼트 격리 RV 도입이 기존 코인 이어하기 수요를 잠식하는지 감시'],
      ],
    },
    {
      label: '종합 지표 ',
      labelTone: 'ink1',
      cells: [
        [{ text: 'ARPDAU (IAA + IAP 합산 순증 여부)', strong: true }],
        ['기존 매출 이동이 아닌 전체 수익 순증 최종 판정'],
      ],
    },
  ],
};

export const CASE_02_DOC: Case02Doc = {
  id: 'case-02',
  label: '02 · Blunder to Brilliant',
  title: '체스 로그라이크를 제작해 스팀 출시를 앞두고, 대량의 자동화 헤드리스 시뮬레이터로 밸런스를 잡은 기록',
  body: [
    '체스 로그라이크 게임을 기획·개발해 현재 스팀 출시를 기다리고 있습니다. 이 섹션은 그 제작 과정 중에서도 ',
    { text: '스팀 출시 전 스테이지 난이도와 재화 밸런스를 다듬었던 작업', strong: true, tone: 'ink1' },
    '입니다. 사람이 직접 테스트 플레이만 해서는 중반부에 승률이 확 꺾이거나 재화가 마르는 구간을 전부 잡기 어려워서, 원하는 시뮬레이션 판 수를 자유롭게 설정해 돌릴 수 있는 대량의 자동화 헤드리스 시뮬레이터를 만들어 데이터를 확인하며 수치를 조정했습니다.',
  ],
  simulatorMediaTitle: '대량의 자동화 헤드리스 시뮬레이터 구동 화면 (Blunder to Brilliant)',
  simulatorMediaSrc: chessSimulVideo,
  simulatorMediaPoster: chessSimulPoster,
  simulatorMediaCaption:
    'JSON 밸런스 데이터 기반 대량 자동 시뮬레이션 및 생존율·패배 원인 집계 화면',
  gameplayVideoTitle: '게임 플레이 영상',
  gameplayVideoId: 'K-jA9Fs5Uhc',
  chartTitle: '시뮬레이션 기반 시너지 네트워크 그래프',
  chartImage: {
    src: synergyNetworkImg,
    alt: 'Blunder to Brilliant 시너지 클러스터 네트워크 그래프',
    caption: '시뮬레이션 기반 시너지 네트워크 그래프',
  },
  profile: BLUNDER_TO_BRILLIANT_PROFILE,
};

export const CASE_03_DOC: Case03Doc = {
  id: 'case-03',
  label: '03 · 한글 워드',
  title: '원래 있던 보드게임을 직접 구현하며 단어 검증부터 리더보드·멀티플레이까지 붙여본 시도',
  intro:
    '원래 있던 오프라인 보드게임을 디지털 환경으로 옮겨 구현한 프로젝트입니다. 보드게임의 규칙과 재미를 옮기면서, 한글 단어 판정과 온라인 경쟁 요소가 실제 게임 안에서 어떻게 맞물리는지 직접 부딪히며 익혔습니다.',
  profile: HANGUL_WORD_PROFILE,
  pillars: [
    {
      heading: '1. 기존 보드게임 규칙의 디지털화 · 한글 단어 검증',
      body: '오프라인 보드게임에서는 플레이어끼리 합의해 넘어가던 단어 판정을 디지털에서는 시스템이 즉시 처리해야 했습니다. 한글의 넓은 음절 조합과 사전 표제어 범위를 정리해 검증 로직을 짜면서, 보너스 단어 인정이나 힌트 UX가 플레이 만족도에 미치는 영향을 직접 겪었습니다.',
    },
    {
      heading: '2. STOVE 로그인과 Photon 멀티플레이',
      body: '유저 계정과 온라인 경쟁 요소를 위해 STOVE 로그인을 연동하고 Photon 멀티플레이 모드를 구현했습니다. 매칭 대기 시간과 점수 동기화 등 라이브 운영에서 챙겨야 할 포인트를 몸으로 익혔습니다.',
    },
    {
      heading: '3. PM 관점에서 남은 감각',
      body: '게임 클라이언트와 온라인 기능을 직접 구현해 봤기 때문에, 이벤트나 상품 개선안을 낼 때 기존 데이터만 바꿔서 바로 할 수 있는지, 새로 개발이 필요한지 감을 잡을 수 있습니다. 개발팀과 일정·스펙을 조율할 때 현실적인 안을 들고 갈 수 있는 밑바탕이 되었습니다.',
    },
  ],
  uploadSlots: [
    { imageKey: 'case3a', alt: '한글 워드 플레이 화면', poster: hangulPlayPoster, placeholder: '+ 한글 워드 플레이 화면 올리기' },
    { imageKey: 'case3b', alt: '한글 워드 리더보드 화면', placeholder: '+ 리더보드 · 멀티플레이 화면 올리기' },
  ],
};

export const CASE_04_DOC: Case04Doc = {
  id: 'case-04',
  label: '04 · ExamMaker',
  title: 'AI가 만든 문제를 바로 편집하고 시험지로 출력하는 도구',
  intro: [
    '학원과 과외에서 학생들 시험지를 매번 직접 타이핑하고 서식을 맞추는 게 번거로워서, ',
    { text: 'TypeScript 기반', strong: true, tone: 'ink1' },
    '으로 직접 만든 시험지 작성 프로그램입니다. 시험지 전체를 ',
    { text: 'JSON 형식으로 내보내고 불러오는 기능', strong: true, tone: 'ink1' },
    '을 붙여, AI에게 정해진 JSON 규격으로 문제를 만들게 한 뒤 프로그램에 바로 불러와 검수하고 인쇄할 수 있게 했습니다.',
  ],
  profile: EXAMMAKER_PROFILE,
  demoMediaTitle: 'ExamMaker 실제 구동 화면 (AI JSON 불러오기 → 시험지 편집 · 인쇄)',
  demoMediaSrc: exammakerVideo,
  demoMediaPoster: exammakerPoster,
  demoMediaCaption:
    'AI 생성 JSON 불러오기 → 시험지 자동 변환·인쇄 화면',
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
