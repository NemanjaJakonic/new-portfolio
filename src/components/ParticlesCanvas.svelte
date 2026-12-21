<script>
	import { onMount } from "svelte";

	onMount(() => {
		const canvas = /** @type {HTMLCanvasElement | null} */ (
			document.getElementById("tsparticles")
		);
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;

		let width = 0;
		let height = 0;
		let animationFrame = 0;
		let particles = [];

		function createParticle() {
			const angle = Math.random() * Math.PI * 2;
			const speed = 1.5;
			return {
				x: Math.random() * width,
				y: Math.random() * height,
				vx: Math.cos(angle) * speed,
				vy: Math.sin(angle) * speed,
				size: 1 + Math.random() * 4,
			};
		}

		function resize() {
			width = window.innerWidth;
			height = window.innerHeight;
			canvas.width = width;
			canvas.height = height;
			particles = Array.from({ length: 80 }, createParticle);
		}

		function draw() {
			ctx.clearRect(0, 0, width, height);
			ctx.fillStyle = "#1a1a1a";
			ctx.fillRect(0, 0, width, height);

			for (const particle of particles) {
				particle.x += particle.vx;
				particle.y += particle.vy;

				if (particle.x < 0 || particle.x > width) particle.vx *= -1;
				if (particle.y < 0 || particle.y > height) particle.vy *= -1;
				particle.x = Math.max(0, Math.min(width, particle.x));
				particle.y = Math.max(0, Math.min(height, particle.y));
			}

			for (let i = 0; i < particles.length; i++) {
				const a = particles[i];
				for (let j = i + 1; j < particles.length; j++) {
					const b = particles[j];
					const dx = a.x - b.x;
					const dy = a.y - b.y;
					const distance = Math.hypot(dx, dy);
					if (distance < 150) {
						ctx.strokeStyle = `rgba(255, 255, 255, ${0.5 * (1 - distance / 150)})`;
						ctx.lineWidth = 1;
						ctx.beginPath();
						ctx.moveTo(a.x, a.y);
						ctx.lineTo(b.x, b.y);
						ctx.stroke();
					}
				}
			}

			ctx.fillStyle = "rgba(255, 255, 255, 0.5)";
			for (const particle of particles) {
				ctx.fillRect(
					particle.x - particle.size / 2,
					particle.y - particle.size / 2,
					particle.size,
					particle.size
				);
			}

			animationFrame = requestAnimationFrame(draw);
		}

		resize();
		window.addEventListener("resize", resize);
		draw();

		return () => {
			cancelAnimationFrame(animationFrame);
			window.removeEventListener("resize", resize);
		};
	});
</script>

<canvas id="tsparticles" aria-hidden="true"></canvas>
