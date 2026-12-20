/**
 * Short alert sounds, made with Web Audio so no sound files ship with the
 * theme, or any sound file the user points at.
 *
 * Browsers only let a page play sound once the user has clicked or typed on
 * it; Generate is a click, so the context is made (or resumed) on the first
 * pointer or key press and is ready when a job ends.
 */

export type SoundName = 'chime' | 'bell' | 'soft' | 'pop' | 'arcade' | 'custom';
export type SoundKind = 'done' | 'error';

interface Note {
  /** seconds from the start */
  at: number;
  /** seconds the note rings */
  dur: number;
  freq: number;
  gain?: number;
  type?: OscillatorType;
}

const SOUNDS: Record<Exclude<SoundName, 'custom'>, Note[]> = {
  arcade: [
    { at: 0, dur: 0.09, freq: 523.25, gain: 0.35, type: 'square' },
    { at: 0.08, dur: 0.09, freq: 659.25, gain: 0.35, type: 'square' },
    { at: 0.16, dur: 0.09, freq: 783.99, gain: 0.35, type: 'square' },
    { at: 0.24, dur: 0.22, freq: 1046.5, gain: 0.35, type: 'square' },
  ],
  bell: [
    { at: 0, dur: 1.6, freq: 880, gain: 0.8, type: 'sine' },
    { at: 0, dur: 1.1, freq: 1760, gain: 0.25, type: 'sine' },
    { at: 0, dur: 0.6, freq: 2640, gain: 0.12, type: 'triangle' },
  ],
  chime: [
    { at: 0, dur: 0.7, freq: 1318.51, gain: 0.7, type: 'sine' },
    { at: 0.14, dur: 1, freq: 1975.53, gain: 0.55, type: 'sine' },
  ],
  pop: [{ at: 0, dur: 0.12, freq: 660, gain: 0.9, type: 'triangle' }],
  soft: [
    { at: 0, dur: 0.6, freq: 523.25, gain: 0.6, type: 'sine' },
    { at: 0.18, dur: 0.9, freq: 659.25, gain: 0.55, type: 'sine' },
  ],
};

/** A falling two-tone, whatever sound is chosen for "done". */
const ERROR: Note[] = [
  { at: 0, dur: 0.22, freq: 493.88, gain: 0.6, type: 'triangle' },
  { at: 0.2, dur: 0.4, freq: 349.23, gain: 0.6, type: 'triangle' },
];

let ctx: AudioContext | undefined;
let unlockBound = false;

const context = () => {
  const AC = window.AudioContext || (window as any).webkitAudioContext;
  if (!AC) return undefined;
  if (!ctx) ctx = new AC();
  if (ctx.state === 'suspended') ctx.resume().catch(() => undefined);
  return ctx;
};

/** Make the audio context on the first click or key press. */
export const unlockAudio = () => {
  if (unlockBound) return;
  unlockBound = true;
  const once = () => {
    context();
    window.removeEventListener('pointerdown', once, true);
    window.removeEventListener('keydown', once, true);
  };
  window.addEventListener('pointerdown', once, true);
  window.addEventListener('keydown', once, true);
};

const playNotes = (notes: Note[], volume: number) => {
  const ac = context();
  if (!ac) return;
  const master = ac.createGain();
  master.gain.value = Math.max(0, Math.min(1, volume)) * 0.5;
  master.connect(ac.destination);
  const t0 = ac.currentTime + 0.02;
  let end = 0;
  for (const n of notes) {
    const osc = ac.createOscillator();
    const env = ac.createGain();
    osc.type = n.type || 'sine';
    osc.frequency.value = n.freq;
    const start = t0 + n.at;
    const peak = n.gain ?? 0.6;
    env.gain.setValueAtTime(0.0001, start);
    env.gain.exponentialRampToValueAtTime(peak, start + 0.012);
    env.gain.exponentialRampToValueAtTime(0.0001, start + n.dur);
    osc.connect(env).connect(master);
    osc.start(start);
    osc.stop(start + n.dur + 0.05);
    end = Math.max(end, n.at + n.dur);
  }
  setTimeout(() => master.disconnect(), (end + 0.3) * 1000);
};

export interface PlayOptions {
  customUrl?: string;
  kind?: SoundKind;
  name: SoundName;
  /** 0-100 */
  volume: number;
}

export const playSound = ({ name, kind = 'done', volume, customUrl }: PlayOptions) => {
  const v = volume / 100;
  if (kind === 'error') return playNotes(ERROR, v);
  if (name === 'custom') {
    if (!customUrl) return playNotes(SOUNDS.chime, v);
    try {
      const audio = new Audio(customUrl);
      audio.volume = Math.max(0, Math.min(1, v));
      audio.play().catch(() => playNotes(SOUNDS.chime, v));
    } catch {
      playNotes(SOUNDS.chime, v);
    }
    return;
  }
  playNotes(SOUNDS[name] || SOUNDS.chime, v);
};
