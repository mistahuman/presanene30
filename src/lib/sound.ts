// Sounds are synthesised, so the repo ships no Microsoft audio.
let ctx: AudioContext | undefined;

/** Must run inside a click: browsers block audio until the user interacts. */
export function unlockAudio() {
	ctx ??= new AudioContext();
	void ctx.resume();
}

function tone(freq: number, start: number, length: number, type: OscillatorType, volume: number) {
	if (!ctx) return;
	const osc = ctx.createOscillator();
	const gain = ctx.createGain();
	const t = ctx.currentTime + start;
	osc.type = type;
	osc.frequency.value = freq;
	gain.gain.setValueAtTime(0.0001, t);
	gain.gain.exponentialRampToValueAtTime(volume, t + 0.015);
	gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
	osc.connect(gain).connect(ctx.destination);
	osc.start(t);
	osc.stop(t + length);
}

export function playStartup() {
	// A soft rising chord.
	[311, 466, 622, 932].forEach((freq, i) => tone(freq, i * 0.14, 0.9 - i * 0.1, 'sine', 0.09));
}

export function playOnline() {
	tone(660, 0, 0.25, 'sine', 0.15);
	tone(880, 0.12, 0.35, 'sine', 0.15);
}

export function playMessage() {
	tone(988, 0, 0.12, 'triangle', 0.14);
	tone(1319, 0.08, 0.22, 'triangle', 0.14);
}

export function playNudge() {
	// A rattling buzz: short square pulses alternating between two low notes.
	for (let i = 0; i < 12; i++) tone(i % 2 ? 190 : 150, i * 0.055, 0.05, 'square', 0.12);
	navigator.vibrate?.([80, 40, 80, 40, 160]);
}
