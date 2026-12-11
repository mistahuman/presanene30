<script lang="ts">
	import { desktop, type Target } from '$lib/stores/desktop.svelte';

	const icons: { target: Target; icon: string; text: string; label: string }[] = [
		{ target: 'contacts', icon: 'ico-msn', text: 'MSN Messenger', label: 'Apri MSN Messenger' },
		{ target: 'poster', icon: 'ico-poster', text: 'INVITO_30.jpg', label: "Apri l'invito" },
		{
			target: 'folder',
			icon: 'ico-folder',
			text: 'I miei file',
			label: 'Apri la cartella I miei file'
		},
		{ target: 'rsvp', icon: 'ico-rsvp', text: 'RSVP.exe', label: 'Apri il modulo RSVP' },
		{ target: 'info', icon: 'ico-pc', text: 'Info festa', label: 'Apri informazioni festa' },
		{ target: 'trash', icon: 'ico-trash', text: 'Cestino', label: 'Apri il cestino' }
	];
</script>

<div class="desktop-icons">
	{#each icons as item (item.target)}
		<button class="desktop-item" aria-label={item.label} onclick={() => desktop.open(item.target)}>
			<svg class="pixelicon"><use href="#{item.icon}" /></svg>
			<span class="desktop-icon-label">{item.text}</span>
		</button>
	{/each}
</div>
