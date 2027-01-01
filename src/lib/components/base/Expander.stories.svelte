<script module lang="ts">
	import preview from '../../../../.storybook/preview';
	import Expander from './Expander.svelte';
	import { Settings } from '@lucide/svelte';
	import { expect } from 'storybook/test';

	const { Story } = preview.meta({
		component: Expander
	});
</script>

<!-- Collapsible expander section toggled by clicking its header. -->
<Story
	name="Default"
	args={{ label: 'Advanced Settings', icon: Settings }}
	play={async ({ canvas, userEvent }) => {
		await userEvent.click(canvas.getByRole('button', { name: 'Advanced Settings' }));
		await expect(canvas.getByText('Hidden configuration details.')).toBeVisible();
	}}
>
	<p>Hidden configuration details.</p>
</Story>
