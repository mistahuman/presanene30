<script lang="ts">
	import { photos } from '$lib/photos';
	import { desktop } from '$lib/stores/desktop.svelte';
	import Window from '../Window.svelte';

	const photo = $derived(photos[desktop.photo]);

	function step(by: number) {
		desktop.photo = (desktop.photo + by + photos.length) % photos.length;
	}
</script>

<Window
	id="photo"
	class="radio-viewer"
	title="{photo?.name ?? ''} — Visualizzatore immagini e fax"
	label="Visualizzatore immagini"
	icon="ico-folder"
>
	<div class="imageview-canvas">
		{#if photo}<img src={photo.url} alt={photo.name} />{/if}
	</div>
	<div class="imageview-controls">
		<span>{desktop.photo + 1} di {photos.length}</span>
		{#if photos.length > 1}
			<span>
				<button class="std-button" type="button" onclick={() => step(-1)}>◀ Indietro</button>
				<button class="std-button" type="button" onclick={() => step(1)}>Avanti ▶</button>
			</span>
		{/if}
	</div>
</Window>
