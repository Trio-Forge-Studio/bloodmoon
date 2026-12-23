declare function get(): Promise<LuaTuple<[number, string]>>;
declare function pair(): LuaTuple<[number, string]>;
export async function f() {
	const t = await get();
	const [a, b] = await get();
	const n = (await get())[0];
	print(...(await get()));
	return pair();
}
export async function g() { return $tuple(1, "a"); }
export async function h(): Promise<LuaTuple<[number, string]>> { return await get(); }
export async function i(): Promise<LuaTuple<[number, string]>> { return get(); }
export const j = async () => pair();
export const k = async () => $tuple(1, "a");
export async function l(t: LuaTuple<[number, string]>) { return t; }
export async function m() { const [x] = await f(); return x; }
export const o = async () => await get();
