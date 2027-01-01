<script lang="ts" module>
	export type { SidebarItem } from '../../types.js';
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { SidebarItem, TreeNode } from '../../types.js';
	import Button from './Button.svelte';
	import Tree from './Tree.svelte';

	interface Props {
		open?: boolean;
		items?: SidebarItem[];
		bottomItems?: SidebarItem[];
		activeId?: string;
		onSelect?: (item: SidebarItem) => void;
		header?: Snippet;
		footer?: Snippet;
		class?: string;
	}

	let {
		open = true,
		items = [],
		bottomItems = [],
		activeId = '',
		onSelect,
		header,
		footer,
		class: className = ''
	}: Props = $props();

	function toTreeNodes(list: SidebarItem[]): TreeNode[] {
		return list.map((item) => ({
			id: item.id,
			label: item.label,
			Icon: item.icon,
			children: item.children ? toTreeNodes(item.children) : undefined
		}));
	}

	function findItem(list: SidebarItem[], id: string): SidebarItem | undefined {
		for (const item of list) {
			if (item.id === id) return item;
			if (item.children) {
				const found = findItem(item.children, id);
				if (found) return found;
			}
		}
		return undefined;
	}

	const topTree = $derived(toTreeNodes(items));
	const bottomTree = $derived(toTreeNodes(bottomItems));

	function handleTreeSelect(list: SidebarItem[], node: TreeNode) {
		if (node.children && node.children.length > 0) return;
		const item = findItem(list, node.id);
		if (item) onSelect?.(item);
	}
</script>

<aside class={className || undefined} data-open={open || undefined}>
	{#if header}
		{@render header()}
	{/if}

	{#if open}
		{#if items.length > 0}
			<nav class="sidebar-tree-nav">
				<Tree
					items={topTree}
					{activeId}
					onSelect={(node: TreeNode) => handleTreeSelect(items, node)}
				/>
			</nav>
		{/if}

		{#if bottomItems.length > 0}
			<nav class="sidebar-tree-nav">
				<Tree
					items={bottomTree}
					{activeId}
					onSelect={(node: TreeNode) => handleTreeSelect(bottomItems, node)}
				/>
			</nav>
		{/if}
	{:else}
		{#if items.length > 0}
			<nav>
				{#each items as item (item.id)}
					<Button
						color="transparent"
						align="left"
						icon={item.icon ?? null}
						fullWidth
						active={activeId === item.id}
						title={item.label}
						aria-label={item.label}
						onclick={() => onSelect?.(item)}
					/>
				{/each}
			</nav>
		{/if}

		{#if bottomItems.length > 0}
			<nav>
				{#each bottomItems as item (item.id)}
					<Button
						color="transparent"
						align="left"
						icon={item.icon ?? null}
						fullWidth
						active={activeId === item.id}
						title={item.label}
						aria-label={item.label}
						onclick={() => onSelect?.(item)}
					/>
				{/each}
			</nav>
		{/if}
	{/if}

	{#if footer}
		{@render footer()}
	{/if}
</aside>

<style>
	.sidebar-tree-nav {
		width: 100%;
	}
</style>
