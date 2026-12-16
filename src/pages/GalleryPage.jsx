import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { GALLERY_FRAMES } from '../data/galleryData';
import PillButton from '../components/PillButton';
import './GalleryPage.css';

export default function GalleryPage() {
  const [selectedIdx, setSelectedIdx] = useState(null);

  const close = useCallback(() => setSelectedIdx(null), []);
  const prev = useCallback(() => {
    setSelectedIdx((i) =>
      i === null ? null : (i - 1 + GALLERY_FRAMES.length) % GALLERY_FRAMES.length
    );
  }, []);
  const next = useCallback(() => {
    setSelectedIdx((i) =>
      i === null ? null : (i + 1) % GALLERY_FRAMES.length
    );
  }, []);

  useEffect(() => {
    if (selectedIdx === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedIdx, close, prev, next]);

  const activeFrame =
    selectedIdx !== null ? GALLERY_FRAMES[selectedIdx] : null;

  return (
    <main className="gallery-page">
      <header className="gallery-hero">
        <div className="gallery-hero__left">
          <p className="eyebrow">
            (GALLERY)&nbsp;&nbsp;TWELVE FRAMES FROM A TUESDAY NIGHT
          </p>
          <h1 className="h1-hero">
            Notes from
            <br />
            <span className="serif-italic">the room.</span>
          </h1>
        </div>
        <span className="eyebrow-muted">↗ OPEN ANY FRAME</span>
      </header>

      <section className="gallery-grid" aria-label="Photo gallery">
        {GALLERY_FRAMES.map((frame, idx) => (
          <motion.button
            key={frame.id}
            type="button"
            className="gallery-frame"
            data-cursor="view"
            onClick={() => setSelectedIdx(idx)}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="gallery-frame__media">
              <img src={frame.image} alt={frame.caption} loading="lazy" />
            </div>
            <div className="gallery-frame__meta">
              <span className="gallery-frame__caption">{frame.caption}</span>
              <span className="gallery-frame__room">{frame.room}</span>
            </div>
          </motion.button>
        ))}
      </section>

      <section className="gallery-cta">
        <h2 className="h2-display">
          Want the table by <span className="serif-italic">the window?</span>
        </h2>
        <PillButton to="/reserve" variant="solid">
          ASK FOR TABLE SEVEN
        </PillButton>
      </section>

      {createPortal(
        <AnimatePresence>
          {activeFrame && (
            <motion.div
              className="lightbox"
              role="dialog"
              aria-modal="true"
              aria-label={activeFrame.caption}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={close}
            >
              <button
                type="button"
                className="lightbox__close"
                onClick={close}
                aria-label="Close lightbox"
              >
                CLOSE ×
              </button>

              <motion.figure
                className="lightbox__figure"
                initial={{ scale: 0.96, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.96, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                onClick={(e) => e.stopPropagation()}
              >
                <img src={activeFrame.fullImage} alt={activeFrame.caption} />
                <figcaption className="lightbox__bar">
                  <div>
                    <span className="gallery-frame__caption">
                      {activeFrame.caption}
                    </span>
                    <span
                      className="gallery-frame__room"
                      style={{ marginLeft: '16px' }}
                    >
                      {activeFrame.room}
                    </span>
                  </div>
                  <div className="lightbox__nav">
                    <button
                      type="button"
                      className="lightbox__btn"
                      onClick={prev}
                    >
                      ← PREV
                    </button>
                    <button
                      type="button"
                      className="lightbox__btn"
                      onClick={next}
                    >
                      NEXT →
                    </button>
                  </div>
                </figcaption>
              </motion.figure>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </main>
  );
}
