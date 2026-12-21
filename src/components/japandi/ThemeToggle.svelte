<script>
	import { themeState } from "#lib/stores/theme.svelte.js";
</script>

<div class="fixed top-4 right-4 z-50 lg:top-6 lg:right-6">
	<button
		type="button"
		onclick={() => themeState.toggle()}
		aria-label={themeState.current === "dark"
			? "Switch to light mode"
			: "Switch to dark mode"}
		aria-pressed={themeState.current === "dark"}
		class="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface/90 text-ink shadow-sm backdrop-blur-sm transition-colors duration-200 hover:border-border-strong hover:bg-surface-subtle cursor-pointer"
	>
		{#if themeState.current === "dark"}
			<svg
				class="h-[18px] w-[18px]"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="1.8"
				stroke-linecap="round"
				stroke-linejoin="round"
				aria-hidden="true"
			>
				<circle cx="12" cy="12" r="4" />
				<path d="M12 2v2" />
				<path d="M12 20v2" />
				<path d="m4.93 4.93 1.41 1.41" />
				<path d="m17.66 17.66 1.41 1.41" />
				<path d="M2 12h2" />
				<path d="M20 12h2" />
				<path d="m6.34 17.66-1.41 1.41" />
				<path d="m19.07 4.93-1.41 1.41" />
			</svg>
		{:else}
			<svg
				class="h-[18px] w-[18px]"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="1.8"
				stroke-linecap="round"
				stroke-linejoin="round"
				aria-hidden="true"
			>
				<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
			</svg>
		{/if}
	</button>
</div>
