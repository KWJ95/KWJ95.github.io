<script lang="ts">
	import { asset } from '$app/paths';
	import { Avatar } from '@skeletonlabs/skeleton-svelte';

	let { data } = $props();

	const startingDate = new Date('2022-06-01');
	const currentDate = new Date();
	const timeDiff = currentDate.getTime() - startingDate.getTime();
	const yearElapsed = timeDiff / (1000 * 60 * 60 * 24 * 365.25);
	const expYear = yearElapsed.toFixed(1);
</script>

<svelte:head>
	<title>Koo Wei Jie's Portfolio</title>
	<meta
		name="main page"
		content="Introduction page for the page owner as an software engineer with affiliate links."
	/>
</svelte:head>

<div class="container mx-auto mt-8">
	<div class="flex flex-col-reverse md:flex-row justify-center">
		<h1 class="h1 flex items-center">
			Hi, my name is&nbsp;
			<span
				class="bg-gradient-to-br from-pink-500 to-yellow-400 dark:from-blue-500 dark:to-cyan-300 bg-clip-text text-transparent box-decoration-clone"
				>Jack Koo</span
			>
		</h1>
		<hr class="vr mx-4 hidden md:block md:h-32" />
		<div class="grow md:grow-0 grid justify-center">
			<Avatar class="size-32">
				<Avatar.Fallback>KWJ</Avatar.Fallback>
			</Avatar>
		</div>
	</div>
	<br />
	<h1 class="h1">I'm a software engineer specialized in web development.</h1>
	<br />
	<h4 class="h4">
		{expYear} years of working experience in software industry, building APIs and implementing new features
		for front and back end. Learning modern tech stacks to keep up with the industry standards and designing
		this porfolio to showcase my other talents and skills.
	</h4>

	<a
		href={asset('docs/my_resume(CV).docx')}
		download="Koo_Wei_Jie_CV"
		class="btn btn-lg preset-filled my-5 shadow-md"
	>
		Get my CV
	</a>

	<div class="grid grid-cols-1 lg:grid-cols-3 gap-0.5 my-3 shadow-md">
		{#each data.externalLinks as links (links.src)}
			<a class="card preset-tonal flex items-center gap-3 p-4" href={links.src} target="_blank" rel="noreferrer">
				<i class="{links.icon} text-2xl"></i>
				<span>{links.text}</span>
			</a>
		{/each}
	</div>

	<p>
		Build using sveltekit with static site generation in addition with other libraries. Visit <a
			class="anchor"
			href="https://svelte.dev/docs/kit">svelte.dev/docs/kit</a
		> to read the documentation
	</p>
</div>
