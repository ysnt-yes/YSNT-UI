<script module lang="ts">
	import preview from '../../../../.storybook/preview';
	import Table from './Table.svelte';
	import type { TableColumn } from '../../types.js';
	import { expect, fn } from 'storybook/test';

	const { Story } = preview.meta({
		component: Table
	});

	const columns: TableColumn[] = [
		{ key: 'name', label: 'Name', sortable: true },
		{ key: 'role', label: 'Role', sortable: true },
		{ key: 'score', label: 'Score', align: 'right', sortable: true }
	];

	const rows: Record<string, unknown>[] = [
		{ id: '1', name: 'Ada Lovelace', role: 'Admin', score: 98 },
		{ id: '2', name: 'Grace Hopper', role: 'Editor', score: 95 },
		{ id: '3', name: 'Alan Turing', role: 'Viewer', score: 92 }
	];
</script>

<!-- Sortable data table with row click support. -->
<Story
	name="Default"
	args={{ columns, rows, onRowClick: fn() }}
	play={async ({ args, canvas, userEvent }) => {
		await userEvent.click(canvas.getByRole('button', { name: 'Score' }));
		await userEvent.click(canvas.getByText('Ada Lovelace'));
		await expect(args.onRowClick).toHaveBeenCalledWith(expect.objectContaining({ id: '1' }));
	}}
/>

<!-- Empty table state. -->
<Story name="Empty" args={{ columns, rows: [], emptyText: 'No users found' }} />
