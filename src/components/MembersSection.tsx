import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Camera, Download, Images, RotateCcw, Upload } from 'lucide-react';
import { FULL_SQUAD_PHOTO, GROUP_PHOTOS, type CrasherMember } from '../data/crashers';

interface MembersSectionProps {
  members: CrasherMember[];
  onSelectMember: (member: CrasherMember) => void;
  onOpenMemories: () => void;
  onExportConfig: () => void;
  onImportConfig: (file: File) => void;
  onResetDefaults: () => void;
  reducedMotion: boolean;
}

interface MemberCardProps {
  member: CrasherMember;
  index: number;
  onSelect: () => void;
  reducedMotion: boolean;
}

function MemberTiltCard({ member, index, onSelect, reducedMotion }: MemberCardProps) {
  const cardRef = useRef<HTMLButtonElement | null>(null);
  const [transform, setTransform] = useState('perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0)');
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 14;
    const rx = (0.5 - py) * 14;
    setTransform(`perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(10px)`);
    setSpot({ x: px * 100, y: py * 100, active: true });
  };

  const handleLeave = () => {
    setTransform('perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0)');
    setSpot((s) => ({ ...s, active: false }));
  };

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.055, ease: [0.16, 1, 0.3, 1] }}
    >
      <button
        ref={cardRef}
        type="button"
        onClick={onSelect}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{
          transform,
          transition: spot.active
            ? 'transform 90ms ease-out, box-shadow 200ms ease'
            : 'transform 380ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 250ms ease',
          boxShadow: spot.active ? `0 22px 50px -12px ${member.theme.glow}` : '0 10px 30px -16px rgba(0,0,0,0.8)',
        }}
        className="group relative flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#110d22]/85 p-3 text-left backdrop-blur-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
      >
        {/* Dynamic specular glare */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 rounded-2xl transition-opacity duration-200"
          style={{
            opacity: spot.active ? 0.26 : 0,
            background: `radial-gradient(circle at ${spot.x}% ${spot.y}%, rgba(255,255,255,0.85), transparent 55%)`,
          }}
        />

        {/* Photo Frame / Custom Placeholder */}
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl">
          {member.photoUrl ? (
            (() => {
              const matched = GROUP_PHOTOS.find((p) => p.src === member.photoUrl);
              return (
                <>
                  <img
                    src={member.photoUrl}
                    alt={`Portrait of ${member.name}`}
                    referrerPolicy="no-referrer"
                    className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 ${
                      matched?.rotateDeg ? 'object-center' : 'object-top'
                    }`}
                    style={
                      matched?.rotateDeg
                        ? { transform: `rotate(${matched.rotateDeg}deg) scale(1.4)` }
                        : undefined
                    }
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent"
                  />
                </>
              );
            })()
          ) : (
            <div
              className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden p-5"
              style={{ background: member.theme.gradient }}
            >
              {/* Subtle geometric rings */}
              <div
                aria-hidden="true"
                className="absolute -top-10 -right-10 h-40 w-40 rounded-full border border-white/25"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-12 -left-12 h-44 w-44 rounded-full border border-white/15"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.22),transparent_55%)]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/15"
              />

              <span className="relative z-10 text-4xl transition-transform duration-300 group-hover:scale-110">
                {member.emoji}
              </span>
              <span className="font-display relative z-10 mt-3 text-4xl font-extrabold tracking-tight text-white drop-shadow-md">
                {member.initials}
              </span>
              <span className="relative z-10 mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-white/90">
                <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Add photo</span>
              </span>
            </div>
          )}

          {/* Member Index Top Left */}
          <span className="absolute top-3 left-3 z-10 font-mono text-xs font-semibold text-white/90 drop-shadow">
            {member.index}
          </span>

          {/* Open Arrow Top Right */}
          <span className="absolute top-3 right-3 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-md transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-white group-hover:text-slate-950">
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>

        {/* Name & Meta Below Photo */}
        <div className="relative z-10 flex flex-1 flex-col justify-between px-1.5 pt-4 pb-2">
          <div>
            <h3 className="font-display text-lg leading-tight font-bold tracking-tight text-white sm:text-xl">
              {member.name}
            </h3>
            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-300">
              {member.tagline}
            </p>
          </div>

          <div
            className="mt-4 flex items-center gap-1.5 text-xs font-medium"
            style={{ color: member.theme.textAccent }}
          >
            <span>{member.theme.label}</span>
            <span aria-hidden="true" className="text-slate-500">·</span>
            <span className="text-slate-300">Open page</span>
          </div>
        </div>
      </button>
    </motion.div>
  );
}

export function MembersSection({
  members,
  onSelectMember,
  onOpenMemories,
  onExportConfig,
  onImportConfig,
  onResetDefaults,
  reducedMotion,
}: MembersSectionProps) {
  const fileRef = useRef<HTMLInputElement | null>(null);

  return (
    <section
      id="members"
      className="relative z-20 mx-auto max-w-6xl scroll-mt-20 px-5 py-24 sm:px-8 sm:py-28"
    >
      {/* Section Header */}
      <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="mb-2 text-xs font-semibold tracking-[0.22em] text-pink-400 uppercase">
            The Crashers Roster
          </p>
          <h2 className="font-display text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.05] font-extrabold tracking-tight text-white">
            Eight suspects. Zero accountability.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-300">
            Click anyone to open their personalised 2027 page, dark roast, and editable message. Inside each page you can upload a photo or pick directly from the 22 group photos.
          </p>
        </div>

        {/* Customisation Controls */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            className="sr-only"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) onImportConfig(file);
              e.target.value = '';
            }}
          />
          <button
            type="button"
            onClick={onExportConfig}
            className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10 whitespace-nowrap shrink-0"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Export JSON</span>
          </button>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10 whitespace-nowrap shrink-0"
          >
            <Upload className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Import JSON</span>
          </button>
          <button
            type="button"
            onClick={onResetDefaults}
            className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border border-white/10 bg-transparent px-3 py-2 text-xs font-medium text-slate-400 transition-colors hover:bg-white/5 hover:text-white whitespace-nowrap shrink-0"
            title="Reset messages and photos to default"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* 8 Member Cards Grid (Balanced 4x2) */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {members.map((member, idx) => (
          <MemberTiltCard
            key={member.id}
            member={member}
            index={idx}
            onSelect={() => onSelectMember(member)}
            reducedMotion={reducedMotion}
          />
        ))}
      </div>

      {/* Full-Width Evidence Locker Banner Below the 4x2 Roster */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="mt-6"
      >
        <button
          type="button"
          onClick={onOpenMemories}
          className="group relative flex w-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-amber-400/30 bg-[#140e1f]/90 p-3 text-left shadow-[0_10px_30px_-16px_rgba(250,204,21,0.28)] backdrop-blur-md transition-transform duration-200 hover:-translate-y-0.5 hover:border-amber-300/60 sm:flex-row sm:items-center sm:gap-6 sm:p-4"
        >
          <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden rounded-xl sm:aspect-[16/10] sm:w-56">
            <img
              src={FULL_SQUAD_PHOTO}
              alt="The full Crashers squad together outdoors"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"
            />
            <span className="absolute bottom-2.5 left-3 font-mono text-[10px] font-bold tracking-[0.2em] text-amber-300 uppercase">
              22 Exhibits
            </span>
          </div>

          <div className="flex flex-1 flex-col justify-between px-1.5 pt-4 pb-2 sm:py-0">
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-amber-300 uppercase">
                Unsealed Group Photos
              </p>
              <h3 className="font-display mt-1 text-xl font-bold tracking-tight text-white sm:text-2xl">
                Open the Evidence Locker
              </h3>
              <p className="mt-1 max-w-xl text-sm leading-relaxed text-slate-300">
                All 22 real group photos, zero filter, zero alibis — plus dark-humour captions and full-screen zoom.
              </p>
            </div>
          </div>

          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center self-end rounded-full bg-amber-300 text-slate-950 transition-transform duration-200 group-hover:scale-105 sm:mr-2 sm:self-center">
            <Images className="h-5 w-5" aria-hidden="true" />
          </span>
        </button>
      </motion.div>
    </section>
  );
}
