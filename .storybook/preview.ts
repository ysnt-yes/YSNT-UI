import { definePreview } from '@storybook/sveltekit';
import '../src/lib/styles/style.css';

export default definePreview({
	addons: [],
	parameters: {
		controls: {
			matchers: {
				color: /(background|color)$/i,
				date: /Date$/i
			}
		}
	}
});
