<script lang="ts">
	import type { Snippet } from 'svelte';
	import { DropdownMenu } from 'bits-ui';

	interface Props {
		id: string;
		width?: string;
		maxItems?: number;
		maxHeight?: string;
		trigger: Snippet<[Record<string, unknown>]>;
		content: Snippet<[() => void]>;
		open?: boolean;
		onOpenChange?: (open: boolean) => void;
	}

	let {
		id,
		width = '10rem',
		maxItems = 8,
		maxHeight,
		trigger,
		content,
		open = $bindable(false),
		onOpenChange
	}: Props = $props();

	const close = () => {
		open = false;
	};
</script>

<DropdownMenu.Root bind:open {onOpenChange}>
	<DropdownMenu.Trigger>
		{#snippet child({ props }: { props: Record<string, unknown> })}
			{@render trigger(props)}
		{/snippet}
	</DropdownMenu.Trigger>

	<DropdownMenu.Portal>
		<DropdownMenu.Content
			data-dropdown-id={id}
			class="bits-dropdown-content"
			sideOffset={6}
			style="--drop-width: {width}; --drop-max-items: {maxItems}; {maxHeight
				? `--drop-max-height: ${maxHeight};`
				: ''}"
		>
			{@render content(close)}
		</DropdownMenu.Content>
	</DropdownMenu.Portal>
</DropdownMenu.Root>
