<script lang="ts">
	import poster from '$lib/assets/poster.webp';
	import { desktop } from '$lib/stores/desktop.svelte';
	import Window from '../Window.svelte';
</script>

<Window
	id="invite"
	class="poster-window invite-window"
	title="PRESANENE 30 — Microsoft Internet Explorer"
	label="Il sito dell'invito"
	icon="ico-web"
>
	<div class="pathbar">
		<span>Indirizzo</span>
		<div class="address">🌐 http://www.presanene30.it/invito.html</div>
	</div>
	<div class="site">
		<div class="site-marquee" aria-hidden="true">
			<span>★ CLUB TOUR — DATA UNICA ★ 16.01.27 ★ MILANO ★ SOLO SU INVITO ★ NON SI PAKKA ★</span>
		</div>
		<img
			class="site-poster"
			src={poster}
			alt="PRESANENE 30: cielo blu, nuvola magenta e numero 30 cromato"
		/>
		<h2>CLUB TOUR — DATA UNICA</h2>
		<p>Vi aspetto armati di tutte le vostre energie sociali per celebrare il grande passaggio.</p>
		<dl class="site-info">
			<dt>📅 Quando</dt>
			<dd>Sabato 16 gennaio 2027</dd>
			<dt>🕤 Orario</dt>
			<dd>21:30 — till late</dd>
			<dt>📍 Dove</dt>
			<dd>Milano, Via Stendhal 35</dd>
			<dt>🎧 Cosa</dt>
			<dd>Party post cena / DJ set</dd>
			<dt>🔒 Accesso</dt>
			<dd>solo su invito e RSVP</dd>
		</dl>
		<button class="site-cta" onclick={() => desktop.open('rsvp')}>CI SONO! »</button>
		<p>I +1 devono essere approvati personalmente da Nene. Non è un matrimonio, vvb.</p>
		<div class="site-footer">
			Sei il visitatore n° <span class="counter">000030</span><br />
			Sito ottimizzato per Internet Explorer 6 · 1024×768
		</div>
	</div>
</Window>
