import { useEffect, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

function getCloudinaryParams(item = {}) {
  if (item.cloudName && item.publicId) {
    return {
      cloudName: item.cloudName,
      publicId: item.publicId,
    };
  }

  if (!item.src?.includes("player.cloudinary.com/embed")) {
    return null;
  }

  try {
    const url = new URL(item.src);
    const cloudName = url.searchParams.get("cloud_name");
    const publicId = url.searchParams.get("public_id");

    if (!cloudName || !publicId) {
      return null;
    }

    return { cloudName, publicId };
  } catch {
    return null;
  }
}

function getPlaybackSrc(item = {}) {
  const cloudinary = getCloudinaryParams(item);

  if (cloudinary) {
    return `https://res.cloudinary.com/${cloudinary.cloudName}/video/upload/${cloudinary.publicId}.mp4`;
  }

  return item.src || "";
}

function getEmbedSrc(item = {}) {
  const cloudinary = getCloudinaryParams(item);

  if (cloudinary) {
    const params = new URLSearchParams({
      cloud_name: cloudinary.cloudName,
      public_id: cloudinary.publicId,
      autoplay: "true",
      muted: "true",
      loop: "false",
    });
    return `https://player.cloudinary.com/embed/?${params.toString()}`;
  }

  if (item.src?.includes("player.cloudinary.com/embed")) {
    try {
      const url = new URL(item.src);
      url.searchParams.set("autoplay", "true");
      url.searchParams.set("muted", "true");
      url.searchParams.set("loop", "false");
      return url.toString();
    } catch {
      return item.src;
    }
  }

  return null;
}

export function ProjectVideos({ videos = [], title = "Project video" }) {
  const videoRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const items = videos.filter(
    (item) => item?.src || (item?.cloudName && item?.publicId),
  );

  const activeVideo = items[activeIndex];
  const playbackSrc = activeVideo ? getPlaybackSrc(activeVideo) : "";
  const embedSrc = activeVideo ? getEmbedSrc(activeVideo) : null;
  const useNativePlayer = Boolean(playbackSrc);

  const goToPrevious = () =>
    setActiveIndex((current) => (current - 1 + items.length) % items.length);
  const goToNext = () =>
    setActiveIndex((current) => (current + 1) % items.length);

  const handleEnded = () => {
    if (items.length > 1) {
      goToNext();
      return;
    }

    const video = videoRef.current;
    if (video) {
      video.currentTime = 0;
      video.play().catch(() => {});
    }
  };

  useEffect(() => {
    if (!useNativePlayer) {
      return undefined;
    }

    const video = videoRef.current;
    if (!video) {
      return undefined;
    }

    video.muted = true;
    const playPromise = video.play();
    if (playPromise?.catch) {
      playPromise.catch(() => {});
    }

    return undefined;
  }, [activeIndex, playbackSrc, useNativePlayer]);

  const handleKeyDown = (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goToPrevious();
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      goToNext();
    }
  };

  if (!items.length) {
    return null;
  }

  return (
    <section
      aria-label={`${title} videos`}
      className="section project-video-section"
    >
      <div className="container">
        <div
          aria-roledescription="carousel"
          className="project-video"
          tabIndex={0}
          onKeyDown={handleKeyDown}
        >
          <div className="project-video__frame">
            {useNativePlayer ? (
              <video
                key={`${playbackSrc}-${activeIndex}`}
                ref={videoRef}
                autoPlay
                controls
                muted
                playsInline
                preload="auto"
                poster={activeVideo.poster || undefined}
                src={playbackSrc}
                onEnded={handleEnded}
              >
                Your browser does not support the video tag.
              </video>
            ) : (
              <iframe
                key={`${embedSrc}-${activeIndex}`}
                allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
                allowFullScreen
                className="project-video__embed"
                frameBorder="0"
                src={embedSrc}
                title={activeVideo.alt || `${title} video ${activeIndex + 1}`}
              />
            )}
          </div>

          {activeVideo.caption ? (
            <p className="project-video__caption">{activeVideo.caption}</p>
          ) : null}

          {items.length > 1 ? (
            <div className="project-video__controls">
              <button
                aria-label="Previous video"
                type="button"
                onClick={goToPrevious}
              >
                <FiChevronLeft aria-hidden="true" />
              </button>
              <span>
                {activeIndex + 1} / {items.length}
              </span>
              <button aria-label="Next video" type="button" onClick={goToNext}>
                <FiChevronRight aria-hidden="true" />
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
