<script lang="ts">
	import type { Component } from 'svelte';
	import type { SelectProps } from '../../variant.js';
	import Dropdown from './Dropdown.svelte';
	import Button from './Button.svelte';
	import { Check, ChevronRight, type LucideProps } from '@lucide/svelte';

	export interface SelectEntry {
		display: string;
		value: string;
		Icon?: Component<LucideProps> | null | undefined;
		children?: SelectEntry[];
		defaultOpen?: boolean;
	}

	interface Props extends SelectProps {
		id: string;
		entries: SelectEntry[];
		value?: string;
		values?: string[];
		multiple?: boolean;
		placeholder?: string;
		width?: string;
		active?: boolean;
		maxItems?: number;
		maxHeight?: string;
	}

	let {
		color = 'surface',
		variant = 'solid',
		align = 'center',
		fullWidth = false,
		value = $bindable(''),
		values = $bindable<string[]>([]),
		multiple = false,
		placeholder,
		width = '12rem',
		class: className = '',
		active = false,
		id,
		entries,
		maxItems = 8,
		maxHeight,
		style,
		...restProps
	}: Props = $props();

	let openGroups = $state<Record<string, boolean>>({});

	function flattenEntries(list: SelectEntry[]): SelectEntry[] {
		const result: SelectEntry[] = [];
		for (const entry of list) {
			if (entry.children && entry.children.length > 0) {
				result.push(...flattenEntries(entry.children));
			} else {
				result.push(entry);
			}
		}
		return result;
	}

	const flatEntries = $derived(flattenEntries(entries));
	const selectedEntry = $derived(flatEntries.find((e) => e.value === value));
	const selectedEntries = $derived(flatEntries.filter((e) => values.includes(e.value)));

	function isGroupOpen(entry: SelectEntry): boolean {
		return entry.value in openGroups ? openGroups[entry.value] : Boolean(entry.defaultOpen);
	}

	function toggleGroup(entry: SelectEntry) {
		openGroups = {
			...openGroups,
			[entry.value]: !isGroupOpen(entry)
		};
	}

	function isSelected(entryValue: string): boolean {
		return multiple ? values.includes(entryValue) : value === entryValue;
	}

	function selectItem(entryValue: string, close: () => void) {
		if (multiple) {
			values = values.includes(entryValue)
				? values.filter((v) => v !== entryValue)
				: [...values, entryValue];
			return;
		}
		value = entryValue;
		close();
	}

	const triggerLabel = $derived.by(() => {
		if (multiple) {
			if (selectedEntries.length === 0) return placeholder ?? 'Select options...';
			return selectedEntries.map((e) => e.display).join(', ');
		}
		return selectedEntry ? selectedEntry.display : (placeholder ?? 'Select an option...');
	});
</script>

{#snippet renderEntries(list: SelectEntry[], close: () => void, depth: number)}
	{#each list as entry (entry.value)}
		{#if entry.children && entry.children.length > 0}
			<Button
				color="transparent"
				variant="glass"
				align="left"
				fullWidth
				type="button"
				aria-expanded={isGroupOpen(entry)}
				style={depth > 0 ? `padding-left: calc(var(--space-4) + ${depth * 1.25}rem);` : undefined}
				onclick={() => toggleGroup(entry)}
			>
				<div class="menu-item-content">
					<span class={['fold-chevron', isGroupOpen(entry) && 'expanded']} aria-hidden="true">
						<ChevronRight size={14} />
					</span>
					{#if entry.Icon}
						<span class="entry-icon-wrapper">
							<entry.Icon size="16" />
						</span>
					{/if}
					<span class="group-label">{entry.display}</span>
				</div>
			</Button>

			{#if isGroupOpen(entry)}
				<div class="select-group-children">
					{@render renderEntries(entry.children, close, depth + 1)}
				</div>
			{/if}
		{:else}
			<Button
				color="transparent"
				variant="glass"
				align="left"
				fullWidth
				active={isSelected(entry.value)}
				type="button"
				style={depth > 0 ? `padding-left: calc(var(--space-4) + ${depth * 1.25}rem);` : undefined}
				onclick={() => selectItem(entry.value, close)}
			>
				<div class="menu-item-content">
					{#if entry.Icon}
						<span class="entry-icon-wrapper">
							<entry.Icon size="16" />
						</span>
					{/if}
					<span class="entry-label">{entry.display}</span>
					{#if multiple && isSelected(entry.value)}
						<span class="check-icon" aria-hidden="true">
							<Check size={14} />
						</span>
					{/if}
				</div>
			</Button>
		{/if}
	{/each}
{/snippet}

<Dropdown
	{id}
	width={fullWidth ? 'var(--bits-dropdown-menu-anchor-width)' : width}
	{maxItems}
	{maxHeight}
>
	{#snippet trigger(props)}
		<Button
			{...props}
			class={className}
			{color}
			{variant}
			{align}
			{fullWidth}
			{active}
			style={style ?? (fullWidth ? undefined : `width: ${width};`)}
			type="button"
		>
			<div class="select-trigger-content">
				{#if !multiple && selectedEntry?.Icon}
					<span class="entry-icon-wrapper">
						<selectedEntry.Icon size="16" />
					</span>
				{/if}

				<span class="select-text">
					{triggerLabel}
				</span>

				<span class="chevron" aria-hidden="true">▼</span>
			</div>
		</Button>
	{/snippet}

	{#snippet content(close: () => void)}
		{@render renderEntries(entries, close, 0)}
	{/snippet}
</Dropdown>

<select
	value={multiple ? values : value}
	{multiple}
	{...restProps}
	class="visually-hidden"
	aria-hidden="true"
	tabindex="-1"
>
	{#each flatEntries as entry (entry.value)}
		<option value={entry.value}>{entry.display}</option>
	{/each}
</select>

<style>
	.select-trigger-content,
	.menu-item-content {
		display: flex;
		flex-wrap: nowrap;
		gap: var(--space-2, 8px);
		align-items: center;
		width: 100%;
	}

	.select-trigger-content {
		justify-content: space-between;
	}

	.select-text {
		flex-grow: 1;
		overflow: hidden;
		text-overflow: ellipsis;
		text-align: left;
		white-space: nowrap;
	}

	.chevron {
		margin-left: auto;
		font-size: 0.7em;
		opacity: 0.7;
	}

	.fold-chevron {
		display: inline-flex;
		flex-shrink: 0;
		align-items: center;
		justify-content: center;
		opacity: 0.7;
	}

	.fold-chevron.expanded {
		transform: rotate(90deg);
	}

	@media (prefers-reduced-motion: no-preference) {
		.fold-chevron {
			transition: transform 0.15s ease;
		}
	}

	.group-label {
		font-weight: 600;
	}

	.select-group-children {
		display: flex;
		flex-direction: column;
		background: light-dark(rgb(0 0 0 / 5%), rgb(0 0 0 / 26%));
	}

	.select-group-children > :global(*) {
		border-radius: 0;
	}

	.entry-label {
		flex-grow: 1;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.check-icon {
		display: inline-flex;
		flex-shrink: 0;
		align-items: center;
		margin-left: auto;
		color: var(--color-brand);
	}

	.entry-icon-wrapper {
		display: inline-flex;
		flex-shrink: 0;
		flex-wrap: nowrap;
		align-items: center;
		justify-content: center;
	}

	.visually-hidden {
		position: absolute;
		width: 1px;
		height: 1px;
		padding: 0;
		margin: -1px;
		overflow: hidden;
		white-space: nowrap;
		border: 0;
	}
</style>
