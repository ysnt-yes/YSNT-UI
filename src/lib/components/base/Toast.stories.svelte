<script module lang="ts">
	import preview from '../../../../.storybook/preview';
	import Toast from './Toast.svelte';
	import Button from './Button.svelte';
	import { toast } from '../../toast.svelte.js';
	import { expect } from 'storybook/test';

	const { Story } = preview.meta({
		component: Toast
	});
</script>

<!-- Demonstrates Toast placed in layout for imperative toast.* calls. -->
<Story
	name="Default"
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
	{#snippet template()}
		<Toast />
		<div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
			<Button color="success" onclick={() => toast.success('Changes saved', 0)}>
				Success Toast
			</Button>
			<Button color="error" onclick={() => toast.error('Failed to save', 0)}>Error Toast</Button>
			<Button color="warning" onclick={() => toast.warning('Check your input', 0)}>
				Warning Toast
			</Button>
			<Button color="accent" onclick={() => toast.info('New update available', 0)}>
				Info Toast
			</Button>
		</div>
	{/snippet}
</Story>
