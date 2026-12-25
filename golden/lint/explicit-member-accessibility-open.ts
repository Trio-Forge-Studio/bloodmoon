// rules: @typescript-eslint/explicit-member-accessibility [{ "accessibility": "no-public" }]
// fixes differ: without the word, the member goes on with the value before it.
const key = "k";
export class A {
	a = [1]
	public [key] = 2
	b = 1
	public *c() {}
	d = 1
	public in = 1
	e = 1;
	public ["f"] = 2
	g = 1
	public h = 2
	i
	public ["j"] = 2
	k = 1
	;
	public ["l"] = 2
}
