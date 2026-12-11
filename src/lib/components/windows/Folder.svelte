<script lang="ts">
	import thumb from '$lib/assets/radio-italia-thumb.webp';
	import { desktop } from '$lib/stores/desktop.svelte';
	import Window from '../Window.svelte';
</script>

<Window
	id="folder"
	class="folder"
	title="I miei file — Esplora risorse"
	label="Cartella I miei file"
	icon="ico-folder"
>
	<div class="menubar">
		<span>File</span><span>Modifica</span><span>Visualizza</span><span>Preferiti</span><span
			>Strumenti</span
		><span>?</span>
	</div>
	<div class="toolbar">
		<span class="explorer-caption">📁&nbsp; I miei file</span>
		<span class="explorer-view">Visualizzazione: Anteprime</span>
	</div>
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
			<p>1 immagine</p>
		</aside>
		<div class="filegrid">
			<button
				class="file radio-file"
				aria-label="Apri l'immagine Radio Italia"
				onclick={() => desktop.open('radio-italia')}
			>
				<img class="file-thumb" src={thumb} alt="Anteprima Radio Italia" />
				<span class="filetitle">Radio_Italia.webp</span>
			</button>
		</div>
	</div>
	<div class="statusbar"><span>1 oggetto</span><span>Cartella: I miei file</span></div>
</Window>
