// rules: @typescript-eslint/require-await
declare const p: Promise<number>;
declare function make(): Promise<number>;
async function a() { return 1; }
async function b() { return p; }
async function c() { await p; }
async function d() {}
const f = async () => 1;
const g = async () => make();
const h = async () => (p);
const i = async function () { print(1); };
const j = { async k() { return 1; }, l: async () => 1, async m() { return p; } };
class N {
	async o() { return 1; }
	static async q() { return make(); }
	private r = async () => 1;
	use() { return this.r; }
}
async function s() { async function t() { await p; } return t; }
async function u() { const w = async () => 1; await w(); }
async function x(z: boolean) { if (z) return p; return 1; }
export default async function () { return 1; }
const y = async (): Promise<number> => 1;
const aa = async (q: Promise<number>) => 1;
const bb = async (q: Promise<number>) => { print(q); };
const cc = async (q = p) => 1;
const dd = async <T>(q: T): Promise<T> => q;
let ee: () => Promise<number>;
ee = async () => 1;
function ff(gg = async () => 1, { hh = async () => 1 } = {}) { return [gg, hh]; }
const ii = { ["j" + 1]: async () => 1, async ["k"]() { return 1; }, async *l() { yield 1; }, async *m() { yield p; } };
const jj = (async () => 1);
const kk = [async () => (1), async (z: number) => ({ z })];
async function ll(v: boolean) { return v ? p : 1; }
async function mm(): Promise<number> { return 1 as number | Promise<number>; }
async function nn() { return error("x"); }
print(y, aa, bb, cc, dd, ee, ff, ii, jj, kk, ll, mm, nn, async () => 1);
export { a, b, c, d, f, g, h, i, j, N, s, u, x };
