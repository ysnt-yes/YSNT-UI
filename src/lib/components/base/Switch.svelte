<script lang="ts">
	import type { ComponentProps, Snippet } from 'svelte';
	import { Switch as BitsSwitch } from 'bits-ui';

	type Props = ComponentProps<typeof BitsSwitch.Root> & { children?: Snippet };

	let { checked = $bindable(false), children, ...restProps }: Props = $props();
</script>

<BitsSwitch.Root bind:checked {...restProps}>
	{@render children?.()}
</BitsSwitch.Root>
