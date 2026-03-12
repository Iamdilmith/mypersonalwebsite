import type { VideoSource } from "../data/projects";

type Props = {
  video: VideoSource;
};

export default function VideoPlayer({ video }: Props) {
  if (video.type === "youtube") {
    return (
      <div className="aspect-video w-full">
        <iframe
          src={video.url}
          title="Project video walkthrough"
          className="h-full w-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="lazy"
        />
      </div>
    );
  }

  if (video.type === "vimeo") {
    return (
      <div className="aspect-video w-full">
        <iframe
          src={video.url}
          title="Project video walkthrough"
          className="h-full w-full border-0"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <video
      src={video.url}
      controls
      className="aspect-video h-full w-full bg-black"
    >
      Your browser does not support the video tag.
    </video>
  );
}

