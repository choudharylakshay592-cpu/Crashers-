/**
 * Real-time Web Audio API 124 BPM New Year Party Beat Engine.
 * Zero external files, zero broken links, zero latency.
 */
class PartyBeatEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private timerId: number | null = null;
  private nextNoteTime = 0;
  private step = 0;
  private isPlaying = false;
  private volume = 0.42;
  private muted = false;

  private readonly bpm = 124;
  private readonly lookaheadMs = 25;
  private readonly scheduleAheadSec = 0.12;

  // Uplifting festival progression in A minor / C major (Am - F - C - G)
  private readonly chordRoots = [110, 87.31, 130.81, 98.0];
  private readonly arpNotes = [
    [440, 523.25, 659.25, 880],
    [349.23, 440, 523.25, 698.46],
    [523.25, 659.25, 783.99, 1046.5],
    [392, 493.88, 587.33, 783.99],
  ];

  private ensureContext() {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return false;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : this.volume;
      this.masterGain.connect(this.ctx.destination);
      this.noiseBuffer = this.createNoiseBuffer(this.ctx);
    }
    return true;
  }

  private createNoiseBuffer(ctx: AudioContext): AudioBuffer {
    const length = ctx.sampleRate * 0.4;
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  private triggerKick(time: number) {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(145, time);
    osc.frequency.exponentialRampToValueAtTime(42, time + 0.14);

    gain.gain.setValueAtTime(0.95, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.34);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(time);
    osc.stop(time + 0.36);
  }

  private triggerHiHat(time: number, open = false) {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = open ? 6500 : 8800;

    const gain = this.ctx.createGain();
    const peak = open ? 0.18 : 0.11;
    const dur = open ? 0.13 : 0.045;
    gain.gain.setValueAtTime(peak, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + dur);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    src.start(time);
    src.stop(time + dur + 0.01);
  }

  private triggerClap(time: number) {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer) return;
    [0, 0.012, 0.024].forEach((offset, idx) => {
      if (!this.ctx || !this.masterGain || !this.noiseBuffer) return;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 1850;
      filter.Q.value = 1.4;

      const gain = this.ctx.createGain();
      const dur = idx === 2 ? 0.15 : 0.04;
      gain.gain.setValueAtTime(idx === 2 ? 0.24 : 0.14, time + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, time + offset + dur);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      src.start(time + offset);
      src.stop(time + offset + dur + 0.01);
    });
  }

  private triggerBass(time: number, freq: number) {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, time);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(420, time);
    filter.frequency.exponentialRampToValueAtTime(140, time + 0.22);

    // Light sidechain-style envelope on off-beat
    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(0.28, time + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.23);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    osc.start(time);
    osc.stop(time + 0.25);
  }

  private triggerArp(time: number, freq: number) {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, time);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2400, time);
    filter.frequency.exponentialRampToValueAtTime(680, time + 0.19);

    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(0.11, time + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.21);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    osc.start(time);
    osc.stop(time + 0.22);
  }

  private scheduleStep(step: number, time: number) {
    const barIdx = Math.floor(step / 16) % 4;
    const stepInBar = step % 16;

    // Four-on-the-floor kick
    if (stepInBar % 4 === 0) {
      this.triggerKick(time);
    }

    // Crisp off-beat open hi-hat + gentle closed hats
    if (stepInBar % 4 === 2) {
      this.triggerHiHat(time, true);
    } else if (stepInBar % 2 === 1) {
      this.triggerHiHat(time, false);
    }

    // Clap on 2 and 4
    if (stepInBar === 4 || stepInBar === 12) {
      this.triggerClap(time);
    }

    // Driving off-beat club bass
    if (stepInBar % 4 === 2 || stepInBar === 15) {
      this.triggerBass(time, this.chordRoots[barIdx]);
    }

    // Euphoric synth arpeggio shimmer
    if (stepInBar % 2 === 0) {
      const chord = this.arpNotes[barIdx];
      const note = chord[(stepInBar / 2) % chord.length];
      this.triggerArp(time, note);
    }
  }

  private scheduler = () => {
    if (!this.ctx || !this.isPlaying) return;
    const stepDuration = 60 / this.bpm / 4; // 16th note
    while (this.nextNoteTime < this.ctx.currentTime + this.scheduleAheadSec) {
      this.scheduleStep(this.step, this.nextNoteTime);
      this.nextNoteTime += stepDuration;
      this.step = (this.step + 1) % 64;
    }
  };

  async start(): Promise<boolean> {
    if (!this.ensureContext() || !this.ctx) return false;
    if (this.ctx.state === 'suspended') {
      try {
        await this.ctx.resume();
      } catch {
        return false;
      }
    }
    if (this.isPlaying) return true;
    this.isPlaying = true;
    this.nextNoteTime = this.ctx.currentTime + 0.05;
    this.timerId = window.setInterval(this.scheduler, this.lookaheadMs);
    return true;
  }

  stop() {
    this.isPlaying = false;
    if (this.timerId !== null) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  setVolume(val: number) {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.muted ? 0 : this.volume, this.ctx.currentTime, 0.03);
    }
  }

  setMuted(muted: boolean) {
    this.muted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : this.volume, this.ctx.currentTime, 0.03);
    }
  }

  getPlaying() {
    return this.isPlaying;
  }
}

export const partyBeat = new PartyBeatEngine();
