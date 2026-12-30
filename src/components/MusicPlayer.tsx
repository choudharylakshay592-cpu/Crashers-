import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronDown,
  Disc3,
  ExternalLink,
  Music2,
  Pause,
  Play,
  SlidersHorizontal,
  Upload,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { partyBeat } from '../utils/partyBeat';

interface MusicPlayerProps {
  autoStartBeat: boolean;
  clinkSoundEnabled: boolean;
  onToggleClinkSound: () => void;
}

// Official T-Series upload for "Party All Night" — Yo Yo Honey Singh (Boss)
const YOUTUBE_VIDEO_ID = 'NO2R_vOPrYo';
const YOUTUBE_WATCH_URL = `https://www.youtube.com/watch?v=${YOUTUBE_VIDEO_ID}`;

type SourceMode = 'beat' | 'youtube' | 'local';

export function MusicPlayer({
  autoStartBeat,
  clinkSoundEnabled,
  onToggleClinkSound,
}: MusicPlayerProps) {
  const [expanded, setExpanded] = useState(false);
  const [sourceMode, setSourceMode] = useState<SourceMode>('beat');
  const [beatPlaying, setBeatPlaying] = useState(false);
  const [youtubeActive, setYoutubeActive] = useState(false);
  const startedByPropRef = useRef(false);

  // Optional local MP3 player state
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [localUrl, setLocalUrl] = useState<string | null>(null);
  const [localName, setLocalName] = useState<string>('');
  const [playingLocal, setPlayingLocal] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(0.5);

  // Clean up on unmount
  useEffect(() => {
    return () => {
      partyBeat.stop();
      if (localUrl) URL.revokeObjectURL(localUrl);
    };
  }, [localUrl]);

  // Sync volume & mute to both Party Beat engine and native audio
  useEffect(() => {
    partyBeat.setVolume(volume);
    partyBeat.setMuted(muted);
    if (audioRef.current) {
      audioRef.current.volume = muted ? 0 : volume;
    }
  }, [muted, volume]);

  // Automatically start background party music right after ENTER THE CHAOS user gesture
  useEffect(() => {
    if (!autoStartBeat || startedByPropRef.current) return;
    startedByPropRef.current = true;
    void partyBeat.start().then((ok) => {
      if (ok) setBeatPlaying(true);
    });
  }, [autoStartBeat]);

  const toggleBeat = () => {
    if (beatPlaying) {
      partyBeat.stop();
      setBeatPlaying(false);
    } else {
      setYoutubeActive(false);
      audioRef.current?.pause();
      setPlayingLocal(false);
      setSourceMode('beat');
      void partyBeat.start().then((ok) => {
        if (ok) setBeatPlaying(true);
      });
    }
  };

  const handleFileChange = (file: File) => {
    partyBeat.stop();
    setBeatPlaying(false);
    setYoutubeActive(false);
    if (localUrl) URL.revokeObjectURL(localUrl);
    const url = URL.createObjectURL(file);
    setLocalUrl(url);
    setLocalName(file.name.replace(/\.[^.]+$/, ''));
    setSourceMode('local');
    setExpanded(true);
    window.setTimeout(() => {
      audioRef.current?.play().then(() => setPlayingLocal(true)).catch(() => setPlayingLocal(false));
    }, 60);
  };

  const toggleLocalPlay = () => {
    const audio = audioRef.current;
    if (!audio || !localUrl) {
      fileRef.current?.click();
      return;
    }
    if (audio.paused) {
      partyBeat.stop();
      setBeatPlaying(false);
      setYoutubeActive(false);
      void audio.play().then(() => setPlayingLocal(true));
    } else {
      audio.pause();
      setPlayingLocal(false);
    }
  };

  const isPlayingAny = beatPlaying || youtubeActive || playingLocal;

  const pillLabel =
    beatPlaying
      ? 'Party Beat · On'
      : playingLocal
        ? localName || 'MP3 · Playing'
        : youtubeActive
          ? 'Party All Night'
          : 'Party Music';

  return (
    <div
      data-no-cheers="true"
      className="fixed bottom-4 left-4 z-40 flex flex-col items-start gap-2.5"
    >
      {/* Hidden native audio element for local MP3 playback */}
      {localUrl && (
        <audio
          ref={audioRef}
          src={localUrl}
          loop
          onPlay={() => setPlayingLocal(true)}
          onPause={() => setPlayingLocal(false)}
        />
      )}
      <input
        ref={fileRef}
        type="file"
        accept="audio/*"
        className="sr-only"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFileChange(file);
          e.target.value = '';
        }}
      />

      {/* Expanded Player Deck */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="glass-surface w-[310px] overflow-hidden rounded-2xl shadow-2xl sm:w-[348px]"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-2 border-b border-white/10 px-4 py-3">
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-bold text-white">
                  {sourceMode === 'beat'
                    ? 'Crashers 2027 Party Beat'
                    : sourceMode === 'local' && localName
                      ? localName
                      : 'Party All Night'}
                </p>
                <p className="truncate text-[11px] text-amber-300">
                  {sourceMode === 'beat'
                    ? '124 BPM · Live background club mix'
                    : sourceMode === 'local' && localName
                      ? 'Local audio file'
                      : 'Yo Yo Honey Singh · Boss'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                aria-label="Minimize music player"
                className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/12 bg-white/5 text-slate-200 hover:bg-white/12"
              >
                <ChevronDown className="h-4 w-4" />
              </button>
            </div>

            {/* Source Switcher */}
            <div className="flex gap-1.5 px-3 pt-3">
              {(
                [
                  { id: 'beat', label: 'Party Beat' },
                  { id: 'youtube', label: 'Honey Singh' },
                  { id: 'local', label: 'Load MP3' },
                ] as { id: SourceMode; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setSourceMode(tab.id);
                    if (tab.id !== 'beat') {
                      partyBeat.stop();
                      setBeatPlaying(false);
                    }
                    if (tab.id !== 'youtube') setYoutubeActive(false);
                    if (tab.id !== 'local') {
                      audioRef.current?.pause();
                      setPlayingLocal(false);
                    }
                  }}
                  className={`flex-1 cursor-pointer rounded-lg py-1.5 text-[11px] font-semibold transition-colors whitespace-nowrap ${
                    sourceMode === tab.id
                      ? 'bg-amber-300 text-slate-950'
                      : 'bg-white/5 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Body */}
            <div className="p-3">
              {sourceMode === 'beat' && (
                <div className="space-y-3 rounded-xl border border-white/10 bg-black/45 p-4">
                  <button
                    type="button"
                    onClick={toggleBeat}
                    className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold text-slate-950 transition-transform hover:scale-[1.02] active:scale-[0.98]"
                    style={{
                      background: beatPlaying
                        ? 'linear-gradient(120deg, #6EE7B7, #10B981, #FDE047)'
                        : 'linear-gradient(120deg, #FDE047, #F97316, #EC4899)',
                    }}
                  >
                    {beatPlaying ? (
                      <>
                        <Pause className="h-4 w-4" aria-hidden="true" />
                        <span>Pause Background Music</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4 fill-slate-950" aria-hidden="true" />
                        <span>Start Background Party Music</span>
                      </>
                    )}
                  </button>

                  {/* Animated live rhythm bars strictly tied to playing state */}
                  <div className="flex h-6 items-end justify-center gap-1" aria-hidden="true">
                    {Array.from({ length: 12 }).map((_, idx) => (
                      <span
                        key={idx}
                        className="w-1.5 rounded-full transition-all duration-300"
                        style={{
                          height: beatPlaying ? `${30 + ((idx * 37) % 70)}%` : '18%',
                          background:
                            idx % 3 === 0 ? '#FDE047' : idx % 3 === 1 ? '#EC4899' : '#38BDF8',
                          animation: beatPlaying
                            ? `eqBounce ${0.42 + (idx % 4) * 0.11}s ease-in-out ${(idx % 5) * 0.06}s infinite alternate`
                            : undefined,
                        }}
                      />
                    ))}
                  </div>

                  {/* Volume Control */}
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setMuted((m) => !m)}
                      aria-label={muted ? 'Unmute music' : 'Mute music'}
                      className="cursor-pointer text-slate-300 hover:text-white"
                    >
                      {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                    </button>
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.05}
                      value={muted ? 0 : volume}
                      onChange={(e) => {
                        setMuted(false);
                        setVolume(parseFloat(e.target.value));
                      }}
                      aria-label="Party music volume"
                      className="h-1.5 flex-1 cursor-pointer accent-amber-300"
                    />
                  </div>
                </div>
              )}

              {sourceMode === 'youtube' &&
                (youtubeActive ? (
                  <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-black">
                    <iframe
                      title="Party All Night — Yo Yo Honey Singh"
                      src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1&rel=0&modestbranding=1`}
                      allow="autoplay; encrypted-media; picture-in-picture"
                      allowFullScreen
                      className="h-full w-full border-0"
                    />
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-3 rounded-xl border border-white/10 bg-black/45 p-5 text-center">
                    <button
                      type="button"
                      onClick={() => setYoutubeActive(true)}
                      className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold text-slate-950 transition-transform hover:scale-105 active:scale-95"
                      style={{
                        background: 'linear-gradient(120deg, #FDE047, #F97316, #EC4899)',
                      }}
                    >
                      <Play className="h-4 w-4 fill-slate-950" aria-hidden="true" />
                      <span>Play Party All Night</span>
                    </button>
                    <p className="text-[11px] leading-relaxed text-slate-400">
                      Streams the official T-Series video. Can’t load? Use Party Beat or Load MP3.
                    </p>
                    <a
                      href={YOUTUBE_WATCH_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-300 hover:underline"
                    >
                      <span>Open on YouTube</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                ))}

              {sourceMode === 'local' && (
                <div className="space-y-3 rounded-xl border border-white/10 bg-black/45 p-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={toggleLocalPlay}
                      className="inline-flex min-h-10 flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-amber-300 px-3 py-2 text-xs font-bold text-slate-950 hover:bg-amber-200"
                    >
                      {playingLocal ? (
                        <>
                          <Pause className="h-4 w-4" aria-hidden="true" />
                          <span>Pause</span>
                        </>
                      ) : (
                        <>
                          <Play className="h-4 w-4" aria-hidden="true" />
                          <span>{localUrl ? 'Play MP3' : 'Choose MP3 File'}</span>
                        </>
                      )}
                    </button>
                    {localUrl && (
                      <button
                        type="button"
                        onClick={() => fileRef.current?.click()}
                        aria-label="Choose another audio file"
                        className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-200 hover:bg-white/12"
                      >
                        <Upload className="h-4 w-4" />
                      </button>
                    )}
                  </div>

                  {localUrl && (
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setMuted((m) => !m)}
                        aria-label={muted ? 'Unmute' : 'Mute'}
                        className="cursor-pointer text-slate-300 hover:text-white"
                      >
                        {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                      </button>
                      <input
                        type="range"
                        min={0}
                        max={1}
                        step={0.05}
                        value={muted ? 0 : volume}
                        onChange={(e) => {
                          setMuted(false);
                          setVolume(parseFloat(e.target.value));
                        }}
                        aria-label="Music volume"
                        className="h-1.5 flex-1 cursor-pointer accent-amber-300"
                      />
                    </div>
                  )}
                </div>
              )}

              {/* Clink Sound Toggle */}
              <div className="mt-2.5 flex items-center justify-between border-t border-white/10 pt-2.5 px-1">
                <span className="text-[11px] font-medium text-slate-300">
                  Glass clink sound on tap
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={clinkSoundEnabled}
                  onClick={onToggleClinkSound}
                  className={`relative h-5 w-9 cursor-pointer rounded-full transition-colors ${
                    clinkSoundEnabled ? 'bg-amber-300' : 'bg-white/15'
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-slate-950 transition-transform ${
                      clinkSoundEnabled ? 'translate-x-4' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compact Floating Controls: Quick Play/Pause + Deck Expand */}
      <div className="glass-surface inline-flex items-center gap-1 rounded-full p-1 shadow-xl">
        <button
          type="button"
          onClick={sourceMode === 'local' ? toggleLocalPlay : toggleBeat}
          aria-label={isPlayingAny ? 'Pause background party music' : 'Play background party music'}
          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-amber-300 text-slate-950 transition-transform duration-150 hover:scale-105 active:scale-95"
        >
          {isPlayingAny ? (
            <Pause className="h-4 w-4 fill-slate-950" aria-hidden="true" />
          ) : (
            <Play className="h-4 w-4 fill-slate-950 ml-0.5" aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-full px-3 text-xs font-semibold text-white transition-colors hover:bg-white/10 whitespace-nowrap shrink-0"
        >
          {isPlayingAny ? (
            <Disc3 className="h-3.5 w-3.5 animate-spin text-amber-300" aria-hidden="true" />
          ) : (
            <Music2 className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
          )}
          <span className="max-w-[140px] truncate">{pillLabel}</span>
          <SlidersHorizontal className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
