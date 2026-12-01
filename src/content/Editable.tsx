import type { CSSProperties, ReactNode } from 'react';
import { useAppStore } from '../store/appStore';

interface EditableProps {
  as?: 'h1' | 'h2' | 'h3' | 'p';
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

export function Editable({ as: Tag = 'p', className, style, children }: EditableProps) {
  const editMode = useAppStore((s) => s.editMode);
  return (
    <Tag
      data-editable=""
      contentEditable={editMode}
      suppressContentEditableWarning
      className={className}
      style={style}
    >
      {children}
    </Tag>
  );
}
