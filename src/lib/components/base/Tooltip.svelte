<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Tooltip as BitsTooltip } from 'bits-ui';

	interface Props {
		text?: string;
		content?: Snippet;
		delayDuration?: number;
		side?: 'top' | 'right' | 'bottom' | 'left';
		sideOffset?: number;
		children: Snippet<[Record<string, unknown>]>;
	}

	let {
		text = '',
		content,
		delayDuration = 300,
		side = 'top',
		sideOffset = 6,
		children
	}: Props = $props();
</script>

<BitsTooltip.Provider {delayDuration}>
	<BitsTooltip.Root>
		<BitsTooltip.Trigger>
			{#snippet child({ props }: { props: Record<string, unknown> })}
				{@render children(props)}
			{/snippet}
		</BitsTooltip.Trigger>
		<BitsTooltip.Portal>
			<BitsTooltip.Content {side} {sideOffset} data-tooltip-content>
				{#if content}
					{@render content()}
				{:else}
					{text}
				{/if}
			</BitsTooltip.Content>
		</BitsTooltip.Portal>
	</BitsTooltip.Root>
</BitsTooltip.Provider>
