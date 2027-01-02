<script lang="ts" generics="T extends Record<string, unknown> = Record<string, unknown>">
	import type { Snippet } from 'svelte';
	import type { TableColumn } from '../../types.js';
	import { ArrowDown, ArrowUp } from '@lucide/svelte';

	interface Props {
		columns: TableColumn<T>[];
		rows: T[];
		rowKey?: (row: T, index: number) => string | number;
		onRowClick?: (row: T) => void;
		emptyText?: string;
		empty?: Snippet;
		class?: string;
	}

	let {
		columns,
		rows,
		rowKey = (_row: T, index: number) => index,
		onRowClick,
		emptyText = 'No data',
		empty,
		class: className = ''
	}: Props = $props();

	let sortKey = $state<string | null>(null);
	let sortDir = $state<'asc' | 'desc'>('asc');

	function toggleSort(col: TableColumn<T>) {
		if (!col.sortable) return;
		if (sortKey === col.key) {
			sortDir = sortDir === 'asc' ? 'desc' : 'asc';
		} else {
			sortKey = col.key;
			sortDir = 'asc';
		}
	}

	const sortedRows = $derived.by(() => {
		if (!sortKey) return rows;
		const key = sortKey;
		const dir = sortDir === 'asc' ? 1 : -1;
		return [...rows].sort((a, b) => {
			const av = a[key];
			const bv = b[key];
			if (av === bv) return 0;
			if (av == null) return 1;
			if (bv == null) return -1;
			if (typeof av === 'number' && typeof bv === 'number') return (av - bv) * dir;
			const as = typeof av === 'string' ? av : JSON.stringify(av);
			const bs = typeof bv === 'string' ? bv : JSON.stringify(bv);
			return as.localeCompare(bs) * dir;
		});
	});
</script>

<div class={['ysnt-table-wrap', className]}>
	<table>
		<thead>
			<tr>
				{#each columns as col (col.key)}
					<th style:width={col.width} style:text-align={col.align}>
						{#if col.sortable}
							<button type="button" class="sort-btn" onclick={() => toggleSort(col)}>
								<span>{col.label}</span>
								{#if sortKey === col.key}
									{#if sortDir === 'asc'}
										<ArrowUp size={13} />
									{:else}
										<ArrowDown size={13} />
									{/if}
								{/if}
							</button>
						{:else}
							{col.label}
						{/if}
					</th>
				{/each}
			</tr>
		</thead>
		<tbody>
			{#if sortedRows.length === 0}
				<tr>
					<td colspan={columns.length} class="empty-cell">
						{#if empty}
							{@render empty()}
						{:else}
							{emptyText}
						{/if}
					</td>
				</tr>
			{:else}
				{#each sortedRows as row, i (rowKey(row, i))}
					<tr
						class={onRowClick ? 'clickable' : undefined}
						onclick={onRowClick ? () => onRowClick(row) : undefined}
					>
						{#each columns as col (col.key)}
							<td style:text-align={col.align}>
								{#if col.cell}
									{@render col.cell(row)}
								{:else if col.render}
									{col.render(row) ?? ''}
								{:else}
									{row[col.key] ?? ''}
								{/if}
							</td>
						{/each}
					</tr>
				{/each}
			{/if}
		</tbody>
	</table>
</div>

<style>
	.ysnt-table-wrap {
		width: 100%;
		overflow-x: auto;
	}

	.sort-btn {
		display: inline-flex;
		gap: var(--space-1);
		align-items: center;
		padding: 0;
		font: inherit;
		color: inherit;
		cursor: pointer;
		background: transparent;
		border: none;
	}

	.sort-btn:active {
		transform: none;
	}

	.clickable {
		cursor: pointer;
	}

	.empty-cell {
		padding: var(--space-6);
		color: var(--color-text-muted);
		text-align: center;
	}
</style>
