<script lang="ts">
	import type { HTMLAttributes } from "svelte/elements"
	import { clsx } from "clsx"

	interface Props extends HTMLAttributes<HTMLHeadingElement> {
		tag: "h1" | "h2" | "h3" | "h4" | "h5" | "h6"
	}

	let { tag, class: className, children, ...props }: Props = $props()
</script>

<svelte:element
	this={tag}
	class={clsx("font-bold tracking-tighter", className)}
	{...props}
>
	{@render children?.()}
</svelte:element>
