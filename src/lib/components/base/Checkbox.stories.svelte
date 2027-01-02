<script module lang="ts">
	import preview from '../../../../.storybook/preview';
	import Checkbox from './Checkbox.svelte';
	import { expect } from 'storybook/test';

	const { Story } = preview.meta({
		component: Checkbox
	});
</script>

<!-- Toggleable checkbox with label. -->
<Story
	name="Default"
	args={{ label: 'Accept terms' }}
	play={async ({ canvas, userEvent }) => {
		const box = canvas.getByRole('checkbox', { name: 'Accept terms' });
		await expect(box).toHaveAttribute('aria-checked', 'false');
		await userEvent.click(box);
		await expect(box).toHaveAttribute('aria-checked', 'true');
	}}
/>

<!-- Indeterminate checkbox state. -->
<Story name="Indeterminate" args={{ label: 'Select all', indeterminate: true }} />

<!-- Disabled checkbox state. -->
<Story
	name="Disabled"
	args={{ label: 'Locked option', checked: true, disabled: true }}
	play={async ({ canvas }) => {
		await expect(canvas.getByRole('checkbox', { name: 'Locked option' })).toBeDisabled();
	}}
/>
