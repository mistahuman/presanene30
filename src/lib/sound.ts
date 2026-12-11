// The original Windows XP and MSN Messenger 7.0 sounds (Microsoft's, taken from the
// Internet Archive: items `windowsxpstartup_201910` and `nudge_202411`). If a file
// cannot be loaded or decoded, a synthesised beep plays instead.
import message from './assets/suoni/message.mp3';
import nudge from './assets/suoni/nudge.mp3';
import online from './assets/suoni/online.mp3';
import startup from './assets/suoni/startup.mp3';

const files = { startup, online, message, nudge };
type Name = keyof typeof files;

let ctx: AudioContext | undefined;
const buffers: Partial<Record<Name, Promise<AudioBuffer | undefined>>> = {};

/** Must run inside a click: browsers block audio until the user interacts. */
export function unlockAudio() {
	ctx ??= new AudioContext();
	void ctx.resume();
	for (const name of Object.keys(files) as Name[]) {
		buffers[name] ??= fetch(files[name])
			.then((res) => res.arrayBuffer())
			.then((data) => ctx!.decodeAudioData(data))
			.catch(() => undefined);
	}
}

function play(name: Name, fallback: () => void) {
	void buffers[name]?.then((buffer) => {
		if (!ctx) return;
		if (!buffer) return fallback();
		const source = ctx.createBufferSource();
		source.buffer = buffer;
		source.connect(ctx.destination);
		source.start();
	});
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
	play('startup', () => {
		// A soft rising chord.
		[311, 466, 622, 932].forEach((freq, i) => tone(freq, i * 0.14, 0.9 - i * 0.1, 'sine', 0.09));
	});
}

export function playOnline() {
	play('online', () => {
		tone(660, 0, 0.25, 'sine', 0.15);
		tone(880, 0.12, 0.35, 'sine', 0.15);
	});
}

export function playMessage() {
	play('message', () => {
		tone(988, 0, 0.12, 'triangle', 0.14);
		tone(1319, 0.08, 0.22, 'triangle', 0.14);
	});
}

export function playNudge() {
	play('nudge', () => {
		// A rattling buzz: short square pulses alternating between two low notes.
		for (let i = 0; i < 12; i++) tone(i % 2 ? 190 : 150, i * 0.055, 0.05, 'square', 0.12);
	});
	navigator.vibrate?.([80, 40, 80, 40, 160]);
}
