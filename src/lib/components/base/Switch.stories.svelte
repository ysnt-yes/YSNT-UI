<script module lang="ts">
	import preview from '../../../../.storybook/preview';
	import Switch from './Switch.svelte';
	import { expect } from 'storybook/test';

	const { Story } = preview.meta({
		component: Switch
	});
</script>

<!-- Toggleable switch control. -->
<Story
	name="Default"
	args={{ 'aria-label': 'Enable feature' }}
	play={async ({ canvas, userEvent }) => {
		const toggle = canvas.getByRole('switch', { name: 'Enable feature' });
		await expect(toggle).toHaveAttribute('aria-checked', 'false');
		await userEvent.click(toggle);
		await expect(toggle).toHaveAttribute('aria-checked', 'true');
	}}
/>

<!-- Disabled switch state. -->
<Story
	name="Disabled"
	args={{ 'aria-label': 'Locked setting', checked: true, disabled: true }}
	play={async ({ canvas }) => {
		await expect(canvas.getByRole('switch', { name: 'Locked setting' })).toBeDisabled();
	}}
/>
