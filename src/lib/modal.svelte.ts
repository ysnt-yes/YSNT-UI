import { beforeNavigate, goto } from '$app/navigation';
import type { DesignSystemColor } from './variant.js';

export interface UnsavedGuardOptions {
	title?: string;
	message?: string;
	confirmText?: string;
	cancelText?: string;
	color?: DesignSystemColor;
}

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

/**
 * Warn before leaving the page or navigating away when `isDirty()` returns `true`.
 */
export function useUnsavedGuard(isDirty: () => boolean, options: UnsavedGuardOptions = {}): void {
	let bypassing = false;

	$effect(() => {
		if (!isDirty() || typeof window === 'undefined') return;

		const handleBeforeUnload = (e: BeforeUnloadEvent) => {
			e.preventDefault();
		};

		window.addEventListener('beforeunload', handleBeforeUnload);
		return () => window.removeEventListener('beforeunload', handleBeforeUnload);
	});

	beforeNavigate(({ cancel, to, willUnload }) => {
		if (bypassing || willUnload || !isDirty() || !to) return;

		cancel();
		const target = to.url.href;

		void modal
			.confirm({
				title: options.title ?? 'Unsaved Changes',
				message: options.message ?? 'You have unsaved changes. Are you sure you want to leave?',
				confirmText: options.confirmText ?? 'Leave',
				cancelText: options.cancelText ?? 'Stay',
				color: options.color ?? 'warning'
			})
			.then((confirmed) => {
				if (!confirmed) return;
				bypassing = true;
				// eslint-disable-next-line svelte/no-navigation-without-resolve
				void goto(target).finally(() => {
					bypassing = false;
				});
			});
	});
}
