<script lang="ts">
	import type { ComponentProps, Snippet } from 'svelte';
	import { Checkbox as BitsCheckbox } from 'bits-ui';
	import { Check, Minus } from '@lucide/svelte';

	type Props = ComponentProps<typeof BitsCheckbox.Root> & {
		label?: string;
		children?: Snippet;
	};

	let {
		checked = $bindable(false),
		indeterminate = $bindable(false),
		label = '',
		children,
		id,
		...restProps
	}: Props = $props();

	const fallbackId = $props.id();
	const controlId = $derived(id ?? fallbackId);
</script>

<label data-checkbox-row for={controlId}>
	<BitsCheckbox.Root id={controlId} bind:checked bind:indeterminate data-checkbox {...restProps}>
		{#snippet children({
			checked: isChecked,
			indeterminate: isIndeterminate
		}: {
			checked: boolean;
			indeterminate: boolean;
		})}
			{#if isIndeterminate}
				<Minus size={12} strokeWidth={3} />
			{:else if isChecked}
				<Check size={12} strokeWidth={3} />
			{/if}
		{/snippet}
	</BitsCheckbox.Root>
	{#if children}
		{@render children()}
	{:else if label}
		<span>{label}</span>
	{/if}
</label>
