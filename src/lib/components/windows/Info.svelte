<script lang="ts">
	import { desktop } from '$lib/stores/desktop.svelte';
	import Window from '../Window.svelte';
</script>

<Window
	id="info"
	class="info-window"
	title="CLUB_TOUR_INFO.txt — Blocco note"
	label="Informazioni evento"
	icon="ico-disc"
>
	<div class="menubar"><span>File</span><span>Modifica</span><span>Cerca</span><span>?</span></div>
	<div class="info-body">
		<h2>PRESANENE 30</h2>
		<b>CLUB TOUR — DATA UNICA</b>
		<div class="infobox">
			<b>Data:</b> 16 gennaio 2027<br />
			<b>Orario:</b> 21:30 — till late<br />
			<b>Location:</b> Milano, Via Stendhal 35<br />
			<b>Formato:</b> Party post cena / DJ set<br />
			<b>Accesso:</b> solo su invito e RSVP
		</div>
		<p>Vi aspetto armati di tutte le vostre energie sociali per celebrare il grande passaggio.</p>
		<p>I +1 devono essere approvati personalmente da Nene. Non è un matrimonio, vvb.</p>
		<button class="std-button" onclick={() => desktop.open('rsvp')}>REGISTRATI ↗</button>
	</div>
</Window>
