<script lang="ts">
	import { browser } from '$app/env';
	import { Switch } from '@skeletonlabs/skeleton-svelte';

	function readDarkMode() {
		if (!browser) return true;
		const stored = localStorage.getItem('mode');
		return stored ? stored === 'dark' : true;
	}

	let checked = $state(readDarkMode());

	function onCheckedChange(details: { checked: boolean }) {
		checked = details.checked;
		document.documentElement.classList.toggle('dark', details.checked);
		localStorage.setItem('mode', details.checked ? 'dark' : 'light');
	}
</script>

<svelte:head>
	<script>
		const stored = localStorage.getItem('mode');
		const dark = stored ? stored === 'dark' : true;
		document.documentElement.classList.toggle('dark', dark);
	</script>
</svelte:head>

<Switch {checked} {onCheckedChange}>
	<Switch.Control>
		<Switch.Thumb />
	</Switch.Control>
	<Switch.HiddenInput aria-label="light switch" />
</Switch>
