<script>
	import projects from "#lib/data/projects.json";
	import ParticlesCanvas from "../components/ParticlesCanvas.svelte";
	import Main from "../components/Main.svelte";
	import Navbar from "../components/Navbar.svelte";
	import Projects from "../components/Projects.svelte";
	import About from "../components/About.svelte";
	import Contact from "../components/Contact.svelte";
</script>

<div id="wrapper">
	<ParticlesCanvas />
	<Main />
	<Navbar />
	<Projects {projects} />
	<About />
	<Contact />
</div>
