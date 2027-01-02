<script module lang="ts">
	import preview from '../../../../.storybook/preview';
	import Tooltip from './Tooltip.svelte';
	import Button from './Button.svelte';
	import { expect } from 'storybook/test';

	const { Story } = preview.meta({
		component: Tooltip
	});
</script>

<!-- Tooltip shown on hover/focus of trigger button. -->
<Story
	name="Default"
	play={async ({ canvas, userEvent }) => {
		await userEvent.hover(canvas.getByRole('button', { name: 'Hover me' }));
		await expect(document.body).toHaveTextContent('Helpful hint');
	}}
>
	{#snippet template()}
		<Tooltip text="Helpful hint" delayDuration={0}>
			{#snippet children(props)}
				<Button {...props} color="surface">Hover me</Button>
			{/snippet}
		</Tooltip>
	{/snippet}
</Story>
