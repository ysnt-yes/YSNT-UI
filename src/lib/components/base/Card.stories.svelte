<script module lang="ts">
	import preview from '../../../../.storybook/preview';
	import Card from './Card.svelte';

	const { Story } = preview.meta({
		component: Card
	});
</script>

<!-- Default surface card. -->
<Story name="Surface" args={{ color: 'surface', variant: 'solid' }}>
	<h3>Card Title</h3>
	<p>Card body content goes here.</p>
</Story>

<!-- Outline variant card. -->
<Story name="Outline" args={{ color: 'accent', variant: 'outline' }}>
	<h3>Outlined Card</h3>
	<p>Rendered with an accent outline.</p>
</Story>

<!-- Glass variant card. -->
<Story name="Glass" args={{ color: 'surface', variant: 'glass' }}>
	<h3>Glass Card</h3>
	<p>Rendered with a translucent glass surface.</p>
</Story>
