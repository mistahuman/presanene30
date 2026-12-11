<script lang="ts">
	import poster from '$lib/assets/poster.webp';
	import Window from '../Window.svelte';
</script>

<Window
	id="poster"
	class="poster-window"
	title="PRESANENE_30.jpg — Visualizzatore immagini"
	label="Anteprima locandina"
	icon="ico-poster"
>
	<div class="poster-body">
		<img src={poster} alt="PRESANENE 30: cielo blu, nuvola magenta e numero 30 cromato" />
	</div>
</Window>
