<script>
	import { onMount } from "svelte";
	import { goto } from "$app/navigation";
	import ContactSection from "./japandi/ContactSection.svelte";

	let { projects = [], experiences = [] } = $props();

	let activeSection = $state("about");

	const sections = [
		{ id: "about", label: "About" },
		{ id: "experience", label: "Experience" },
		{ id: "projects", label: "Projects" },
		{ id: "contact", label: "Contact" },
	];


	/**
	 * Safely extract a 4-digit year without local timezone shifts.
	 * @param {string} dateStr
	 */
	function formatYear(dateStr) {
		const match = /^(\d{4})/.exec(dateStr ?? "");
		return match ? match[1] : "";
	}

	/**
	 * Format an ISO date as a short month + year label.
	 * @param {string} dateStr
	 */
	function formatProjectDate(dateStr) {
		const match = /^(\d{4})-(\d{2})/.exec(dateStr ?? "");
		if (!match) return dateStr ?? "";
		return new Intl.DateTimeFormat("en-US", {
			month: "short",
			year: "numeric",
			timeZone: "UTC",
		}).format(new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, 1)));
	}

	/**
	 * Svelte 5 attachment to gently reveal below-the-fold entries once.
	 * Leaves content visible immediately when reduced motion is preferred.
	 * @param {HTMLElement} node
	 */
	function reveal(node) {
		if (
			typeof window === "undefined" ||
			window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
			!("IntersectionObserver" in window)
		) {
			node.classList.add("is-visible");
			return;
		}

		node.classList.add("reveal");

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						node.classList.add("is-visible");
						observer.unobserve(node);
					}
				}
			},
			{ threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
		);

		observer.observe(node);

		return () => observer.disconnect();
	}

	onMount(() => {
		const elements = sections
			.map((s) => document.querySelector(`.design-japandi #${s.id}`))
			.filter((el) => el !== null);

		if (elements.length === 0) return;

		let frame = 0;

		const updateActiveSection = () => {
			frame = 0;
			const doc = document.documentElement;
			const atBottom =
				window.scrollY + window.innerHeight >= doc.scrollHeight - 2;

			if (atBottom) {
				activeSection = elements[elements.length - 1].id;
				return;
			}

			const probe = window.scrollY + window.innerHeight * 0.35;
			let current = elements[0].id;

			for (const el of elements) {
				if (el.getBoundingClientRect().top + window.scrollY <= probe) {
					current = el.id;
				} else {
					break;
				}
			}

			activeSection = current;
		};

		const onScroll = () => {
			if (!frame) frame = requestAnimationFrame(updateActiveSection);
		};

		updateActiveSection();
		window.addEventListener("scroll", onScroll, { passive: true });
		window.addEventListener("resize", onScroll);

		return () => {
			if (frame) cancelAnimationFrame(frame);
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("resize", onScroll);
		};
	});

	function scrollToTop(event) {
		event.preventDefault();
		const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		window.scrollTo({ top: 0, left: 0, behavior: reduce ? "auto" : "smooth" });
		if (window.location.hash) {
			goto(window.location.pathname + window.location.search, {
				replace: true,
				shallow: true,
				reset: false,
			}).catch(() => {});
		}
	}


	const currentYear = new Date().getFullYear();
</script>

<svelte:head>
	<title>Nemanja Jakonić | Full Stack Developer</title>
	<meta
		name="description"
		content="Full-Stack Developer specializing in PHP, Laravel, MySQL, and JavaScript. Experience at NetComp Technologies and selected web engineering projects."
	/>
	<meta property="og:title" content="Nemanja Jakonić | Full Stack Developer" />
	<meta
		property="og:description"
		content="Reliable full-stack web applications with PHP, Laravel, and MySQL: from APIs and databases to clean interfaces."
	/>
	<meta property="og:type" content="website" />
</svelte:head>

<div id="top" class="design-japandi min-h-svh">
	<a
		href="#main"
		class="fixed top-4 left-4 z-[60] -translate-y-24 rounded-sm bg-accent px-4 py-2.5 text-sm font-medium text-on-accent shadow-md transition-transform duration-150 focus:top-20 focus:translate-y-0"
	>
		Skip to content
	</a>

	<div class="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
		<div class="flex flex-col lg:grid lg:grid-cols-[44fr_56fr] lg:gap-x-16">
			<!-- Left sticky header -->
			<header
				class="flex w-full flex-col pt-24 pb-2 pr-14 lg:sticky lg:top-0 lg:h-svh lg:justify-between lg:overflow-y-auto lg:py-16 lg:pr-0"
			>
				<div>
					<h1
						class="mb-3 text-4xl font-bold tracking-tight text-ink sm:text-5xl"
					>
						Nemanja Jakonić
					</h1>
					<p
						class="mb-5 font-display text-xl tracking-wide text-ink-secondary sm:text-2xl"
					>
						Full Stack Developer
					</p>
					<p
						class="mb-0 max-w-[38ch] text-base leading-relaxed text-ink-secondary lg:mb-8"
					>
						I build reliable full-stack web applications with PHP, Laravel, and
						MySQL: from APIs and databases to clean interfaces.
					</p>

					<nav aria-label="Section navigation" class="hidden lg:block">
						<ul class="space-y-1">
							{#each sections as section (section.id)}
								<li>
									<a
										href="#{section.id}"
										class="nav-link"
										onclick={() => (activeSection = section.id)}
										aria-current={activeSection === section.id
											? "location"
											: undefined}
									>
										{section.label}
									</a>
								</li>
							{/each}
						</ul>
					</nav>
				</div>

			</header>

			<!-- Right scrollable content -->
			<main id="main" class="w-full pb-4 lg:pt-24">
				<!-- About -->
				<section
					id="about"
					class="portfolio-section portfolio-section--first"
				>
					<div class="portfolio-section-heading">
						<h2>About</h2>
					</div>
					<div
						class="max-w-[65ch] space-y-5 text-base leading-relaxed text-ink-secondary"
					>
						<p>
							I'm a Full-Stack Developer focused on PHP, MySQL, and Laravel,
							backed by a strong foundation in HTML, CSS, and JavaScript. I
							design RESTful APIs, model relational databases, and tune backend
							code so web applications stay maintainable under real workloads.
						</p>
						<p>
							Outside of work, I spend time with strategy-driven games and
							immersive worlds, and the same habit of breaking down complex systems
							and adapting on the fly carries directly into how I debug and
							build software. I also keep up with engineering blogs and try out
							new frameworks when a problem calls for it.
						</p>
						<p>
							Currently, I'm a Full-Stack Developer at
							<a
								href="https://www.netcomp.ca/"
								target="_blank"
								rel="noopener noreferrer"
								class="font-medium text-accent underline decoration-accent/40 transition-colors duration-200 hover:text-accent-strong hover:decoration-accent-strong"
							>
								NetComp Technologies
							</a>
							.
						</p>
					</div>
				</section>

				<!-- Experience -->
				<section id="experience" class="portfolio-section">
					<div class="portfolio-section-heading">
						<h2>Experience</h2>
						{#if experiences.length > 0}
							<span class="portfolio-section-meta">
								{experiences.length}
								{experiences.length === 1 ? "role" : "roles"}
							</span>
						{/if}
					</div>

					{#if experiences.length === 0}
						<p class="text-sm text-ink-muted">No experience entries yet.</p>
					{:else}
						<ol class="space-y-12">
							{#each experiences as experience (experience.id)}
								<li {@attach reveal} class="group">
									<div
										class="mb-2 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
									>
										<h3 class="font-display text-xl font-bold text-ink">
											{experience.title}
											{#if experience.company}
												<span
													class="mx-1.5 hidden font-normal text-ink-muted sm:inline"
													aria-hidden="true"
												>
													·
												</span>
												<span
													class="block font-normal text-ink-secondary sm:inline"
												>
													{experience.company}
												</span>
											{/if}
										</h3>
										{#if experience.startDate}
											<span
												class="shrink-0 text-sm tracking-wide text-ink-muted tabular-nums"
											>
												{formatYear(experience.startDate)} –
												{experience.endDate
													? formatYear(experience.endDate)
													: "Present"}
											</span>
										{/if}
									</div>

									{#if experience.description}
										<p
											class="mb-4 max-w-[65ch] text-base leading-relaxed text-ink-secondary"
										>
											{experience.description}
										</p>
									{/if}

									{#if experience.technologies.length > 0}
										<ul
											class="flex flex-wrap gap-2"
											aria-label="Technologies used"
										>
											{#each experience.technologies as tech (`${experience.id}-${tech}`)}
												<li
													class="border border-accent/35 bg-accent/5 px-2.5 py-1 text-xs font-medium tracking-wide text-accent"
												>
													{tech}
												</li>
											{/each}
										</ul>
									{/if}
								</li>
							{/each}
						</ol>
					{/if}
				</section>

				<!-- Projects -->
				<section id="projects" class="portfolio-section group/projects">
					<div class="portfolio-section-heading">
						<h2>Projects</h2>
						{#if projects.length > 0}
							<span class="portfolio-section-meta">
								{projects.length}
								{projects.length === 1 ? "project" : "projects"}
							</span>
						{/if}
					</div>

					{#if projects.length === 0}
						<p class="text-sm text-ink-muted">No projects yet.</p>
					{:else}
						<ol class="space-y-10">
							{#each projects as project (project.id)}
								<li
									{@attach reveal}
									class="group/project -mx-4 rounded-sm border border-transparent px-4 py-5 transition-[opacity,background-color,border-color] duration-300 lg:group-hover/projects:opacity-60 lg:hover:!opacity-100 lg:hover:border-border lg:hover:bg-surface-subtle/50"
								>
									<div class="flex flex-col gap-5 sm:flex-row sm:items-start">
										{#if project.image}
											<div
												class="w-full shrink-0 overflow-hidden rounded-sm border border-border bg-surface-subtle sm:w-44"
											>
												<img
													src={project.image}
													alt="{project.title} preview"
													width="640"
													height="360"
													loading="lazy"
													decoding="async"
													class="aspect-video w-full object-cover transition-transform duration-500 ease-out lg:group-hover/project:scale-[1.03]"
												/>
											</div>
										{/if}

										<div class="min-w-0 flex-1">
											<div
												class="mb-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1"
											>
												<h3
													class="font-display text-xl font-bold text-ink transition-colors duration-200 lg:group-hover/project:text-accent"
												>
													{project.title}
												</h3>
												{#if project.date}
													<time
														datetime={project.date}
														class="shrink-0 text-xs tracking-[0.12em] uppercase text-ink-muted tabular-nums"
													>
														{formatProjectDate(project.date)}
													</time>
												{/if}
											</div>

											{#if project.description}
												<p
													class="mb-4 max-w-[60ch] text-base leading-relaxed text-ink-secondary"
												>
													{project.description}
												</p>
											{/if}

											{#if project.technologies.length > 0}
												<ul
													class="mb-4 flex flex-wrap gap-2"
													aria-label="Technologies used"
												>
													{#each project.technologies as tech (`${project.id}-${tech}`)}
														<li
															class="border border-accent/35 bg-accent/5 px-2.5 py-1 text-xs font-medium tracking-wide text-accent"
														>
															{tech}
														</li>
													{/each}
												</ul>
											{/if}

											{#if project.code || project.demo}
												<div class="flex flex-wrap items-center gap-5">
													{#if project.code}
														<a
															href={project.code}
															target="_blank"
															rel="noopener noreferrer"
															class="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-ink-secondary underline decoration-border-strong transition-colors duration-200 hover:text-accent hover:decoration-accent"
														>
															<svg
																class="h-4 w-4"
																viewBox="0 0 24 24"
																fill="currentColor"
																aria-hidden="true"
															>
																<path
																	d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
																/>
															</svg>
															Code
														</a>
													{/if}
													{#if project.demo}
														<a
															href={project.demo}
															target="_blank"
															rel="noopener noreferrer"
															class="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-ink-secondary underline decoration-border-strong transition-colors duration-200 hover:text-accent hover:decoration-accent"
														>
															<svg
																class="h-4 w-4"
																viewBox="0 0 24 24"
																fill="none"
																stroke="currentColor"
																stroke-width="2"
																stroke-linecap="round"
																stroke-linejoin="round"
																aria-hidden="true"
															>
																<path d="M15 3h6v6" />
																<path d="M10 14 21 3" />
																<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
															</svg>
															Live
														</a>
													{/if}
												</div>
											{/if}
										</div>
									</div>
								</li>
							{/each}
						</ol>
					{/if}
				</section>

				<ContactSection />

			</main>

			<!-- Sticky footer -->
			<footer
				class="sticky bottom-0 z-20 -mx-6 mt-8 border-t border-border bg-surface/95 px-3 pt-2 pb-2 text-[13px] text-ink-muted backdrop-blur-md sm:-mx-8 sm:px-6 sm:pt-4 sm:pb-4 sm:text-sm lg:col-span-2 lg:mx-0 lg:px-0"
			>
				<div class="japandi-footer-inner">
					<p class="japandi-footer-copy whitespace-nowrap">© {currentYear} Nemanja Jakonić</p>
					<nav
						aria-label="Footer links"
						class="japandi-footer-links flex flex-wrap items-center gap-x-2.5 gap-y-1 sm:gap-x-5"
					>
						<a
							href="https://github.com/NemanjaJakonic"
							target="_blank"
							rel="noopener noreferrer"
							class="inline-flex min-h-7 items-center gap-1 whitespace-nowrap text-ink-secondary transition-colors duration-200 hover:text-accent sm:min-h-10 sm:gap-2"
						>
							<svg
								class="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4"
								viewBox="0 0 24 24"
								fill="currentColor"
								aria-hidden="true"
							>
								<path
									d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
								/>
							</svg>
							GitHub
						</a>
						<a
							href="https://gitlab.com/NemanjaJakonic"
							target="_blank"
							rel="noopener noreferrer"
							class="inline-flex min-h-7 items-center gap-1 whitespace-nowrap text-ink-secondary transition-colors duration-200 hover:text-accent sm:min-h-10 sm:gap-2"
						>
							<svg
								class="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4"
								viewBox="0 0 24 24"
								fill="currentColor"
								aria-hidden="true"
							>
								<path
									d="m23.6004 9.5927-.0337-.0862L20.3.9814a.851.851 0 0 0-.3362-.405.8748.8748 0 0 0-.9997.0539.8748.8748 0 0 0-.29.4399l-2.2055 6.748H7.5375l-2.2057-6.748a.8573.8573 0 0 0-.29-.4412.8748.8748 0 0 0-.9997-.0537.8585.8585 0 0 0-.3362.4049L.4332 9.5015l-.0325.0862a6.0657 6.0657 0 0 0 2.0119 7.0105l.0113.0087.03.0213 4.976 3.7264 2.462 1.8633 1.4995 1.1321a1.0085 1.0085 0 0 0 1.2197 0l1.4995-1.1321 2.4619-1.8633 5.006-3.7489.0125-.01a6.0682 6.0682 0 0 0 2.0094-7.003z"
								/>
							</svg>
							GitLab
						</a>
						<a
							href="https://www.linkedin.com/in/nemanja-jakoni%C4%87-521a341a1/"
							target="_blank"
							rel="noopener noreferrer"
							class="inline-flex min-h-7 items-center gap-1 whitespace-nowrap text-ink-secondary transition-colors duration-200 hover:text-accent sm:min-h-10 sm:gap-2"
						>
							<svg
								class="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4"
								viewBox="0 0 24 24"
								fill="currentColor"
								aria-hidden="true"
							>
								<path
									d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065Zm1.782 13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z"
								/>
							</svg>
							LinkedIn
						</a>
						<a
							href="/Nemanja_Jakonic_resume.pdf"
							download
							class="inline-flex min-h-7 items-center gap-1 whitespace-nowrap text-ink-secondary transition-colors duration-200 hover:text-accent sm:min-h-10 sm:gap-2"
						>
							<svg
								class="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="1.8"
								stroke-linecap="round"
								stroke-linejoin="round"
								aria-hidden="true"
							>
								<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
								<path d="M14 2v6h6" />
								<path d="M8 13h8" />
								<path d="M8 17h5" />
							</svg>
							Resume
						</a>
					</nav>
					<a
						href="#top"
						onclick={scrollToTop}
						class="japandi-footer-top inline-flex min-h-7 items-center justify-end gap-1 whitespace-nowrap text-ink-secondary transition-colors duration-200 hover:text-accent sm:min-h-10 sm:gap-2"
					>
						<svg
							class="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="1.8"
							stroke-linecap="round"
							stroke-linejoin="round"
							aria-hidden="true"
						>
							<path d="M12 19V5" />
							<path d="m5 12 7-7 7 7" />
						</svg>
						Back to top
					</a>
				</div>
			</footer>
		</div>
	</div>
</div>

<style>
	.japandi-footer-inner {
		display: grid;
		grid-template-columns: 1fr auto;
		grid-template-areas:
			"copy top"
			"links links";
		align-items: center;
		gap: 0.25rem 0.75rem;
	}

	.japandi-footer-copy {
		grid-area: copy;
	}

	.japandi-footer-links {
		grid-area: links;
		justify-content: center;
	}

	.japandi-footer-top {
		grid-area: top;
		justify-self: end;
	}

	@media (min-width: 640px) {
		.japandi-footer-inner {
			display: flex;
			align-items: center;
			justify-content: space-between;
			gap: 1rem;
		}

		.japandi-footer-links {
			justify-content: flex-end;
		}
	}
</style>
