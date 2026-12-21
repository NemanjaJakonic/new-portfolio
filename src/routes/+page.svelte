<script>
	import { onMount } from "svelte";
	import projects from "#lib/data/projects.json";
	import experiences from "#lib/data/experiences.json";
	import { designState } from "#lib/stores/design.svelte.js";
	import { themeState } from "#lib/stores/theme.svelte.js";
	import DesignSwitcher from "../components/DesignSwitcher.svelte";
	import ThemeToggle from "../components/japandi/ThemeToggle.svelte";
	import JapandiPortfolio from "../components/JapandiPortfolio.svelte";
	import OldPortfolio from "../components/OldPortfolio.svelte";

	onMount(() => {
		designState.sync();
		themeState.sync();
	});
</script>

<div class="top-controls">
	<DesignSwitcher />
	<ThemeToggle />
</div>

<JapandiPortfolio {projects} {experiences} />
<OldPortfolio {projects} />
