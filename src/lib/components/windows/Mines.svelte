<script lang="ts">
	import face from '$lib/assets/facce/nene.webp';
	import { playNudge } from '$lib/sound';
	import { desktop } from '$lib/stores/desktop.svelte';
	import Window from '../Window.svelte';

	const SIZE = 9;
	const MINES = 10;

	type Cell = { mine: boolean; open: boolean; flag: boolean; near: number };

	const blank = (): Cell[] =>
		Array.from({ length: SIZE * SIZE }, () => ({
			mine: false,
			open: false,
			flag: false,
			near: 0
		}));

	let cells = $state(blank());
	let status = $state<'new' | 'playing' | 'won' | 'lost'>('new');
	/** Touch screens have no right click: this makes a tap plant a flag. */
	let flagging = $state(false);

	const left = $derived(MINES - cells.filter((c) => c.flag).length);
	const over = $derived(status === 'won' || status === 'lost');

	function around(i: number) {
		const x = i % SIZE;
		const y = Math.floor(i / SIZE);
		const found: number[] = [];
		for (let dy = -1; dy <= 1; dy++)
			for (let dx = -1; dx <= 1; dx++) {
				const nx = x + dx;
				const ny = y + dy;
				if ((dx || dy) && nx >= 0 && nx < SIZE && ny >= 0 && ny < SIZE) found.push(ny * SIZE + nx);
			}
		return found;
	}

	// Mines are laid after the first click, away from it, so nobody loses straight away.
	function lay(first: number) {
		const safe = [first, ...around(first)];
		let laid = 0;
		while (laid < MINES) {
			const i = Math.floor(Math.random() * cells.length);
			if (cells[i].mine || safe.includes(i)) continue;
			cells[i].mine = true;
			laid++;
		}
		cells.forEach((cell, i) => (cell.near = around(i).filter((n) => cells[n].mine).length));
		status = 'playing';
	}

	function flag(i: number) {
		if (!over && !cells[i].open) cells[i].flag = !cells[i].flag;
	}

	function dig(i: number) {
		if (flagging) return flag(i);
		if (over || cells[i].open || cells[i].flag) return;
		if (status === 'new') lay(i);

		if (cells[i].mine) {
			cells[i].open = true;
			status = 'lost';
			playNudge();
			return;
		}

		// An empty cell opens its neighbours too.
		const queue = [i];
		while (queue.length) {
			const next = queue.pop()!;
			const cell = cells[next];
			if (cell.open || cell.flag) continue;
			cell.open = true;
			if (cell.near === 0) queue.push(...around(next));
		}

		if (cells.filter((c) => c.open).length === cells.length - MINES) {
			status = 'won';
			desktop.parties++;
		}
	}

	function reset() {
		cells = blank();
		status = 'new';
		flagging = false;
	}

	const message = {
		new: 'Non pestare la Nene.',
		playing: 'Occhio…',
		won: 'HAI VINTO! Nene è salva ✦',
		lost: 'HAI PESTATO LA NENE!!'
	};
</script>

<Window
	id="mines"
	class="mines-window"
	title="Prato nenato"
	label="Prato nenato"
	icon="ico-mines"
>
	<div class="mines">
		<div class="mines-bar">
			<output aria-label="Facciotti rimasti">{left}</output>
			<button type="button" aria-label="Nuova partita" onclick={reset}>
				{status === 'lost' ? '😵' : status === 'won' ? '😎' : '🙂'}
			</button>
			<button type="button" aria-pressed={flagging} onclick={() => (flagging = !flagging)}>
				🚩
			</button>
		</div>
		<div class="mines-grid" style="--size:{SIZE}">
			{#each cells as cell, i (i)}
				{@const shown = cell.open || (status === 'lost' && cell.mine)}
				<button
					type="button"
					class="mines-cell near-{cell.near}"
					class:open={shown}
					class:boom={cell.open && cell.mine}
					aria-label="Casella {i + 1}"
					onclick={() => dig(i)}
					oncontextmenu={(e) => {
						e.preventDefault();
						flag(i);
					}}
				>
					{#if shown && cell.mine}
						<img src={face} alt="Nene" />
					{:else if shown}
						{cell.near || ''}
					{:else if cell.flag}
						🚩
					{/if}
				</button>
			{/each}
		</div>
		<p role="status">{message[status]}</p>
	</div>
</Window>
