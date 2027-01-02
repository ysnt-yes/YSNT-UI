<script module lang="ts">
	import preview from '../../../../.storybook/preview';
	import Textarea from './Textarea.svelte';
	import { expect } from 'storybook/test';

	const { Story } = preview.meta({
		component: Textarea
	});
</script>

<!-- Default multiline textarea with typing verification. -->
<Story
	name="Default"
	args={{ placeholder: 'Write a note...', fullWidth: true }}
	play={async ({ canvas, userEvent }) => {
		const el = canvas.getByPlaceholderText('Write a note...');
		await userEvent.type(el, 'Hello world');
		await expect(el).toHaveValue('Hello world');
	}}
/>

<!-- Outline variant textarea with error color. -->
<Story
	name="Error"
	exportName="ErrorState"
	args={{ color: 'error', variant: 'outline', value: 'Too short', fullWidth: true }}
/>
