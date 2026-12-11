<script lang="ts">
	import { photos } from '$lib/photos';
	import { desktop } from '$lib/stores/desktop.svelte';
	import Window from '../Window.svelte';

	function show(i: number) {
		desktop.photo = i;
		desktop.open('photo');
	}
</script>

<Window
	id="folder"
	class="folder"
	title="I miei file — Esplora risorse"
	label="Cartella I miei file"
	icon="ico-folder"
>
	<div class="pathbar">
		<span>Indirizzo</span>
		<div class="address">
			C:\Documents and Settings\guest_invitatodelcuore_4e\Documenti\I miei file\
		</div>
	</div>
	<div class="folder-body">
		<aside class="sidepane">
			<div class="sidebarhead">Operazioni file</div>
			<p>Apri un elemento per visualizzarlo.</p>
			<div class="sidebarhead">Dettagli</div>
			<p>{photos.length === 1 ? '1 immagine' : `${photos.length} immagini`}</p>
		</aside>
		<div class="filegrid">
			{#each photos as photo, i (photo.name)}
				<button class="file radio-file" onclick={() => show(i)}>
					<img class="file-thumb" src={photo.url} alt="" loading="lazy" />
					<span class="filetitle">{photo.name}</span>
				</button>
			{/each}
		</div>
	</div>
	<div class="statusbar">
		<span>Oggetti: {photos.length}</span><span>Cartella: I miei file</span>
	</div>
</Window>
