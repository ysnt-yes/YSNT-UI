<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { BadgeProps } from '../../variant.js';

	interface Props extends BadgeProps {
		children?: Snippet;
	}

	let {
		color = 'surface',
		variant = 'solid',
		customColor = '',
		children,
		...restProps
	}: Props = $props();
</script>

<mark
	data-color={color}
	data-variant={variant}
	style:--color-custom={color === 'custom' ? customColor : undefined}
	{...restProps}
>
	{@render children?.()}
</mark>
