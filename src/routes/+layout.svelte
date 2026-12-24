<script lang="ts">
	import '../app.css';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import * as Tabs from '#lib/components/ui/tabs/index.js';
	import * as Tooltip from '#lib/components/ui/tooltip/index.js';
	import LightSwitch from '#lib/LightSwitch.svelte';

	let { children } = $props();

	const current = $derived.by(() => {
		if (page.route.id === '/about') return 'about';
		if (page.route.id === '/showcase') return 'showcase';
		return 'home';
	});
</script>

<Tooltip.Provider>
	<div class="bg-background text-foreground min-h-screen">
		<div class="flex flex-wrap items-center justify-center gap-4 py-2">
			<Tabs.Root value={current}>
				<Tabs.List>
					<Tabs.Trigger value="home">
						{#snippet child({ props })}
							<a href={resolve('/')} {...props}>Home</a>
						{/snippet}
					</Tabs.Trigger>
					<Tabs.Trigger value="about">
						{#snippet child({ props })}
							<a href={resolve('/about')} {...props}>About</a>
						{/snippet}
					</Tabs.Trigger>
					<Tabs.Trigger value="showcase">
						{#snippet child({ props })}
							<a href={resolve('/showcase')} {...props}>Showcase</a>
						{/snippet}
					</Tabs.Trigger>
				</Tabs.List>
			</Tabs.Root>
			<LightSwitch />
		</div>

		{@render children()}
	</div>
</Tooltip.Provider>
