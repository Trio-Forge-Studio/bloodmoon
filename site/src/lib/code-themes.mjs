// Syntax colors for TypeScript and Luau, in Bloodmoon's colors (src/styles/tokens.css keeps
// the same values for CSS). Used by the documentation's code blocks and by the landing page.

/** @param {string} name @param {"light" | "dark"} type @param {Record<string, string>} c */
function theme(name, type, c) {
	return {
		name,
		type,
		colors: {
			"editor.background": c.bg,
			"editor.foreground": c.text,
			"editorLineNumber.foreground": c.comment,
			"editor.selectionBackground": c.selection,
		},
		tokenColors: [
			{ settings: { foreground: c.text, background: c.bg } },
			{ scope: ["comment", "punctuation.definition.comment"], settings: { foreground: c.comment, fontStyle: "italic" } },
			{
				scope: [
					"keyword",
					"storage",
					"storage.type",
					"storage.modifier",
					"keyword.control",
					"keyword.operator.new",
					"keyword.operator.expression",
					"keyword.operator.logical.lua",
					"keyword.operator.logical.luau",
					"variable.language.this",
					"variable.language.self",
				],
				settings: { foreground: c.keyword },
			},
			{ scope: ["string", "string.template", "punctuation.definition.string", "constant.character.escape"], settings: { foreground: c.string } },
			{ scope: ["constant.numeric", "constant.language", "constant.language.boolean", "constant.language.nil", "constant.language.null", "constant.language.undefined"], settings: { foreground: c.number } },
			{ scope: ["entity.name.function", "support.function", "meta.function-call entity.name.function", "variable.function"], settings: { foreground: c.function } },
			{ scope: ["entity.name.type", "entity.name.class", "support.type", "support.class", "entity.other.inherited-class", "storage.type.primitive", "support.type.primitive", "entity.name.type.alias"], settings: { foreground: c.type } },
			{ scope: ["punctuation", "meta.brace", "keyword.operator"], settings: { foreground: c.punct } },
			{ scope: ["meta.template.expression", "punctuation.definition.template-expression", "punctuation.section.embedded"], settings: { foreground: c.keyword } },
			{ scope: ["entity.name.tag", "support.class.component"], settings: { foreground: c.type } },
			{ scope: ["entity.other.attribute-name"], settings: { foreground: c.function } },
			{ scope: ["markup.deleted"], settings: { foreground: c.keyword } },
			{ scope: ["markup.inserted"], settings: { foreground: c.string } },
		],
	};
}

export const lightTheme = theme("bloodmoon-light", "light", {
	bg: "#f3ede7",
	text: "#1b1517",
	comment: "#6b6062",
	keyword: "#b0261f",
	string: "#4d6420",
	number: "#8a4b0f",
	function: "#2a4f80",
	type: "#1d6964",
	punct: "#5a4f52",
	selection: "#e6ded8",
});

export const darkTheme = theme("bloodmoon-dark", "dark", {
	bg: "#1c1719",
	text: "#ece4de",
	comment: "#9a8e8c",
	keyword: "#f07360",
	string: "#b5c785",
	number: "#e7a867",
	function: "#9cbbe6",
	type: "#82c9c2",
	punct: "#b4a9a7",
	selection: "#2e2629",
});
