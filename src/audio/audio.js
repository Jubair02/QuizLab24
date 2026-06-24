import { state } from '../config/state.js';

let audioCtx;

export function initAudio() {
  if (!audioCtx) {
    try {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    } catch {
      console.warn("Web Audio API not supported.");
    }
  }
  if (audioCtx?.state === "suspended") audioCtx.resume();
}

function playTone(freq, duration, type = "sine", volume = 0.1, delay = 0) {
  if (!state.soundEnabled || !audioCtx) return;

  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  const start = audioCtx.currentTime + delay;

  osc.type = type;
  osc.frequency.value = freq;

  gain.gain.setValueAtTime(volume, start);
  gain.gain.exponentialRampToValueAtTime(0.001, start + duration);

  osc.connect(gain);
  gain.connect(audioCtx.destination);

  osc.start(start);
  osc.stop(start + duration);
}

function playSound(notes) {
  initAudio();
  notes.forEach(args => playTone(...args));
}

// Preset sound effects
export const playCorrect = () => playSound([
  [523.25, 0.1, "sine", 0.12, 0],
  [659.25, 0.1, "sine", 0.12, 0.1],
  [783.99, 0.2, "sine", 0.12, 0.2]
]);

export const playIncorrect = () => playSound([
  [196, 0.15, "sawtooth", 0.08, 0],
  [146.83, 0.3, "sawtooth", 0.08, 0.15]
]);

export const playClick = () => playSound([[800, 0.03, "sine", 0.04, 0]]);

export const playComplete = () => playSound([
  [523.25, 0.12, "sine", 0.1, 0],
  [659.25, 0.12, "sine", 0.1, 0.12],
  [783.99, 0.12, "sine", 0.1, 0.24],
  [1046.5, 0.4, "sine", 0.1, 0.36]
]);