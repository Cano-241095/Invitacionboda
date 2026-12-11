import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { GALLERY_PHOTOS } from '../data/invitados';
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from './Icons';

export default function GalleryLightbox() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const close = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((idx) => (idx === null ? null : (idx - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length));
  }, []);

  const showNext = useCallback(() => {
    setSelectedIndex((idx) => (idx === null ? null : (idx + 1) % GALLERY_PHOTOS.length));
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedIndex, close, showPrev, showNext]);

  const activePhoto = selectedIndex !== null ? GALLERY_PHOTOS[selectedIndex] : null;

  return (
    <div className="gallery-wrapper">
      <div className="section-heading">
        <span className="section-kicker section-kicker--light">Nuestra historia</span>
        <h2 className="section-title">Momentos</h2>
      </div>

      <div className="gallery-grid">
        {GALLERY_PHOTOS.map((photo, index) => (
          <button
            key={photo.src}
            type="button"
            className="gallery-item"
            onClick={() => setSelectedIndex(index)}
            aria-label={`Ver fotografía ${index + 1}: ${photo.alt}`}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              style={{ objectFit: 'cover' }}
              sizes="(max-width: 640px) 46vw, 220px"
              loading="lazy"
            />
            <span className="gallery-item__shine" aria-hidden="true" />
          </button>
        ))}
      </div>

      {activePhoto &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Galería de momentos"
            onClick={close}
          >
            <button
              type="button"
              className="lightbox__close"
              onClick={(e) => {
                e.stopPropagation();
                close();
              }}
              aria-label="Cerrar foto"
            >
              <CloseIcon size={22} />
            </button>

            <div className="lightbox__stage" onClick={(e) => e.stopPropagation()}>
              <div
                className="lightbox__frame"
                style={{
                  aspectRatio: `${activePhoto.width} / ${activePhoto.height}`,
                  width: `min(calc(100vw - 2.5rem), 780px, calc(72vh * ${activePhoto.width} / ${activePhoto.height}))`,
                }}
              >
                <Image
                  key={activePhoto.src}
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fill
                  style={{ objectFit: 'contain' }}
                  sizes="(max-width: 780px) 92vw, 780px"
                  priority
                />
              </div>

              <div className="lightbox__controls">
                <button
                  type="button"
                  className="lightbox__nav"
                  onClick={showPrev}
                  aria-label="Foto anterior"
                >
                  <ChevronLeftIcon size={24} />
                </button>
                <span className="lightbox__counter">
                  {selectedIndex + 1} / {GALLERY_PHOTOS.length}
                </span>
                <button
                  type="button"
                  className="lightbox__nav"
                  onClick={showNext}
                  aria-label="Foto siguiente"
                >
                  <ChevronRightIcon size={24} />
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
