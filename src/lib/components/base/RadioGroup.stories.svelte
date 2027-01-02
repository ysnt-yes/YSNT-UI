<script module lang="ts">
	import preview from '../../../../.storybook/preview';
	import RadioGroup from './RadioGroup.svelte';
	import type { RadioOption } from '../../types.js';
	import { expect } from 'storybook/test';

	const { Story } = preview.meta({
		component: RadioGroup
	});

	const options: RadioOption[] = [
		{ value: 'fast', label: 'Fast', description: 'Lower latency' },
		{ value: 'balanced', label: 'Balanced', description: 'Recommended default' },
		{ value: 'quality', label: 'Quality', description: 'Highest detail' }
	];
</script>

<!-- Vertical radio group with descriptions. -->
<Story
	name="Default"
	args={{ items: options, value: 'balanced' }}
	play={async ({ canvas, userEvent }) => {
		const quality = canvas.getByRole('radio', { name: /Quality/ });
		await userEvent.click(quality);
		await expect(quality).toHaveAttribute('aria-checked', 'true');
	}}
/>

<!-- Horizontal radio group layout. -->
<Story name="Horizontal" args={{ items: options, value: 'fast', orientation: 'horizontal' }} />
