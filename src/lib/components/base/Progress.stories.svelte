<script module lang="ts">
	import preview from '../../../../.storybook/preview';
	import Progress from './Progress.svelte';

	const { Story } = preview.meta({
		component: Progress
	});
</script>

<!-- Accent determinate progress bar. -->
<Story name="Default" args={{ color: 'accent', value: 65, max: 100 }} />

<!-- Success completed progress bar. -->
<Story name="Success" args={{ color: 'success', value: 100, max: 100 }} />

<!-- Warning progress bar. -->
<Story name="Warning" args={{ color: 'warning', value: 45, max: 100 }} />

<!-- Error progress bar. -->
<Story name="Error" exportName="ErrorState" args={{ color: 'error', value: 25, max: 100 }} />

<!-- Indeterminate progress bar. -->
<Story name="Indeterminate" args={{ color: 'accent' }} />
