import { fileURLToPath } from "node:url"
import { defineConfig } from "eslint/config"
import { includeIgnoreFile } from "@eslint/compat"
import prettier from "eslint-config-prettier"
import svelte from "eslint-plugin-svelte"
import ts from "typescript-eslint"
import globals from "globals"
import js from "@eslint/js"
import svelteConfig from "./svelte.config"

const gitignoreUrl = new URL("./.gitignore", import.meta.url)
const gitignorePath = fileURLToPath(gitignoreUrl)

export default defineConfig(
	includeIgnoreFile(gitignorePath),

	// Recommended
	js.configs.recommended,
	...ts.configs.recommended,
	...svelte.configs.recommended,

	// Prettier
	prettier,
	...svelte.configs.prettier,

	// Project
	{
		languageOptions: {
			globals: {
				...globals.browser,
				...globals.node,
			},
		},
		rules: {
			"no-undef": "off",
		},
	},

	// Svelte
	{
		files: ["**/*.svelte", "**/*.svelte.ts"],
		languageOptions: {
			parserOptions: {
				projectService: true,
				extraFileExtensions: [".svelte"],
				parser: ts.parser,
				svelteConfig,
			},
		},
	},
)
