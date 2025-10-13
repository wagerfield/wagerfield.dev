<script lang="ts">
	import Heading from "$lib/components/Heading.svelte"

	const paragraphs = ["Paragraph 1", "Paragraph 2", "Paragraph 3"]
</script>

<main class="prose prose-neutral container mx-auto">
	<Heading tag="h1">Hey 👋</Heading>

	{#each paragraphs as paragraph, index (index)}
		<p>{paragraph}</p>
	{/each}
</main>
