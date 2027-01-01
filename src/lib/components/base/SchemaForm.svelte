<script lang="ts" module>
	export interface JsonSchemaProperty {
		$ref?: string;
		type?: string | string[];
		title?: string;
		description?: string;
		default?: unknown;
		enum?: (string | number)[];
		format?: string;
		minimum?: number;
		maximum?: number;
		exclusiveMinimum?: number;
		exclusiveMaximum?: number;
		multipleOf?: number;
		minLength?: number;
		maxLength?: number;
		pattern?: string;
		readOnly?: boolean;
		'x-placeholder'?: string;
		anyOf?: JsonSchemaProperty[];
		properties?: Record<string, JsonSchemaProperty>;
		required?: string[];
	}
</script>

<script lang="ts" generics="T extends object = object">
	import Self from './SchemaForm.svelte';
	import Switch from './Switch.svelte';

	let {
		schema,
		rootSchema = schema,
		data = $bindable<T>()
	}: { schema: JsonSchemaProperty; rootSchema?: JsonSchemaProperty; data?: T } = $props();

	const model = $derived((data ?? {}) as Record<string, unknown>);

	function resolve(prop: JsonSchemaProperty): JsonSchemaProperty {
		if (prop?.$ref) {
			const path = prop.$ref.replace(/^#\//, '').split('/');
			const resolved = path.reduce<unknown>(
				(acc, key) =>
					acc && typeof acc === 'object' ? (acc as Record<string, unknown>)[key] : undefined,
				rootSchema
			);
			if (resolved && typeof resolved === 'object') {
				prop = resolved;
			}
		}

		if (Array.isArray(prop?.anyOf)) {
			const nonNull = prop.anyOf.find((sub) => sub.type !== 'null');
			if (nonNull) return resolve({ ...prop, ...nonNull, anyOf: undefined });
		}

		return prop;
	}

	function getType(prop: JsonSchemaProperty) {
		return Array.isArray(prop?.type) ? prop.type.find((t) => t !== 'null') : prop?.type;
	}

	function getInputType(format?: string): string {
		switch (format) {
			case 'password':
			case 'email':
			case 'date':
			case 'time':
			case 'tel':
				return format;
			case 'uri':
				return 'url';
			case 'date-time':
				return 'datetime-local';
			default:
				return 'text';
		}
	}

	$effect(() => {
		for (const [key, rawProp] of Object.entries(schema?.properties ?? {})) {
			const prop = resolve(rawProp);
			const type = getType(prop);

			if (model[key] === undefined) {
				if (prop.default !== undefined) {
					model[key] = structuredClone(prop.default);
				} else if (type === 'object') {
					model[key] = {};
				}
			}
		}
	});
	const fields = $derived(
		Object.entries(schema?.properties ?? {}).map(([key, rawProp]) => {
			const prop = resolve(rawProp);
			const type = getType(prop);
			return {
				key,
				prop,
				type,
				label: prop.title ?? key,
				required: schema.required?.includes(key) ?? false
			};
		})
	);
</script>

{#each fields as { key, prop, type, label, required } (key)}
	<div data-field>
		<label for={key}>{label}{required ? ' *' : ''}</label>

		{#if prop.enum}
			<select id={key} bind:value={model[key]} {required} disabled={prop.readOnly}>
				{#each prop.enum as option (option)}
					<option value={option}>{option}</option>
				{/each}
			</select>
		{:else if type === 'boolean'}
			<Switch
				id={key}
				bind:checked={() => Boolean(model[key]), (v) => (model[key] = v)}
				disabled={prop.readOnly}
				data-fullwidth
			/>
		{:else if type === 'number' || type === 'integer'}
			<input
				id={key}
				type="number"
				bind:value={model[key]}
				min={prop.minimum ?? prop.exclusiveMinimum}
				max={prop.maximum ?? prop.exclusiveMaximum}
				step={prop.multipleOf ?? (type === 'integer' ? 1 : 'any')}
				readonly={prop.readOnly}
				placeholder={prop['x-placeholder']}
				{required}
			/>
		{:else if type === 'object'}
			<fieldset>
				<legend>{label}</legend>
				<Self schema={prop} {rootSchema} bind:data={model[key] as Record<string, unknown>} />
			</fieldset>
		{:else if prop.format === 'multiline'}
			<textarea
				id={key}
				rows={3}
				bind:value={model[key]}
				minlength={prop.minLength}
				maxlength={prop.maxLength}
				readonly={prop.readOnly}
				placeholder={prop['x-placeholder']}
				{required}></textarea>
		{:else}
			<input
				id={key}
				type={getInputType(prop.format)}
				bind:value={model[key]}
				minlength={prop.minLength}
				maxlength={prop.maxLength}
				pattern={prop.pattern}
				readonly={prop.readOnly}
				placeholder={prop['x-placeholder']}
				{required}
			/>
		{/if}

		{#if prop.description}
			<small>{prop.description}</small>
		{/if}
	</div>
{/each}
