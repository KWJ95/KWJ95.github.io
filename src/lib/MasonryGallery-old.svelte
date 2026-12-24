<script lang="ts">
	import { fade } from 'svelte/transition';
	import { asset } from '$app/paths';

	const galleryImages = [
		['DSCF0018', 'DSCF0022', 'DSCF0309'],
		['DSCF0094', 'DSCF0103', 'DSCF0108'],
		['DSCF0348', 'DSCF0024', 'DSCF0067'],
		['DSCF0483', 'DSCF0485', 'DSCF0503'],
		['DSCF0290', 'DSCF0033', 'DSCF0321']
	] as const;

	const colNum = galleryImages.length < 13 ? galleryImages.length : 12;

	function getRandomNumber() {
		return Math.floor(Math.random() * (1000 - 200) + 200);
	}

	function openImage(imgSrc: (typeof galleryImages)[number][number]): void {
		window.open(asset(`pictures/${imgSrc}.JPG`), '_blank')?.focus();
	}
</script>

<section class="grid grid-cols-2 md:grid-cols-{colNum} gap-2">
	{#each galleryImages as imageRows (imageRows[0])}
		<div class="grid gap-4">
			{#each imageRows as i (i)}
				<div>
					<button onclick={() => openImage(i)}>
						<img
							class="h-auto max-w-full rounded-lg shadow-md"
							src={asset(`pictures/small/${i}.jpg`)}
							alt=""
							in:fade|global={{ delay: getRandomNumber(), duration: getRandomNumber() }}
							loading="lazy"
						/>
					</button>
				</div>
			{/each}
		</div>
	{/each}
</section>
