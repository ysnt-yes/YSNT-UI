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

<!-- Scrollable dropdown capped by maxItems. -->
<Story
	name="LongList"
	play={async ({ canvas, userEvent }) => {
		await userEvent.click(canvas.getByRole('button', { name: 'Many Items' }));
		const content = document.body.querySelector(
			'[data-dropdown-id="long-dropdown"]'
		) as HTMLElement;
		await expect(content).toBeVisible();
		await expect(content.scrollHeight).toBeGreaterThan(content.clientHeight);
	}}
>
	{#snippet template()}
		<Dropdown id="long-dropdown" maxItems={5}>
			{#snippet trigger(props)}
				<Button {...props} color="surface">Many Items</Button>
			{/snippet}
			{#snippet content(close)}
				{#each Array.from({ length: 15 }, (_, i) => `Item ${i + 1}`) as label (label)}
					<Button color="transparent" align="left" fullWidth onclick={close}>{label}</Button>
				{/each}
			{/snippet}
		</Dropdown>
	{/snippet}
</Story>
