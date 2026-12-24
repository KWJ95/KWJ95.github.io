<script lang="ts">
	import '../app.css';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { Tabs } from '@skeletonlabs/skeleton-svelte';
	import type { HTMLAnchorAttributes } from 'svelte/elements';
	import LightSwitch from '#lib/LightSwitch.svelte';

	let { children } = $props();

	const current = $derived.by(() => {
		if (page.route.id === '/about') return 'about';
		if (page.route.id === '/showcase') return 'showcase';
		return 'home';
	});
</script>

<div class="flex flex-wrap items-center justify-center gap-4 py-2">
	<Tabs value={current}>
		<Tabs.List>
			<Tabs.Trigger value="home">
				{#snippet element(attributes)}
					<a {...attributes as HTMLAnchorAttributes} href={resolve('/')}>Home</a>
				{/snippet}
			</Tabs.Trigger>
			<Tabs.Trigger value="about">
				{#snippet element(attributes)}
					<a {...attributes as HTMLAnchorAttributes} href={resolve('/about')}>About</a>
				{/snippet}
			</Tabs.Trigger>
			<Tabs.Trigger value="showcase">
				{#snippet element(attributes)}
					<a {...attributes as HTMLAnchorAttributes} href={resolve('/showcase')}>Showcase</a>
				{/snippet}
			</Tabs.Trigger>
			<Tabs.Indicator />
		</Tabs.List>
	</Tabs>
	<LightSwitch />
</div>

{@render children()}
