<!-- The Windows XP "copying files" box, shown while the answer travels to the sheet. -->
<div class="veil">
	<div class="box" role="status">
		<div class="bar-title">Copia in corso…</div>
		<div class="body">
			<div class="flight" aria-hidden="true">
				<svg class="copy-dir"><use href="#ico-folder" /></svg>
				{#each [0, 1, 2] as n (n)}
					<span class="sheet" style="animation-delay:{n * 0.45}s"></span>
				{/each}
				<svg class="copy-dir"><use href="#ico-folder" /></svg>
			</div>
			<p>risposta.txt<br /><small>Da «Il tuo PC» a «La lista di Nene»</small></p>
			<div class="progress" aria-hidden="true"><span></span></div>
		</div>
	</div>
</div>

<style>
	.veil {
		position: absolute;
		inset: 0;
		z-index: 5;
		display: grid;
		place-items: center;
		background: #0002;
	}
	.box {
		width: min(330px, 90%);
		background: #ece9d8;
		border: 3px solid #0855dd;
		border-radius: 8px 8px 0 0;
		box-shadow: 0 8px 22px #0006;
	}
	.bar-title {
		background: linear-gradient(#3a93ff, #0453d6);
		color: #fff;
		font-weight: bold;
		padding: 5px 8px;
	}
	.body {
		padding: 14px 16px;
	}
	.flight {
		position: relative;
		display: flex;
		justify-content: space-between;
		align-items: flex-end;
		height: 80px;
	}
	.copy-dir {
		width: 48px;
		height: 48px;
	}
	.sheet {
		position: absolute;
		left: 20px;
		bottom: 18px;
		width: 18px;
		height: 23px;
		background: repeating-linear-gradient(#fff 0 3px, #7a9ad0 3px 4px);
		border: 1px solid #456;
		opacity: 0;
		animation: fly 1.35s linear infinite;
	}
	/* An arc from the left folder to the right one, tumbling on the way. */
	@keyframes fly {
		0% {
			left: 20px;
			bottom: 18px;
			rotate: -20deg;
			opacity: 1;
		}
		25% {
			bottom: 50px;
		}
		50% {
			left: calc(50% - 9px);
			bottom: 58px;
			rotate: 15deg;
		}
		75% {
			bottom: 50px;
		}
		100% {
			left: calc(100% - 38px);
			bottom: 18px;
			rotate: 40deg;
			opacity: 1;
		}
	}
	p {
		margin: 8px 0;
	}
	.progress {
		height: 16px;
		padding: 2px;
		background: #fff;
		border: 1px solid #686868;
		border-radius: 3px;
	}
	.progress span {
		display: block;
		height: 100%;
		background: repeating-linear-gradient(90deg, #2fc52f 0 8px, #fff 8px 10px);
		/* Fast at first, then hanging near the end, as it always did. */
		animation: fill 8s cubic-bezier(0.1, 0.7, 0.2, 1) forwards;
	}
	@keyframes fill {
		from {
			width: 0;
		}
		to {
			width: 96%;
		}
	}
</style>
