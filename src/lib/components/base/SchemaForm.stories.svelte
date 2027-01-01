<script module lang="ts">
	import preview from '../../../../.storybook/preview';
	import SchemaForm, { type JsonSchemaProperty } from './SchemaForm.svelte';
	import { expect } from 'storybook/test';

	const { Story } = preview.meta({
		component: SchemaForm
	});

	const userSchema: JsonSchemaProperty = {
		type: 'object',
		required: ['name'],
		properties: {
			name: { type: 'string', title: 'Full Name', 'x-placeholder': 'Jane Doe' },
			role: {
				type: 'string',
				title: 'Role',
				enum: ['Viewer', 'Editor', 'Admin'],
				default: 'Editor'
			},
			notifications: { type: 'boolean', title: 'Email Notifications', default: true }
		}
	};

	let formData = $state<Record<string, unknown>>({});
</script>

<!-- Form generated from a JSON Schema with text, enum, and boolean fields. -->
<Story
	name="Default"
	play={async ({ canvas, userEvent }) => {
		const nameInput = canvas.getByLabelText('Full Name *');
		await userEvent.type(nameInput, 'Grace Hopper');
		await expect(nameInput).toHaveValue('Grace Hopper');
	}}
>
	{#snippet template()}
		<SchemaForm schema={userSchema} bind:data={formData} />
	{/snippet}
</Story>
