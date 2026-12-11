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
			{@render item('contacts', 'ico-msn', 'Programmi › MSN Messenger')}
			{@render item('chat', 'ico-mail', 'Hai 1 nuovo messaggio')}
			{@render item('poster', 'ico-poster', 'PRESANENE_30.jpg')}
			{@render item('rsvp', 'ico-rsvp', 'Esegui… RSVP.exe')}
			<hr />
			{@render item('info', 'ico-pc', 'Informazioni festa')}
			{@render item('shutdown', 'ico-trash', 'Chiudi sessione… (non pakka)')}
		</div>
	</section>
{/if}
