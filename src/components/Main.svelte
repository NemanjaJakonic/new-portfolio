<script>
	import ScrambleText from "./ScrambleText.svelte";
</script>

<section id="main">
	<div class="intro">
		<h1>Hello World</h1>
		<h2>
			<ScrambleText
				text="My name is Nemanja Jakonić"
				speed={40}
				revealDuration={1000}
				revealDelay={0}
			/>
		</h2>
		<h3>
			<ScrambleText
				text="I'm a self-taught frontend developer, striving to become fullstack developer."
				speed={50}
				revealDuration={1000}
				revealDelay={500}
			/>
		</h3>
	</div>
	<div class="logo">
		<img
			src="/logo.gif"
			alt="logo"
			title="Shoutout to my wife who made this photo ;)"
		/>
	</div>
</section>
