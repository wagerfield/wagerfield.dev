import { defineConfig, fontProviders } from "astro/config"
import tailwindcss from "@tailwindcss/vite"
import vercel from "@astrojs/vercel"

// https://astro.build/config
export default defineConfig({
	adapter: vercel(),
	security: {
		csp: true,
	},
	vite: {
		plugins: [tailwindcss()],
	},
	fonts: [
		{
			name: "Geist Sans",
			provider: fontProviders.fontsource(),
			cssVariable: "--font-sans",
		},
		{
			name: "Geist Mono",
			provider: fontProviders.fontsource(),
			cssVariable: "--font-mono",
		},
	],
})
