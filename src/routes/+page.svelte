<script lang="ts">
	import { asset } from '$app/paths';
	import Github from '@lucide/svelte/icons/github';
	import Linkedin from '@lucide/svelte/icons/linkedin';
	import Mail from '@lucide/svelte/icons/mail';
	import * as Avatar from '#lib/components/ui/avatar/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import { Separator } from '#lib/components/ui/separator/index.js';

	let { data } = $props();

	const startingDate = new Date('2022-06-01');
	const currentDate = new Date();
	const timeDiff = currentDate.getTime() - startingDate.getTime();
	const yearElapsed = timeDiff / (1000 * 60 * 60 * 24 * 365.25);
	const expYear = yearElapsed.toFixed(1);

	const linkIcons = {
		github: Github,
		linkedin: Linkedin,
		mail: Mail
	} as const;
</script>

<svelte:head>
	<title>Koo Wei Jie's Portfolio</title>
	<meta
		name="main page"
		content="Introduction page for the page owner as an software engineer with affiliate links."
	/>
</svelte:head>

<div class="container mx-auto mt-8">
	<div class="flex flex-col-reverse items-center justify-center md:flex-row">
		<h1 class="flex items-center text-4xl font-bold tracking-tight lg:text-5xl">
			Hi, my name is&nbsp;
			<span
				class="bg-gradient-to-br from-pink-500 to-yellow-400 bg-clip-text text-transparent box-decoration-clone dark:from-blue-500 dark:to-cyan-300"
				>Jack Koo</span
			>
		</h1>
		<Separator orientation="vertical" class="mx-4 hidden h-32 md:block" />
		<div class="grid grow justify-center md:grow-0">
			<Avatar.Root class="size-32">
				<Avatar.Fallback>KWJ</Avatar.Fallback>
			</Avatar.Root>
		</div>
	</div>
	<br />
	<h1 class="text-4xl font-bold tracking-tight lg:text-5xl">
		I'm a software engineer specialized in web development.
	</h1>
	<br />
	<h4 class="scroll-m-20 text-xl font-semibold tracking-tight">
		{expYear} years of working experience in software industry, building APIs and implementing new features
		for front and back end. Learning modern tech stacks to keep up with the industry standards and designing
		this porfolio to showcase my other talents and skills.
	</h4>

	<Button
		href={asset('docs/my_resume(CV).docx')}
		download="Koo_Wei_Jie_CV"
		size="lg"
		class="my-5 shadow-md"
	>
		Get my CV
	</Button>

	<div class="my-3 grid grid-cols-1 gap-0.5 shadow-md lg:grid-cols-3">
		{#each data.externalLinks as { src, text, icon } (src)}
			{const Icon = $derived(linkIcons[icon as keyof typeof linkIcons])}
			<a href={src} target="_blank" rel="noreferrer">
				<Card.Root class="flex items-center gap-3 p-4">
					<Icon class="size-6" />
					<span>{text}</span>
				</Card.Root>
			</a>
		{/each}
	</div>

	<p>
		Build using sveltekit with static site generation in addition with other libraries. Visit <a
			class="text-primary underline"
			href="https://svelte.dev/docs/kit">svelte.dev/docs/kit</a
		> to read the documentation
	</p>
</div>
