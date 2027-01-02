<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { SvelteHTMLElements } from 'svelte/elements';

	type Props = SvelteHTMLElements['div'] & {
		children?: Snippet;
	};

	let { class: className = '', children, ...restProps }: Props = $props();
</script>

<div data-prose class={className || undefined} {...restProps}>
	{@render children?.()}
</div>
