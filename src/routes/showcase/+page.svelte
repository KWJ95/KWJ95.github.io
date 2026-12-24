<script lang="ts">
	import Card from './Card.svelte';
	import Carousels from './Carousels.svelte';
	import MasonryGallery from './MasonryGallery.svelte';
	import { time, elapsed } from './stores.ts';
	import { Separator } from '#lib/components/ui/separator/index.js';
	import * as Table from '#lib/components/ui/table/index.js';

	const timeZones = ['GMT', 'Europe/London', 'Asia/Tokyo', 'Asia/Singapore'];
	const formatter = (tmz = 'GMT') =>
		new Intl.DateTimeFormat('en', {
			hour12: true,
			hour: 'numeric',
			minute: '2-digit',
			second: '2-digit',
			timeZone: tmz
		});
</script>

<svelte:head>
	<title>Showcase</title>
	<meta name="showcase page" content="Page owner's frontend design and photography gallery." />
</svelte:head>

<div class="container mx-auto mt-8">
	<div class="lg:w-[50%]">
		<Table.Root class="my-3 drop-shadow-md">
			<Table.Header>
				<Table.Row>
					<Table.Head>Current Time</Table.Head>
					<Table.Head>Country/Timezone</Table.Head>
				</Table.Row>
			</Table.Header>
			<Table.Body>
				{#each timeZones as timeZone (timeZone)}
					<Table.Row>
						<Table.Cell>{formatter(timeZone).format($time)}</Table.Cell>
						<Table.Cell>{timeZone}</Table.Cell>
					</Table.Row>
				{/each}
			</Table.Body>
		</Table.Root>
	</div>

	<p>
		This page has been open for
		{$elapsed}
		{$elapsed === 1 ? 'second' : 'seconds'}
	</p>
	<Separator class="my-5" />
	<h1 class="mb-5 text-4xl font-bold tracking-tight lg:text-5xl">Demo for masonry gallery</h1>
	<MasonryGallery />
	<Separator class="my-5" />
	<h1 class="mb-5 text-4xl font-bold tracking-tight lg:text-5xl">Demo for carousel</h1>
	<Carousels />
	<Separator class="my-5" />
	<Card />
</div>
