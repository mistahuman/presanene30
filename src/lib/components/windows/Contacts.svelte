<script lang="ts">
	import avatar from '$lib/assets/avatar.webp';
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
	<nav class="msn-real-menu" aria-label="Menu MSN">
		<button>File</button>
		<button>Contacts</button>
		<button onclick={() => desktop.open('chat')}>Actions</button>
		<button onclick={() => desktop.open('info')}>Tools</button>
		<button onclick={() => desktop.open('info')}>Help</button>
	</nav>
	<div class="msn-contacts-main">
		<div class="msn-branding">
			<span class="msn-orbit" aria-hidden="true"><i></i><b></b><em></em><strong></strong></span>
			<b class="msn-logo-text">msn</b><span>Messenger</span>
			<span class="msn-chev" aria-hidden="true">⌄</span>
		</div>
		<div class="msn-profile">
			<div class="msn-profile-avatar"><img src={avatar} alt="Avatar in stile MSN" /></div>
			<div class="msn-profile-copy">
				<div class="msn-user-name">
					guest_invitatodelcuore_4e <span class="muted-grey">(Online)</span><span
						class="msn-profile-chevron">▼</span
					>
				</div>
				<div class="msn-personal">&lt;i love my amica nene!!&gt; <span>▾</span></div>
				<div class="msn-quick">
					<button onclick={() => desktop.open('chat')}>✉ &nbsp;<b>(1)</b></button>
					<button onclick={() => desktop.open('info')}
						><span class="mini-globe">◉</span> My Space</button
					>
					<button onclick={() => desktop.open('poster')}
						><span class="mini-butterfly">✿</span> MSN Today</button
					>
				</div>
			</div>
		</div>
		<div class="msn-contact-region">
			<div class="msn-sidebar" aria-label="Scorciatoie Messenger">
				<button class="msn-sideicon msn-personicon" aria-label="Contatti">
					<svg class="pixelicon"><use href="#ico-msn" /></svg>
				</button>
				<button
					class="msn-sideicon"
					aria-label="Nuovo messaggio"
					onclick={() => desktop.open('chat')}><span>🔔</span></button
				>
				<button class="msn-sideicon" aria-label="Invito" onclick={() => desktop.open('poster')}
					><span>✉️</span></button
				>
				<button class="msn-sideicon" aria-label="Info evento" onclick={() => desktop.open('info')}
					><span>☺</span></button
				>
				<button class="msn-sideicon" aria-label="RSVP" onclick={() => desktop.open('rsvp')}
					><span>🎁</span></button
				>
				<button class="msn-sideicon" aria-label="Mi piace" onclick={() => desktop.open('rsvp')}
					><span>♥</span></button
				>
			</div>
			<div class="msn-contact-space">
				{@render group('online', 'Online (5)')}
				<div class="msn-people" class:hidden={collapsed.online}>
					<button class="msn-person featured" onclick={() => desktop.open('chat')}>
						{@render buddy('online-buddy')}
						<span
							><b>Nene</b> <span class="msn-tiny">(Online)</span><small
								>✉ 1 nuovo messaggio — apri la chat!</small
							></span
						>
						<span class="nudge">★</span>
					</button>
					<button class="msn-person" onclick={() => desktop.open('info')}>
						{@render buddy('online-buddy')}
						<span>Presanene30 <span class="msn-tiny">(Online)</span></span>
					</button>
					{#each online as name (name)}
						<div class="msn-person">{@render buddy('online-buddy')}<span>{name}</span></div>
					{/each}
				</div>
				{@render group('mobile', 'Mobile (1)')}
				<div class="msn-people" class:hidden={collapsed.mobile}>
					<button class="msn-person" onclick={() => desktop.open('rsvp')}>
						{@render buddy('mobile-buddy')}
						<span>RSVP.exe <span class="msn-tiny">(Mobile)</span></span>
					</button>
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
	<div class="msn-contacts-bottom">
		<button class="msn-add" onclick={() => desktop.open('rsvp')}
			><span>＋</span> Add a Contact</button
		>
		<button class="msn-search" onclick={() => desktop.open('chat')}
			>Search the web... <span>▾</span></button
		>
		<button
			class="msn-retro-banner"
			aria-label="Apri il nuovo invito da Nene"
			onclick={() => desktop.open('chat')}
		>
			<span class="msn-banner-small">✨ 1 NEW MESSAGE</span>
			<strong>NENE TI HA<br />SCRITTO!</strong>
			<span>16.01.27 · PRESANENE 30 &nbsp; ↗</span>
		</button>
	</div>
</Window>
