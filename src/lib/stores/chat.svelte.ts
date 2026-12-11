import {
	fallbackReplies,
	ghostingMessage,
	nudgeReply,
	opening,
	replyRules,
	rsvpReaction
} from '$lib/copy';
import { playMessage, playNudge, playOnline } from '$lib/sound';
import { desktop } from './desktop.svelte';

export type Entry = { from: 'nene' | 'me' | 'system'; text: string };

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

class Chat {
	log = $state<Entry[]>([]);
	typing = $state(false);
	/** True once the opening messages have all arrived. */
	done = $state(false);
	#queue = Promise.resolve();
	/** Set once the guest writes or nudges: no ghosting complaint after that. */
	#answered = false;
	#lastNudge = 0;
	#fallbacks = 0;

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
		// Messenger is up as soon as the desktop is, then Nene comes online, then the nudge.
		await wait(150);
		desktop.open('contacts');
		await wait(1500);
		playOnline();
		desktop.toast = 'Nene ha appena effettuato l’accesso.';
		await wait(2200);
		this.log.push({ from: 'system', text: 'Nene ti ha inviato un trillo!' });
		desktop.open('chat');
		playNudge();
		desktop.nudges++;
		await wait(900);
		opening.forEach((text) => this.#say(text));
		await this.#queue;
		this.done = true;
		setTimeout(() => {
			if (!this.#answered && !desktop.rsvpSent) void this.#say(ghostingMessage);
		}, 60000);
	}

	send(text: string) {
		this.#answered = true;
		this.log.push({ from: 'me', text });
		const rule = replyRules.find((r) => r.match.test(text));
		void this.#say(rule?.reply ?? fallbackReplies[this.#fallbacks++ % fallbackReplies.length]);
	}

	async reactToRsvp(going: boolean) {
		await this.#say(going ? rsvpReaction.yes : rsvpReaction.no);
		if (desktop.active !== 'chat') desktop.toast = 'Nene ti ha scritto un messaggio.';
	}

	sendNudge() {
		// Real MSN had a cooldown too.
		if (Date.now() - this.#lastNudge < 3000) return;
		this.#lastNudge = Date.now();
		this.#answered = true;
		this.log.push({ from: 'system', text: 'Hai inviato un trillo.' });
		playNudge();
		desktop.nudges++;
		void this.#say(nudgeReply);
	}
}

export const chat = new Chat();
