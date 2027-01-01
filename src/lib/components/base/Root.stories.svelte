<script module lang="ts">
	import preview from '../../../../.storybook/preview';
	import Root from './Root.svelte';
	import Button from './Button.svelte';
	import { modal } from '../../modal.svelte.js';
	import { toast } from '../../toast.svelte.js';
	import { expect } from 'storybook/test';

	const { Story } = preview.meta({
		component: Root
	});

	let lastConfirmResult = $state<string>('none');
</script>

<!-- Demonstrates Root mounting modal and toast hosts for imperative modal.* and toast.* calls. -->
<Story
	name="ToastNotifications"
	play={async ({ canvas, userEvent }) => {
		toast.clear();
		await userEvent.click(canvas.getByRole('button', { name: 'Success Toast' }));
		await expect(canvas.getByText('Changes saved')).toBeInTheDocument();

		await userEvent.click(canvas.getByRole('button', { name: 'Error Toast' }));
		await expect(canvas.getByText('Failed to save')).toBeInTheDocument();

		await userEvent.click(canvas.getAllByRole('button', { name: 'Dismiss' })[0]);
		await expect(canvas.queryByText('Changes saved')).not.toBeInTheDocument();
		toast.clear();
	}}
>
	<div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
		<Button color="success" onclick={() => toast.success('Changes saved', 0)}>Success Toast</Button>
		<Button color="error" onclick={() => toast.error('Failed to save', 0)}>Error Toast</Button>
		<Button color="warning" onclick={() => toast.warning('Check your input', 0)}>
			Warning Toast
		</Button>
		<Button color="accent" onclick={() => toast.info('New update available', 0)}>Info Toast</Button>
	</div>
</Story>

<!-- Demonstrates modal.confirm() and modal.alert() rendered through Root. -->
<Story
	name="ModalDialogs"
	play={async ({ canvas, userEvent }) => {
		await userEvent.click(canvas.getByRole('button', { name: 'Open Confirm' }));
		await expect(document.body).toHaveTextContent('Delete item?');
		await userEvent.click(document.body.querySelector('button[data-color="error"]') as HTMLElement);
		await expect(canvas.getByText('Last result: confirmed')).toBeVisible();
	}}
>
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
</Story>
