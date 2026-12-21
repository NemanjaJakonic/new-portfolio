<script>
	import { designState } from "#lib/stores/design.svelte.js";
</script>

<div class="design-switcher" role="group" aria-label="Design version">
	<span
		class={{
			"design-switcher__thumb": true,
			"design-switcher__thumb--old": designState.current === "old",
		}}
		aria-hidden="true"
	></span>
	<button
		type="button"
		class={{
			"design-switcher__option": true,
			"is-active": designState.current === "japandi",
		}}
		aria-pressed={designState.current === "japandi"}
		onclick={() => designState.current !== "japandi" && designState.toggle()}
	>
		New
	</button>
	<button
		type="button"
		class={{
			"design-switcher__option": true,
			"is-active": designState.current === "old",
		}}
		aria-pressed={designState.current === "old"}
		onclick={() => designState.current !== "old" && designState.toggle()}
	>
		Old
	</button>
</div>

<style>
	.design-switcher {
		position: relative;
		box-sizing: border-box;
		display: flex;
		align-items: center;
		gap: 0.125rem;
		height: 2.75rem;
		padding: 0.25rem;
		border-radius: 999px;
		border: 1px solid var(--border);
		background: color-mix(in srgb, var(--surface) 90%, transparent);
		color: var(--ink);
		box-shadow: 0 1px 2px rgb(0 0 0 / 0.05);
		backdrop-filter: blur(8px);
		view-transition-name: design-switcher;
		font-family: var(--font-body);
	}

	.design-switcher__thumb {
		position: absolute;
		top: 0.25rem;
		bottom: 0.25rem;
		left: 0.25rem;
		width: 3.25rem;
		border-radius: 999px;
		background: var(--accent);
		box-shadow: 0 1px 4px rgb(0 0 0 / 0.18);
		transition: transform 260ms cubic-bezier(0.22, 1, 0.36, 1);
	}

	.design-switcher__thumb--old {
		transform: translateX(3.25rem);
	}

	.design-switcher__option {
		position: relative;
		z-index: 1;
		box-sizing: border-box;
		width: 3.25rem;
		height: 2.25rem;
		padding: 0;
		border: 0;
		border-radius: 999px;
		background: transparent;
		color: var(--ink-muted);
		font: inherit;
		font-size: 0.65rem;
		font-weight: 600;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		cursor: pointer;
		transition: color 220ms ease;
	}

	.design-switcher__option.is-active {
		color: var(--on-accent);
	}

	.design-switcher__option:focus-visible {
		outline: 2px solid var(--accent);
		outline-offset: 2px;
	}
</style>
