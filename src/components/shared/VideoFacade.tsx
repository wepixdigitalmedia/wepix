import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLiteMotion } from "@/hooks/useMediaQuery";

/** A short muted loop shown in place of the poster (made from our GIF, so it is tiny next to the GIF). */
export interface VideoPreview {
  webm: string;
  mp4: string;
  /** First frame, shown on phones, with reduced motion, and until the loop is ready. */
  poster: string;
}

interface VideoFacadeProps {
  /** Wistia media id, for example "86i9yszwdd". */
  wistiaId: string;
  title: string;
  /** Poster image shown until the visitor presses play. */
  poster: string;
  className?: string;
  /** True when the video sits in the first screen: the poster then loads straight away. */
  priority?: boolean;
  /** Optional moving preview. Plays only on laptops, only while on screen; phones get its first frame. */
  preview?: VideoPreview;
}

/** Wistia can resize the poster on its CDN, so phones get a smaller file. */
function posterAt(url: string, w: number, h: number) {
  return url.replace(/image_crop_resized=\d+x\d+/, `image_crop_resized=${w}x${h}`);
}

/**
 * Shows a poster and a play button. The Wistia player (about 1.2 MB with the first video
 * segments) only loads when the visitor taps play, so phones on mobile data are not charged for a
 * video they never watch.
 */
export function VideoFacade({ wistiaId, title, poster, className, priority = false, preview }: VideoFacadeProps) {
  const [playing, setPlaying] = useState(false);
  const lite = useLiteMotion();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const loopRef = useRef<HTMLVideoElement>(null);
  const [inView, setInView] = useState(false);
  const [armed, setArmed] = useState(false);
  const showLoop = !!preview && !lite && !playing;

  // Load the loop only once it is near the screen, and pause it when it scrolls away.
  useEffect(() => {
    if (!showLoop || !buttonRef.current) return;
    const io = new IntersectionObserver(([e]) => {
      setInView(e.isIntersecting);
      if (e.isIntersecting) setArmed(true);
    }, { rootMargin: "200px" });
    io.observe(buttonRef.current);
    return () => io.disconnect();
  }, [showLoop]);
  useEffect(() => {
    const v = loopRef.current;
    if (!v) return;
    if (inView) v.play().catch(() => {});
    else v.pause();
  }, [inView, armed]);

  if (playing) {
    return (
      <iframe
        src={`https://fast.wistia.net/embed/iframe/${wistiaId}?autoPlay=true&videoFoam=true&playbar=true&fullscreenButton=true&volumeControl=true&smallPlayButton=true&wistiaLogo=false&seo=false`}
        title={title}
        allow="autoplay; fullscreen"
        allowFullScreen
        className={cn("absolute inset-0 h-full w-full border-none bg-black", className)}
      />
    );
  }

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Play video: ${title}`}
      className={cn("group absolute inset-0 h-full w-full overflow-hidden bg-black", className)}
    >
      <img
        src={preview ? preview.poster : poster}
        srcSet={preview ? undefined : `${posterAt(poster, 640, 360)} 640w, ${posterAt(poster, 960, 540)} 960w, ${posterAt(poster, 1280, 720)} 1280w`}
        sizes={preview ? undefined : "(max-width: 1023px) 100vw, 50vw"}
        alt=""
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        width={960}
        height={540}
        className="h-full w-full object-cover opacity-90 transition-opacity duration-300 group-hover:opacity-100"
      />
      {showLoop && armed && (
        <video
          ref={loopRef}
          muted
          loop
          playsInline
          autoPlay
          preload="metadata"
          poster={preview!.poster}
          aria-hidden="true"
          tabIndex={-1}
          className="absolute inset-0 h-full w-full object-cover opacity-90 transition-opacity duration-300 group-hover:opacity-100"
        >
          <source src={preview!.webm} type="video/webm" />
          <source src={preview!.mp4} type="video/mp4" />
        </video>
      )}
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="flex h-16 w-16 md:h-20 md:w-20 items-center justify-center rounded-full bg-brand text-brand-foreground shadow-xl ring-4 ring-white/25 transition-transform duration-200 group-hover:scale-105 group-active:scale-95">
          <Play className="ml-1 h-7 w-7 md:h-8 md:w-8" fill="currentColor" aria-hidden="true" />
        </span>
      </span>
    </button>
  );
}

/** Moving preview for the strategy video, made 9 Nov 2026 from Abdul's GIF (Downloads/gifthumbnail-ezgif.com-video-to-gif-converter.gif). */
export const STRATEGY_PREVIEW: VideoPreview = {
  webm: "/home/strategy-preview.webm",
  mp4: "/home/strategy-preview.mp4",
  poster: "/home/strategy-preview.webp",
};

export const STRATEGY_VIDEO = {
  wistiaId: "86i9yszwdd",
  title: "WePix Strategy Video",
  poster: "https://embed-ssl.wistia.com/deliveries/94394644ee6121660f6fb3e5d02327ff9649e585.jpg?image_crop_resized=960x540",
};
