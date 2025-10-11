import { defineConfig } from "vitest/config"

export default defineConfig({
	test: {
		passWithNoTests: true,
		expect: {
			requireAssertions: true,
		},
		projects: [
			{
				extends: "./vite.config.ts",
				test: {
					name: "client",
					environment: "browser",
					setupFiles: ["./vitest.client.ts"],
					include: ["src/**/*.svelte.test.ts"],
					exclude: ["src/lib/server/**"],
					browser: {
						enabled: true,
						headless: true,
						provider: "playwright",
						instances: [{ browser: "chromium" }],
					},
				},
			},
			{
				extends: "./vite.config.ts",
				test: {
					name: "server",
					environment: "node",
					include: ["src/**/*.test.ts"],
					exclude: ["src/**/*.svelte.test.ts"],
				},
			},
		],
	},
})
