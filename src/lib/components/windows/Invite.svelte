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
				<!-- Shakes every edge, as if it had all been drawn with a mouse. -->
				<svg class="paint-filter" aria-hidden="true">
					<filter id="mouse-hand">
						<feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="7" />
						<feDisplacementMap in="SourceGraphic" scale="6" />
					</filter>
				</svg>
				<div class="paint-art">
					<svg class="paint-doodles" viewBox="0 0 800 900" aria-hidden="true">
						<g fill="none" stroke-linecap="round" stroke-linejoin="round">
							<!-- highlighter blob behind the name, missing the mark a bit -->
							<path
								d="M60 215Q240 150 480 190T760 200Q790 270 700 300Q420 340 170 305Q40 290 60 215Z"
								fill="#fff200"
								stroke="none"
							/>
							<!-- wonky star -->
							<path d="M82 40l22 82-68-52 88-6-72 60 26-80" stroke="#ff7f27" stroke-width="9" />
							<!-- sun that ran out of rays -->
							<path
								d="M712 60c34-8 52 22 38 46s-56 22-62-8 10-36 30-36m38-14l22-24m-6 62l34 4m-48 34l18 30m-118-66l-34-8"
								stroke="#ff00ff"
								stroke-width="8"
							/>
							<!-- heart -->
							<path
								d="M80 680c-60-50-30-100 4-62 22-48 78-12 36 28l-36 40"
								stroke="#ed1c24"
								stroke-width="10"
							/>
							<!-- cake -->
							<path
								d="M640 760l6-70 112 8-8 70-110-8m8-44q26 26 52 2t50 6m-76-34l4-40m36 42l6-38"
								stroke="#8b4513"
								stroke-width="8"
							/>
							<path d="M670 610l8-16 6 18m34 4l10-18 5 20" stroke="#ff7f27" stroke-width="8" />
							<!-- arrows begging for a click -->
							<path
								d="M150 800q60 40 120 20m-34-26l38 24-36 24"
								stroke="#22b14c"
								stroke-width="11"
							/>
							<path d="M610 870q-30-10-70-40m4 34l-8-38 40 2" stroke="#a349a4" stroke-width="11" />
						</g>
					</svg>
					<div class="paint-text">
						<p class="l1">Invito uffiCiale</p>
						<h2>
							{#each 'PRESANENE30' as letter, i (i)}
								<span>{letter}</span>
							{/each}
						</h2>
						<p class="l2">Sabato 16 gennaio</p>
						<p class="l3">Via Stendhal 35</p>
						<p class="l4">dalle 21.30</p>
						<button class="paint-rsvp" onclick={() => desktop.open('rsvp')}>RSVP!!1!</button>
					</div>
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
