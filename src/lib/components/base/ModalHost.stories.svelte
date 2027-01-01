<script module lang="ts">
	import preview from '../../../../.storybook/preview';
	import ModalHost from './ModalHost.svelte';
	import Button from './Button.svelte';
	import { modal } from '../../modal.svelte.js';
	import { expect } from 'storybook/test';

	const { Story } = preview.meta({
		component: ModalHost
	});

	let lastConfirmResult = $state<string>('none');
</script>

<!-- Demonstrates ModalHost placed in layout for imperative modal.confirm() and modal.alert() calls. -->
<Story
	name="Default"
	play={async ({ canvas, userEvent }) => {
		await userEvent.click(canvas.getByRole('button', { name: 'Open Confirm' }));
		await expect(document.body).toHaveTextContent('Delete item?');
		await userEvent.click(document.body.querySelector('button[data-color="error"]') as HTMLElement);
		await expect(canvas.getByText('Last result: confirmed')).toBeVisible();
	}}
>
	{#snippet template()}
		<ModalHost />
		<div style="display: flex; gap: 0.5rem; align-items: center; flex-wrap: wrap;">
			<Button
				color="accent"
				onclick={async () => {
					const ok = await modal.confirm({
						title: 'Delete item?',
						message: 'This action cannot be undone.',
						color: 'error',
						confirmText: 'Delete',
						cancelText: 'Cancel'
					});
					lastConfirmResult = ok ? 'confirmed' : 'cancelled';
				}}
			>
				Open Confirm
			</Button>
			<Button
				color="surface"
				onclick={() =>
					modal.alert({
						title: 'Notice',
						message: 'Operation completed.'
					})}
			>
				Open Alert
			</Button>
			<span>Last result: {lastConfirmResult}</span>
		</div>
	{/snippet}
</Story>
