// What JavaScript cannot read of an escape stays in a tagged template as it is written, and Luau reads it
// again. A text that Luau cannot read is an error: `golden_tests.blood` has those.
function tag(texts: TemplateStringsArray, ...values: number[]) {
	for (const text of texts) print(text);
	print(values.size());
}

tag`\u{41}\x42\u0043`;
tag`\u{000000000041}é\x41é`;
tag`\${1}\`${2}`;
tag`it's "\\u{67"`;
tag`a
\\u{67 \\x4`;
tag`\65\066`;
tag`\8`;
tag`\\65`;

// In a type nothing is said of one, unless something is put in.
type Raw = `\u{67`;
const raw: Raw = "\\u{67";
print(raw);

export {};
