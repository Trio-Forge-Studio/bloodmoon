// Texts that roblox-ts makes Luau of that does not load: a carriage return, a zero and a `\` at the end of one, and what
// only looks like an escape.
function tag(texts: TemplateStringsArray, ...values: number[]) {
	for (const text of texts) print(text.size(), text);
	print(values.size());
}

tag`a\rb`;
tag`\r\n"both" 'quotes'\\`;
tag`"\r"`;
tag`a\0b`;
tag`a\x001`;
tag`ends in \\`;
tag`\\u{67 \\x4g \\256`;

enum Text {
	Return = "a\r\nb",
	Zero = "\0",
	Slash = "\\",
	Hex = "\\x4g",
}
print(Text.Return.size(), Text.Return, Text.Zero.size(), Text.Slash, Text.Hex);
export {};
