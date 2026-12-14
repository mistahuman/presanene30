<script lang="ts">
	import { onMount } from 'svelte';
	import { RSVP_ENDPOINT } from '$lib/config';
	import { playOnline } from '$lib/sound';
	import { chat } from '$lib/stores/chat.svelte';
	import { desktop } from '$lib/stores/desktop.svelte';
	import CopyDialog from '../CopyDialog.svelte';
	import Window from '../Window.svelte';

	const demo = RSVP_ENDPOINT === '';

	let step = $state(0);
	let status = $state<'idle' | 'sending' | 'sent' | 'error'>('idle');
	let answers = $state({
		/** Tells the sheet this is the same guest sending again, so it updates their row. */
		id: '',
		name: '',
		surname: '',
		stageName: '',
		attending: '',
		plusOne: false,
		plusName: '',
		/** How likeable the +1 is, 0 to 5; null until the guest says. */
		stars: null as number | null,
		dj: false,
		genre: '',
		dedica: '',
		consent: false
	});
	let pages: Record<string, HTMLElement> = $state({});

	const going = $derived(answers.attending === 'si');
	const bringing = $derived(going && answers.plusOne);
	// The +1 gets a step of its own, only for who asks for it.
	const steps = $derived(['Chi sei', 'Ci sarai?', ...(bringing ? ['Il tuo +1'] : []), 'Extra']);
	const current = $derived(steps[step]);

	/** The last answer sent, so Nene only reacts when it is new or has changed. */
	let sentAttending = '';

	// Sent answers stay on this device, so the guest can come back and read or change them.
	const storageKey = () => `rsvp:${demo ? 'demo' : 'live'}:${location.pathname}`;

	onMount(() => {
		try {
			const saved = localStorage.getItem(storageKey());
			if (!saved) return;
			Object.assign(answers, JSON.parse(saved));
			sentAttending = answers.attending;
			status = 'sent';
			desktop.rsvpSent = true;
		} catch {
			// Storage blocked or unreadable: just start from an empty form.
		}
	});

	function edit() {
		step = 0;
		status = 'idle';
	}

	/** Shows the browser's own message on the first invalid field of the current page. */
	function pageIsValid() {
		return [...pages[current].querySelectorAll('input')].every((input) => input.reportValidity());
	}

	async function submit(e: SubmitEvent) {
		e.preventDefault();
		if (status === 'sending' || !pageIsValid()) return;
		if (step < steps.length - 1) {
			step++;
			return;
		}

		if (!demo) {
			answers.id ||=
				crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
			const data = new FormData(e.currentTarget as HTMLFormElement);
			data.set('id', answers.id);
			status = 'sending';
			// Long enough to enjoy the flying sheets, even on a fast connection.
			const shown = new Promise((done) => setTimeout(done, 2000));
			try {
				// A urlencoded body keeps this a "simple" request: Apps Script cannot answer a preflight.
				const body = new URLSearchParams(data as unknown as Record<string, string>);
				const res = await fetch(RSVP_ENDPOINT, { method: 'POST', body });
				const json = await res.json();
				if (!json.ok) throw new Error(json.error);
				await shown;
			} catch {
				status = 'error';
				return;
			}
		}

		status = 'sent';
		desktop.rsvpSent = true;
		if (answers.attending !== sentAttending) {
			sentAttending = answers.attending;
			void chat.reactToRsvp(going);
		}
		try {
			localStorage.setItem(storageKey(), JSON.stringify(answers));
		} catch {
			// Not remembered after a reload, nothing else changes.
		}
		if (going) {
			desktop.parties++;
			playOnline();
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
	<div class="wizard">
		<aside class="wizard-side" aria-hidden="true">
			<span class="wizard-30">30</span>
			<ol>
				{#each steps as name, i (name)}
					<li
						class:current={status !== 'sent' && step === i}
						class:past={status === 'sent' || step > i}
					>
						{name}
					</li>
				{/each}
			</ol>
		</aside>

		{#if status === 'sent'}
			<div class="wizard-main">
				<div class="wizard-page">
					<h2>Completamento della procedura guidata</h2>
					<p role="status">
						{going
							? 'Ci vediamo in pista, '
							: 'Ti strappazzo la prossima volta, '}{answers.name.trim()}! ✦
						{#if bringing}Il tuo +1 non è approvato automaticamente. Seguirà messaggino da Nene per
							farti sap!{/if}
					</p>
					{#if going}
						<div class="ticket">
							<span>PRESANENE 30 · CLUB TOUR</span>
							<strong>{answers.stageName.trim()}</strong>
							<span>SEI IN LISTA ★ 16.01.27 · H 21:30</span>
							{#if answers.dj}<span>🎧 ANCHE IN CONSOLLE</span>{/if}
							<small>fai uno screenshot e mettilo sul tuo myspace</small>
						</div>
					{/if}
					{#if demo}
						<p class="wizard-demo">DEMO: non è stata inviata alcuna registrazione.</p>
					{/if}
				</div>
				<div class="wizard-buttons">
					<button class="std-button" type="button" onclick={edit}>&lt; Rivedi le risposte</button>
					<button class="std-button" type="button" onclick={() => desktop.close('rsvp')}
						>Fine</button
					>
				</div>
			</div>
		{/if}
		<form class="wizard-main" class:hidden={status === 'sent'} novalidate onsubmit={submit}>
			<div class="wizard-page">
				<small class="wizard-count">Passaggio {step + 1} di {steps.length}</small>
				{#if demo}
					<p class="wizard-demo">Anteprima: per ora le risposte non vengono salvate.</p>
				{/if}

				<section bind:this={pages['Chi sei']} class:hidden={current !== 'Chi sei'}>
					<small class="wizard-overline">THE OFFICIAL GUEST LIST · DATA UNICA</small>
					<h2>Benvenuto nella lista invitati</h2>
					<div class="formfield">
						<label for="name">Nome *</label>
						<input
							id="name"
							name="name"
							type="text"
							autocomplete="given-name"
							maxlength="60"
							required
							placeholder="Es. Splendore"
							bind:value={answers.name}
						/>
					</div>
					<div class="formfield">
						<label for="surname">Cognome *</label>
						<input
							id="surname"
							name="surname"
							type="text"
							autocomplete="family-name"
							placeholder="Es. Del Cuore"
							bind:value={answers.surname}
							maxlength="60"
							required
						/>
					</div>
					<div class="formfield">
						<label for="stage-name">Nome d'arte/personaggio mitologico *</label>
						<input
							id="stage-name"
							name="stage_name"
							type="text"
							autocomplete="off"
							placeholder="Es. LancoQuiz / Pegaso / malessere_007"
							maxlength="100"
							required
							bind:value={answers.stageName}
						/>
					</div>
				</section>

				<section bind:this={pages['Ci sarai?']} class:hidden={current !== 'Ci sarai?'}>
					<h2>Ci sarai?</h2>
					<div class="choices">
						<label
							><input
								type="radio"
								name="attending"
								value="si"
								required
								bind:group={answers.attending}
							/>
							CHIAROOOOO</label
						>
						<label
							><input type="radio" name="attending" value="no" bind:group={answers.attending} /> FACCIO
							CAGARE NON CI SONO</label
						>
					</div>
					{#if going}
						<label class="checkrow">
							<input type="checkbox" bind:checked={answers.plusOne} />
							Vorrei richiedere un +1
						</label>
						<ul class="plusone-rules">
							<li>soggetto all'insindacabile giudizio simpatia di Nene e capienza</li>
							<li>raga non è un matrimonio siamo tutti amici non sarete soli promesso!!!</li>
							<li>i "+ 1" del cuore hanno ricevuto personalmente questo invito non temete</li>
							<li>insomma non offendetevi quando vi dirò che non ci stiamo XOXO</li>
						</ul>
					{/if}
				</section>

				{#if bringing}
					<section bind:this={pages['Il tuo +1']} class:hidden={current !== 'Il tuo +1'}>
						<h2>Il tuo +1</h2>
						<div class="formfield">
							<label for="plusname">Nome del +1 richiesto *</label>
							<input
								id="plusname"
								name="plusone_name"
								type="text"
								placeholder="Es. fred_again_ancora_again"
								bind:value={answers.plusName}
								maxlength="100"
								required
							/>
						</div>
						<fieldset class="stars">
							<legend>Quanto giudichi simpatico il tuo +1 da 0 a 5 stelline?</legend>
							{#each [1, 2, 3, 4, 5] as n (n)}
								<button
									type="button"
									class:lit={answers.stars !== null && n <= answers.stars}
									aria-label="{n} stelline"
									aria-pressed={answers.stars === n}
									onclick={() => (answers.stars = n)}>★</button
								>
							{/each}
							<output class="stars-count">{answers.stars ?? '–'}/5</output>
							<button
								type="button"
								class="stars-zero"
								aria-pressed={answers.stars === 0}
								onclick={() => (answers.stars = 0)}>💀 zero stelle</button
							>
						</fieldset>
						{#if answers.stars !== null}
							<input type="hidden" name="plusone_stars" value={answers.stars} />
							<p class="stars-verdict" role="status">NON MI INTERESSA TANTO DECIDO IO</p>
						{/if}
					</section>
				{/if}

				<section bind:this={pages['Extra']} class:hidden={current !== 'Extra'}>
					<h2>Ultimi dettagli</h2>
					{#if going}
						<label class="checkrow dj-row">
							<input type="checkbox" name="dj" value="si" bind:checked={answers.dj} />
							🎧 Mi offro per un turno in consolle
						</label>
						{#if answers.dj}
							<div class="formfield">
								<label for="genre">Che genere metti?</label>
								<input
									id="genre"
									name="dj_genre"
									type="text"
									placeholder="Es. Fred again.. / solo Zero Assoluto"
									bind:value={answers.genre}
									maxlength="100"
								/>
							</div>
						{/if}
					{/if}
					<div class="formfield">
						<label for="dedica">Lascia una dedica</label>
						<textarea
							id="dedica"
							name="dedica"
							rows="3"
							maxlength="200"
							placeholder="Es. 30 e non sentirli, tv1kdb <3"
							bind:value={answers.dedica}
						></textarea>
					</div>
					<label class="checkrow">
						<input type="checkbox" required bind:checked={answers.consent} />
						Acconsento all'uso dei dati forniti esclusivamente per l'organizzazione della festa. *
					</label>
				</section>

				<!-- Honeypot: people never see it, bots fill it. -->
				<input class="hidden" type="text" name="website" tabindex="-1" autocomplete="off" />
				{#if status === 'error'}
					<div class="rsvp-confirm error" role="alert">
						Ops, la connessione è caduta (tipico 56k). Riprova tra un attimo!
					</div>
				{/if}
			</div>
			<div class="wizard-buttons">
				<button class="std-button" type="button" disabled={step === 0} onclick={() => step--}
					>&lt; Indietro</button
				>
				<button class="std-button" type="submit" disabled={status === 'sending'}>
					{status === 'sending' ? 'Invio…' : step === steps.length - 1 ? 'Invia' : 'Avanti >'}
				</button>
			</div>
		</form>
	</div>
	{#if status === 'sending'}
		<CopyDialog />
	{/if}
</Window>
