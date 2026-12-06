import { getPreloadedMediaUrl, isVideoAsset } from '../utils/mediaPreloader';

interface MediaAssetProps {
  src: string;
  alt: string;
  poster?: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

export function MediaAsset({ src, alt, poster, className, loading }: MediaAssetProps) {
  const resolvedSrc = getPreloadedMediaUrl(src);

  if (isVideoAsset(src)) {
    return (
      <video
        src={resolvedSrc}
        poster={poster}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-label={alt}
        className={className}
      />
    );
  }

  return <img src={resolvedSrc} alt={alt} className={className} loading={loading} decoding="async" />;
}
