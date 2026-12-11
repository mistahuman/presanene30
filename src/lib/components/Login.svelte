<script lang="ts">
	import avatar from '$lib/assets/avatar.webp';
	import { unlockAudio } from '$lib/sound';

	let { ondone }: { ondone: () => void } = $props();

	let loading = $state(false);

	function logIn() {
		if (loading) return;
		unlockAudio();
		loading = true;
		setTimeout(ondone, 1600);
	}
</script>

<div class="xplogin">
	<div class="xplogin-band"></div>
	<div class="xplogin-main">
		<div class="xplogin-intro">
			<span class="xplogin-maker">Nenesoft</span>
			<span class="xplogin-brand">Windows <i>30</i></span>
			<p>Per iniziare, fai clic sul tuo nome utente</p>
		</div>
		<button class="xplogin-user" onclick={logIn}>
			<img src={avatar} alt="" />
			<span>
				<strong>invitato del cuore</strong>
				<small role="status"
					>{loading ? 'Caricamento impostazioni personali…' : '1 trillo in arrivo'}</small
				>
			</span>
		</button>
	</div>
	<div class="xplogin-band bottom">Dopo l’accesso non si può più dire di no.</div>
</div>
