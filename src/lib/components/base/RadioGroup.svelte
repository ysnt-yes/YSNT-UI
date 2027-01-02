<script lang="ts">
	import type { ComponentProps } from 'svelte';
	import { RadioGroup as BitsRadioGroup } from 'bits-ui';
	import type { RadioOption } from '../../types.js';

	type Props = Omit<ComponentProps<typeof BitsRadioGroup.Root>, 'children'> & {
		items: RadioOption[];
	};

	let { value = $bindable(''), items, orientation = 'vertical', ...restProps }: Props = $props();

	const uid = $props.id();
</script>

<BitsRadioGroup.Root bind:value {orientation} data-radio-group {...restProps}>
	{#each items as item (item.value)}
		<label data-radio-row for="{uid}-{item.value}">
			<BitsRadioGroup.Item
				id="{uid}-{item.value}"
				value={item.value}
				disabled={item.disabled}
				data-radio-item
			>
				{#snippet children({ checked }: { checked: boolean })}
					{#if checked}
						<span data-radio-indicator></span>
					{/if}
				{/snippet}
			</BitsRadioGroup.Item>
			<div data-radio-text>
				<span>{item.label}</span>
				{#if item.description}
					<small>{item.description}</small>
				{/if}
			</div>
		</label>
	{/each}
</BitsRadioGroup.Root>
