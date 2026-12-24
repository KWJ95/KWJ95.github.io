<script lang="ts">
	import { browser } from '$app/env';
	import { Switch } from '#lib/components/ui/switch/index.js';

	function readDarkMode() {
		if (!browser) return true;
		const stored = localStorage.getItem('mode');
		return stored ? stored === 'dark' : true;
	}

	let checked = $state(readDarkMode());

	function onCheckedChange(value: boolean) {
		checked = value;
		document.documentElement.classList.toggle('dark', value);
		localStorage.setItem('mode', value ? 'dark' : 'light');
	}
</script>

<svelte:head>
	<script>
		const stored = localStorage.getItem('mode');
		const dark = stored ? stored === 'dark' : true;
		document.documentElement.classList.toggle('dark', dark);
	</script>
</svelte:head>

<Switch bind:checked {onCheckedChange} aria-label="Toggle dark mode" />
