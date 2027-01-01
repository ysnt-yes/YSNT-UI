<script lang="ts">
	import Dialog from './Dialog.svelte';
	import Button from './Button.svelte';
	import { modal } from '../../modal.svelte.js';
</script>

<Dialog
	bind:open={modal.open}
	title={modal.current?.title ?? ''}
	width="26rem"
	onclose={() => modal.close(false)}
>
	<p>{modal.current?.message}</p>

	{#snippet footer()}
		{#if modal.current?.showCancel !== false}
			<Button color="surface" onclick={() => modal.close(false)}>
				{modal.current?.cancelText ?? 'Cancel'}
			</Button>
		{/if}
		<Button color={modal.current?.color ?? 'accent'} onclick={() => modal.close(true)}>
			{modal.current?.confirmText ?? 'Confirm'}
		</Button>
	{/snippet}
</Dialog>
