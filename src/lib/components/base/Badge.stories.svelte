<script module lang="ts">
	import preview from '../../../../.storybook/preview';
	import Badge from './Badge.svelte';

	const { Story } = preview.meta({
		component: Badge
	});
</script>

<!-- Default surface solid badge. -->
<Story name="Surface" args={{ color: 'surface', variant: 'solid' }}>Surface</Story>

<!-- Accent badge. -->
<Story name="Accent" args={{ color: 'accent', variant: 'solid' }}>Accent</Story>

<!-- Success badge. -->
<Story name="Success" args={{ color: 'success', variant: 'solid' }}>Success</Story>

<!-- Warning badge. -->
<Story name="Warning" args={{ color: 'warning', variant: 'solid' }}>Warning</Story>

<!-- Error badge. -->
<Story name="Error" exportName="ErrorState" args={{ color: 'error', variant: 'solid' }}>
	Error
</Story>

<!-- Outline variant badge. -->
<Story name="Outline" args={{ color: 'accent', variant: 'outline' }}>Outline</Story>

<!-- Glass variant badge. -->
<Story name="Glass" args={{ color: 'accent', variant: 'glass' }}>Glass</Story>
