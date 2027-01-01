<script lang="ts">
	import type { Snippet } from 'svelte';
	import ModalHost from './ModalHost.svelte';
	import Toast from './Toast.svelte';

	interface Props {
		children?: Snippet;
	}

	let { children }: Props = $props();
</script>

{@render children?.()}
<ModalHost />
<Toast />
