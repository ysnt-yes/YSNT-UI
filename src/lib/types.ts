import type { Component, Snippet } from 'svelte';

export interface TreeNode {
	id: string;
	label: string;
	title?: string;
	draggable?: boolean;
	onDragStart?: (event: DragEvent) => void;
	icon?: Snippet;
	Icon?: Component<{ size?: number }>;
	children?: TreeNode[];
}

export interface SidebarItem {
	id: string;
	label: string;
	icon?: Component<{ size?: number }>;
	children?: SidebarItem[];
}
