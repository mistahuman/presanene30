<script lang="ts">
	import avatar from '$lib/assets/avatar.webp';
	import { unlockAudio } from '$lib/sound';

	let { onsignedin }: { onsignedin: () => void } = $props();

	let connecting = $state(false);

	function signIn(e: SubmitEvent) {
		e.preventDefault();
		unlockAudio();
		connecting = true;
		setTimeout(onsignedin, 1800);
	}
</script>

<div class="window signin" role="dialog" aria-label="Accesso a MSN Messenger">
	<div class="titlebar msn-titlebar">
		<svg class="pixelicon small"><use href="#ico-msn" /></svg>
		<span class="window-title">MSN Messenger</span>
	</div>
	<form class="signin-body" onsubmit={signIn}>
		<div class="msn-profile-avatar"><img src={avatar} alt="" /></div>
		{#if connecting}
			<div class="signin-spinner" aria-hidden="true"></div>
			<p role="status">Accesso in corso…</p>
		{:else}
			<label>
				Indirizzo e-mail
				<input type="text" value="guest_invitatodelcuore_4e@hotmail.it" readonly />
			</label>
			<label>
				Password
				<input type="password" value="tvtttttb" readonly />
			</label>
			<span class="signin-check">☑ Ricorda password</span>
			<button class="bright-btn" type="submit">Accedi</button>
		{/if}
	</form>
</div>
