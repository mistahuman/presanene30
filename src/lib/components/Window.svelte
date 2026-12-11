<script lang="ts">
	import type { Snippet } from 'svelte';
	import { desktop, type WindowId } from '$lib/stores/desktop.svelte';

	let {
		id,
		title,
		label,
		icon,
		class: klass = '',
		titlebarClass = '',
		children
	}: {
		id: WindowId;
		title: string;
		label: string;
		icon: string;
		class?: string;
		titlebarClass?: string;
		children: Snippet;
	} = $props();

	let el: HTMLElement;
	let position = $state<{ x: number; y: number } | null>(null);
	let maximized = $state(false);
	let drag: { dx: number; dy: number } | null = null;

	const open = $derived(desktop.isOpen(id));
	const z = $derived(10 + desktop.stack.indexOf(id));
	const style = $derived(
		maximized
			? `z-index:${z};left:5px;top:5px;width:calc(100% - 10px);height:calc(100% - 55px)`
			: `z-index:${z}` + (position ? `;left:${position.x}px;top:${position.y}px` : '')
	);

	// Shake the chat window each time a nudge arrives.
	$effect(() => {
		if (id !== 'chat' || desktop.nudges === 0) return;
		el.classList.remove('nudging');
		void el.offsetWidth; // restart the animation
		el.classList.add('nudging');
	});

	function startDrag(e: PointerEvent) {
		const onButton = (e.target as HTMLElement).closest('button');
		if (e.button !== 0 || onButton || innerWidth <= 700 || maximized) return;
		drag = { dx: e.clientX - el.offsetLeft, dy: e.clientY - el.offsetTop };
		(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
	}

	function moveDrag(e: PointerEvent) {
		if (!drag) return;
		position = {
			x: Math.max(0, Math.min(innerWidth - el.offsetWidth, e.clientX - drag.dx)),
			y: Math.max(0, Math.min(innerHeight - 85, e.clientY - drag.dy))
		};
	}
</script>

<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<div
	bind:this={el}
	class="window {klass}"
	class:hidden={!open}
	class:inactive={desktop.active !== id}
	{id}
	{style}
	role="dialog"
	aria-label={label}
	tabindex="-1"
	onpointerdown={() => desktop.focus(id)}
>
	<!-- svelte-ignore a11y_no_static_element_interactions -->
	<div
		class="titlebar {titlebarClass}"
		onpointerdown={startDrag}
		onpointermove={moveDrag}
		onpointerup={() => (drag = null)}
		onlostpointercapture={() => (drag = null)}
	>
		<svg class="pixelicon small"><use href="#{icon}" /></svg>
		<span class="window-title">{title}</span>
		<div class="win-controls">
			<button aria-label="Riduci a icona" onclick={() => desktop.close(id)}>_</button>
			<button aria-label="Ingrandisci" onclick={() => (maximized = !maximized)}>□</button>
			<button class="close-x" aria-label="Chiudi" onclick={() => desktop.close(id)}>×</button>
		</div>
	</div>
	{@render children()}
</div>
