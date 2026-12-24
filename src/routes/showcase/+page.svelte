<script lang="ts">
	import Card from './Card.svelte';
	import Carousels from './Carousels.svelte';
	import MasonryGallery from './MasonryGallery.svelte';
	import { time, elapsed } from './stores';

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
	<div class="table-wrap lg:w-[50%]">
		<table class="table my-3 drop-shadow-md">
			<thead class="bg-slate-300 dark:bg-slate-800">
				<tr>
					<th>Current Time</th>
					<th>Country/Timezone</th>
				</tr>
			</thead>
			<tbody class="[&>tr]:hover:preset-tonal-surface">
				{#each timeZones as timeZone (timeZone)}
					<tr>
						<td>{formatter(timeZone).format($time)}</td>
						<td>{timeZone}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>

	<p>
		This page has been open for
		{$elapsed}
		{$elapsed === 1 ? 'second' : 'seconds'}
	</p>
	<hr class="hr my-5" />
	<h1 class="h1 mb-5">Demo for masonry gallery</h1>
	<MasonryGallery />
	<hr class="hr my-5" />
	<h1 class="h1 mb-5">Demo for carousel</h1>
	<Carousels />
	<hr class="hr my-5" />
	<Card />
</div>
