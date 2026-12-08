import { useEffect, useState } from 'react';

export type SfxType = 'hover' | 'click' | 'cinema' | 'modal' | 'success';

// D Major Pentatonic scale (warm, dignified, uplifting instrumental tone)
export const AMBIENT_SCALE_HZ = [
  293.66, // D4
  329.63, // E4
  369.99, // F#4
  440.0,  // A4
  493.88, // B4
  587.33, // D5
  659.25, // E5
  739.99, // F#5
] as const;

export const AMBIENT_MELODY_STEPS = [
  0, 2, 3, 4, 5, 4, 3, 2,
  1, 2, 3, 5, 6, 5, 4, 2,
  0, 3, 4, 5, 7, 5, 4, 3,
  2, 3, 4, 2, 1, 2, 0, 0,
] as const;

export const AMBIENT_CHORD_ROOTS_HZ = [
  [146.83, 220.0, 293.66], // Dmaj (D3, A3, D4)
  [196.0, 246.94, 293.66], // Gmaj (G3, B3, D4)
  [220.0, 277.18, 329.63], // Amaj (A3, C#4, E4)
  [146.83, 220.0, 293.66], // Dmaj (D3, A3, D4)
] as const;

export interface SfxSignature {
  freqs: number[];
  durationSec: number;
  gain: number;
  wave: OscillatorType;
}

export function clampVolume(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

export function getStepNoteFrequency(stepIndex: number): number {
  const safeIdx =
    ((Math.floor(stepIndex) % AMBIENT_MELODY_STEPS.length) +
      AMBIENT_MELODY_STEPS.length) %
    AMBIENT_MELODY_STEPS.length;
  const noteIndex = AMBIENT_MELODY_STEPS[safeIdx];
  return AMBIENT_SCALE_HZ[noteIndex];
}

export function getChordFrequencies(stepIndex: number): readonly number[] {
  const bar = Math.floor(Math.max(0, stepIndex) / 8) % AMBIENT_CHORD_ROOTS_HZ.length;
  return AMBIENT_CHORD_ROOTS_HZ[bar];
}

export function getSfxSignature(type: SfxType): SfxSignature {
  switch (type) {
    case 'hover':
      return {
        freqs: [659.25],
        durationSec: 0.08,
        gain: 0.032,
        wave: 'sine',
      };
    case 'click':
      return {
        freqs: [523.25, 659.25],
        durationSec: 0.11,
        gain: 0.055,
        wave: 'triangle',
      };
    case 'cinema':
      return {
        freqs: [369.99, 440.0, 587.33],
        durationSec: 0.34,
        gain: 0.06,
        wave: 'sine',
      };
    case 'modal':
      return {
        freqs: [440.0, 587.33],
        durationSec: 0.22,
        gain: 0.055,
        wave: 'sine',
      };
    case 'success':
      return {
        freqs: [440.0, 554.37, 659.25, 880.0],
        durationSec: 0.48,
        gain: 0.075,
        wave: 'triangle',
      };
  }
}

export interface SoundState {
  musicEnabled: boolean;
  sfxEnabled: boolean;
  audioUnlocked: boolean;
}

class SoundController {
  private ctx: AudioContext | null = null;
  private musicTimer: number | null = null;
  private melodyStep = 0;
  private lastHoverAt = 0;
  private autoInitBound = false;
  private userPausedMusic = false;
  private state: SoundState = {
    musicEnabled: true,
    sfxEnabled: true,
    audioUnlocked: false,
  };
  private listeners = new Set<(state: SoundState) => void>();

  private getAudioContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    return this.ctx;
  }

  private emit() {
    const snapshot = { ...this.state };
    this.listeners.forEach((cb) => cb(snapshot));
  }

  subscribe(listener: (state: SoundState) => void): () => void {
    this.listeners.add(listener);
    listener({ ...this.state });
    return () => {
      this.listeners.delete(listener);
    };
  }

  getState(): SoundState {
    return { ...this.state };
  }

  private scheduleNote(
    ctx: AudioContext,
    freq: number,
    startTime: number,
    durationSec: number,
    peakGain: number,
    wave: OscillatorType = 'sine',
    cutoffHz = 1800
  ) {
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = wave;
    osc.frequency.setValueAtTime(freq, startTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(cutoffHz, startTime);

    const safeGain = clampVolume(peakGain);
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(
      Math.max(0.0002, safeGain),
      startTime + Math.min(0.06, durationSec * 0.2)
    );
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + durationSec);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + durationSec + 0.05);
  }

  private playAmbientStep() {
    const ctx = this.getAudioContext();
    if (!ctx || ctx.state !== 'running' || !this.state.musicEnabled) return;

    const now = ctx.currentTime;
    const noteHz = getStepNoteFrequency(this.melodyStep);

    // Warm plucked melody note + gentle soft echo
    this.scheduleNote(ctx, noteHz, now, 1.15, 0.038, 'triangle', 1600);
    this.scheduleNote(ctx, noteHz, now + 0.34, 0.9, 0.015, 'sine', 1200);

    // Soft warm harmonic pad chord at the start of every 8-step phrase
    if (this.melodyStep % 8 === 0) {
      const chord = getChordFrequencies(this.melodyStep);
      chord.forEach((hz) => {
        this.scheduleNote(ctx, hz, now, 4.6, 0.016, 'sine', 850);
      });
    }

    this.melodyStep = (this.melodyStep + 1) % AMBIENT_MELODY_STEPS.length;
  }

  private startMusicLoop() {
    if (typeof window === 'undefined') return;
    if (this.musicTimer !== null) {
      window.clearInterval(this.musicTimer);
    }
    this.playAmbientStep();
    this.musicTimer = window.setInterval(() => {
      this.playAmbientStep();
    }, 620);
  }

  /**
   * Attempts to start ambient music immediately on page load,
   * and binds a one-time gesture unlock listener if browser autoplay is suspended.
   */
  initAutoMusic() {
    if (typeof window === 'undefined' || this.autoInitBound) return;
    this.autoInitBound = true;

    const tryStart = async () => {
      if (this.userPausedMusic || !this.state.musicEnabled) return;
      const ctx = this.getAudioContext();
      if (!ctx) return;
      if (ctx.state === 'suspended') {
        await ctx.resume().catch(() => {});
      }
      if (ctx.state === 'running') {
        this.state.audioUnlocked = true;
        this.emit();
        if (this.musicTimer === null && this.state.musicEnabled) {
          this.startMusicLoop();
        }
        cleanupListeners();
      }
    };

    const gestureEvents = ['pointerdown', 'keydown', 'touchstart', 'mousedown'] as const;
    const onGesture = () => {
      void tryStart();
    };
    const cleanupListeners = () => {
      gestureEvents.forEach((evt) => window.removeEventListener(evt, onGesture));
    };

    gestureEvents.forEach((evt) =>
      window.addEventListener(evt, onGesture, { passive: true })
    );

    // Attempt immediate playback when browser policy permits autoplay on load
    void tryStart();
  }

  async unlockFromUserInteraction() {
    const ctx = this.getAudioContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      await ctx.resume().catch(() => {});
    }
    if (ctx.state === 'running') {
      this.state.audioUnlocked = true;
      this.emit();
      if (this.state.musicEnabled && !this.userPausedMusic && this.musicTimer === null) {
        this.startMusicLoop();
      }
    }
  }

  async toggleMusic(): Promise<boolean> {
    const next = !this.state.musicEnabled;
    if (next) {
      this.userPausedMusic = false;
      const ctx = this.getAudioContext();
      if (ctx && ctx.state === 'suspended') {
        await ctx.resume().catch(() => {});
      }
      this.state.musicEnabled = true;
      if (ctx && ctx.state === 'running') {
        this.state.audioUnlocked = true;
      }
      this.emit();
      this.startMusicLoop();
    } else {
      this.userPausedMusic = true;
      this.stopMusic();
    }
    return this.state.musicEnabled;
  }

  stopMusic() {
    this.state.musicEnabled = false;
    if (this.musicTimer !== null && typeof window !== 'undefined') {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
    this.emit();
  }

  toggleSfx(): boolean {
    this.state.sfxEnabled = !this.state.sfxEnabled;
    this.emit();
    if (this.state.sfxEnabled) {
      this.playSfx('click');
    }
    return this.state.sfxEnabled;
  }

  playSfx(type: SfxType) {
    if (!this.state.sfxEnabled) return;
    if (type === 'hover') {
      const nowMs = Date.now();
      if (nowMs - this.lastHoverAt < 90) return;
      this.lastHoverAt = nowMs;
    }

    const ctx = this.getAudioContext();
    if (!ctx) return;

    if (ctx.state === 'suspended') {
      if (type === 'hover') return;
      ctx
        .resume()
        .then(() => {
          this.state.audioUnlocked = true;
          this.emit();
          this.triggerSignature(ctx, type);
        })
        .catch(() => {});
      return;
    }

    this.triggerSignature(ctx, type);
  }

  private triggerSignature(ctx: AudioContext, type: SfxType) {
    if (ctx.state !== 'running') return;
    const sig = getSfxSignature(type);
    const now = ctx.currentTime;
    const stepSpacing = type === 'success' ? 0.085 : type === 'cinema' ? 0.06 : 0.04;

    sig.freqs.forEach((freq, idx) => {
      this.scheduleNote(
        ctx,
        freq,
        now + idx * stepSpacing,
        sig.durationSec,
        sig.gain,
        sig.wave
      );
    });
  }
}

export const soundEngine = new SoundController();

export function useSoundControls() {
  const [state, setState] = useState<SoundState>(() => soundEngine.getState());

  useEffect(() => {
    soundEngine.initAutoMusic();
    return soundEngine.subscribe(setState);
  }, []);

  return {
    musicEnabled: state.musicEnabled,
    sfxEnabled: state.sfxEnabled,
    audioUnlocked: state.audioUnlocked,
    toggleMusic: () => soundEngine.toggleMusic(),
    stopMusic: () => soundEngine.stopMusic(),
    toggleSfx: () => soundEngine.toggleSfx(),
    playSfx: (type: SfxType) => soundEngine.playSfx(type),
  };
}
