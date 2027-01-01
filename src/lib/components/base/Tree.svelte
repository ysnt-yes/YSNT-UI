<script lang="ts" module>
	import type { Snippet } from 'svelte';

	export interface TreeNode {
		id: string;
		label: string;
		title?: string;
		draggable?: boolean;
		onDragStart?: (event: DragEvent) => void;
		icon?: Snippet;
		children?: TreeNode[];
	}
</script>

<script lang="ts">
	import { Accordion } from 'bits-ui';
	import Button from './Button.svelte';
	import Tree from './Tree.svelte';
	import { ChevronRight } from '@lucide/svelte';

	interface Props {
		items: TreeNode[];
		hideBadge?: boolean;
		activeId?: string;
		onSelect?: (node: TreeNode) => void;
	}

	let { items, activeId = '', onSelect, hideBadge = false }: Props = $props();
</script>

<Accordion.Root type="multiple" data-tree>
	{#each items as node (node.id)}
		{#if node.children && node.children.length > 0}
			<Accordion.Item value={node.id} data-tree-branch>
				<Accordion.Header>
					<Accordion.Trigger>
						{#snippet child({ props }: { props: Record<string, unknown> })}
							<Button {...props} color="transparent" align="left" fullWidth>
								<div data-tree-row>
									<span data-tree-chevron aria-hidden="true"><ChevronRight size={16} /></span>
									{#if node.icon}
										<span data-tree-icon>{@render node.icon()}</span>
									{/if}
									<span data-tree-label>{node.label}</span>
									{#if !hideBadge}
										<span data-tree-badge>{node.children?.length}</span>
									{/if}
								</div>
							</Button>
						{/snippet}
					</Accordion.Trigger>
				</Accordion.Header>

				<Accordion.Content>
					<div data-tree-group>
						<Tree items={node.children} {activeId} {onSelect} {hideBadge} />
					</div>
				</Accordion.Content>
			</Accordion.Item>
		{:else}
			<div
				data-tree
				draggable={node.draggable}
				ondragstart={node.onDragStart}
				title={node.title ?? node.label}
				role={node.draggable ? 'listitem' : undefined}
			>
				<Button
					color="transparent"
					align="left"
					fullWidth
					active={activeId === node.id}
					onclick={() => onSelect?.(node)}
				>
					<div data-tree-row>
						{#if node.icon}
							<span data-tree-icon>{@render node.icon()}</span>
						{/if}
						<span data-tree-label>{node.label}</span>
					</div>
				</Button>
			</div>
		{/if}
	{/each}
</Accordion.Root>
