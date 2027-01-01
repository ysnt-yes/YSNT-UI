<script module lang="ts">
	import preview from '../../../../.storybook/preview';
	import Tree from './Tree.svelte';
	import type { TreeNode } from '../../types.js';
	import { expect, fn } from 'storybook/test';

	const { Story } = preview.meta({
		component: Tree
	});

	const items: TreeNode[] = [
		{
			id: 'src',
			label: 'src',
			children: [
				{ id: 'index', label: 'index.ts' },
				{ id: 'variant', label: 'variant.ts' }
			]
		},
		{ id: 'readme', label: 'README.md' }
	];
</script>

<!-- Hierarchical tree with expandable branches and selectable leaf nodes. -->
<Story
	name="Default"
	args={{ items, activeId: 'readme', onSelect: fn() }}
	play={async ({ args, canvas, userEvent }) => {
		await userEvent.click(canvas.getByRole('button', { name: /src/ }));
		await expect(canvas.getByRole('button', { name: 'index.ts' })).toBeVisible();
		await userEvent.click(canvas.getByRole('button', { name: 'index.ts' }));
		await expect(args.onSelect).toHaveBeenCalledWith(expect.objectContaining({ id: 'index' }));
	}}
/>
