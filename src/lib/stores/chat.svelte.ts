import { playMessage, playNudge, playOnline } from '$lib/sound';
import { desktop } from './desktop.svelte';

export const messages = [
	'Ciao splendore!!',
	"Da vera compleannista non potevo perdere l'occasione di festeggiare il passaggio ai miei 30 anni in grande stile, con il solo intento di obbligare tutte le persone che amo a riunirsi nella stessa stanza ed esibire tutte le forze sociali a disposizione (e tutto l'amore nei miei confronti)!!",
	'Quindi aspetto tua conferma tv1kdvb'
];

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

class Chat {
	/** True once Nene's nudge has arrived. */
	received = $state(false);
	shown = $state(0);
	typing = $state(false);
	/** Nudges sent by the guest. */
	nudged = $state(0);
	#lastNudge = 0;

	get done() {
		return this.shown === messages.length;
	}

	/** The scripted opening, run once after sign-in. */
	async intro() {
		await wait(900);
		playOnline();
		desktop.toast = 'Nene ha appena effettuato l’accesso.';
		await wait(2600);
		this.received = true;
		desktop.open('chat');
		playNudge();
		desktop.nudges++;
		await wait(1400);
		for (const text of messages) {
			this.typing = true;
			await wait(Math.min(900 + text.length * 8, 2600));
			this.typing = false;
			this.shown++;
			playMessage();
			await wait(500);
		}
	}

	sendNudge() {
		// Real MSN had a cooldown too.
		if (Date.now() - this.#lastNudge < 3000) return;
		this.#lastNudge = Date.now();
		this.nudged++;
		playNudge();
		desktop.nudges++;
	}
}

export const chat = new Chat();
