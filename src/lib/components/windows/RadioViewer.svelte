<script lang="ts">
	import radio from '$lib/assets/radio-italia.webp';
	import { desktop } from '$lib/stores/desktop.svelte';
	import Window from '../Window.svelte';
</script>

<Window
	id="radio-italia"
	class="radio-viewer"
	title="Radio_Italia.webp — Visualizzatore immagini e fax"
	label="Immagine Radio Italia"
	icon="ico-poster"
>
	<div class="imageview-canvas">
		<img src={radio} alt="Logo Radio Italia, lettere bianche su sfondo arancione e blu" />
	</div>
	<div class="imageview-controls">
		<span>Radio_Italia.webp</span>
		<button class="std-button" type="button" onclick={() => desktop.close('radio-italia')}
			>Chiudi</button
		>
	</div>
</Window>
