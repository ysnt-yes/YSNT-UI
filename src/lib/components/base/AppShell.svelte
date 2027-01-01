<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		sidebarOpen?: boolean;
		fullyCloseSidebar?: boolean;
		topbar?: Snippet;
		sidebar?: Snippet;
		children?: Snippet;
		class?: string;
	}

	let {
		sidebarOpen = true,
		fullyCloseSidebar = false,
		topbar,
		sidebar,
		children,
		class: className = ''
	}: Props = $props();
</script>

<div class="ysnt-window-wrapper {className}">
	{#if topbar}
		{@render topbar()}
	{/if}

	<div
		class={[
			'ysnt-app-container',
			!sidebarOpen && 'closed',
			!sidebarOpen && fullyCloseSidebar && 'full-closed'
		]}
	>
		{#if sidebar}
			{@render sidebar()}
		{/if}
		<main class="ysnt-main-content">
			{@render children?.()}
		</main>
	</div>
</div>

<style>
	.ysnt-window-wrapper {
		display: flex;
		flex-direction: column;
		width: 100%;
		height: 100%;
	}

	.ysnt-app-container {
		display: grid;
		flex: 1;
		grid-template-columns: [sidebar] 200px [main] minmax(0, 1fr);
		min-height: 0;
	}

	.ysnt-app-container.closed {
		grid-template-columns: [sidebar] 64px [main] minmax(0, 1fr);
	}

	.ysnt-app-container.full-closed {
		grid-template-columns: [sidebar] 0 [main] minmax(0, 1fr);
	}

	.ysnt-main-content {
		padding: var(--space-2);
		overflow-y: auto;
		background-color: light-dark(var(--color-background), var(--neutral-950-tint));
		background-image: radial-gradient(
			circle at 80% 80%,
			color-mix(in srgb, var(--color-brand) 10%, transparent),
			transparent 45%
		);
		background-repeat: no-repeat;
	}

	@media (prefers-reduced-motion: no-preference) {
		.ysnt-app-container {
			transition: grid-template-columns 0.3s ease-in-out;
		}
	}
</style>
