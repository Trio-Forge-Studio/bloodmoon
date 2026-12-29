// Texts that roblox-ts puts into Luau as they are, where a line break right after `[[` is lost and a `\` begins
// an escape.
function tag(texts: TemplateStringsArray, ...values: number[]) {
	for (const text of texts) print(text.size(), text);
	print(values.size());
}

tag`
first`;
tag`
`;
tag`

two of them`;
tag`${1}
after a value${2}
`;
tag`\n"both" 'quotes'`;
tag`]]
and ]=]`;
tag`
]]`;
// Not at the start, and none.
tag`last
`;
tag`"both" 'quotes'`;

// A `\`.
tag`\\n\\65\\`;
tag`"\\n"`;
tag`'\\"'`;
tag`\\
\\n`;

enum Text {
	Break = "\nbreak",
	Slash = "a\\nb",
	Quoted = '"\\"',
	Path = `C:\\new\\table`,
	Plain = "plain",
}
print(Text.Break.size(), Text.Break, Text.Slash, Text.Quoted, Text.Path, Text.Plain);
enum Mixed {
	Zero,
	Break = "\nbreak",
	Slash = "\\065",
}
print(Mixed.Zero, Mixed.Break, Mixed.Slash);
const enum Inlined {
	Break = "\nbreak",
	Slash = "\\t",
}
print(Inlined.Break, Inlined.Slash);
// As a key too.
const keyed = { [Inlined.Break]: 1, [Inlined.Slash]: 2 };
print(keyed["\nbreak"], keyed["\\t"], keyed[Inlined.Break], keyed[Inlined.Slash]);
export {};
