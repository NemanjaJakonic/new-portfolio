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
		position: fixed;
		left: 1.25rem;
		bottom: 1.25rem;
		z-index: 70;
		display: flex;
		align-items: center;
		gap: 0.25rem;
		padding: 0.25rem;
		border-radius: 999px;
		border: 1px solid rgba(255, 255, 255, 0.18);
		background: rgba(18, 20, 26, 0.78);
		box-shadow:
			0 18px 45px rgba(0, 0, 0, 0.35),
			inset 0 1px 0 rgba(255, 255, 255, 0.08);
		backdrop-filter: blur(16px);
		view-transition-name: design-switcher;
		font-family: "Zen Kaku Gothic New", system-ui, -apple-system, sans-serif;
	}

	.design-switcher__thumb {
		position: absolute;
		top: 0.25rem;
		bottom: 0.25rem;
		left: 0.25rem;
		width: 4.25rem;
		border-radius: 999px;
		background: linear-gradient(135deg, #4f46a8, #8b5cf6 55%, #f472b6);
		box-shadow: 0 6px 18px rgba(79, 70, 168, 0.5);
		transition: transform 360ms cubic-bezier(0.22, 1, 0.36, 1);
	}

	.design-switcher__thumb--old {
		transform: translateX(4.25rem);
		background: linear-gradient(135deg, #3d6d9e, #f55e5a);
		box-shadow: 0 6px 18px rgba(245, 94, 90, 0.42);
	}

	.design-switcher__option {
		position: relative;
		z-index: 1;
		width: 4.25rem;
		height: 2.25rem;
		border: 0;
		border-radius: 999px;
		background: transparent;
		color: rgba(255, 255, 255, 0.62);
		font: inherit;
		font-size: 0.7rem;
		font-weight: 700;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		cursor: pointer;
		transition: color 220ms ease;
	}

	.design-switcher__option.is-active {
		color: #fff;
	}

	.design-switcher__option:focus-visible {
		outline: 2px solid #fff;
		outline-offset: 2px;
	}

	@media (min-width: 1024px) {
		.design-switcher {
			bottom: 5.25rem;
		}
	}
</style>
