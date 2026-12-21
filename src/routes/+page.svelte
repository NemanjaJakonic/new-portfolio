<script>
	import { onMount } from "svelte";
	import projects from "#lib/data/projects.json";
	import experiences from "#lib/data/experiences.json";
	import { designState } from "#lib/stores/design.svelte.js";
	import DesignSwitcher from "../components/DesignSwitcher.svelte";
	import JapandiPortfolio from "../components/JapandiPortfolio.svelte";
	import OldPortfolio from "../components/OldPortfolio.svelte";

	onMount(() => {
		designState.sync();
	});
</script>

<JapandiPortfolio {projects} {experiences} />
<OldPortfolio {projects} />
<DesignSwitcher />
