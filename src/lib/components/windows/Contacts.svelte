<script lang="ts">
	import nene from '$lib/assets/nene.webp';
	import avatar from '$lib/assets/avatar.webp';
	import { statuses } from '$lib/copy';
	import { desktop } from '$lib/stores/desktop.svelte';
	import Window from '../Window.svelte';

	let collapsed = $state<Record<string, boolean>>({});

	const online = ['DJ_in_consolle', 'the_guest_list', 'ClubTour_16.01'];
	const offline = [
		'fred_again_ancora_again',
		'fomo.rsvp',
		'un.altro.malessere',
		'lughe_amarcord',
		'pupi.in-pupiland.XOXO',
		'unsaccodipuntiesclamativi!'
	];
</script>

{#snippet group(key: string, name: string)}
	<button class="msn-group" type="button" onclick={() => (collapsed[key] = !collapsed[key])}>
		<span class="group-toggle">{collapsed[key] ? '+' : '−'}</span><strong>{name}</strong>
	</button>
{/snippet}

{#snippet buddy(kind: string)}
	<span class="presence-pres"><span class="msn-buddy {kind}" aria-hidden="true"></span></span>
{/snippet}

<Window
	id="contacts"
	class="msn-list"
	titlebarClass="msn-titlebar"
	title="MSN Messenger"
	label="MSN Messenger - elenco contatti"
	icon="ico-msn"
>
	<div class="msn-contacts-main">
		<div class="msn-branding">
			<span class="msn-orbit" aria-hidden="true"><i></i><b></b><em></em><strong></strong></span>
			<b class="msn-logo-text">msn</b><span>Messenger</span>
		</div>
		<div class="msn-profile">
			<div class="msn-profile-avatar"><img src={avatar} alt="Avatar in stile MSN" /></div>
			<div class="msn-profile-copy">
				<div class="msn-user-name">
					guest_invitatodelcuore_4e <span class="muted-grey">(Online)</span>
				</div>
				<div class="msn-personal">&lt;i love my amica nene!!&gt;</div>
			</div>
		</div>
		<div class="msn-contact-region">
			<div class="msn-contact-space">
				{@render group('online', 'Online (5)')}
				<div class="msn-people" class:hidden={collapsed.online}>
					<button class="msn-person featured" onclick={() => desktop.open('chat')}>
						<img class="nene-thumb" src={nene} alt="" />
						<span
							><b>Nene</b> <span class="msn-tiny">(Online)</span><small>{statuses.nene}</small
							></span
						>
						<span class="nudge">★</span>
					</button>
					<button class="msn-person" onclick={() => desktop.open('invite')}>
						{@render buddy('online-buddy')}
						<span
							>Presanene30 <span class="msn-tiny">(Online)</span><small>🎨 guarda l’invito</small
							></span
						>
					</button>
					{#each online as name (name)}
						<div class="msn-person">
							{@render buddy('online-buddy')}<span
								>{name}{#if statuses[name]}<small>{statuses[name]}</small>{/if}</span
							>
						</div>
					{/each}
				</div>
				{@render group('offline', 'Offline (6)')}
				<div class="msn-people offline-people" class:hidden={collapsed.offline}>
					{#each offline as name (name)}
						<div class="msn-person">{@render buddy('offline-buddy')}<span>{name}</span></div>
					{/each}
				</div>
			</div>
		</div>
	</div>
</Window>
