<script module lang="ts">
	import preview from '../../../../.storybook/preview';
	import Prose from './Prose.svelte';

	const { Story } = preview.meta({
		component: Prose
	});
</script>

<!-- Formatted typography block with headings, code, and blockquote. -->
<Story name="Default">
	<Prose>
		<h1>Design Tokens</h1>
		<p>
			Use <code>--color-brand</code> to customize the accent color across components.
		</p>
		<blockquote>Consistent spacing and contrast across light and dark themes.</blockquote>
	</Prose>
</Story>
