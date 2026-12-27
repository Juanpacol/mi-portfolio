// Project demo video. Nothing is downloaded until someone presses play, and it never plays by itself.
export type Video = { src: string; poster: string };

export function ProjectVideo({ video, label, className = "" }: { video: Video; label: string; className?: string }) {
  return (
    <video
      className={`aspect-video w-full bg-black ${className}`}
      src={video.src}
      poster={video.poster}
      aria-label={label}
      controls
      playsInline
      preload="none"
    />
  );
}
