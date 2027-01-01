<script module lang="ts">
	import preview from '../../../../.storybook/preview';
	import SettingsRow from './SettingsRow.svelte';
	import Switch from './Switch.svelte';

	const { Story } = preview.meta({
		component: SettingsRow
	});
</script>

<!-- Settings row with title, description, and trailing switch control. -->
<Story name="Default">
	{#snippet template()}
		<SettingsRow title="Compact Mode" description="Reduce padding across panels">
			<Switch aria-label="Compact Mode" />
		</SettingsRow>
	{/snippet}
</Story>
