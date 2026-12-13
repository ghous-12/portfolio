import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FiX } from "react-icons/fi";

const GALLERY_GAP_DESKTOP = 6;
const GALLERY_GAP_MOBILE = 4;
const LENS_SIZE = 180;
const LENS_ZOOM = 2.4;

function isImage(item) {
  if (!item?.src || item.type === "video" || item.type === "diveVideo") {
    return false;
  }

  return /\.webp($|\?)/i.test(item.src) || !item.type || item.type === "image";
}

function buildJustifiedRows(items, containerWidth, gap, targetRowHeight) {
  if (!containerWidth || !items.length) {
    return [];
  }

  const maxRowHeight = Math.max(targetRowHeight * 1.45, containerWidth * 0.72);
  const rows = [];
  let current = [];
  let aspectSum = 0;

  const flushRow = (rowItems, isLast = false) => {
    if (!rowItems.length) {
      return;
    }

    const rowAspectSum = rowItems.reduce(
      (sum, item) => sum + item.aspectRatio,
      0,
    );
    const gapsTotal = gap * Math.max(rowItems.length - 1, 0);
    const availableWidth = Math.max(containerWidth - gapsTotal, 1);
    let height = availableWidth / rowAspectSum;

    if (isLast && rowItems.length < 3) {
      height = Math.min(height, targetRowHeight);
    }

    height = Math.min(height, maxRowHeight);

    rows.push({
      height,
      items: rowItems,
    });
  };

  items.forEach((item) => {
    const nextAspectSum = aspectSum + item.aspectRatio;
    const nextGaps = gap * current.length;
    const projectedWidth = nextAspectSum * targetRowHeight + nextGaps;

    if (current.length && projectedWidth > containerWidth) {
      flushRow(current);
      current = [item];
      aspectSum = item.aspectRatio;
      return;
    }

    current.push(item);
    aspectSum = nextAspectSum;
  });

  if (current.length) {
    flushRow(current, true);
  }

  return rows;
}

function GalleryLightbox({ image, onClose }) {
  const imageRef = useRef(null);
  const closeButtonRef = useRef(null);
  const [lens, setLens] = useState(null);

  useEffect(() => {
    if (!image) {
      return undefined;
    }

    setLens(null);
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        onClose();
        return;
      }

      if (event.key === "Tab") {
        event.preventDefault();
        closeButtonRef.current?.focus();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown, true);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown, true);
    };
  }, [image, onClose]);

  const updateLens = (clientX, clientY) => {
    const img = imageRef.current;
    if (!img) {
      return;
    }

    const rect = img.getBoundingClientRect();
    const x = Math.min(Math.max(clientX - rect.left, 0), rect.width);
    const y = Math.min(Math.max(clientY - rect.top, 0), rect.height);
    const xPercent = (x / rect.width) * 100;
    const yPercent = (y / rect.height) * 100;

    setLens({
      left: clientX - LENS_SIZE / 2,
      top: clientY - LENS_SIZE / 2,
      backgroundImage: `url("${image.src}")`,
      backgroundSize: `${rect.width * LENS_ZOOM}px ${rect.height * LENS_ZOOM}px`,
      backgroundPosition: `${xPercent}% ${yPercent}%`,
    });
  };

  const handleMouseMove = (event) => {
    updateLens(event.clientX, event.clientY);
  };

  const handleTouchMove = (event) => {
    const touch = event.touches[0];
    if (!touch) {
      return;
    }

    updateLens(touch.clientX, touch.clientY);
  };

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  if (!image) {
    return null;
  }

  return createPortal(
    <div
      aria-label="Image preview"
      aria-modal="true"
      className="gallery-lightbox"
      role="dialog"
      onClick={handleBackdropClick}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          onClose();
        }
      }}
    >
      <button
        aria-label="Close image preview"
        className="gallery-lightbox__close"
        ref={closeButtonRef}
        type="button"
        onClick={onClose}
      >
        <FiX aria-hidden="true" />
      </button>

      <div
        className="gallery-lightbox__image-wrap"
        onClick={(event) => event.stopPropagation()}
        onMouseEnter={handleMouseMove}
        onMouseLeave={() => setLens(null)}
        onMouseMove={handleMouseMove}
        onTouchEnd={() => setLens(null)}
        onTouchMove={handleTouchMove}
        onTouchStart={handleTouchMove}
      >
        <img
          alt={image.alt}
          className="gallery-lightbox__image"
          ref={imageRef}
          src={image.src}
          draggable={false}
        />
      </div>

      {lens ? (
        <div
          aria-hidden="true"
          className="gallery-lightbox__lens"
          style={lens}
        />
      ) : null}
    </div>,
    document.body,
  );
}

export function ProjectMediaCarousel({ images: imageItems = [], title }) {
  const images = useMemo(() => imageItems.filter(isImage), [imageItems]);
  const galleryRef = useRef(null);
  const [containerWidth, setContainerWidth] = useState(0);
  const [targetRowHeight, setTargetRowHeight] = useState(220);
  const [galleryGap, setGalleryGap] = useState(GALLERY_GAP_DESKTOP);
  const [measured, setMeasured] = useState([]);
  const [activeImage, setActiveImage] = useState(null);

  const closeLightbox = useCallback(() => setActiveImage(null), []);

  useEffect(() => {
    document.body.style.overflow = "";
  }, []);

  useEffect(() => {
    setActiveImage(null);
    setMeasured([]);
    setContainerWidth(0);
  }, [images]);

  useEffect(() => {
    let cancelled = false;

    if (!images.length) {
      return undefined;
    }

    Promise.all(
      images.map(
        (image, index) =>
          new Promise((resolve) => {
            const img = new Image();
            img.onload = () => {
              resolve({
                ...image,
                id: `${image.src}-${index}`,
                aspectRatio:
                  img.naturalWidth && img.naturalHeight
                    ? img.naturalWidth / img.naturalHeight
                    : 4 / 3,
                alt: image.alt || `${title} image ${index + 1}`,
              });
            };
            img.onerror = () => {
              resolve({
                ...image,
                id: `${image.src}-${index}`,
                aspectRatio: 4 / 3,
                alt: image.alt || `${title} image ${index + 1}`,
              });
            };
            img.src = image.src;
          }),
      ),
    ).then((results) => {
      if (!cancelled) {
        setMeasured(results);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [images, title]);

  useEffect(() => {
    if (!images.length) {
      return undefined;
    }

    const node = galleryRef.current;
    if (!node) {
      return undefined;
    }

    const updateLayout = () => {
      const width = Math.floor(node.clientWidth);
      if (!width) {
        return;
      }

      setContainerWidth(width);
      setGalleryGap(width < 640 ? GALLERY_GAP_MOBILE : GALLERY_GAP_DESKTOP);

      if (width < 480) {
        setTargetRowHeight(120);
      } else if (width < 768) {
        setTargetRowHeight(150);
      } else {
        setTargetRowHeight(220);
      }
    };

    updateLayout();

    const frame = window.requestAnimationFrame(updateLayout);
    const observer = new ResizeObserver(updateLayout);
    observer.observe(node);

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [images]);

  const rows = useMemo(
    () =>
      buildJustifiedRows(
        measured,
        containerWidth,
        galleryGap,
        targetRowHeight,
      ),
    [measured, containerWidth, galleryGap, targetRowHeight],
  );

  if (!images.length) {
    return null;
  }

  return (
    <>
      <section
        aria-label={`${title} image gallery`}
        className="section media-carousel-section"
      >
        <div className="container project-media">
          <div className="project-gallery" ref={galleryRef}>
            {rows.length ? (
              rows.map((row, rowIndex) => (
                <div
                  className="project-gallery__row"
                  key={`row-${rowIndex}`}
                  style={{ height: `${row.height}px` }}
                >
                  {row.items.map((item) => (
                    <button
                      aria-label={`Open ${item.alt}`}
                      className="project-gallery__item"
                      key={item.id}
                      style={{ flexGrow: item.aspectRatio }}
                      type="button"
                      onClick={() => setActiveImage(item)}
                    >
                      <img
                        alt={item.alt}
                        decoding="async"
                        loading={rowIndex === 0 ? "eager" : "lazy"}
                        src={item.src}
                      />
                      {item.caption ? (
                        <span className="project-gallery__caption">
                          {item.caption}
                        </span>
                      ) : null}
                    </button>
                  ))}
                </div>
              ))
            ) : (
              <div className="project-gallery__skeleton" aria-hidden="true">
                {images.map((image) => (
                  <div
                    className="project-gallery__skeleton-tile"
                    key={image.src}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {activeImage ? (
        <GalleryLightbox image={activeImage} onClose={closeLightbox} />
      ) : null}
    </>
  );
}
