import goalClearUrl from '../assets/goal-clear.mp3';
import mainBgmUrl from '../assets/main-bgm.mp3';
import type { SfxType } from './types';

type ToneModule = typeof import('tone');

let soundEnabled = true;
let toneMod: ToneModule | null = null;
let loadingPromise: Promise<void> | null = null;
let synthReady = false;
let sfxSynth: InstanceType<ToneModule['PolySynth']> | null = null;
let goalAudio: HTMLAudioElement | null = null;
let mainAudio: HTMLAudioElement | null = null;
let mainBgmWanted = false;
let gameplayVideoPlaying = false;

export function setSoundEnabled(enabled: boolean): void {
  soundEnabled = enabled;
  if (!enabled) {
    pauseMainBgm(false);
    stopGoalBgm();
  } else if (mainBgmWanted && !gameplayVideoPlaying) {
    playMainBgm(false);
  }
}

export function playMainBgm(reset = false): void {
  mainBgmWanted = true;
  if (!soundEnabled || gameplayVideoPlaying) return;
  try {
    if (!mainAudio) {
      mainAudio = new Audio(mainBgmUrl);
      mainAudio.loop = true;
      mainAudio.volume = 0.42;
    }
    if (reset) mainAudio.currentTime = 0;
    Promise.resolve(mainAudio.play()).catch(() => {});
  } catch {
    // ignore audio failure
  }
}

export function pauseMainBgm(clearWanted = true): void {
  if (clearWanted) mainBgmWanted = false;
  try {
    if (mainAudio) {
      mainAudio.pause();
    }
  } catch {
    // ignore audio failure
  }
}

export function stopMainBgm(): void {
  mainBgmWanted = false;
  try {
    if (mainAudio) {
      mainAudio.pause();
      mainAudio.currentTime = 0;
    }
  } catch {
    // ignore audio failure
  }
}

export function setGameplayVideoPlaying(playing: boolean): void {
  const wasPlaying = gameplayVideoPlaying;
  gameplayVideoPlaying = playing;
  if (playing) {
    pauseMainBgm(false);
  } else if (wasPlaying && soundEnabled && mainBgmWanted) {
    playMainBgm(false);
  }
}

export function playGoalBgm(): void {
  stopMainBgm();
  if (!soundEnabled) return;
  try {
    if (!goalAudio) {
      goalAudio = new Audio(goalClearUrl);
    }
    goalAudio.currentTime = 0;
    goalAudio.volume = 0.7;
    Promise.resolve(goalAudio.play()).catch(() => {});
  } catch {
    // ignore audio failure
  }
}

export function stopGoalBgm(): void {
  try {
    if (goalAudio) {
      goalAudio.pause();
      goalAudio.currentTime = 0;
    }
  } catch {
    // ignore audio failure
  }
}

export function isSoundEnabled(): boolean {
  return soundEnabled;
}

export function ensureAudio(): boolean {
  if (!soundEnabled) return false;
  try {
    if (!toneMod) {
      if (!loadingPromise) {
        loadingPromise = import('tone')
          .then((mod) => {
            toneMod = mod;
            if (mod.context && mod.context.state !== 'running') {
              Promise.resolve(mod.start()).catch(() => {});
            }
            if (!synthReady) {
              sfxSynth = new mod.PolySynth(mod.Synth, {
                oscillator: { type: 'square' as const },
                envelope: { attack: 0.005, decay: 0.08, sustain: 0.04, release: 0.08 },
                volume: -14,
              }).toDestination();
              synthReady = true;
            }
          })
          .catch(() => {
            loadingPromise = null;
          });
      }
      return false;
    }

    if (toneMod.context && toneMod.context.state !== 'running') {
      Promise.resolve(toneMod.start()).catch(() => {});
    }
    if (!synthReady) {
      sfxSynth = new toneMod.PolySynth(toneMod.Synth, {
        oscillator: { type: 'square' as const },
        envelope: { attack: 0.005, decay: 0.08, sustain: 0.04, release: 0.08 },
        volume: -14,
      }).toDestination();
      synthReady = true;
    }
    return synthReady;
  } catch {
    return false;
  }
}

export function playSfx(type: SfxType, stepIndex = 0): void {
  if (!ensureAudio() || !sfxSynth || !toneMod) return;
  try {
    const synth = sfxSynth;
    const now = toneMod.now();
    const seq = (notes: string[], dur: string, gap: number) =>
      notes.forEach((n, i) => synth.triggerAttackRelease(n, dur, now + i * gap));

    if (type === 'jump') seq(['C4', 'G4'], '32n', 0.05);
    else if (type === 'doublejump') seq(['G4', 'C5', 'E5'], '32n', 0.04);
    else if (type === 'coin') seq(['B5', 'E6'], '32n', 0.06);
    else if (type === 'block') seq(['D5', 'G5'], '32n', 0.05);
    else if (type === 'itemspawn') seq(['C4', 'E4', 'G4', 'B4', 'C5'], '32n', 0.045);
    else if (type === 'powerup') seq(['C4', 'G4', 'C5', 'E5', 'G5', 'C6'], '32n', 0.055);
    else if (type === 'shrink') seq(['G4', 'E4', 'C4', 'G3'], '32n', 0.05);
    else if (type === 'fireball') seq(['G5', 'C5'], '32n', 0.03);
    else if (type === 'pickup') seq(['E4', 'A4'], '32n', 0.04);
    else if (type === 'firework') seq(['C6', 'G5'], '32n', 0.04);
    else if (type === 'cascade') synth.triggerAttackRelease(['E5', 'G5', 'C6', 'E6'][stepIndex % 4], '16n', now);
    else if (type === 'brick') synth.triggerAttackRelease('A2', '32n', now);
    else if (type === 'thud') seq(['D3', 'C3'], '32n', 0.04);
    else if (type === 'stomp') seq(['G4', 'D5'], '32n', 0.04);
    else if (type === 'hurt') seq(['E3', 'C3'], '16n', 0.07);
    else if (type === 'skid') synth.triggerAttackRelease('G3', '32n', now);
    else if (type === 'poundFlip') seq(['G5', 'D5'], '32n', 0.05);
    else if (type === 'poundLand') seq(['C2', 'G2'], '16n', 0.03);
    else if (type === 'smash') seq(['D3', 'A4', 'E5'], '32n', 0.04);
    else if (type === 'start') seq(['C5', 'E5', 'G5', 'C6'], '16n', 0.07);
    else if (type === 'clear') seq(['C5', 'E5', 'G5', 'C6', 'G5', 'C6'], '16n', 0.09);
  } catch {
    // ignore audio failure
  }
}
