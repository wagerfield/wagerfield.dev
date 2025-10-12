<script lang="ts">
	import Heading from "$lib/components/Heading.svelte"

	const paragraphs = [
		"Geist embodies our design principles of simplicity, minimalism, and speed, drawing inspiration from the renowned Swiss design movement.",
		"With precision, clarity, and functionality at its core, Geist enhances the visual experience of developers and designers, empowering them to effectively communicate their ideas.",
	]
</script>

<main class="prose prose-neutral container mx-auto">
	<Heading tag="h1">Geist Sans</Heading>

	{#each paragraphs as paragraph, index (index)}
		<p>{paragraph}</p>
	{/each}
</main>
