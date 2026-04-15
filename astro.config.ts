import { defineConfig, fontProviders } from "astro/config"
import tailwindcss from "@tailwindcss/vite"
import vercel from "@astrojs/vercel"
import mdx from "@astrojs/mdx"

// https://astro.build/config
export default defineConfig({
	adapter: vercel(),
	integrations: [mdx()],
	// security: {
	// 	csp: false,
	// },
	vite: {
		plugins: [tailwindcss()],
	},

	// https://docs.astro.build/en/guides/fonts/
	fonts: [
		{
			name: "sans",
			cssVariable: "--font-sans",
			provider: fontProviders.local(),
			fallbacks: ["system-ui", "sans-serif"],
			featureSettings: `"dlig" 1, "calt" 1`,
			options: {
				variants: [
					{
						src: ["./src/assets/fonts/sans-normal.woff2"],
						weight: "100 900",
						style: "normal",
					},
					{
						src: ["./src/assets/fonts/sans-italic.woff2"],
						weight: "100 900",
						style: "italic",
					},
				],
			},
		},
		{
			name: "mono",
			cssVariable: "--font-mono",
			provider: fontProviders.local(),
			fallbacks: ["ui-monospace", "monospace"],
			options: {
				variants: [
					{
						src: ["./src/assets/fonts/mono-normal.woff2"],
						weight: "100 800",
						style: "normal",
					},
					{
						src: ["./src/assets/fonts/mono-italic.woff2"],
						weight: "100 800",
						style: "italic",
					},
				],
			},
		},
	],
})
