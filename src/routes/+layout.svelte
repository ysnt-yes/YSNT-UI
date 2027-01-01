<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import { ModalHost, Toast } from '#lib';
	import '#lib/styles/style.css';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<ModalHost />
<Toast />
{@render children()}
