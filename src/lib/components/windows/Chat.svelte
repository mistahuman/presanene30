<script lang="ts">
	import nene from '$lib/assets/nene.webp';
	import { listening } from '$lib/copy';
	import { emoticon, emoticonButtons, withEmoticons } from '$lib/emoticons';
	import { chat } from '$lib/stores/chat.svelte';
	import { desktop } from '$lib/stores/desktop.svelte';
	import Window from '../Window.svelte';

	let log: HTMLElement;
	let input: HTMLInputElement;
	let draft = $state('');

	// Keep the newest message in view.
	$effect(() => {
		void chat.log.length;
		void desktop.active;
		log.scrollTo({ top: log.scrollHeight, behavior: 'smooth' });
	});

	function send(e: SubmitEvent) {
		e.preventDefault();
		const text = draft.trim();
		if (!text) return;
		chat.send(text);
		draft = '';
	}

	function insert(code: string) {
		draft += (draft && !draft.endsWith(' ') ? ' ' : '') + code;
		input.focus();
	}
</script>

<Window
	id="chat"
	class="messenger"
	title="Conversazione con Nene — MSN Messenger"
	label="Messaggio MSN di Nene"
	icon="ico-msn"
>
	<header class="msn-head">
		<img class="msn-avatar" src={nene} alt="Foto profilo di Nene" />
		<div>
			<strong
				><span class="online"></span>Nene <small style="font-weight:400">(Online)</small></strong
			>
			<p>«tv1kdvb» · {listening}</p>
		</div>
	</header>
	<div class="messenger-body">
		<div class="chat-col">
			<div class="chatbox" bind:this={log} aria-live="polite">
				<p class="systemtext">Nene ha iniziato una conversazione.</p>
				{#each chat.log as entry, i (i)}
					{#if entry.from === 'system'}
						<p class="nudgetext">{entry.text}</p>
					{:else}
						<p>
							<span class="who" class:me={entry.from === 'me'}
								>{entry.from === 'me' ? 'Tu' : 'Nene'}:</span
							><br />{withEmoticons(entry.text)}
						</p>
					{/if}
				{/each}
			</div>
			<div class="typing">{chat.typing ? 'Nene sta scrivendo un messaggio…' : ''}</div>
			<div class="chat-tools">
				{#each emoticonButtons as code (code)}
					<button
						type="button"
						class="emo-btn"
						aria-label="Emoticon {code}"
						onclick={() => insert(code)}>{emoticon(code)}</button
					>
				{/each}
				<button
					type="button"
					class="nudge-btn"
					aria-label="Invia un trillo"
					onclick={() => chat.sendNudge()}
					><span aria-hidden="true">🔔</span> <span class="nudge-word">Trillo</span></button
				>
				<button
					type="button"
					class="bright-btn rsvp-cta"
					class:pulse={chat.done}
					onclick={() => desktop.open('rsvp')}>💌 RSVP ↗</button
				>
			</div>
			<form class="reply-form" onsubmit={send}>
				<input
					bind:this={input}
					bind:value={draft}
					aria-label="Messaggio per Nene"
					placeholder="Scrivi un messaggio a Nene..."
					maxlength="200"
					autocomplete="off"
				/>
				<button class="std-button" type="submit">Invia</button>
			</form>
		</div>
	</div>
</Window>
