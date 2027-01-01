<script lang="ts">
	import type { Snippet } from 'svelte';
	import { X } from '@lucide/svelte';
	import { Dialog as BitsDialog } from 'bits-ui';

	interface Props {
		open?: boolean;
		title?: string;
		width?: string;
		children?: Snippet;
		footer?: Snippet;
		onclose?: () => void;
	}

	let {
		open = $bindable(false),
		title = '',
		width = '32rem',
		children,
		footer,
		onclose
	}: Props = $props();

	function handleOpenChange(next: boolean) {
		open = next;
		if (!next) onclose?.();
	}
</script>

<BitsDialog.Root {open} onOpenChange={handleOpenChange}>
	<BitsDialog.Portal>
		<BitsDialog.Overlay data-dialog-overlay />

		<BitsDialog.Content data-dialog style="--dialog-width: {width};">
			{#if title}
				<header>
					<BitsDialog.Title>{title}</BitsDialog.Title>
					<BitsDialog.Close class="dialog-close" aria-label="Close">
						<X size={16} />
					</BitsDialog.Close>
				</header>
			{/if}

			<div>
				{@render children?.()}
			</div>

			{#if footer}
				<footer>
					{@render footer()}
				</footer>
			{/if}
		</BitsDialog.Content>
	</BitsDialog.Portal>
</BitsDialog.Root>
