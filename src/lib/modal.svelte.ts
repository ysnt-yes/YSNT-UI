import type { DesignSystemColor } from './variant.js';

export interface ModalOptions {
	title?: string;
	message: string;
	confirmText?: string;
	cancelText?: string;
	color?: DesignSystemColor;
	showCancel?: boolean;
}

interface PendingModal extends ModalOptions {
	resolve: (confirmed: boolean) => void;
}

class ModalController {
	open = $state(false);
	current = $state<PendingModal | null>(null);
	#queue: PendingModal[] = [];

	/** Open a confirmation dialog and resolve with `true` if confirmed or `false` if cancelled. */
	confirm(options: string | ModalOptions): Promise<boolean> {
		const normalized: ModalOptions = typeof options === 'string' ? { message: options } : options;

		return new Promise<boolean>((resolve) => {
			const entry: PendingModal = {
				showCancel: true,
				...normalized,
				resolve
			};

			if (this.current) {
				this.#queue.push(entry);
				return;
			}

			this.current = entry;
			this.open = true;
		});
	}

	/** Open an alert dialog with a single acknowledgement button. */
	async alert(options: string | Omit<ModalOptions, 'cancelText' | 'showCancel'>): Promise<void> {
		const normalized: ModalOptions = typeof options === 'string' ? { message: options } : options;

		await this.confirm({
			confirmText: 'OK',
			...normalized,
			showCancel: false
		});
	}

	/** Close the active modal and resolve its pending promise. */
	close(result = false): void {
		const active = this.current;
		if (!active) {
			this.open = false;
			return;
		}

		this.open = false;
		this.current = null;
		active.resolve(result);

		const next = this.#queue.shift();
		if (next) {
			this.current = next;
			this.open = true;
		}
	}
}

export const modal = new ModalController();
