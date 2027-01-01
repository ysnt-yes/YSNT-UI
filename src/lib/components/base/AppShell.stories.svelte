<script module lang="ts">
	import preview from '../../../../.storybook/preview';
	import AppShell from './AppShell.svelte';
	import Topbar from './Topbar.svelte';
	import Sidebar from './Sidebar.svelte';
	import type { SidebarItem } from '../../types.js';
	import { House, Settings } from '@lucide/svelte';
	import { expect } from 'storybook/test';

	const { Story } = preview.meta({
		component: AppShell,
		parameters: {
			layout: 'fullscreen'
		}
	});

	const navItems: SidebarItem[] = [
		{ id: 'home', label: 'Home', icon: House },
		{ id: 'settings', label: 'Settings', icon: Settings }
	];

	let sidebarOpen = $state(true);
	let activeId = $state('home');
</script>

<!-- Full application shell combining Topbar, collapsible Sidebar, and main content. -->
<Story
	name="Default"
	play={async ({ canvas, userEvent }) => {
		await expect(canvas.getByText('Main content area')).toBeVisible();
		await userEvent.click(canvas.getByRole('button', { name: 'Toggle sidebar' }));
		await expect(canvas.getByRole('button', { name: 'Home' })).toBeVisible();
	}}
>
	{#snippet template()}
		<div style="height: 360px;">
			<AppShell {sidebarOpen}>
				{#snippet topbar()}
					<Topbar title="YSNT App" onMenuClick={() => (sidebarOpen = !sidebarOpen)} />
				{/snippet}
				{#snippet sidebar()}
					<Sidebar
						open={sidebarOpen}
						items={navItems}
						{activeId}
						onSelect={(item: SidebarItem) => (activeId = item.id)}
					/>
				{/snippet}
				<p>Main content area</p>
			</AppShell>
		</div>
	{/snippet}
</Story>
