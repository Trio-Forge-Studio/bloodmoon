-- Written by `node tests/reference/roblox-ts/graphemes.mjs`. Do not change it by hand.
--
-- From GraphemeBreakProperty-15.1.0.txt, emoji-data-15.1.0.txt and DerivedCoreProperties-15.1.0.txt of the Unicode Character
-- Database. © 2023 Unicode®, Inc. For terms of use, see https://www.unicode.org/terms_of_use.html
--
-- `classes` names the classes, the first is 0. `changes` gives each place where the class of the characters changes, from U+0000 up:
-- a number for each, written in the characters of Base64 five bits at a time, the lowest first, 32 added to all but the last. It holds the
-- distance from the last place times 16, and the class. A syllable of Hangul has no class here: `graphemes.luau` works it out.
return {
	version = "15.1.0",
	classes = {
		"Other",
		"CR",
		"LF",
		"Control",
		"Extend",
		"ZWJ",
		"Regional_Indicator",
		"Prepend",
		"SpacingMark",
		"L",
		"V",
		"T",
		"Extended_Pictographic",
		"InCB_Consonant",
		"InCB_Linker",
		"InCB_Extend",
	},
	changes = [[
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
]],
}
