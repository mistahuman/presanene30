<script lang="ts">
	import '@fontsource/patrick-hand';
	import { desktop } from '$lib/stores/desktop.svelte';
	import Window from '../Window.svelte';

	// The two rows of the classic palette, column by column.
	const colors = [
		'#000000',
		'#ffffff',
		'#808080',
		'#c0c0c0',
		'#800000',
		'#ff0000',
		'#808000',
		'#ffff00',
		'#008000',
		'#00ff00',
		'#008080',
		'#00ffff',
		'#000080',
		'#0000ff',
		'#800080',
		'#ff00ff',
		'#808040',
		'#ffff80',
		'#004040',
		'#00ff80',
		'#0080ff',
		'#80ffff',
		'#004080',
		'#8080ff',
		'#4000ff',
		'#ff0080',
		'#804000',
		'#ff8040'
	];
	const tools = [
		{ id: 'hand', icon: '✋', name: 'Scorri' },
		{ id: 'pencil', icon: '✏️', name: 'Matita' },
		{ id: 'spray', icon: '💨', name: 'Spray' },
		{ id: 'eraser', icon: '🧽', name: 'Gomma' }
	] as const;

	let canvas: HTMLCanvasElement;
	/** `hand` leaves the page scrollable on touch screens; the others take over the gesture. */
	let tool = $state<(typeof tools)[number]['id']>('hand');
	let color = $state('#ff0000');
	let drawing = false;

	function point(e: PointerEvent) {
		const box = canvas.getBoundingClientRect();
		return [
			((e.clientX - box.left) * canvas.width) / box.width,
			((e.clientY - box.top) * canvas.height) / box.height
		] as const;
	}

	function spray(e: PointerEvent) {
		const ctx = canvas.getContext('2d')!;
		const [x, y] = point(e);
		ctx.fillStyle = color;
		for (let i = 0; i < 30; i++) {
			const angle = Math.random() * 2 * Math.PI;
			const radius = Math.random() * 28;
			ctx.fillRect(x + radius * Math.cos(angle), y + radius * Math.sin(angle), 3, 3);
		}
	}

	function start(e: PointerEvent) {
		if (tool === 'hand') return;
		drawing = true;
		canvas.setPointerCapture(e.pointerId);
		const ctx = canvas.getContext('2d')!;
		// The eraser only removes what the guest drew: the invite itself is underneath.
		ctx.globalCompositeOperation = tool === 'eraser' ? 'destination-out' : 'source-over';
		ctx.strokeStyle = color;
		ctx.lineWidth = tool === 'eraser' ? 48 : 9;
		ctx.lineCap = ctx.lineJoin = 'round';
		ctx.beginPath();
		ctx.moveTo(...point(e));
		if (tool === 'spray') spray(e);
	}

	function move(e: PointerEvent) {
		if (!drawing) return;
		if (tool === 'spray') return spray(e);
		const ctx = canvas.getContext('2d')!;
		ctx.lineTo(...point(e));
		ctx.stroke();
	}

	function clear() {
		canvas.getContext('2d')!.clearRect(0, 0, canvas.width, canvas.height);
	}

	function pick(c: string) {
		color = c;
		if (tool === 'hand' || tool === 'eraser') tool = 'pencil';
	}
</script>

<Window
	id="invite"
	class="poster-window invite-window"
	title="invito.bmp - Paint"
	label="L'invito, aperto in Paint"
	icon="ico-paint"
>
	<div class="paint-menu" aria-hidden="true">
		<span><u>F</u>ile</span><span><u>E</u>dit</span><span><u>V</u>iew</span><span><u>I</u>mage</span
		><span><u>O</u>ptions</span><span><u>H</u>elp</span>
	</div>
	<div class="paint">
		<div class="paint-tools" role="toolbar" aria-label="Strumenti">
			{#each tools as t (t.id)}
				<button aria-label={t.name} aria-pressed={tool === t.id} onclick={() => (tool = t.id)}
					>{t.icon}</button
				>
			{/each}
			<button aria-label="Cancella i disegni" onclick={clear}>🗑️</button>
		</div>
		<div class="paint-area">
			<div class="paint-sheet">
				<div class="paint-text">
					<p>Invito ufficiale</p>
					<h2 class="paint-underline">PRESANENE30</h2>
					<p>Sabato 16 gennaio</p>
					<p>Via Stendhal 35</p>
					<p>dalle 21.30</p>
					<button class="paint-rsvp paint-underline" onclick={() => desktop.open('rsvp')}
						>RSVP</button
					>
				</div>
				<canvas
					bind:this={canvas}
					class:drawing={tool !== 'hand'}
					width="800"
					height="900"
					onpointerdown={start}
					onpointermove={move}
					onpointerup={() => (drawing = false)}
					onpointercancel={() => (drawing = false)}
				></canvas>
			</div>
		</div>
	</div>
	<div class="paint-palette" role="toolbar" aria-label="Colori">
		<span class="paint-current" style="background:{color}" aria-hidden="true"></span>
		<div class="paint-colors">
			{#each colors as c (c)}
				<button
					style="background:{c}"
					aria-label="Colore {c}"
					aria-pressed={color === c}
					onclick={() => pick(c)}
				></button>
			{/each}
		</div>
	</div>
</Window>
