import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { sveltekit } from '@sveltejs/kit/vite';
import { enhancedImages } from '@sveltejs/enhanced-img';
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

const dev = process.argv.includes('dev');

export default defineConfig({
	plugins: [
		tailwindcss(),
		enhancedImages(),
		sveltekit({
			preprocess: [vitePreprocess({})],
			adapter: adapter(),
			paths: { base: dev ? '' : ((process.env.BASE_PATH ?? '') as '' | `/${string}`) }
		})
	]
});
