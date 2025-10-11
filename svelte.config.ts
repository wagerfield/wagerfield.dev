import adapter from "@sveltejs/adapter-vercel"
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte"
import type { Config } from "@sveltejs/kit"

// https://svelte.dev/docs/kit/integrations
export default {
	preprocess: [vitePreprocess()],
	kit: { adapter: adapter() },
} satisfies Config
