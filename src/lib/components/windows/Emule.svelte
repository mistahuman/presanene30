<script lang="ts">
	import { onMount } from 'svelte';
	import { desktop } from '$lib/stores/desktop.svelte';
	import Window from '../Window.svelte';

	// The download started with the invite and ends when the party does start.
	const START = Date.parse('2026-12-11T00:00:00+01:00');
	const PARTY = Date.parse('2027-01-16T21:30:00+01:00');

	let now = $state(Date.now());

	onMount(() => {
		const timer = setInterval(() => (now = Date.now()), 1000);
		return () => clearInterval(timer);
	});

	const done = $derived(now >= PARTY);
	// Like every good download, it sits just short of the end until the very last second.
	const percent = $derived(
		done ? 100 : Math.min(99, Math.max(1, Math.floor(((now - START) / (PARTY - START)) * 100)))
	);
	const left = $derived.by(() => {
		const s = Math.max(0, Math.ceil((PARTY - now) / 1000));
		const pad = (n: number) => String(n).padStart(2, '0');
		return `${Math.floor(s / 86400)}g ${pad(Math.floor(s / 3600) % 24)}h ${pad(Math.floor(s / 60) % 60)}m ${pad(s % 60)}s`;
	});
</script>

<Window id="emule" class="emule-window" title="eMule v0.47c" label="eMule" icon="ico-emule">
	<div class="emule">
		<div class="emule-head">Download (1)</div>
		<div class="emule-file">
			<strong>festa_di_nene_30.exe</strong>
			<div
				class="emule-bar"
				role="progressbar"
				aria-valuemin="0"
				aria-valuemax="100"
				aria-valuenow={percent}
			>
				<span style="width:{percent}%"></span>
				<b>{percent}%</b>
			</div>
			<dl>
				<dt>Stato</dt>
				<dd>{done ? 'Completato' : 'Download in corso…'}</dd>
				<dt>Tempo rimanente</dt>
				<dd>{done ? '—' : left}</dd>
				<dt>Fonti</dt>
				<dd>1 (Nene)</dd>
			</dl>
			{#if done}
				<button class="std-button" type="button" onclick={() => desktop.parties++}
					>Apri la festa</button
				>
			{:else}
				<p>Non spegnere il modem. Si apre il 16 gennaio alle 21.30.</p>
			{/if}
		</div>
	</div>
</Window>
