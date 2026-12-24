<script lang="ts">
	import { fade } from 'svelte/transition';
	import { asset } from '$app/paths';
	import Bike from '@lucide/svelte/icons/bike';
	import Camera from '@lucide/svelte/icons/camera';
	import FileVideo from '@lucide/svelte/icons/file-video';
	import Gamepad from '@lucide/svelte/icons/gamepad';
	import Guitar from '@lucide/svelte/icons/guitar';
	import Headphones from '@lucide/svelte/icons/headphones';
	import Paintbrush from '@lucide/svelte/icons/paintbrush';
	import Waves from '@lucide/svelte/icons/waves';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import { Separator } from '#lib/components/ui/separator/index.js';
	import * as Tooltip from '#lib/components/ui/tooltip/index.js';

	let { data } = $props();

	const hobbyIcons = {
		paintbrush: Paintbrush,
		camera: Camera,
		'file-video': FileVideo,
		waves: Waves,
		bike: Bike,
		guitar: Guitar,
		gamepad: Gamepad,
		headphones: Headphones
	} as const;

	function typewriter(node: HTMLElement, { speed = 1 }: { speed?: number } = {}) {
		const valid = node.childNodes.length === 1 && node.childNodes[0].nodeType === Node.TEXT_NODE;

		if (!valid) {
			throw new Error(`This transition only works on elements with a single text node child`);
		}

		const text = node.textContent ?? '';
		const duration = text.length / (speed * 0.01);

		return {
			duration,
			tick: (t: number) => {
				const i = Math.trunc(text.length * t);
				node.textContent = text.slice(0, i);
			}
		};
	}
</script>

<svelte:head>
	<title>About me</title>
	<meta
		name="about me page"
		content="Page owner general description for talents, skills, education level and interests."
	/>
</svelte:head>

<div class="container mx-auto mt-8 overflow-x-auto">
	<h1
		class="bg-gradient-to-br from-pink-500 to-yellow-400 bg-clip-text text-4xl font-bold tracking-tight text-transparent box-decoration-clone dark:from-blue-500 dark:to-cyan-300 lg:text-5xl"
		in:typewriter|local
	>
		About me
	</h1>
	<p class="text-muted-foreground my-6">
		A brief introduction about myself regarding education level, interests and skill sets.
	</p>

	<div class="w-fit" in:fade|local>
		<Card.Root class="shadow-lg">
			<Card.Header>
				<Card.Title class="text-xl">Technical skills</Card.Title>
			</Card.Header>
			<Card.Content>
				<p class="flex flex-wrap gap-2">
					{#each data.skills as { talent, remark, variant } (talent)}
						<Tooltip.Root>
							<Tooltip.Trigger>
								<Badge {variant}>{talent}</Badge>
							</Tooltip.Trigger>
							<Tooltip.Content>{remark}</Tooltip.Content>
						</Tooltip.Root>
					{/each}
				</p>
			</Card.Content>
		</Card.Root>
	</div>
	<Separator class="mx-5 my-8" />
	<div class="w-fit" in:fade|local={{ delay: 250 }}>
		<Card.Root class="shadow-lg">
			<Card.Header>
				<Card.Title class="text-xl">Education</Card.Title>
			</Card.Header>
			<Card.Content>
				<div class="flex flex-col gap-5">
					{#each data.educations as { school, year, programme, icon } (school)}
						<div class="flex md:gap-4">
							<img
								class="invisible w-0 object-scale-down md:visible md:w-12"
								src={asset(icon)}
								alt={school}
							/>
							<span class="flex-auto text-wrap">
								<dt class="font-bold">{school}</dt>
								<dd class="font-normal italic">{programme}</dd>
								<dd class="text-muted-foreground">{year}</dd>
							</span>
						</div>
					{/each}
				</div>
			</Card.Content>
		</Card.Root>
	</div>
	<Separator class="mx-5 my-8" />
	<div class="w-fit" in:fade|local={{ delay: 300 }}>
		<Card.Root class="shadow-lg">
			<Card.Header>
				<Card.Title class="text-xl">Hobbies and Interests</Card.Title>
			</Card.Header>
			<Card.Content>
				<div class="grid gap-5">
				{#each data.hobbies as { act, desc, icon } (act)}
					{const Icon = $derived(hobbyIcons[icon as keyof typeof hobbyIcons])}
					<div class="flex md:gap-4">
						<span class="flex-auto text-wrap">
							<dt class="flex items-center gap-2">
								{act}
								<Icon class="size-4" aria-hidden="true" />
							</dt>
							<p class="text-muted-foreground">{desc}</p>
						</span>
					</div>
				{/each}
				</div>
			</Card.Content>
		</Card.Root>
	</div>
	<Separator class="mx-5 my-8" />
</div>
