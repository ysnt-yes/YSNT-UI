<script lang="ts">
	import type { LucideProps } from '@lucide/svelte';
	import { ChevronDown } from '@lucide/svelte';
	import { Accordion } from 'bits-ui';
	import type { Component, Snippet } from 'svelte';

	interface Props {
		label?: string;
		icon?: Component<LucideProps> | null;
		children?: Snippet;
		class?: string;
	}

	let { label = 'Menu', icon: Icon, children, class: className = '', ...rest }: Props = $props();
</script>

<Accordion.Root type="single" data-expander class={className || undefined} {...rest}>
	<Accordion.Item value="expander">
		<Accordion.Header>
			<Accordion.Trigger data-expander-trigger>
				{#if Icon}
					<span><Icon size={16} /></span>
				{/if}
				<span>{label}</span>
				<span><ChevronDown size={16} /></span>
			</Accordion.Trigger>
		</Accordion.Header>

		<Accordion.Content>
			<div data-expander-content>
				{@render children?.()}
			</div>
		</Accordion.Content>
	</Accordion.Item>
</Accordion.Root>
