<script>
	import ParticlesCanvas from "./ParticlesCanvas.svelte";
	import Main from "./Main.svelte";
	import Navbar from "./Navbar.svelte";
	import Projects from "./Projects.svelte";
	import About from "./About.svelte";
	import Contact from "./Contact.svelte";

	let { projects = [] } = $props();
</script>

<div class="design-old">
	<div id="wrapper">
		<ParticlesCanvas />
		<Main />
		<Navbar />
		<Projects {projects} />
		<About />
		<Contact />
	</div>
</div>
