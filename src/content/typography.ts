function getFeatureSpecGroup(tag: string) {
	if (tag.startsWith("cv")) return
	if (tag.startsWith("ss")) return

	const firstLetter = tag.match(/[a-z]/i)?.[0]

	if (!firstLetter) return
	if (firstLetter <= "e") return "ae"
	if (firstLetter <= "j") return "fj"
	if (firstLetter <= "o") return "ko"
	if (firstLetter <= "t") return "pt"
	return "uz"
}

function getFeatureSpecHref(tag: string) {
	const group = getFeatureSpecGroup(tag)

	if (!group) return

	// example: https://learn.microsoft.com/en-us/typography/opentype/spec/features_ae#tag-aalt
	return `https://learn.microsoft.com/en-us/typography/opentype/spec/features_${group}#tag-${tag}`
}

interface FontFeature {
	tag: string
	href?: string
	name: string
	desc: string
	off: string[]
	on: string[]
}

export const fontFeatures: FontFeature[] = [
	{
		tag: "calt",
		name: "Contextual alternates",
		desc: "Depending on the surrounding context, different glyphs are used. Enabled by default",
		off: [
			"3<em>*</em>9 12<em>:</em>34 3<em>–</em>8 <em>+</em>8+x",
			"<em>(</em>SEMI<em>)</em>PER<em>[</em>M<em>]</em>ANE<em>{</em>N<em>}</em>T",
			"-> --> ---> => ==> <->",
			"S<em>@</em>N s@n <em>:-)</em> <em>•</em>Smile",
		],
		on: [
			"3*9 12:34 3–8 +8+x",
			"(SEMI)PER[M]ANE{N}T",
			"-> --> ---> => ==> <->",
			"S@N s@n :-) •Smile",
		],
	},
	{
		tag: "salt",
		name: "Stylistic alternates",
		desc: "Alternate glyphs can shift the texture of a word without changing the text itself.",
		off: [
			"a<em>g</em>il",
			"<em>a</em>rtisanal signage",
			"storyte<em>l</em>ling glyphs",
		],
		on: ["agil", "artisanal signage", "storytelling glyphs"],
	},
	{
		tag: "dlig",
		name: "Discretionary Ligatures",
		desc: "Disabled by default",
		off: [
			"Dif<em>f</em>icult af<em>f</em>ine <em>f</em>jord",
			"after affine art interface",
			"ff ffi fft ft fi tt tf df dt ff kf kt rf",
			"rt vf vt wf wt yf yt <em>¡¿</em>What<em>?!</em>",
		],
		on: [
			"Difficult affine fjord",
			"after affine art interface",
			"ff ffi fft ft fi tt tf df dt ff kf kt rf",
			"rt vf vt wf wt yf yt ¡¿What?!",
		],
	},
	{
		tag: "tnum",
		name: "Tabular numbers",
		desc: "Fixed-width numbers are useful for tabular data, where comparing columns across rows is desired.",
		off: ["0.45, 0.91. +0.08", "1.00; 9.44, −0.13", "0:00. 1.13; ~7.12"],
		on: ["0.45, 0.91. +0.08", "1.00; 9.44, −0.13", "0:00. 1.13; ~7.12"],
	},
	{
		tag: "case",
		name: "Case alternates",
		desc: "Alternate glyphs that matches capital letters and numbers",
		off: [
			"<em>(</em>Hello<em>)</em> <em>[</em>World<em>]</em> <em>{</em>9000<em>}</em>",
			"A<em>@</em>B 3 <em>+</em> 9 <em>≈</em> 12 <em>*</em> 1 <em>→</em> X",
		],
		on: ["(Hello) [World] {9000}", "A@B 3 + 9 ≈ 12 * 1 → X"],
	},
	{
		tag: "ss01",
		name: "Alternate digits",
		desc: "Alternate glyphs for a more open, geometric set of numerals.",
		off: ["12<em>34</em>5<em>6</em>78<em>9</em>0", "2<em>0</em>26 11:48 73%"],
		on: ["1234567890", "2026 11:48 73%"],
	},
	{
		tag: "ss02",
		name: "Disambiguation",
		desc: "Alternate glyph set that increases visual difference between similar-looking characters.",
		off: [
			"WP<em>0</em>ACO9XS<em>I</em>1<em>0</em>12O9",
			"<em>Ill</em>ega<em>l</em> busine<em>ß</em> βeta",
		],
		on: ["WP0ACO9XSI1012O9", "Illegal busineß βeta"],
	},
	{
		tag: "ss03",
		name: "Round quotes & comma",
		desc: "Adds a little personality to titles and quoted phrases.",
		off: [
			"I<em>’</em>m not<em>,</em> uhm <em>“</em>smol<em>”</em>",
			"Möbius<em>,</em> <em>“</em>quoted<em>”</em>",
		],
		on: ["I’m not, uhm “smol”", "Möbius, “quoted”"],
	},
].map((feature) => ({
	...feature,
	href: getFeatureSpecHref(feature.tag),
}))

export const featureTags = fontFeatures.map((feature) => feature.tag)
