import type { CSSProperties, ReactNode } from 'react';

interface EditableProps {
  as?: 'h1' | 'h2' | 'h3' | 'p';
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

export function Editable({ as: Tag = 'p', className, style, children }: EditableProps) {
  return (
    <Tag className={className} style={style}>
      {children}
    </Tag>
  );
}
