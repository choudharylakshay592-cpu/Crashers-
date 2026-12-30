import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  Check,
  Edit3,
  Images,
  Trash2,
  X,
} from 'lucide-react';
import { GROUP_PHOTOS, type CrasherMember } from '../data/crashers';

interface MemberDetailPageProps {
  member: CrasherMember;
  totalMembers: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onSave: (updated: CrasherMember) => void;
  onCelebrate: (color: string) => void;
  reducedMotion: boolean;
}

function resizeImageToDataUrl(file: File, maxDim = 900): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image'));
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', 0.84));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

export function MemberDetailPage({
  member,
  totalMembers,
  onClose,
  onPrev,
  onNext,
  onSave,
  onCelebrate,
  reducedMotion,
}: MemberDetailPageProps) {
  const [editing, setEditing] = useState(false);
  const [showPicker, setShowPicker] = useState(false);
  const [draft, setDraft] = useState<CrasherMember>(member);
  const [savedNotice, setSavedNotice] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const matchedPhoto = member.photoUrl
    ? GROUP_PHOTOS.find((p) => p.src === member.photoUrl)
    : undefined;

  useEffect(() => {
    setDraft(member);
    setEditing(false);
    setShowPicker(false);
    setUploadError(null);
    onCelebrate(member.theme.primary);
  }, [member.id]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (!editing && e.key === 'ArrowRight') onNext();
      if (!editing && e.key === 'ArrowLeft') onPrev();
    };
    window.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose, onNext, onPrev, editing]);

  const handlePhotoUpload = async (file: File) => {
    setUploadError(null);
    if (!file.type.startsWith('image/')) {
      setUploadError('Please choose an image file (JPG, PNG, or WebP).');
      return;
    }
    try {
      const dataUrl = await resizeImageToDataUrl(file);
      const updated = { ...member, photoUrl: dataUrl };
      setDraft(updated);
      onSave(updated);
      setSavedNotice(true);
      window.setTimeout(() => setSavedNotice(false), 1800);
    } catch {
      setUploadError('Could not process that image. Please try another photo.');
    }
  };

  const handleRemovePhoto = () => {
    const updated = { ...member, photoUrl: null };
    setDraft(updated);
    onSave(updated);
  };

  const handleSelectGroupPhoto = (src: string) => {
    const updated = { ...member, photoUrl: src };
    setDraft(updated);
    onSave(updated);
    setShowPicker(false);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1800);
  };

  const handleSaveEdits = () => {
    onSave({
      ...draft,
      tagline: draft.tagline.trim() || member.tagline,
      message: draft.message.trim() || member.message,
      roast: draft.roast.trim() || member.roast,
      resolution2027: draft.resolution2027.trim() || member.resolution2027,
    });
    setEditing(false);
    setSavedNotice(true);
    onCelebrate(member.theme.primary);
    window.setTimeout(() => setSavedNotice(false), 2000);
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${member.name} New Year 2027 page`}
      initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 20 }}
      transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 overflow-y-auto bg-[#070510]"
    >
      {/* Unique Member Colour Theme Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
        style={{ background: member.theme.bgRadial }}
      />
      <div
        aria-hidden="true"
        className="aurora-layer pointer-events-none fixed -top-32 -right-32 -z-10 h-[620px] w-[620px] rounded-full opacity-32"
        style={{
          background: `radial-gradient(circle, ${member.theme.primary} 0%, ${member.theme.secondary}66 36%, transparent 72%)`,
        }}
      />

      {/* Sticky Inner Top Bar */}
      <div className="sticky top-0 z-20 border-b border-white/10 bg-[#070510]/72 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border border-white/12 bg-white/5 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-white/12 whitespace-nowrap shrink-0"
          >
            <X className="h-4 w-4" aria-hidden="true" />
            <span>Back to Crashers</span>
          </button>

          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden font-mono text-xs text-slate-400 tabular-nums sm:inline">
              {member.index} / 0{totalMembers}
            </span>
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous member"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/12 bg-white/5 text-white transition-colors hover:bg-white/12"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label="Next member"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/12 bg-white/5 text-white transition-colors hover:bg-white/12"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-16">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Portrait & Photo Upload */}
          <div className="lg:col-span-5">
            <div
              className="relative overflow-hidden rounded-3xl border border-white/15 p-3"
              style={{
                background: 'rgba(15, 11, 29, 0.72)',
                boxShadow: `0 28px 80px -24px ${member.theme.glow}`,
              }}
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl">
                {member.photoUrl ? (
                  <>
                    <img
                      src={member.photoUrl}
                      alt={`Portrait of ${member.name}`}
                      referrerPolicy="no-referrer"
                      className={`h-full w-full object-cover ${
                        matchedPhoto?.rotateDeg ? 'object-center' : 'object-top'
                      }`}
                      style={
                        matchedPhoto?.rotateDeg
                          ? { transform: `rotate(${matchedPhoto.rotateDeg}deg) scale(1.4)` }
                          : undefined
                      }
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"
                    />
                  </>
                ) : (
                  <div
                    className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden p-8 text-center"
                    style={{ background: member.theme.gradient }}
                  >
                    <div
                      aria-hidden="true"
                      className="absolute -top-16 -right-16 h-60 w-60 rounded-full border border-white/25"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute -bottom-20 -left-16 h-64 w-64 rounded-full border border-white/15"
                    />
                    <span className="relative z-10 text-6xl">{member.emoji}</span>
                    <span className="font-display relative z-10 mt-4 text-6xl font-extrabold tracking-tight text-white drop-shadow">
                      {member.initials}
                    </span>
                    <p className="relative z-10 mt-3 text-sm font-medium text-white/90">
                      Photo placeholder for {member.name.split(' ')[0]}
                    </p>
                  </div>
                )}
              </div>

              {/* Photo Actions */}
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handlePhotoUpload(file);
                    e.target.value = '';
                  }}
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex min-h-10 flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-bold transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98]"
                  style={{ background: member.theme.gradient, color: '#ffffff' }}
                >
                  <Camera className="h-4 w-4" aria-hidden="true" />
                  <span>{member.photoUrl ? 'Replace Photo' : 'Upload Photo'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowPicker((v) => !v)}
                  className={`inline-flex min-h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors ${
                    showPicker
                      ? 'border-amber-300/70 bg-amber-300 text-slate-950'
                      : 'border-white/15 bg-white/5 text-slate-200 hover:bg-white/12'
                  }`}
                >
                  <Images className="h-4 w-4" aria-hidden="true" />
                  <span>Group Photos</span>
                </button>

                {member.photoUrl && (
                  <button
                    type="button"
                    onClick={handleRemovePhoto}
                    aria-label="Remove uploaded photo"
                    className="inline-flex min-h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-xs font-medium text-slate-200 hover:bg-red-500/20 hover:text-red-200"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>

              {/* Quick Group Photo Switcher */}
              {showPicker && (
                <div className="mt-3 rounded-2xl border border-white/12 bg-black/55 p-3">
                  <div className="mb-2 flex items-center justify-between px-0.5">
                    <p className="text-[11px] font-semibold text-amber-300">
                      Pick a photo for {member.name}
                    </p>
                    <button
                      type="button"
                      onClick={() => setShowPicker(false)}
                      className="cursor-pointer text-[11px] text-slate-400 hover:text-white"
                    >
                      Close
                    </button>
                  </div>
                  <div className="grid max-h-56 grid-cols-4 gap-2 overflow-y-auto pr-1">
                    {GROUP_PHOTOS.map((photo) => {
                      const active = member.photoUrl === photo.src;
                      return (
                        <button
                          key={photo.id}
                          type="button"
                          onClick={() => handleSelectGroupPhoto(photo.src)}
                          title={photo.title}
                          className={`relative aspect-square cursor-pointer overflow-hidden rounded-lg border-2 transition-transform hover:scale-105 ${
                            active ? 'border-amber-300' : 'border-transparent hover:border-white/40'
                          }`}
                        >
                          <img
                            src={photo.src}
                            alt={photo.alt}
                            loading="lazy"
                            className={`h-full w-full object-cover ${
                              photo.rotateDeg ? 'object-center' : 'object-top'
                            }`}
                            style={
                              photo.rotateDeg
                                ? { transform: `rotate(${photo.rotateDeg}deg) scale(1.4)` }
                                : undefined
                            }
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {uploadError && (
                <p className="mt-2 px-1 text-xs text-red-300" role="alert">
                  {uploadError}
                </p>
              )}
            </div>
          </div>

          {/* Right Column: Personalised Copy, Roast & Live Editor */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
                <span style={{ color: member.theme.textAccent }}>{member.archetype}</span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span>{member.theme.label}</span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span className="font-mono tabular-nums">2027</span>
              </div>

              <div className="flex items-center gap-2">
                {savedNotice && (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-300">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Saved</span>
                  </span>
                )}
                {!editing ? (
                  <button
                    type="button"
                    onClick={() => {
                      setDraft(member);
                      setEditing(true);
                    }}
                    className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border border-white/15 bg-white/8 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/15 whitespace-nowrap shrink-0"
                  >
                    <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Edit Member</span>
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => setEditing(false)}
                      className="inline-flex min-h-10 cursor-pointer items-center rounded-lg border border-white/12 px-3.5 py-2 text-xs font-medium text-slate-300 hover:bg-white/8"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={handleSaveEdits}
                      className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold text-slate-950"
                      style={{ background: '#FACC15' }}
                    >
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Save Changes</span>
                    </button>
                  </>
                )}
              </div>
            </div>

            <h1 className="font-display mt-4 text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.03] font-extrabold tracking-tight text-white">
              {member.name}
            </h1>

            {!editing ? (
              <>
                <p className="mt-3 text-lg font-medium" style={{ color: member.theme.textAccent }}>
                  {member.tagline}
                </p>

                {/* Keywords with typographic separators */}
                <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-slate-400">
                  {member.accentWords.map((word, idx) => (
                    <span key={word} className="inline-flex items-center gap-2">
                      <span>{word}</span>
                      {idx < member.accentWords.length - 1 && (
                        <span aria-hidden="true" className="text-slate-600">/</span>
                      )}
                    </span>
                  ))}
                </div>

                {/* Personalised Message */}
                <div className="glass-surface mt-8 rounded-2xl p-6 sm:p-7">
                  <p className="mb-2 text-xs font-semibold tracking-[0.2em] text-slate-400 uppercase">
                    Happy New Year 2027 Message
                  </p>
                  <p className="text-base leading-relaxed text-slate-100 sm:text-lg">
                    {member.message}
                  </p>
                </div>

                {/* Dark Roast */}
                <div className="glass-surface mt-5 rounded-2xl p-6 sm:p-7">
                  <p
                    className="mb-2 text-xs font-semibold tracking-[0.2em] uppercase"
                    style={{ color: member.theme.textAccent }}
                  >
                    Dark Roast
                  </p>
                  <p className="text-base leading-relaxed text-slate-200">
                    {member.roast}
                  </p>
                </div>

                {/* 2027 Resolution */}
                <div className="mt-5 flex flex-col gap-1 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <span className="text-xs font-semibold tracking-[0.18em] text-slate-400 uppercase">
                    Unofficial 2027 Resolution
                  </span>
                  <span className="text-sm font-medium text-white">
                    “{member.resolution2027}”
                  </span>
                </div>

                {/* Celebrate Button */}
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onCelebrate(member.theme.primary)}
                    className="shimmer-btn relative inline-flex min-h-11 cursor-pointer items-center gap-2 overflow-hidden rounded-full px-6 py-3 text-sm font-bold text-white transition-transform duration-150 hover:scale-[1.03] active:scale-[0.97]"
                    style={{
                      background: member.theme.gradient,
                      boxShadow: `0 12px 34px -8px ${member.theme.glow}`,
                    }}
                  >
                    <span>Launch Fireworks for {member.name.split(' ')[0]}</span>
                  </button>
                </div>
              </>
            ) : (
              /* Inline Edit Form */
              <div className="glass-surface mt-6 space-y-5 rounded-2xl p-6">
                <div>
                  <label htmlFor="edit-tagline" className="mb-1.5 block text-xs font-semibold text-slate-300">
                    Short Tagline
                  </label>
                  <input
                    id="edit-tagline"
                    type="text"
                    value={draft.tagline}
                    onChange={(e) => setDraft({ ...draft, tagline: e.target.value })}
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-amber-300 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="edit-message" className="mb-1.5 block text-xs font-semibold text-slate-300">
                    Happy New Year 2027 Message
                  </label>
                  <textarea
                    id="edit-message"
                    rows={4}
                    value={draft.message}
                    onChange={(e) => setDraft({ ...draft, message: e.target.value })}
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-2.5 text-sm leading-relaxed text-white placeholder-slate-500 focus:border-amber-300 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="edit-roast" className="mb-1.5 block text-xs font-semibold text-slate-300">
                    Dark Roast
                  </label>
                  <textarea
                    id="edit-roast"
                    rows={3}
                    value={draft.roast}
                    onChange={(e) => setDraft({ ...draft, roast: e.target.value })}
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-2.5 text-sm leading-relaxed text-white placeholder-slate-500 focus:border-amber-300 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="edit-res" className="mb-1.5 block text-xs font-semibold text-slate-300">
                    Unofficial 2027 Resolution
                  </label>
                  <input
                    id="edit-res"
                    type="text"
                    value={draft.resolution2027}
                    onChange={(e) => setDraft({ ...draft, resolution2027: e.target.value })}
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-amber-300 focus:outline-none"
                  />
                </div>

                <p className="text-xs text-slate-400">
                  Changes save automatically in this browser. Use Export JSON in the Crashers section to back up or share edits.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
