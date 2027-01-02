<script lang="ts">
	import type { TextareaProps } from '../../variant.js';

	interface Props extends TextareaProps {
		value?: string | null;
	}

	let {
		color = 'surface',
		variant = 'solid',
		customColor = '',
		fullWidth = false,
		value = $bindable(''),
		class: className = '',
		rows = 3,
		...restProps
	}: Props = $props();
</script>

<textarea
	class={className || undefined}
	bind:value
	{rows}
	data-color={color}
	data-variant={variant}
	data-fullwidth={fullWidth || undefined}
	style:--color-custom={color === 'custom' ? customColor : undefined}
	{...restProps}></textarea>
