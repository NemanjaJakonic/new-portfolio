<script>
	let name = $state("");
	let email = $state("");
	let message = $state("");
	let status = $state("idle");
	let errorMessage = $state("");

	/** @param {SubmitEvent} e */
	async function handleSubmit(e) {
		e.preventDefault();
		const form = /** @type {HTMLFormElement} */ (e.currentTarget);

		if (!name.trim() || !email.trim() || !message.trim()) {
			status = "error";
			errorMessage = "Please fill in your name, email, and message before sending.";
			return;
		}

		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
			status = "error";
			errorMessage = "Please enter a valid email address.";
			return;
		}

		status = "submitting";
		errorMessage = "";

		try {
			const response = await fetch(
				"https://getform.io/f/05ae9c28-eee6-4b67-9286-8f692f84f229",
				{
					method: "POST",
					body: new FormData(form),
				}
			);

			if (!response.ok) {
				throw new Error("Something went wrong. Please try again.");
			}

			status = "success";
			name = "";
			email = "";
			message = "";
			form.reset();
		} catch (error) {
			status = "error";
			errorMessage =
				error instanceof Error
					? error.message
					: "Something went wrong. Please try again.";
		}
	}
</script>

<section
	id="contact"
	class="scroll-mt-24 -mx-6 border-y border-border bg-surface-subtle/70 px-6 pt-10 pb-12 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-8 lg:pt-14 lg:pb-16"
>
	<h2
		class="mb-8 text-sm font-medium tracking-[0.22em] uppercase text-accent"
	>
		Contact
	</h2>

	<div class="max-w-[60ch]">
		<p class="mb-8 text-base leading-relaxed text-ink-secondary">
			Have a project, role, or idea you'd like to talk about? Send a short
			message and I'll get back to you.
		</p>

		<form class="space-y-4" onsubmit={handleSubmit} novalidate>
			<div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
				<div>
					<label
						for="contact-name"
						class="mb-1 block text-xs font-medium tracking-[0.16em] uppercase text-ink-secondary"
					>
						Name
					</label>
					<input
						type="text"
						id="contact-name"
						name="name"
						autocomplete="name"
						required
						bind:value={name}
						class="portfolio-input"
						placeholder="Your name"
					/>
				</div>

				<div>
					<label
						for="contact-email"
						class="mb-1 block text-xs font-medium tracking-[0.16em] uppercase text-ink-secondary"
					>
						Email
					</label>
					<input
						type="email"
						id="contact-email"
						name="email"
						autocomplete="email"
						required
						bind:value={email}
						class="portfolio-input"
						placeholder="you@example.com"
					/>
				</div>
			</div>

			<div>
				<label
					for="contact-message"
					class="mb-1 block text-xs font-medium tracking-[0.16em] uppercase text-ink-secondary"
				>
					Message
				</label>
				<textarea
					id="contact-message"
					name="message"
					rows="4"
					required
					bind:value={message}
					class="portfolio-input resize-y"
					placeholder="Tell me about the project or role..."
				></textarea>
			</div>

			<div aria-live="polite">
				{#if status === "success"}
					<p
						class="border border-accent/40 bg-accent/10 px-3 py-2 text-sm leading-relaxed text-ink"
					>
						Thank you for reaching out. I'll get back to you soon.
					</p>
				{:else if status === "error"}
					<p class="text-sm text-ink" role="alert">{errorMessage}</p>
				{/if}
			</div>

			<div class="pt-1">
				<button
					type="submit"
					disabled={status === "submitting"}
					class="inline-flex min-h-11 items-center justify-center border border-accent bg-accent px-5 text-xs font-medium tracking-[0.18em] uppercase text-on-accent transition-colors duration-200 hover:bg-accent-strong hover:border-accent-strong cursor-pointer disabled:cursor-wait disabled:opacity-60"
				>
					{status === "submitting" ? "Sending..." : "Send message"}
				</button>
			</div>
		</form>
	</div>
</section>
