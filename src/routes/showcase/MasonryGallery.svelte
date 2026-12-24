<script lang="ts">
	import { fade } from 'svelte/transition';
	import type { EnhanceStructureType } from '#lib/interface.ts';

	const enhancedPictures: Array<EnhanceStructureType> = Object.values(
		import.meta.glob('/src/images/*.{jpg,webp}', {
			eager: true,
			query: {
				enhanced: true
			}
		})
	);

	const pictureList: Array<EnhanceStructureType[]> = enhancedPictures.reduce(
		(acc: Array<EnhanceStructureType[]>, _, i, arr) => {
			if (i % 3 === 0) {
				acc.push(arr.slice(i, i + 3));
			}
			return acc;
		},
		[]
	);

	function getRandomNumber() {
		return Math.floor(Math.random() * (1000 - 200) + 200);
	}
</script>

<section class="grid grid-cols-2 md:grid-cols-4 gap-2">
	{#each pictureList as rows (rows[0]?.default.img.src)}
		<div class="grid gap-4">
			{#each rows as i (i.default.img.src)}
				<div>
					<enhanced:img
						class="h-auto max-w-full rounded-lg shadow-md"
						src={i.default}
						sizes="min(720px, 100vw)"
						alt=""
						in:fade|global={{ delay: getRandomNumber(), duration: getRandomNumber() }}
						loading="lazy"
					/>
				</div>
			{/each}
		</div>
	{/each}
</section>
