<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Tabs as BitsTabs } from 'bits-ui';

	export interface TabItem {
		id: string;
		label: string;
		content: Snippet;
	}

	interface Props {
		tabs: TabItem[];
		active?: string;
	}

	let { tabs, active = $bindable(tabs[0]?.id ?? '') }: Props = $props();
</script>

<BitsTabs.Root value={active} onValueChange={(value: string) => (active = value)} data-tabs>
	<BitsTabs.List>
		{#each tabs as tab (tab.id)}
			<BitsTabs.Trigger value={tab.id}>
				{tab.label}
			</BitsTabs.Trigger>
		{/each}
	</BitsTabs.List>

	{#each tabs as tab (tab.id)}
		<BitsTabs.Content value={tab.id}>
			{@render tab.content()}
		</BitsTabs.Content>
	{/each}
</BitsTabs.Root>
