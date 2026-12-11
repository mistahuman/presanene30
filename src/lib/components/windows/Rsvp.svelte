<script lang="ts">
	import { RSVP_ENDPOINT } from '$lib/config';
	import { playOnline } from '$lib/sound';
	import { desktop } from '$lib/stores/desktop.svelte';
	import Window from '../Window.svelte';

	const demo = RSVP_ENDPOINT === '';

	let status = $state<'idle' | 'sending' | 'sent' | 'error'>('idle');
	let message = $state('');
	let plusOne = $state(false);
	/** Set when the guest says yes: it fills the souvenir ticket. */
	let ticket = $state<string | null>(null);

	function celebrate(data: FormData) {
		if (data.get('attending') !== 'si') {
			ticket = null;
			return;
		}
		ticket = String(data.get('stage_name')).trim();
		desktop.parties++;
		playOnline();
	}

	async function submit(e: SubmitEvent) {
		e.preventDefault();
		const data = new FormData(e.currentTarget as HTMLFormElement);
		const name = String(data.get('name')).trim();
		const reply =
			(data.get('attending') === 'si'
				? 'Ci vediamo in pista, '
				: 'Ti strappazzo la prossima volta, ') +
			name +
			'! ✦' +
			(plusOne ? ' Il tuo +1 non è approvato automaticamente.' : '');

		if (demo) {
			status = 'sent';
			message = reply + ' DEMO: non è stata inviata alcuna registrazione.';
			celebrate(data);
			return;
		}

		status = 'sending';
		try {
			// A urlencoded body keeps this a "simple" request: Apps Script cannot answer a preflight.
			const body = new URLSearchParams(data as unknown as Record<string, string>);
			const res = await fetch(RSVP_ENDPOINT, { method: 'POST', body });
			const json = await res.json();
			if (!json.ok) throw new Error(json.error);
			status = 'sent';
			message = reply;
			celebrate(data);
		} catch {
			status = 'error';
			message = 'Ops, la connessione è caduta (tipico 56k). Riprova tra un attimo!';
		}
	}
</script>

<Window
	id="rsvp"
	class="rsvp-window"
	title="ENTRA_IN_LISTA.exe — PRESANENE 30"
	label="RSVP per la festa"
	icon="ico-rsvp"
>
	<div class="rsvp-body">
		<div class="rsvp-top">
			<span class="overline">THE OFFICIAL GUEST LIST · DATA UNICA</span>
			<h2>RSVP / PRESANENE 30</h2>
			<p>16 GENNAIO 2027 · H 21:30 · MILANO, VIA STENDHAL 35</p>
		</div>
		{#if demo}
			<div class="demo-warning">
				<strong>ANTEPRIMA INTERATTIVA.</strong> Puoi testare il modulo, ma per ora non invia né salva
				registrazioni reali. Lo collegheremo al sistema RSVP prima di pubblicare.
			</div>
		{/if}
		<form onsubmit={submit}>
			<div class="formgrid">
				<div class="formfield">
					<label for="name">Nome *</label>
					<input
						id="name"
						name="name"
						type="text"
						autocomplete="given-name"
						placeholder="Nome"
						maxlength="60"
						required
					/>
				</div>
				<div class="formfield">
					<label for="surname">Cognome *</label>
					<input
						id="surname"
						name="surname"
						type="text"
						autocomplete="family-name"
						placeholder="Cognome"
						maxlength="60"
						required
					/>
				</div>
			</div>
			<div class="formfield">
				<label for="stage-name">Nome d'arte/personaggio mitologico *</label>
				<input
					id="stage-name"
					name="stage_name"
					type="text"
					autocomplete="off"
					placeholder="Es. Venere / Pegaso / DJ Sirena"
					maxlength="100"
					required
				/>
			</div>
			<div class="formfield">
				<fieldset>
					<legend>Ci sarai? *</legend>
					<div class="radios">
						<label><input type="radio" name="attending" value="si" required /> CI SONO!</label>
						<label><input type="radio" name="attending" value="no" /> NON POSSO :(</label>
					</div>
				</fieldset>
			</div>
			<label class="checkrow">
				<input type="checkbox" bind:checked={plusOne} />
				Vorrei richiedere un +1 (soggetto all'insindacabile giudizio simpatia di Nene)
			</label>
			{#if plusOne}
				<div class="formfield">
					<label for="plusname">Nome del +1 richiesto</label>
					<input
						type="text"
						name="plusone_name"
						id="plusname"
						placeholder="Nome e cognome"
						maxlength="100"
						required
					/>
				</div>
			{/if}
			<div class="formfield">
				<label for="note">Una nota speciale facoltativa</label>
				<input
					type="text"
					name="note"
					id="note"
					placeholder="Scrivi qui se vuoi lasciarmi una nota"
					maxlength="120"
				/>
			</div>
			<!-- Honeypot: people never see it, bots fill it. -->
			<input class="hidden" type="text" name="website" tabindex="-1" autocomplete="off" />
			<label class="checkrow">
				<input type="checkbox" required />
				Acconsento all'uso dei dati forniti esclusivamente per l'organizzazione della festa. *
			</label>
			<div class="rsvp-actions">
				<span style="font-size:11px;color:#666">* campi obbligatori</span>
				<button
					class="std-button"
					type="submit"
					disabled={status === 'sending' || (status === 'sent' && !demo)}
				>
					{status === 'sending' ? 'Invio…' : demo ? 'Invia RSVP (demo)' : 'Invia RSVP'}
				</button>
			</div>
			{#if status === 'sent' || status === 'error'}
				<div
					class="rsvp-confirm"
					class:error={status === 'error'}
					role="status"
					{@attach (el) => el.scrollIntoView({ block: 'nearest' })}
				>
					{message}
				</div>
			{/if}
			{#if ticket && status === 'sent'}
				<div class="ticket" {@attach (el) => el.scrollIntoView({ block: 'nearest' })}>
					<span>PRESANENE 30 · CLUB TOUR</span>
					<strong>{ticket}</strong>
					<span>È IN LISTA ★ 16.01.27 · H 21:30</span>
					<small>fai uno screenshot e mettilo nelle storie</small>
				</div>
			{/if}
		</form>
	</div>
</Window>
