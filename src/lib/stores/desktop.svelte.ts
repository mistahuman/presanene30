export type WindowId = 'contacts' | 'chat' | 'invite' | 'rsvp' | 'folder' | 'photo' | 'mines' | 'emule';

/** Anything a desktop button can point at: a window, or the fake shutdown. */
export type Target = WindowId | 'shutdown';

class Desktop {
	/** Open windows, bottom to top: the last one has focus. */
	stack = $state<WindowId[]>([]);
	startMenu = $state(false);
	toast = $state<string | null>(null);
	crashed = $state(false);
	/** Bumped to start a shower of emoticons. */
	parties = $state(0);
	/** Index of the picture shown in the photo viewer. */
	photo = $state(0);
	/** Bumped on every nudge so the chat window can restart its shake. */
	nudges = $state(0);
	/** True once the guest has sent the RSVP, now or on an earlier visit. */
	rsvpSent = $state(false);

	get active(): WindowId | undefined {
		return this.stack.at(-1);
	}

	isOpen(id: WindowId) {
		return this.stack.includes(id);
	}

	focus(id: WindowId) {
		if (this.active === id || !this.isOpen(id)) return;
		this.stack = [...this.stack.filter((w) => w !== id), id];
	}

	open(target: Target) {
		this.startMenu = false;
		if (target === 'shutdown') {
			this.crashed = true;
			return;
		}
		const id = target;
		this.stack = [...this.stack.filter((w) => w !== id), id];
		if (id === 'chat') this.toast = null;
	}

	close(id: WindowId) {
		this.stack = this.stack.filter((w) => w !== id);
	}

	toggleFromTaskbar(id: WindowId) {
		if (this.active === id) this.close(id);
		else this.open(id);
	}
}

export const desktop = new Desktop();
