<script lang="ts">
	import amico from '$lib/assets/facce/amico.webp';
	import nene from '$lib/assets/facce/nene.webp';

	const faces = [nene, amico];
	// every third drop is a face, taking turns
	const drops = Array.from({ length: 42 }, (_, i) => ({
		photo: i % 3 === 0 ? faces[(i / 3) % 2] : null,
		left: (i * 37) % 94,
		delay: (i % 13) * 0.17,
		size: 22 + ((i * 7) % 24)
	}));
</script>

<div class="rain" aria-hidden="true">
	{#each drops as d, i (i)}
		<span style="left:{d.left}%;animation-delay:{d.delay}s;font-size:{d.size}px">
			{#if d.photo}
				<img src={d.photo} alt="" style="height:{d.size * 2.4}px" />
			{:else}
				⭐
			{/if}
		</span>
	{/each}
</div>
