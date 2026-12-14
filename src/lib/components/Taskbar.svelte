<script lang="ts">
	import { onMount } from 'svelte';
	import { desktop, type WindowId } from '$lib/stores/desktop.svelte';

	const tasks: { id: WindowId; icon: string; text: string }[] = [
		{ id: 'contacts', icon: 'ico-msn', text: 'MSN Messenger' },
		{ id: 'chat', icon: 'ico-mail', text: 'Nene (Online)' },
		{ id: 'invite', icon: 'ico-paint', text: 'invito.bmp - Paint' },
		{ id: 'rsvp', icon: 'ico-rsvp', text: 'ENTRA_IN_LISTA.exe' },
		{ id: 'folder', icon: 'ico-folder', text: 'I miei file' },
		{ id: 'photo', icon: 'ico-folder', text: 'Foto' },
		{ id: 'mines', icon: 'ico-mines', text: 'Prato nenato' },
		{ id: 'emule', icon: 'ico-emule', text: 'eMule' }
	];

	let time = $state('');

	onMount(() => {
		const tick = () =>
			(time = new Date().toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' }));
		tick();
		const timer = setInterval(tick, 30000);
		return () => clearInterval(timer);
	});
</script>

<footer class="taskbar" aria-label="Barra delle applicazioni">
	<button
		class="start"
		aria-expanded={desktop.startMenu}
		onclick={(e) => {
			e.stopPropagation();
			desktop.startMenu = !desktop.startMenu;
		}}
	>
		<svg viewBox="0 0 20 20"
			><path d="M1 3l8-1v7H1z" fill="#ee4231" /><path d="M11 2l8-1v8h-8z" fill="#3d9aef" /><path
				d="M1 11h8v7l-8-1z"
				fill="#47b933"
			/><path d="M11 11h8v8l-8-1z" fill="#f2cb35" /></svg
		>Start
	</button>
	<div class="divtask" aria-hidden="true"></div>
	{#each tasks as task (task.id)}
		{#if desktop.isOpen(task.id)}
			<button
				class="taskbtn"
				class:active={desktop.active === task.id}
				aria-label={task.text}
				onclick={() => desktop.toggleFromTaskbar(task.id)}
			>
				<svg class="pixelicon"><use href="#{task.icon}" /></svg>
				{task.text}
			</button>
		{/if}
	{/each}
	<div class="systray"><span>{time}</span></div>
</footer>
