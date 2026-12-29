// rules: @typescript-eslint/explicit-member-accessibility [{ "accessibility": "no-public" }]
// fixes differ: without the word, the member goes on with the value before it.
const key = "k";
export class A {
	a = [1]
	[key] = 2
	b = 1
	*c() {}
	d = 1
	in = 1
	e = 1;
	["f"] = 2
	g = 1
	h = 2
	i
	["j"] = 2
	k = 1
	;
	["l"] = 2
}
