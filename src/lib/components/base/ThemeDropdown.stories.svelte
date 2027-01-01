<script module lang="ts">
	import preview from '../../../../.storybook/preview';
	import ThemeDropdown from './ThemeDropdown.svelte';
	import { expect } from 'storybook/test';

	const { Story } = preview.meta({
		component: ThemeDropdown
	});

	let theme = $state('');
</script>

<!-- Theme selector dropdown switching between System, Light, and Dark. -->
<Story
	name="Default"
	play={async ({ canvas, userEvent }) => {
		await userEvent.click(canvas.getByRole('button', { name: /System/ }));
		const darkBtn = Array.from(document.body.querySelectorAll('button')).find((b) =>
			b.textContent?.includes('Dark')
		) as HTMLElement;
		await userEvent.click(darkBtn);
		await expect(canvas.getByRole('button', { name: /Dark/ })).toBeVisible();
	}}
>
	{#snippet template()}
		<ThemeDropdown bind:value={theme} />
	{/snippet}
</Story>
