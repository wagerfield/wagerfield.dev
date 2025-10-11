import { defineConfig } from "vitest/config"
import { sveltekit } from "@sveltejs/kit/vite"
import tailwindcss from "@tailwindcss/vite"
import devtools from "vite-plugin-devtools-json"

export default defineConfig({
	plugins: [devtools(), sveltekit(), tailwindcss()],
})
