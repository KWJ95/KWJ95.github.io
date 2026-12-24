<script lang="ts">
	import { asset } from '$app/paths';
	import ArrowLeft from '@lucide/svelte/icons/arrow-left';
	import ArrowRight from '@lucide/svelte/icons/arrow-right';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Card from '#lib/components/ui/card/index.js';

	let elemCarousel: HTMLDivElement | undefined = $state();

	function bindCarousel(node: HTMLDivElement) {
		elemCarousel = node;
		return () => {
			elemCarousel = undefined;
		};
	}

	const galleryIds = [
		'DSCF0121',
		'DSCF0126',
		'DSCF0127',
		'DSCF0128',
		'DSCF0130',
		'DSCF0132',
		'DSCF0134'
	] as const;

	const colNum = galleryIds.length < 13 ? galleryIds.length : 12;

	function carouselLeft(): void {
		if (!elemCarousel) return;
		const x =
			elemCarousel.scrollLeft === 0
				? elemCarousel.clientWidth * elemCarousel.childElementCount // loop
				: elemCarousel.scrollLeft - elemCarousel.clientWidth; // step left
		elemCarousel.scroll(x, 0);
	}

	function carouselRight(): void {
		if (!elemCarousel) return;
		const x =
			elemCarousel.scrollLeft === elemCarousel.scrollWidth - elemCarousel.clientWidth
				? 0 // loop
				: elemCarousel.scrollLeft + elemCarousel.clientWidth; // step right
		elemCarousel.scroll(x, 0);
	}

	function carouselThumbnail(index: number) {
		if (!elemCarousel) return;
		elemCarousel.scroll(elemCarousel.clientWidth * index, 0);
	}
</script>

<Card.Root class="grid grid-cols-[auto_1fr_auto] items-center gap-4 p-4 shadow-lg">
	<Button
		type="button"
		variant="outline"
		size="icon"
		onclick={carouselLeft}
		aria-label="left button"
	>
		<ArrowLeft />
	</Button>
	<div {@attach bindCarousel} class="flex snap-x snap-mandatory overflow-x-auto scroll-smooth">
		{#each galleryIds as gId (gId)}
			<img
				class="w-[1024px] snap-center rounded-lg"
				src={asset(`pictures/small/${gId}.jpg`)}
				alt={gId}
				loading="lazy"
				height="768"
				width="1024"
			/>
		{/each}
	</div>
	<Button
		type="button"
		variant="outline"
		size="icon"
		onclick={carouselRight}
		aria-label="right button"
	>
		<ArrowRight />
	</Button>
</Card.Root>

<Card.Root class="my-3 p-4 shadow-lg">
	<div
		class="grid gap-4"
		style:grid-template-columns={`repeat(${colNum}, minmax(0, 1fr))`}
	>
		{#each galleryIds as gId, i (gId)}
			<button type="button" onclick={() => carouselThumbnail(i)}>
				<img
					class="rounded-lg"
					src={asset(`pictures/small/${gId}.jpg`)}
					alt={gId}
					loading="lazy"
					height="256"
					width="256"
				/>
			</button>
		{/each}
	</div>
</Card.Root>
