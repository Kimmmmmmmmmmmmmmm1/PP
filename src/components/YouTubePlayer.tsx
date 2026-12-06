import { useEffect, useRef, useState } from 'react';
import { setGameplayVideoPlaying } from '../game/audio';

interface YouTubePlayerInstance {
  destroy: () => void;
  getIframe: () => HTMLIFrameElement;
}

interface YouTubePlayerStateEvent {
  data: number;
}

interface YouTubeApi {
  Player: new (
    element: HTMLElement,
    options: {
      videoId: string;
      host: string;
      playerVars: { enablejsapi: number; origin: string; playsinline: number; rel: number };
      events: {
        onReady: (event: { target: YouTubePlayerInstance }) => void;
        onStateChange: (event: YouTubePlayerStateEvent) => void;
        onError: () => void;
      };
    }
  ) => YouTubePlayerInstance;
  PlayerState: { PLAYING: number; BUFFERING: number };
}

declare global {
  interface Window {
    YT?: YouTubeApi;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let youtubeApiPromise: Promise<YouTubeApi> | null = null;

function loadYouTubeApi(): Promise<YouTubeApi> {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (youtubeApiPromise) return youtubeApiPromise;

  youtubeApiPromise = new Promise((resolve, reject) => {
    let timeoutId = 0;
    const fail = (error: Error) => {
      window.clearTimeout(timeoutId);
      youtubeApiPromise = null;
      reject(error);
    };

    window.onYouTubeIframeAPIReady = () => {
      if (!window.YT?.Player) {
        fail(new Error('YouTube IFrame API loaded without a player.'));
        return;
      }
      window.clearTimeout(timeoutId);
      resolve(window.YT);
    };

    timeoutId = window.setTimeout(
      () => fail(new Error('Timed out while loading the YouTube IFrame API.')),
      15000
    );

    let script = document.querySelector<HTMLScriptElement>(
      'script[src="https://www.youtube.com/iframe_api"]'
    );
    if (!script) {
      script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      document.head.appendChild(script);
    }
    script.addEventListener(
      'error',
      () => fail(new Error('Failed to load the YouTube IFrame API.')),
      { once: true }
    );
  });

  return youtubeApiPromise;
}

interface YouTubePlayerProps {
  videoId: string;
  title: string;
}

export function YouTubePlayer({ videoId, title }: YouTubePlayerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YouTubePlayerInstance | null>(null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    const initialize = () => {
      void loadYouTubeApi()
        .then((api) => {
          if (disposed) return;
          playerRef.current = new api.Player(container, {
            videoId,
            host: 'https://www.youtube-nocookie.com',
            playerVars: {
              enablejsapi: 1,
              origin: window.location.origin,
              playsinline: 1,
              rel: 0,
            },
            events: {
              onReady: (event) => {
                event.target.getIframe().title = title;
              },
              onStateChange: (event) => {
                const isPlaying =
                  event.data === api.PlayerState.PLAYING ||
                  event.data === api.PlayerState.BUFFERING;
                setGameplayVideoPlaying(isPlaying);
              },
              onError: () => {
                setGameplayVideoPlaying(false);
                setHasError(true);
              },
            },
          });
        })
        .catch((error: unknown) => {
          if (disposed) return;
          console.error('Unable to initialize the YouTube player.', error);
          setHasError(true);
        });
    };

    let observer: IntersectionObserver | undefined;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            observer?.disconnect();
            initialize();
          }
        },
        { rootMargin: '200px' }
      );
      observer.observe(container);
    } else {
      initialize();
    }

    return () => {
      disposed = true;
      observer?.disconnect();
      playerRef.current?.destroy();
      playerRef.current = null;
      setGameplayVideoPlaying(false);
    };
  }, [title, videoId]);

  return (
    <div
      ref={containerRef}
      className="flex aspect-video w-full items-center justify-center bg-black"
      aria-label={title}
    >
      {hasError && (
        <p className="px-4 text-center text-sm text-white">
          동영상을 불러오지 못했습니다.{' '}
          <a
            href={`https://youtu.be/${videoId}`}
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-2"
          >
            YouTube에서 보기
          </a>
        </p>
      )}
    </div>
  );
}
