<script>
	import ScrambleText from "./ScrambleText.svelte";

	let { projects = [] } = $props();
	let hoveredId = $state(null);
</script>

<section id="projects">
	<h2>Projects:</h2>
	<div class="project-container">
		{#each projects as project (project.id)}
			<div class="projects">
				<h3>{project.title}</h3>
				<p>{project.technologiesText || project.technologies?.join(", ")}</p>
				<div
					class="project"
					role="presentation"
					onmouseenter={() => (hoveredId = project.id)}
					onmouseleave={() => (hoveredId = null)}
				>
					<div class="overlay"></div>

					{#if project.image}
						<img
							src={project.image}
							alt={project.title}
							style="position:absolute;left:0;top:0;width:100%;height:100%;border-radius:5px;object-fit:cover;"
						/>
					{/if}

					{#if !project.live}
						{#if project.demo}
							<a
								href={project.demo}
								target="_blank"
								class="btn btn-project"
								rel="noopener noreferrer"
							>
								Demo
							</a>
						{/if}
						{#if project.code}
							<a
								href={project.code}
								target="_blank"
								class="btn btn-project"
								rel="noopener noreferrer"
							>
								Code
							</a>
						{/if}
					{:else}
						<a
							href={project.live}
							target="_blank"
							class="btn btn-project"
							rel="noopener noreferrer"
						>
							Live
						</a>
					{/if}

					{#if hoveredId === project.id}
						<p style="opacity: 1">
							<ScrambleText
								text={project.description}
								speed={50}
								revealDuration={500}
							/>
						</p>
					{:else}
						<p style="opacity: 0" aria-hidden="true">{project.description}</p>
					{/if}
				</div>
			</div>
		{/each}
	</div>
</section>
