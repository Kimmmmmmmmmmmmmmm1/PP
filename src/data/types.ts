import type { ChartKind, SheetId } from '../game/types';

export type Tone = 'ink1' | 'ink2' | 'ink3' | 'accent' | 'slate';

export type TextSpan =
  | string
  | { text: string; strong?: boolean; bold?: boolean; tone?: Tone }
  | { br: true };

export type RichText = TextSpan[];

export interface ProfileData {
  name: string;
  targetRole: string;
  affiliation: string;
  period: string;
  introBio: string;
  email: string;
  phone: string;
  githubHandle: string;
  githubUrl: string;
  githubDisplay: string;
  tools: string;
  awards: { date: string; title: string }[];
  docSubtitle: string;
  controlsHint: string;
}

export interface EvidenceImage {
  src: string;
  alt: string;
  caption: string;
}

export type ProjectToolId =
  | 'unity'
  | 'vscode'
  | 'gemini'
  | 'codex'
  | 'react'
  | 'vite'
  | 'photon'
  | 'stove-login'
  | 'github-copilot';

export interface ProjectProfileData {
  duration: string;
  toolGroups: { label: string; tools: ProjectToolId[] }[];
}

export interface WireframeData {
  asisImage: EvidenceImage;
  asisCaption: string;
  popupTitle: string;
  progressBadge: string;
  progressSub: string;
  timeLabel: string;
  promptText: string;
  retryLabel: string;
  spender: {
    tabLabel: string;
    conditionTag: string;
    coinCta: string;
    note: string;
    image?: EvidenceImage;
  };
  nonSpender: {
    tabLabel: string;
    conditionTag: string;
    coinCta: string;
    rvCta: string;
    note: string;
    image?: EvidenceImage;
  };
}

export interface BarDatasetSpec {
  label: string;
  data: number[];
  backgroundColor: string;
  borderRadius: number;
  barPercentage: number;
  categoryPercentage: number;
}

export interface LineDatasetSpec {
  label: string;
  data: number[];
  borderColor: string;
  borderDash?: number[];
  backgroundColor?: string;
  fill?: boolean;
  borderWidth: number;
  tension: number;
  pointRadius: number;
}

export type ChartSpec =
  | {
      type: 'bar';
      labels: string[];
      datasets: BarDatasetSpec[];
      yMax: number;
      yStep: number;
      yUnit: string;
    }
  | {
      type: 'line';
      labels: string[];
      datasets: LineDatasetSpec[];
      yMax: number;
      yStep: number;
      yUnit: string;
    };

export type CardId =
  | 'c1-diag'
  | 'c1-sku'
  | 'c1-bench'
  | 'c1-sol'
  | 'c1-wf'
  | 'c1-spec'
  | 'c2-story'
  | 'c2-chart'
  | 'c3-overview'
  | 'c3-tech'
  | 'c3-screens'
  | 'c4-story'
  | 'c4-flow'
  | 'goal-card';

interface CardBase {
  id: CardId;
  label: string;
  labelTone: 'accent' | 'slate';
}

export type CardData =
  | (CardBase & {
      kind: 'boxes';
      title?: string;
      boxPadding?: 'lg' | 'md';
      boxes: { heading: string; headingTone: Tone; body: string }[];
      evidenceImages?: EvidenceImage[];
      footer?: RichText;
    })
  | (CardBase & {
      kind: 'chart';
      subtitle: string;
      chartKind: ChartKind;
      chartImage?: EvidenceImage;
      media?: {
        src: string;
        poster?: string;
        alt: string;
        toggleLabels: [string, string];
      };
    })
  | (CardBase & {
      kind: 'table';
      intro?: string;
      headers: { text: string; tone?: Tone; className?: string }[];
      rows: {
        label: string;
        labelMuted?: boolean;
        cells: { content: RichText; colSpan?: number }[];
      }[];
      footer?: RichText;
    })
  | (CardBase & {
      kind: 'wireframe';
      wireframe: WireframeData;
    })
  | (CardBase & {
      kind: 'trailer-story';
      title: string;
      body: RichText;
    })
  | (CardBase & {
      kind: 'paragraphs';
      title?: string;
      paragraphs: RichText[];
    })
  | (CardBase & {
      kind: 'screens';
      slots: { imageKey: 'case3a' | 'case3b'; alt: string; poster?: string; placeholderLines: [string, string] }[];
    })
  | (CardBase & {
      kind: 'code';
      code: { title: string; q: string; ans: number };
      note: RichText;
      media?: {
        src: string;
        poster?: string;
        alt: string;
        toggleLabels: [string, string];
      };
    })
  | (CardBase & {
      kind: 'goal';
      badge: string;
      title: string;
      body: string;
    });

export interface CoverLetterDoc {
  id: 'coverletter';
  label: string;
  title: string;
  sections: { heading: string; body: string }[];
}

export interface Case01Doc {
  id: 'case-01';
  label: string;
  title: string;
  overviewTitle: string;
  overviewItems: { label: string; text: string }[];
  coreValueTitle: string;
  coreValues: { heading: string; body: string }[];
  shopEvidence: EvidenceImage;
  bottleneckTitle: string;
  bottleneckRule: string;
  bottlenecks: { heading: string; body: string }[];
  bottleneckEvidence: EvidenceImage[];
  benchmarkTitle: string;
  benchmarkIntro: string;
  benchmarkHeaders: { text: string; tone?: Tone }[];
  benchmarkRows: { label: string; cells: RichText[] }[];
  proposalTitle: string;
  proposalIntro: string;
  proposals: { heading: string; headingTone: Tone; body: RichText }[];
  wireframeTitle: string;
  wireframe: WireframeData;
  specTitle: string;
  specHeaders: { text: string }[];
  specRows: { label: string; cells: RichText[] }[];
  abTitle: string;
  abHeaders: { text: string }[];
  abRows: { label: string; labelTone?: Tone; cells: RichText[] }[];
}

export interface Case02Doc {
  id: 'case-02';
  label: string;
  title: string;
  body: RichText;
  simulatorMediaTitle: string;
  simulatorMediaSrc: string;
  simulatorMediaPoster?: string;
  simulatorMediaCaption: string;
  gameplayVideoTitle: string;
  gameplayVideoId: string;
  chartTitle: string;
  chartImage: EvidenceImage;
  profile: ProjectProfileData;
}

export interface Case03Doc {
  id: 'case-03';
  label: string;
  title: string;
  intro: string;
  profile: ProjectProfileData;
  pillars: { heading: string; body: string }[];
  uploadSlots: { imageKey: 'case3a' | 'case3b'; alt: string; poster?: string; placeholder: string }[];
}

export interface Case04Doc {
  id: 'case-04';
  label: string;
  title: string;
  intro: RichText;
  profile: ProjectProfileData;
  demoMediaTitle: string;
  demoMediaSrc: string;
  demoMediaPoster?: string;
  demoMediaCaption: string;
  callouts: { heading: string; headingTone: Tone; body: string }[];
}

export interface ClosingDoc {
  id: 'closing';
  label: string;
  title: string;
  body: string;
}

export interface DocumentsData {
  coverletter: CoverLetterDoc;
  'case-01': Case01Doc;
  'case-02': Case02Doc;
  'case-03': Case03Doc;
  'case-04': Case04Doc;
  closing: ClosingDoc;
}

export type SheetMetaMap = Record<SheetId, { badge: string; title: string }>;
