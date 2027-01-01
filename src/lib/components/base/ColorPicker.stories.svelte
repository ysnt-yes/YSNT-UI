<script module lang="ts">
	import preview from '../../../../.storybook/preview';
	import ColorPicker from './ColorPicker.svelte';
	import { expect } from 'storybook/test';

	const { Story } = preview.meta({
		component: ColorPicker
	});

	let color = $state('#9900ff');
</script>

<!-- Color picker with preset swatches and custom color input. -->
<Story
	name="Default"
	play={async ({ canvas, userEvent }) => {
		await userEvent.click(canvas.getByTitle('Open color picker'));
		await userEvent.click(canvas.getByRole('button', { name: 'Select Green' }));
		await expect(canvas.getByText('#00ff99')).toBeVisible();
	}}
>
	{#snippet template()}
		<ColorPicker bind:value={color} />
	{/snippet}
</Story>
