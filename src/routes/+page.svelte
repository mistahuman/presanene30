<script lang="ts">
	import Boot from '$lib/components/Boot.svelte';
	import EmoticonRain from '$lib/components/EmoticonRain.svelte';
	import BlueScreen from '$lib/components/BlueScreen.svelte';
	import DesktopIcons from '$lib/components/DesktopIcons.svelte';
	import Icons from '$lib/components/Icons.svelte';
	import Login from '$lib/components/Login.svelte';
	import StartMenu from '$lib/components/StartMenu.svelte';
	import Taskbar from '$lib/components/Taskbar.svelte';
	import Chat from '$lib/components/windows/Chat.svelte';
	import Contacts from '$lib/components/windows/Contacts.svelte';
	import Emule from '$lib/components/windows/Emule.svelte';
	import Folder from '$lib/components/windows/Folder.svelte';
	import Mines from '$lib/components/windows/Mines.svelte';
	import Invite from '$lib/components/windows/Invite.svelte';
	import PhotoViewer from '$lib/components/windows/PhotoViewer.svelte';
	import Rsvp from '$lib/components/windows/Rsvp.svelte';
	import { chat } from '$lib/stores/chat.svelte';
	import { playStartup } from '$lib/sound';
	import { desktop } from '$lib/stores/desktop.svelte';

	let booted = $state(false);
	let signedIn = $state(false);

	function enter() {
		signedIn = true;
		playStartup();
		void chat.intro();
	}

	// The balloon goes away on its own, like the real one.
	$effect(() => {
		if (!desktop.toast) return;
		const timer = setTimeout(() => (desktop.toast = null), 6000);
		return () => clearTimeout(timer);
	});
</script>

<Icons />

<main id="desktop" aria-label="Desktop Windows XP per PRESANENE 30">
	{#if !booted}
		<Boot ondone={() => (booted = true)} />
	{:else if !signedIn}
		<Login ondone={enter} />
	{:else}
		<DesktopIcons />
	{/if}

	<Folder />
	<PhotoViewer />
	<Contacts />
	<Chat />
	<Rsvp />
	<Invite />
	<Mines />
	<Emule />

	{#if signedIn}
		<StartMenu />
		{#if desktop.toast}
			<button class="toaster" onclick={() => desktop.open('chat')}>
				<strong>MSN Messenger</strong><br />{desktop.toast}<br />
				<span class="muted">Fai clic per aprire la chat.</span>
			</button>
		{/if}
		<Taskbar />
	{/if}

	{#key desktop.parties}
		{#if desktop.parties}
			<EmoticonRain />
		{/if}
	{/key}

	{#if desktop.crashed}
		<BlueScreen />
	{/if}
</main>
