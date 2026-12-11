<script lang="ts">
	import { onMount } from 'svelte';

	let { ondone }: { ondone: () => void } = $props();

	onMount(() => {
		const timer = setTimeout(ondone, 3000);
		return () => clearTimeout(timer);
	});
</script>

<button class="boot" onclick={ondone} aria-label="Avvio in corso, tocca per saltare">
	<svg viewBox="0 0 20 20" aria-hidden="true">
		<path d="M1 3l8-1v7H1z" fill="#ee4231" /><path d="M11 2l8-1v8h-8z" fill="#47b933" />
		<path d="M1 11h8v7l-8-1z" fill="#3d9aef" /><path d="M11 11h8v8l-8-1z" fill="#f2cb35" />
	</svg>
	<span class="boot-name">Nenesoft<br /><b>Windows <i>30</i></b></span>
	<span class="boot-bar" aria-hidden="true"><span></span></span>
</button>
