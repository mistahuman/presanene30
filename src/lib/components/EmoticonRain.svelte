<script lang="ts">
	import { onMount } from 'svelte';
	import amico from '$lib/assets/facce/amico.webp';
	import nene from '$lib/assets/facce/nene.webp';

	const stars = Array.from({ length: 28 }, (_, i) => ({
		left: (i * 37) % 94,
		delay: (i % 13) * 0.17,
		size: 22 + ((i * 7) % 24)
	}));

	const LAUNCH_EVERY = 24; // steps, at 60 per second
	const GRAVITY = 0.6;
	const BOUNCE = 0.83;

	let canvas: HTMLCanvasElement;
	let done = $state(false);

	// The faces bounce like the cards at the end of the old Windows Solitaire:
	// the canvas is never cleared, so each one leaves its trail behind.
	onMount(() => {
		const ctx = canvas.getContext('2d');
		if (!ctx) return;
		const width = window.innerWidth;
		const height = window.innerHeight;
		const ratio = window.devicePixelRatio || 1;
		canvas.width = width * ratio;
		canvas.height = height * ratio;
		ctx.scale(ratio, ratio);

		const images = [nene, amico].map((src) => Object.assign(new Image(), { src }));
		const total = width < 700 ? 7 : 12;
		const size = width < 700 ? 70 : 100;
		const floor = height - 36; // the top of the taskbar
		let flying: { img: HTMLImageElement; x: number; y: number; vx: number; vy: number }[] = [];
		let launched = 0;
		let steps = 0;
		let frame = 0;
		let last = 0;
		let owed = 0;

		function step() {
			if (launched < total && steps % LAUNCH_EVERY === 0) {
				const speed = Math.max(2.5, width * (0.004 + Math.random() * 0.004));
				flying.push({
					img: images[launched % images.length],
					x: width * (0.15 + Math.random() * 0.7),
					y: Math.random() * height * 0.25,
					vx: launched % 4 < 2 ? -speed : speed,
					vy: -Math.random() * 6
				});
				launched++;
			}
			steps++;

			for (const face of flying) {
				const w = (size * face.img.width) / face.img.height;
				face.vy += GRAVITY;
				face.x += face.vx;
				face.y += face.vy;
				if (face.y + size > floor) {
					face.y = floor - size;
					face.vy *= -BOUNCE;
				}
				ctx!.drawImage(face.img, face.x, face.y, w, size);
			}
			flying = flying.filter((face) => face.x > -size && face.x < width);
		}

		// Fixed steps, so a 120 Hz phone does not play it at double speed.
		function tick(now: number) {
			owed = Math.min(owed + (now - (last || now)), 100);
			last = now;
			while (owed >= 1000 / 60) {
				step();
				owed -= 1000 / 60;
			}
			if (launched < total || flying.length) frame = requestAnimationFrame(tick);
			else done = true;
		}

		void Promise.all(images.map((img) => img.decode())).then(() => {
			frame = requestAnimationFrame(tick);
		});
		return () => cancelAnimationFrame(frame);
	});
</script>

<div class="rain" aria-hidden="true">
	<canvas bind:this={canvas} class:done></canvas>
	{#each stars as s, i (i)}
		<span style="left:{s.left}%;animation-delay:{s.delay}s;font-size:{s.size}px">⭐</span>
	{/each}
</div>
