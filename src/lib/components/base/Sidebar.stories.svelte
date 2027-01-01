<script module lang="ts">
	import preview from '../../../../.storybook/preview';
	import Sidebar from './Sidebar.svelte';
	import type { SidebarItem } from '../../types.js';
	import { House, Settings, Puzzle } from '@lucide/svelte';
	import { expect, fn } from 'storybook/test';

	const { Story } = preview.meta({
		component: Sidebar
	});

	const topItems: SidebarItem[] = [
		{ id: '/', label: 'Home', icon: House },
		{ id: '/plugins', label: 'Plugins', icon: Puzzle }
	];

	const bottomItems: SidebarItem[] = [{ id: '/settings', label: 'Settings', icon: Settings }];
</script>

<!-- Expanded sidebar with labels and icons. -->
<Story
	name="Open"
	args={{ open: true, items: topItems, bottomItems, activeId: '/', onSelect: fn() }}
	play={async ({ args, canvas, userEvent }) => {
		await userEvent.click(canvas.getByRole('button', { name: 'Plugins' }));
		await expect(args.onSelect).toHaveBeenCalledWith(expect.objectContaining({ id: '/plugins' }));
	}}
/>

<!-- Collapsed icon-only sidebar. -->
<Story
	name="Collapsed"
	args={{ open: false, items: topItems, bottomItems, activeId: '/settings' }}
/>
