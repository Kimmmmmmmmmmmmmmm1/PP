import { Fragment } from 'react';
import type { RichText, Tone } from '../data/types';

export const TONE_COLOR: Record<Tone, string> = {
  ink1: 'var(--ink-1)',
  ink2: 'var(--ink-2)',
  ink3: 'var(--ink-3)',
  accent: 'var(--accent)',
  slate: 'var(--slate)',
};

export function RichTextView({ spans }: { spans: RichText }) {
  return (
    <>
      {spans.map((span, idx) => {
        if (typeof span === 'string') return <Fragment key={idx}>{span}</Fragment>;
        if ('br' in span) return <br key={idx} />;
        if (span.strong) {
          return (
            <strong key={idx} style={span.tone ? { color: TONE_COLOR[span.tone] } : undefined}>
              {span.text}
            </strong>
          );
        }
        return (
          <span
            key={idx}
            style={{
              ...(span.tone ? { color: TONE_COLOR[span.tone] } : {}),
              ...(span.bold ? { fontWeight: 700 } : {}),
            }}
          >
            {span.text}
          </span>
        );
      })}
    </>
  );
}
