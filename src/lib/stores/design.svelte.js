import { browser } from "$app/env";
import { tick } from "svelte";

const VALID_DESIGNS = new Set(["japandi", "old"]);
const STORAGE_KEY = "design";

function readStoredDesign() {
	if (!browser) return "japandi";
	try {
		const saved = localStorage.getItem(STORAGE_KEY);
		if (saved && VALID_DESIGNS.has(saved)) return saved;
	} catch {
		// localStorage unavailable
	}
	return "japandi";
}

function applyDesign(value) {
	if (!browser) return;
	document.documentElement.dataset.design = value;
	try {
		localStorage.setItem(STORAGE_KEY, value);
	} catch {
		// Ignore storage write failures
	}
}

class DesignState {
	/** @type {"japandi" | "old"} */
	current = $state("japandi");

	sync() {
		this.current = readStoredDesign();
		applyDesign(this.current);
	}

	/** @param {"japandi" | "old"} next */
	set(next) {
		if (!VALID_DESIGNS.has(next)) return;
		this.current = next;
		applyDesign(next);
	}

	async toggle() {
		const next = this.current === "old" ? "japandi" : "old";
		const update = () => {
			this.current = next;
			applyDesign(next);
			return tick();
		};

		if (
			browser &&
			typeof document.startViewTransition === "function" &&
			!window.matchMedia("(prefers-reduced-motion: reduce)").matches
		) {
			await document.startViewTransition(update).finished;
		} else {
			await update();
		}
	}
}

export const designState = new DesignState();
