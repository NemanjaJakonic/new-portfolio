<script>
	import { onMount, untrack } from "svelte";

	let {
		text = "",
		speed = 50,
		revealDuration = 1000,
		revealDelay = 0,
		charset = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*",
	} = $props();

	let displayText = $state(untrack(() => text));

	onMount(() => {
		const target = text;
		const tickDelay = Math.max(Number(speed) || 50, 10);
		const duration = Math.max(Number(revealDuration) || 1000, 1);
		const delay = Math.max(Number(revealDelay) || 0, 0);
		const symbols = charset;

		if (
			typeof window === "undefined" ||
			window.matchMedia("(prefers-reduced-motion: reduce)").matches
		) {
			displayText = target;
			return;
		}

		let interval;
		const timeout = setTimeout(() => {
			const startedAt = performance.now();
			interval = setInterval(() => {
				const elapsed = performance.now() - startedAt;
				const progress = Math.min(elapsed / duration, 1);
				const revealed = Math.floor(progress * target.length);
				let next = "";

				for (let i = 0; i < target.length; i++) {
					if (i < revealed || target[i] === " ") {
						next += target[i];
					} else {
						next += symbols[Math.floor(Math.random() * symbols.length)];
					}
				}

				displayText = progress >= 1 ? target : next;

				if (progress >= 1) {
					clearInterval(interval);
				}
			}, tickDelay);
		}, delay);

		return () => {
			clearTimeout(timeout);
			if (interval) clearInterval(interval);
		};
	});
</script>

<span>{displayText}</span>
