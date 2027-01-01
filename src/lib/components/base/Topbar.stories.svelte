<script module lang="ts">
	import preview from '../../../../.storybook/preview';
	import Topbar from './Topbar.svelte';
	import Button from './Button.svelte';
	import { expect, fn } from 'storybook/test';

	const { Story } = preview.meta({
		component: Topbar
	});
</script>

<!-- Default topbar with menu toggle and title. -->
<Story
	name="Default"
	args={{ title: 'YSNT UI', onMenuClick: fn() }}
	play={async ({ args, canvas, userEvent }) => {
		await userEvent.click(canvas.getByRole('button', { name: 'Toggle sidebar' }));
		await expect(args.onMenuClick).toHaveBeenCalledTimes(1);
	}}
/>

<!-- Topbar with custom actions on the right. -->
<Story name="WithActions" args={{ title: 'Dashboard' }}>
	{#snippet template(args)}
		<Topbar title={args.title}>
			{#snippet actions()}
				<Button color="accent">Publish</Button>
			{/snippet}
		</Topbar>
	{/snippet}
</Story>
