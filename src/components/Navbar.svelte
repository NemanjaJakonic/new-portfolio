<script>
	/**
	 * Smoothly scroll to an element matching the given selector.
	 * @param {string} selector
	 */
	function scrollTo(selector) {
		document
			.querySelector(`.design-old ${selector}`)
			?.scrollIntoView({ behavior: "smooth" });
	}
</script>

<section id="navigation">
	<nav>
		<button class="btn" onclick={() => scrollTo("#projects")}>Projects</button>
		<button class="btn" onclick={() => scrollTo("#about")}>About</button>
		<button class="btn" onclick={() => scrollTo("#contact")}>Contact</button>
	</nav>
</section>
