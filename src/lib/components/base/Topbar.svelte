<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Menu } from '@lucide/svelte';

	interface Props {
		title?: string;
		showMenuButton?: boolean;
		onMenuClick?: () => void;
		onDrag?: () => void;
		enableWindowDrag?: boolean;
		class?: string;
		children?: Snippet;
		actions?: Snippet;
	}

	let {
		title = '',
		showMenuButton = true,
		onMenuClick,
		onDrag,
		enableWindowDrag = false,
		class: className = '',
		children,
		actions
	}: Props = $props();

	function handleMouseDown(e: MouseEvent) {
		const target = e.target as HTMLElement;
		if (target.closest('button') || target.closest('input') || target.closest('a')) {
			return;
		}

		if (onDrag) {
			onDrag();
			return;
		}

		if (enableWindowDrag) {
			const ext = (window as unknown as { external?: { sendMessage?: (msg: string) => void } })
				.external;
			ext?.sendMessage?.(JSON.stringify('cmd:drag'));
		}
	}
</script>

<header
	class={className || undefined}
	onmousedown={handleMouseDown}
	role={onDrag || enableWindowDrag ? 'application' : undefined}
	aria-label={onDrag || enableWindowDrag ? 'Window drag region' : undefined}
>
	{#if showMenuButton}
		<button
			type="button"
			data-color="transparent"
			aria-label="Toggle sidebar"
			style="justify-content: center; width: var(--space-8); height: var(--space-8); padding: 0;"
			onclick={() => onMenuClick?.()}
		>
			<Menu size={20} />
		</button>
	{/if}

	{#if children}
		{@render children()}
	{:else if title}
		<p>{title}</p>
	{/if}

	{#if actions}
		<div style="display: flex; align-items: center; gap: var(--space-2); margin-left: auto;">
			{@render actions()}
		</div>
	{/if}
</header>
