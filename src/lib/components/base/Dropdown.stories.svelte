<script module lang="ts">
	import preview from '../../../../.storybook/preview';
	import Dropdown from './Dropdown.svelte';
	import Button from './Button.svelte';
	import { expect } from 'storybook/test';

	const { Story } = preview.meta({
		component: Dropdown
	});
</script>

<!-- Dropdown menu triggered by a button. -->
<Story
	name="Default"
	play={async ({ canvas, userEvent }) => {
		await userEvent.click(canvas.getByRole('button', { name: 'Actions' }));
		await expect(document.body).toHaveTextContent('Duplicate');
	}}
>
	{#snippet template()}
		<Dropdown id="demo-dropdown">
			{#snippet trigger(props)}
				<Button {...props} color="surface">Actions</Button>
			{/snippet}
			{#snippet content(close)}
				<Button color="transparent" align="left" fullWidth onclick={close}>Duplicate</Button>
				<Button color="transparent" align="left" fullWidth onclick={close}>Move</Button>
				<Button color="transparent" align="left" fullWidth onclick={close}>Archive</Button>
			{/snippet}
		</Dropdown>
	{/snippet}
</Story>
