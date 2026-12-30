import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Eye, X } from 'lucide-react';
import { GROUP_PHOTOS, type GroupPhoto, type PhotoCategory } from '../data/crashers';

interface MemoriesGalleryProps {
  reducedMotion: boolean;
}

const FILTER_TABS: { id: PhotoCategory; label: string }[] = [
  { id: 'all', label: 'All Evidence' },
  { id: 'chaos', label: 'Group Chaos' },
  { id: 'girls', label: 'Girls' },
  { id: 'boys', label: 'Boys' },
  { id: 'candid', label: 'Candid Crimes' },
];

export function MemoriesGallery({ reducedMotion }: MemoriesGalleryProps) {
  const [category, setCategory] = useState<PhotoCategory>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visiblePhotos = useMemo(
    () =>
      category === 'all'
        ? GROUP_PHOTOS
        : GROUP_PHOTOS.filter((p) => p.category === category),
    [category]
  );

  const activePhoto: GroupPhoto | null =
    activeIndex !== null && visiblePhotos[activeIndex] ? visiblePhotos[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((idx) => (idx === null ? null : (idx + 1) % visiblePhotos.length));
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((idx) =>
          idx === null ? null : (idx - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [activeIndex, visiblePhotos.length]);

  const changeCategory = (next: PhotoCategory) => {
    setCategory(next);
    setActiveIndex(null);
  };

  return (
    <section
      id="memories"
      className="relative z-20 mx-auto max-w-6xl scroll-mt-20 px-5 py-24 sm:px-8 sm:py-28"
    >
      {/* Header */}
      <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="mb-2 text-xs font-semibold tracking-[0.22em] text-amber-300 uppercase">
            Exhibits 01–22 · Unsealed Records
          </p>
          <h2 className="font-display text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.06] font-extrabold tracking-tight text-white">
            THE EVIDENCE LOCKER.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-300">
            Photographic proof that not a single person in this group should be trusted with free will, flash photography, or fried chicken on concrete steps.
          </p>
        </div>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Filter group photos"
          className="flex flex-wrap items-center gap-2"
        >
          {FILTER_TABS.map((tab) => {
            const isSelected = category === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => changeCategory(tab.id)}
                className={`min-h-10 cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'border-amber-300/70 bg-amber-300 text-slate-950'
                    : 'border-white/12 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Photo Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visiblePhotos.map((photo, idx) => (
          <motion.button
            key={photo.id}
            type="button"
            layout
            initial={reducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: (idx % 3) * 0.05, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => setActiveIndex(idx)}
            className={`group glass-surface relative flex cursor-pointer flex-col overflow-hidden rounded-2xl text-left transition-transform duration-200 hover:-translate-y-1 ${
              idx === 0 && category === 'all' ? 'sm:col-span-2 lg:col-span-2' : ''
            }`}
          >
            <div
              className={`relative w-full overflow-hidden bg-black/50 ${
                idx === 0 && category === 'all' ? 'aspect-[16/10]' : 'aspect-[4/3]'
              }`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                referrerPolicy="no-referrer"
                className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 ${
                  photo.rotateDeg ? 'object-center' : 'object-top'
                }`}
                style={
                  photo.rotateDeg
                    ? { transform: `rotate(${photo.rotateDeg}deg) scale(1.38)` }
                    : undefined
                }
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0b0718] via-black/15 to-transparent"
              />
              <span className="absolute top-3 left-3 font-mono text-[11px] font-bold tracking-wider text-amber-300/95 drop-shadow">
                {photo.exhibit}
              </span>
              <span className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                <Eye className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <p className="font-mono text-[11px] font-medium text-pink-300">
                  {photo.subreddit}
                </p>
                <h3 className="font-display mt-1 text-base leading-snug font-bold text-white sm:text-lg">
                  {photo.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {photo.caption}
                </p>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md sm:p-8"
          >
            <motion.div
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0d081c] shadow-2xl"
            >
              {/* Lightbox Top Bar */}
              <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
                <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
                  <span className="font-bold text-amber-300">{activePhoto.exhibit}</span>
                  <span aria-hidden="true" className="text-slate-600">·</span>
                  <span>{activePhoto.subreddit}</span>
                  <span aria-hidden="true" className="hidden text-slate-600 sm:inline">·</span>
                  <span className="hidden tabular-nums text-slate-400 sm:inline">
                    {activeIndex + 1} / {visiblePhotos.length}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        (activeIndex - 1 + visiblePhotos.length) % visiblePhotos.length
                      )
                    }
                    aria-label="Previous photo"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/12 bg-white/5 text-white hover:bg-white/12"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex((activeIndex + 1) % visiblePhotos.length)}
                    aria-label="Next photo"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/12 bg-white/5 text-white hover:bg-white/12"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(null)}
                    aria-label="Close photo viewer"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/12 bg-white/5 text-white hover:bg-white/12"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Lightbox Image */}
              <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-black/70 p-3 sm:p-5">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  referrerPolicy="no-referrer"
                  className="max-h-[60vh] w-auto rounded-xl object-contain"
                  style={
                    activePhoto.rotateDeg
                      ? { transform: `rotate(${activePhoto.rotateDeg}deg)`, maxHeight: '52vh' }
                      : undefined
                  }
                />
              </div>

              {/* Caption Footer */}
              <div className="border-t border-white/10 px-6 py-5">
                <h3 className="font-display text-lg font-extrabold text-white sm:text-xl">
                  {activePhoto.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                  {activePhoto.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
