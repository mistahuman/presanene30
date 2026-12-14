<script lang="ts">
	import { desktop, type WindowId } from '$lib/stores/desktop.svelte';

	const icons: { target: WindowId; icon: string; text: string }[] = [
		{ target: 'contacts', icon: 'ico-msn', text: 'MSN Messenger' },
		{ target: 'invite', icon: 'ico-paint', text: 'Paint' },
		{ target: 'folder', icon: 'ico-folder', text: 'I miei file' },
		{ target: 'mines', icon: 'ico-mines', text: 'Prato nenato' },
		{ target: 'emule', icon: 'ico-emule', text: 'eMule' }
	];
</script>

<div class="desktop-icons">
	{#each icons as item (item.target)}
		<button class="desktop-item" onclick={() => desktop.open(item.target)}>
			<svg class="pixelicon"><use href="#{item.icon}" /></svg>
			<span class="desktop-icon-label">{item.text}</span>
		</button>
	{/each}
</div>
