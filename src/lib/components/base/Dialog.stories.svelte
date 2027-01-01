<script module lang="ts">
	import preview from '../../../../.storybook/preview';
	import Dialog from './Dialog.svelte';
	import Button from './Button.svelte';
	import { expect, fn } from 'storybook/test';

	const { Story } = preview.meta({
		component: Dialog
	});

	let open = $state(false);
</script>

<!-- Interactive dialog opened from a trigger button and closed via footer action. -->
<Story
	name="Default"
	args={{ onclose: fn() }}
	play={async ({ canvas, userEvent }) => {
		open = false;
		await userEvent.click(canvas.getByRole('button', { name: 'Open Dialog' }));
		const dialog = document.body.querySelector('[data-dialog]') as HTMLElement;
		await expect(dialog).toHaveAttribute('data-state', 'open');
		await expect(dialog).toHaveTextContent('Edit Profile');
		await userEvent.click(dialog.querySelector('button[data-color="accent"]') as HTMLElement);
		await expect(dialog).toHaveAttribute('data-state', 'closed');
	}}
>
	{#snippet template(args)}
		<Button color="surface" onclick={() => (open = true)}>Open Dialog</Button>
		<Dialog bind:open title="Edit Profile" onclose={args.onclose}>
			<p>Update your display name and preferences.</p>
			{#snippet footer()}
				<Button color="surface" onclick={() => (open = false)}>Cancel</Button>
				<Button color="accent" onclick={() => (open = false)}>Save</Button>
			{/snippet}
		</Dialog>
	{/snippet}
</Story>
