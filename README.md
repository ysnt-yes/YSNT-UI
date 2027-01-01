# @ysnt/ui

Svelte 5 UI component library and design system.

## Installation

```sh
npm install @ysnt/ui
```

Import the stylesheet once in your root layout (e.g. `src/routes/+layout.svelte`):

```svelte
<script lang="ts">
	import '@ysnt/ui/styles.css';
	import { ModalHost, Toast } from '@ysnt/ui';

	let { children } = $props();
</script>

<ModalHost />
<Toast />
{@render children()}
```

## Imperative Modals & Toasts

With `<ModalHost />` and `<Toast />` mounted in your layout, call `modal` and `toast` from anywhere:

```ts
import { modal, toast } from '@ysnt/ui';

const confirmed = await modal.confirm({
	title: 'Delete item?',
	message: 'This action cannot be undone.',
	color: 'error',
	confirmText: 'Delete',
	cancelText: 'Cancel'
});

if (confirmed) {
	toast.success('Item deleted');
}

await modal.alert({
	title: 'Notice',
	message: 'Operation completed.'
});

toast.info('Update available');
toast.warning('Check your input');
toast.error('Something went wrong');
```

## Components

- `Badge`, `Button`, `Card`, `Input`, `Progress` (with `color`, `variant`: `'solid' | 'outline' | 'glass'`)
- `Dialog`, `Dropdown`, `Expander`, `Select`, `Switch`, `Tabs`, `Tree`
- `SchemaForm` (JSON Schema form generator)
- `ModalHost`, `Toast` (layout hosts for `modal` and `toast`)

## Development

```sh
npm run dev          # Start SvelteKit dev server
npm run storybook    # Launch Storybook on port 6006
npm run check        # Run svelte-check
npm run lint         # Run Prettier check & ESLint
npm run build        # Build app, package dist/, and run publint
npx storybook tools test run  # Run Storybook component tests
```
