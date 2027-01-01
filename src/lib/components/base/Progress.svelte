<script lang="ts">
	import type { ProgressProps } from '../../variant.js';

	let {
		color = 'accent',
		variant = 'solid',
		customColor = '',
		...restProps
	}: ProgressProps = $props();
</script>

<progress
	data-color={color}
	data-variant={variant}
	style:--color-custom={color === 'custom' ? customColor : undefined}
	{...restProps}
></progress>
