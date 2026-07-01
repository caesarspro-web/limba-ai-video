// Synthesizes a soft, warm ambient background track (no external samples,
// so it is royalty-free by construction). Writes public/audio/limba-music.wav.
//
// Style: gentle major-key pad chords + a soft bell/marimba arpeggio, light
// stereo, slow fade-in and a fade-out that lands with the video.
import { writeFileSync, mkdirSync } from "node:fs";

const SR = 44100;
const DURATION = 15.2; // seconds (video is 15s; small tail for the fade)
const N = Math.floor(SR * DURATION);

// --- helpers ---------------------------------------------------------------
const NOTE = (semis) => 440 * Math.pow(2, (semis - 9) / 12); // A4=440, midi-ish
// C major-ish palette (C=0). Progression: Cadd9 - G - Am7 - Fmaj7 (I V vi IV).
const chords = [
  [0, 4, 7, 14], // C add9
  [-5, 2, 7, 11], // G
  [-3, 0, 4, 9], // Am7
  [-7, 0, 5, 9], // Fmaj7
];
// Pentatonic bell notes (two octaves up) for a sparkly arpeggio.
const pent = [12, 14, 16, 19, 21, 24, 26, 28];

const barLen = DURATION / 4; // 4 bars total, one chord per bar

// Soft sine partials for a warm pad.
const pad = (t, f) => {
  const v =
    Math.sin(2 * Math.PI * f * t) * 1.0 +
    Math.sin(2 * Math.PI * f * 2 * t) * 0.16 +
    Math.sin(2 * Math.PI * f * 3 * t) * 0.06;
  // slow chorus shimmer
  const trem = 0.85 + 0.15 * Math.sin(2 * Math.PI * 0.13 * t);
  return v * trem;
};

// Plucked bell: sine with fast-ish exponential decay.
const bellEnv = (dt) => Math.exp(-dt * 4.5) * (1 - Math.exp(-dt * 60));
const bell = (dt, f) =>
  (Math.sin(2 * Math.PI * f * dt) + 0.4 * Math.sin(2 * Math.PI * f * 2 * dt)) *
  bellEnv(dt);

const left = new Float64Array(N);
const right = new Float64Array(N);

for (let i = 0; i < N; i++) {
  const t = i / SR;
  const bar = Math.min(3, Math.floor(t / barLen));
  const chord = chords[bar];

  // Pad chord
  let s = 0;
  for (const semi of chord) s += pad(t, NOTE(semi)) * 0.16;
  // Sub bass on the root for warmth
  s += Math.sin(2 * Math.PI * NOTE(chord[0] - 12) * t) * 0.12;

  // Bell arpeggio: a new note every 1/2 beat (8 notes/bar).
  const notesPerBar = 8;
  const noteLen = barLen / notesPerBar;
  const idxInBar = Math.floor((t - bar * barLen) / noteLen);
  const noteStart = bar * barLen + idxInBar * noteLen;
  const dt = t - noteStart;
  const seq = (bar * notesPerBar + idxInBar) % pent.length;
  const bf = NOTE(pent[seq] + chord[0]);
  const b = bell(dt, bf) * 0.1;

  // Simple stereo: pad centered, bell panned by note index.
  const pan = 0.5 + 0.35 * Math.sin(seq);
  left[i] = s + b * (1 - pan);
  right[i] = s + b * pan;
}

// Global envelope: 1.2s fade-in, 2.5s fade-out.
const fadeIn = 1.2 * SR;
const fadeOut = 2.5 * SR;
for (let i = 0; i < N; i++) {
  let g = 1;
  if (i < fadeIn) g *= i / fadeIn;
  if (i > N - fadeOut) g *= (N - i) / fadeOut;
  left[i] *= g * 0.9;
  right[i] *= g * 0.9;
}

// Soft-clip to keep it gentle and avoid harsh peaks.
const soft = (x) => Math.tanh(x * 1.1);

// --- write 16-bit stereo WAV ----------------------------------------------
const bytesPerSample = 2;
const dataLen = N * 2 * bytesPerSample;
const buf = Buffer.alloc(44 + dataLen);
buf.write("RIFF", 0);
buf.writeUInt32LE(36 + dataLen, 4);
buf.write("WAVE", 8);
buf.write("fmt ", 12);
buf.writeUInt32LE(16, 16);
buf.writeUInt16LE(1, 20); // PCM
buf.writeUInt16LE(2, 22); // stereo
buf.writeUInt32LE(SR, 24);
buf.writeUInt32LE(SR * 2 * bytesPerSample, 28);
buf.writeUInt16LE(2 * bytesPerSample, 32);
buf.writeUInt16LE(16, 34);
buf.write("data", 36);
buf.writeUInt32LE(dataLen, 40);

let off = 44;
for (let i = 0; i < N; i++) {
  const l = Math.max(-1, Math.min(1, soft(left[i])));
  const r = Math.max(-1, Math.min(1, soft(right[i])));
  buf.writeInt16LE((l * 32767) | 0, off);
  buf.writeInt16LE((r * 32767) | 0, off + 2);
  off += 4;
}

mkdirSync("public/audio", { recursive: true });
writeFileSync("public/audio/limba-music.wav", buf);
console.log(`Wrote public/audio/limba-music.wav (${(buf.length / 1e6).toFixed(2)} MB, ${DURATION}s)`);
