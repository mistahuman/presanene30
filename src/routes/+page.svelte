<script lang="ts">
	import BlueScreen from '$lib/components/BlueScreen.svelte';
	import DesktopIcons from '$lib/components/DesktopIcons.svelte';
	import Icons from '$lib/components/Icons.svelte';
	import SignIn from '$lib/components/SignIn.svelte';
	import StartMenu from '$lib/components/StartMenu.svelte';
	import Taskbar from '$lib/components/Taskbar.svelte';
	import Chat from '$lib/components/windows/Chat.svelte';
	import Contacts from '$lib/components/windows/Contacts.svelte';
	import Folder from '$lib/components/windows/Folder.svelte';
	import Info from '$lib/components/windows/Info.svelte';
	import Poster from '$lib/components/windows/Poster.svelte';
	import RadioViewer from '$lib/components/windows/RadioViewer.svelte';
	import Rsvp from '$lib/components/windows/Rsvp.svelte';
	import { chat } from '$lib/stores/chat.svelte';
	import { desktop } from '$lib/stores/desktop.svelte';

	let signedIn = $state(false);

	function enter() {
		signedIn = true;
		desktop.open('contacts');
		void chat.intro();
	}
</script>

<Icons />

<main id="desktop" aria-label="Desktop Windows XP per PRESANENE 30">
	{#if !signedIn}
		<SignIn onsignedin={enter} />
	{:else}
		<DesktopIcons />
	{/if}

	<Folder />
	<RadioViewer />
	<Contacts />
	<Chat />
	<Rsvp />
	<Poster />
	<Info />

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

	{#if desktop.crashed}
		<BlueScreen />
	{/if}
</main>
