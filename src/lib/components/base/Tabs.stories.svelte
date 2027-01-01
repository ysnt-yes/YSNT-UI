<script module lang="ts">
	import preview from '../../../../.storybook/preview';
	import Tabs from './Tabs.svelte';
	import { expect } from 'storybook/test';

	const { Story } = preview.meta({
		component: Tabs
	});
</script>

<!-- Multi-tab panel switching between Overview and Settings. -->
<Story
	name="Default"
	play={async ({ canvas, userEvent }) => {
		await expect(canvas.getByText('Overview panel content')).toBeVisible();
		await userEvent.click(canvas.getByRole('tab', { name: 'Settings' }));
		await expect(canvas.getByText('Settings panel content')).toBeVisible();
	}}
>
	{#snippet template()}
		<Tabs
			tabs={[
				{ id: 'overview', label: 'Overview', content: overviewSnippet },
				{ id: 'settings', label: 'Settings', content: settingsSnippet }
			]}
		/>
	{/snippet}
</Story>

{#snippet overviewSnippet()}
	<p>Overview panel content</p>
{/snippet}

{#snippet settingsSnippet()}
	<p>Settings panel content</p>
{/snippet}
