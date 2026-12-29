// rules: @typescript-eslint/return-await
// fixes differ: a comment that ends its line would leave the `return` alone
declare const p: Promise<number>;
async function a() {
	return await // why
		p;
}
async function b() {
	return await
		p;
}
async function c() { return await /* why */ p; }
const d = async () => await { a: 1 };
const e = async () => await // why
	p;
export { a, b, c, d, e };
