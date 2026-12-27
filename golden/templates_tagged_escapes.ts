// An escape that means nothing is no error in a tagged template, and stays as it is written.
function tag(texts: TemplateStringsArray, ...values: number[]) {
	for (const text of texts) print(text);
	print(values.size());
}

tag`\u{67`;
tag`\u12${1}\u{`;
tag`\u12\x41`;
tag`\x4g\u{}\u{110000}a\u{67 }`;
tag`\1\08\0a\9\012`;
tag`\u{000000000041}é\x4é`;
tag`\u{67${1}\u{g`;
tag`a\\u{67`;
tag`\u004`;
tag`\${1}\`\u{${2}}`;
tag`\u{67}\x67\u0067`;

// In a type nothing is said of one either, unless something is put in.
type Raw = `\u{67`;
const raw: Raw = "\\u{67";
print(raw);

export {};
