<script lang="ts">
	import { chat, messages } from '$lib/stores/chat.svelte';
	import { desktop } from '$lib/stores/desktop.svelte';
	import Window from '../Window.svelte';

	let log: HTMLElement;

	// Keep the newest message in view while Nene types.
	$effect(() => {
		void chat.shown;
		void chat.typing;
		void chat.nudged;
		log.scrollTo({ top: log.scrollHeight, behavior: 'smooth' });
	});
</script>

<Window
	id="chat"
	class="messenger"
	title="Conversazione con Nene — MSN Messenger"
	label="Messaggio MSN di Nene"
	icon="ico-msn"
>
	<div class="menubar">
		<span>File</span><span>Modifica</span><span>Azioni</span><span>Strumenti</span><span>?</span>
	</div>
	<header class="msn-head">
		<div class="msn-avatar">N★</div>
		<div>
			<strong
				><span class="online"></span>Nene <small style="font-weight:400">(Online)</small></strong
			>
			<p>«tv1kdvb»</p>
		</div>
	</header>
	<div class="messenger-body">
		<div class="chat-col">
			<div class="chat-tools">
				<span aria-hidden="true">☺ &nbsp; Emoticon</span>
				<span aria-hidden="true">✦ &nbsp; Animoticon</span>
				<button class="nudge-btn" onclick={() => chat.sendNudge()}>🔔 &nbsp; Trillo</button>
			</div>
			<div class="chatbox" bind:this={log} aria-live="polite">
				<p class="systemtext">Nene ha iniziato una conversazione.</p>
				{#if chat.received}
					<p class="nudgetext">Nene ti ha inviato un trillo!</p>
				{/if}
				{#each messages.slice(0, chat.shown) as text, i (i)}
					<p>
						<span class="who">Nene:</span>
						{#if i === 0}<span class="stamp">17:27</span>{/if}<br />{text}
					</p>
				{/each}
				{#each { length: chat.nudged }, i (i)}
					<p class="nudgetext">Hai inviato un trillo.</p>
				{/each}
			</div>
			<div class="typing">{chat.typing ? 'Nene sta scrivendo un messaggio…' : ''}</div>
			<div class="chat-action">
				<button class="bright-btn" class:pulse={chat.done} onclick={() => desktop.open('rsvp')}
					>💬 RSVP ↗</button
				>
			</div>
			<div class="chat-compose">
				<div class="chat-compose-head">
					<span>☺</span><span>✎</span><span>Aa</span>
					<span class="msn-compose-hint">MSN Messenger</span>
				</div>
				<div class="chat-inputfake">Scrivi un messaggio a Nene... ▋</div>
			</div>
		</div>
	</div>
</Window>
