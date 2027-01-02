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

export interface TableColumn<T extends Record<string, unknown> = Record<string, unknown>> {
	key: string;
	label: string;
	align?: 'left' | 'center' | 'right';
	width?: string;
	sortable?: boolean;
	render?: (row: T) => string | number | boolean | null | undefined;
	cell?: Snippet<[T]>;
}

export interface RadioOption {
	value: string;
	label: string;
	description?: string;
	disabled?: boolean;
}
