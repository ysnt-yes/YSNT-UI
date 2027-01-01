export type ToastColor = 'surface' | 'accent' | 'success' | 'warning' | 'error';

export interface ToastOptions {
	color?: ToastColor;
	duration?: number;
}

export interface ToastItem {
	id: string;
	message: string;
	color: ToastColor;
	duration: number;
}

const DEFAULT_DURATION = 4000;

class ToastController {
	items = $state<ToastItem[]>([]);
	#timers = new Map<string, ReturnType<typeof setTimeout>>();
	#counter = 0;

	/** Show a toast notification and return its id. */
	show(message: string, options: ToastOptions = {}): string {
		const id = `toast-${++this.#counter}`;
		const color = options.color ?? 'surface';
		const duration = options.duration ?? DEFAULT_DURATION;

		this.items = [...this.items, { id, message, color, duration }];

		if (duration > 0 && typeof setTimeout !== 'undefined') {
			const timer = setTimeout(() => {
				this.dismiss(id);
			}, duration);
			this.#timers.set(id, timer);
		}

		return id;
	}

	/** Show an accent/info toast notification. */
	info(message: string, duration?: number): string {
		return this.show(message, { color: 'accent', duration });
	}

	/** Show a success toast notification. */
	success(message: string, duration?: number): string {
		return this.show(message, { color: 'success', duration });
	}

	/** Show a warning toast notification. */
	warning(message: string, duration?: number): string {
		return this.show(message, { color: 'warning', duration });
	}

	/** Show an error toast notification. */
	error(message: string, duration?: number): string {
		return this.show(message, { color: 'error', duration });
	}

	/** Dismiss a toast by id. */
	dismiss(id: string): void {
		const timer = this.#timers.get(id);
		if (timer) {
			clearTimeout(timer);
			this.#timers.delete(id);
		}
		this.items = this.items.filter((item) => item.id !== id);
	}

	/** Dismiss all active toasts. */
	clear(): void {
		for (const timer of this.#timers.values()) {
			clearTimeout(timer);
		}
		this.#timers.clear();
		this.items = [];
	}
}

export const toast = new ToastController();
