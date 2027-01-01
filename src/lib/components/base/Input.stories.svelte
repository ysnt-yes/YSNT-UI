<script module lang="ts">
	import preview from '../../../../.storybook/preview';
	import Input from './Input.svelte';
	import { expect } from 'storybook/test';

	const { Story } = preview.meta({
		component: Input
	});
</script>

<!-- Default text input with typing interaction. -->
<Story
	name="Default"
	args={{ placeholder: 'Enter your name', align: 'left', fullWidth: true }}
	play={async ({ canvas, userEvent }) => {
		const input = canvas.getByPlaceholderText('Enter your name');
		await userEvent.type(input, 'Ada Lovelace');
		await expect(input).toHaveValue('Ada Lovelace');
	}}
/>

<!-- Error state input. -->
<Story
	name="Error"
	exportName="ErrorState"
	args={{ color: 'error', value: 'Invalid value', align: 'left' }}
/>

<!-- Outline variant input. -->
<Story
	name="Outline"
	args={{ color: 'accent', variant: 'outline', placeholder: 'Outline input', align: 'left' }}
/>

<!-- Glass variant input. -->
<Story
	name="Glass"
	args={{ color: 'surface', variant: 'glass', placeholder: 'Glass input', align: 'left' }}
/>

<!-- Disabled input state. -->
<Story
	name="Disabled"
	args={{ value: 'Read only', disabled: true, align: 'left' }}
	play={async ({ canvas }) => {
		await expect(canvas.getByDisplayValue('Read only')).toBeDisabled();
	}}
/>
