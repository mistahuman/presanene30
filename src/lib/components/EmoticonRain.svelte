<script lang="ts">
	const faces = ['🎉', '❤️', '😄', '🪩', '😛', '🎂', '🦋', '😇'];
	const drops = Array.from({ length: 40 }, (_, i) => ({
		face: faces[i % faces.length],
		left: (i * 37) % 100,
		delay: (i % 13) * 0.17,
		size: 22 + ((i * 7) % 24)
	}));
</script>

<div class="rain" aria-hidden="true">
	{#each drops as d, i (i)}
		<span style="left:{d.left}%;animation-delay:{d.delay}s;font-size:{d.size}px">{d.face}</span>
	{/each}
</div>
