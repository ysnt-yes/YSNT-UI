<script module lang="ts">
	import preview from '../../../../.storybook/preview';
	import Select, { type SelectEntry } from './Select.svelte';
	import { Moon, Sun, Monitor } from '@lucide/svelte';
	import { expect } from 'storybook/test';

	const { Story } = preview.meta({
		component: Select
	});

	const themeEntries: SelectEntry[] = [
		{ display: 'System', value: 'system', Icon: Monitor },
		{ display: 'Light', value: 'light', Icon: Sun },
		{ display: 'Dark', value: 'dark', Icon: Moon }
	];

	let selected = $state('system');
	let multiValues = $state<string[]>(['ts']);
	let foldableValue = $state('');

	const groupedEntries: SelectEntry[] = [
		{
			display: 'Languages',
			value: 'group-languages',
			children: [
				{ display: 'TypeScript', value: 'ts' },
				{ display: 'Svelte', value: 'svelte' },
				{ display: 'Rust', value: 'rust' }
			]
		},
		{
			display: 'Frameworks',
			value: 'group-frameworks',
			defaultOpen: true,
			children: [
				{ display: 'SvelteKit', value: 'sveltekit' },
				{ display: 'Vite', value: 'vite' }
			]
		}
	];
</script>

<!-- Select dropdown with Lucide icons per entry. -->
<Story
	name="Default"
	args={{ id: 'theme-select', entries: themeEntries }}
	beforeEach={() => {
		selected = 'system';
	}}
	play={async ({ canvas, userEvent }) => {
		await userEvent.click(canvas.getByRole('button'));
		await expect(document.body).toHaveTextContent('Dark');
		const darkOption = Array.from(document.body.querySelectorAll('button')).find((b) =>
			b.textContent?.includes('Dark')
		) as HTMLElement;
		await userEvent.click(darkOption);
		await expect(canvas.getByRole('button')).toHaveTextContent('Dark');
	}}
>
	{#snippet template(args)}
		<Select id={args.id} entries={args.entries} bind:value={selected} />
	{/snippet}
</Story>

<!-- Select with many entries constrained by maxItems so the menu scrolls. -->
<Story
	name="LongList"
	play={async ({ canvas, userEvent }) => {
		await userEvent.click(canvas.getByRole('button'));
		const content = document.body.querySelector('[data-dropdown-id="long-select"]') as HTMLElement;
		await expect(content).toBeVisible();
		await expect(content.scrollHeight).toBeGreaterThan(content.clientHeight);
	}}
>
	{#snippet template()}
		<Select
			id="long-select"
			maxItems={4}
			entries={Array.from({ length: 15 }, (_, i) => ({
				display: `Option ${i + 1}`,
				value: `option-${i + 1}`
			}))}
			value="option-1"
		/>
	{/snippet}
</Story>

<!-- Foldable groups that expand/collapse on click. -->
<Story
	name="FoldableGroups"
	beforeEach={() => {
		foldableValue = '';
	}}
	play={async ({ canvas, userEvent }) => {
		await userEvent.click(canvas.getByRole('button'));
		const menu = document.body.querySelector('[data-dropdown-id="foldable-select"]') as HTMLElement;
		await expect(menu).not.toHaveTextContent('TypeScript');
		const languagesGroup = Array.from(menu.querySelectorAll('button')).find((b) =>
			b.textContent?.includes('Languages')
		) as HTMLElement;
		await userEvent.click(languagesGroup);
		await expect(menu).toHaveTextContent('TypeScript');
		const tsOption = Array.from(menu.querySelectorAll('button')).find((b) =>
			b.textContent?.includes('TypeScript')
		) as HTMLElement;
		await userEvent.click(tsOption);
		await expect(canvas.getByRole('button')).toHaveTextContent('TypeScript');
	}}
>
	{#snippet template()}
		<Select id="foldable-select" entries={groupedEntries} bind:value={foldableValue} />
	{/snippet}
</Story>

<!-- Multi-select dropdown keeping menu open while toggling items. -->
<Story
	name="MultiSelect"
	beforeEach={() => {
		multiValues = ['ts'];
	}}
	play={async ({ canvas, userEvent }) => {
		await userEvent.click(canvas.getByRole('button'));
		const svelteKitOption = Array.from(document.body.querySelectorAll('button')).find((b) =>
			b.textContent?.includes('SvelteKit')
		) as HTMLElement;
		await userEvent.click(svelteKitOption);
		await expect(canvas.getByRole('button')).toHaveTextContent('TypeScript, SvelteKit');
	}}
>
	{#snippet template()}
		<Select id="multi-select" multiple entries={groupedEntries} bind:values={multiValues} />
	{/snippet}
</Story>
