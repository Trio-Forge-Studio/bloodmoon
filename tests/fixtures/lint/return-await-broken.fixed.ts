// rules: @typescript-eslint/return-await
// fixes differ: a comment that ends its line would leave the `return` alone
declare const p: Promise<number>;
async function a() {
	return // why
		p;
}
async function b() {
	return p;
}
async function c() { return /* why */ p; }
const d = async () => ({ a: 1 });
const e = async () => // why
	p;
export { a, b, c, d, e };
