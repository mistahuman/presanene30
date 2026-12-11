import { fallbackReplies, nudgeReply, replyRules } from '$lib/copy';
import { playMessage, playNudge, playOnline } from '$lib/sound';
import { desktop } from './desktop.svelte';

/** Nene's opening messages, from the original page. */
const opening = [
	'Ciao splendore!!',
	"Da vera compleannista non potevo perdere l'occasione di festeggiare il passaggio ai miei 30 anni in grande stile, con il solo intento di obbligare tutte le persone che amo a riunirsi nella stessa stanza ed esibire tutte le forze sociali a disposizione (e tutto l'amore nei miei confronti)!!",
	'Quindi aspetto tua conferma tv1kdvb'
];

export type Entry = { from: 'nene' | 'me' | 'system'; text: string };

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

class Chat {
	log = $state<Entry[]>([]);
	typing = $state(false);
	/** True once the opening messages have all arrived. */
	done = $state(false);
	#queue = Promise.resolve();
	#fallbacks = 0;
	#lastNudge = 0;

	/** Nene's messages are typed one after the other, never on top of each other. */
	#say(text: string) {
		this.#queue = this.#queue.then(async () => {
			this.typing = true;
			await wait(Math.min(900 + text.length * 8, 2600));
			this.typing = false;
			this.log.push({ from: 'nene', text });
			playMessage();
			await wait(400);
		});
		return this.#queue;
	}

	/** The scripted opening, run once after sign-in. */
	async intro() {
		await wait(900);
		playOnline();
		desktop.toast = 'Nene ha appena effettuato l’accesso.';
		await wait(2600);
		this.log.push({ from: 'system', text: 'Nene ti ha inviato un trillo!' });
		// The nudge brings Messenger up: contact list first, conversation on top.
		desktop.open('contacts');
		desktop.open('chat');
		playNudge();
		desktop.nudges++;
		await wait(1400);
		opening.forEach((text) => this.#say(text));
		await this.#queue;
		this.done = true;
	}

	send(text: string) {
		this.log.push({ from: 'me', text });
		const rule = replyRules.find((r) => r.match.test(text));
		void this.#say(rule?.reply ?? fallbackReplies[this.#fallbacks++ % fallbackReplies.length]);
	}

	sendNudge() {
		// Real MSN had a cooldown too.
		if (Date.now() - this.#lastNudge < 3000) return;
		this.#lastNudge = Date.now();
		this.log.push({ from: 'system', text: 'Hai inviato un trillo.' });
		playNudge();
		desktop.nudges++;
		void this.#say(nudgeReply);
	}
}

export const chat = new Chat();
