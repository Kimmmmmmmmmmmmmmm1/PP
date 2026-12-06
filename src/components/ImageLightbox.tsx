import { useAppStore } from '../store/appStore';
import { MediaAsset } from './MediaAsset';

export function ImageLightbox() {
  const lightbox = useAppStore((s) => s.lightbox);
  const closeLightbox = useAppStore((s) => s.closeLightbox);

  if (!lightbox) return null;

  return (
    <div
      id="image-lightbox-overlay"
      className="fixed inset-0 z-[70] bg-black/75 flex items-center justify-center p-4 no-print"
      onClick={closeLightbox}
      role="dialog"
      aria-modal="true"
      aria-label={lightbox.alt}
    >
      <div
        className="relative max-w-[92vw] max-h-[90vh] flex flex-col items-center gap-2.5"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={closeLightbox}
          className="self-end action-btn action-btn-soft text-xs border border-black/15"
        >
          닫기
        </button>
        <MediaAsset
          src={lightbox.src}
          alt={lightbox.alt}
          className="max-h-[78vh] max-w-[90vw] w-auto h-auto object-contain rounded-lg border border-black/15 bg-white"
        />
        {lightbox.caption && (
          <p className="text-xs text-white/90 text-center max-w-xl leading-relaxed bg-black/55 px-3 py-1.5 rounded">
            {lightbox.caption}
          </p>
        )}
      </div>
    </div>
  );
}
