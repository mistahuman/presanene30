<script lang="ts">
	import { desktop, type Target } from '$lib/stores/desktop.svelte';

	let menu = $state<HTMLElement>();

	function closeOnOutsideClick(e: MouseEvent) {
		if (menu && !menu.contains(e.target as Node)) desktop.startMenu = false;
	}
</script>

<svelte:window onclick={closeOnOutsideClick} />

{#snippet item(target: Target, icon: string, text: string)}
	<button onclick={() => desktop.open(target)}>
		<svg class="pixelicon"><use href="#{icon}" /></svg>
		{text}
	</button>
{/snippet}

{#if desktop.startMenu}
	<section class="startmenu" aria-label="Menu Start" bind:this={menu}>
		<div class="startside"><span>Windows XP</span></div>
		<div class="startitems">
			{@render item('contacts', 'ico-msn', 'MSN Messenger')}
			{@render item('chat', 'ico-mail', 'Hai 1 nuovo messaggio')}
			{@render item('invite', 'ico-paint', 'Paint (l’invito)')}
			{@render item('folder', 'ico-folder', 'I miei file')}
			{@render item('mines', 'ico-mines', 'Campo minato')}
			{@render item('emule', 'ico-emule', 'eMule')}
			<hr />
			{@render item('shutdown', 'ico-power', 'Chiudi sessione… (non pakkare)')}
		</div>
	</section>
{/if}
