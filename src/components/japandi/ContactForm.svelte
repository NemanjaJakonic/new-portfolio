<script>
	import { slide } from "svelte/transition";
	import { quintOut } from "svelte/easing";

	let { isOpen = $bindable(false), id = "contact-form-panel", onclose = () => {} } = $props();

	let name = $state("");
	let email = $state("");
	let message = $state("");
	let status = $state("idle");
	let errorMessage = $state("");

	function handleClose() {
		status = "idle";
		errorMessage = "";
		isOpen = false;
		onclose();
	}

	/** @param {KeyboardEvent} e */
	function handleKeydown(e) {
		if (e.key === "Escape") {
			handleClose();
		}
	}

	/** @param {SubmitEvent} e */
	function handleSubmit(e) {
		e.preventDefault();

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

		errorMessage = "";
		status = "not-configured";
	}
</script>

{#if isOpen}
	<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
	<div
		{id}
		role="region"
		aria-label="Contact form"
		onkeydown={handleKeydown}
		transition:slide={{ duration: 280, easing: quintOut }}
		class="mt-4 w-full max-w-md overflow-hidden border border-border bg-surface-subtle/60 p-4"
	>
		<form class="space-y-3" onsubmit={handleSubmit} novalidate>
			<div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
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
					rows="2"
					required
					bind:value={message}
					class="portfolio-input resize-y"
					placeholder="Tell me about the project or role..."
				></textarea>
			</div>

			<div aria-live="polite">
				{#if status === "error"}
					<p class="text-sm text-ink" role="alert">
						{errorMessage}
					</p>
				{:else if status === "not-configured"}
					<p
						class="border border-accent/40 bg-accent/10 px-3 py-2 text-sm leading-relaxed text-ink"
					>
						Direct email sending isn't connected yet, so your message wasn't
						sent. Please reach out on
						<a
							href="https://www.linkedin.com/in/nemanja-jakoni%C4%87-521a341a1/"
							target="_blank"
							rel="noopener noreferrer"
							class="font-medium text-accent underline decoration-accent/40 hover:decoration-accent"
						>
							LinkedIn
						</a>
						or
						<a
							href="https://github.com/NemanjaJakonic"
							target="_blank"
							rel="noopener noreferrer"
							class="font-medium text-accent underline decoration-accent/40 hover:decoration-accent"
						>
							GitHub
						</a>
						in the meantime.
					</p>
				{/if}
			</div>

			<div class="flex flex-wrap items-center gap-3 pt-1">
				<button
					type="submit"
					class="inline-flex min-h-11 items-center justify-center border border-accent bg-accent px-5 text-xs font-medium tracking-[0.18em] uppercase text-on-accent transition-colors duration-200 hover:bg-accent-strong hover:border-accent-strong cursor-pointer"
				>
					Send message
				</button>
				<button
					type="button"
					onclick={handleClose}
					class="inline-flex min-h-11 items-center justify-center px-3 text-xs font-medium tracking-[0.16em] uppercase text-ink-secondary transition-colors duration-200 hover:text-ink cursor-pointer"
				>
					Cancel
				</button>
			</div>
		</form>
	</div>
{/if}
