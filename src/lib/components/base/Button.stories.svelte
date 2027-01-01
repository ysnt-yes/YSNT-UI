<script module lang="ts">
	import preview from '../../../../.storybook/preview';
	import Button from './Button.svelte';
	import { Plus } from '@lucide/svelte';
	import { expect, fn } from 'storybook/test';

	const { Story } = preview.meta({
		component: Button
	});
</script>

<!-- Primary accent button with click verification. -->
<Story
	name="Accent"
	args={{ color: 'accent', onclick: fn() }}
	play={async ({ args, canvas, userEvent }) => {
		await userEvent.click(canvas.getByRole('button', { name: 'Save changes' }));
		await expect(args.onclick).toHaveBeenCalledTimes(1);
	}}
>
	Save changes
</Story>

<!-- Default surface button. -->
<Story name="Surface" args={{ color: 'surface' }}>Cancel</Story>

<!-- Success, warning, and error semantic buttons. -->
<Story name="Error" exportName="ErrorState" args={{ color: 'error' }}>Delete</Story>

<!-- Button with a leading Lucide icon. -->
<Story name="WithIcon" args={{ color: 'accent', icon: Plus }}>New item</Story>

<!-- Active pressed state. -->
<Story name="Active" args={{ color: 'accent', active: true }}>Selected</Story>

<!-- Disabled button state. -->
<Story
	name="Disabled"
	args={{ color: 'accent', disabled: true, onclick: fn() }}
	play={async ({ args, canvas }) => {
		await expect(canvas.getByRole('button', { name: 'Disabled' })).toBeDisabled();
		await expect(args.onclick).not.toHaveBeenCalled();
	}}
>
	Disabled
</Story>
