import { browser } from "$app/env";

const VALID_THEMES = new Set(["light", "dark"]);

function readInitialTheme() {
	if (!browser) return "dark";
	try {
		const saved = localStorage.getItem("theme");
		if (saved && VALID_THEMES.has(saved)) return saved;
	} catch {
		// localStorage unavailable (private/sandboxed contexts)
	}
	return window.matchMedia("(prefers-color-scheme: dark)").matches
		? "dark"
		: "light";
}

function applyTheme(value) {
	if (!browser) return;
	document.documentElement.classList.toggle("dark", value === "dark");
	try {
		localStorage.setItem("theme", value);
	} catch {
		// Ignore storage write failures
	}
}

class ThemeState {
	/** @type {"light" | "dark"} */
	current = $state(readInitialTheme());

	sync() {
		this.current = readInitialTheme();
		applyTheme(this.current);
	}

	/** @param {"light" | "dark"} next */
	set(next) {
		if (!VALID_THEMES.has(next)) return;
		this.current = next;
		applyTheme(next);
	}

	toggle() {
		this.set(this.current === "dark" ? "light" : "dark");
	}
}

export const themeState = new ThemeState();
