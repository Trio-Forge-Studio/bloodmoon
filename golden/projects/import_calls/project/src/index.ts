export const call = import("./call");
export const called = import("./call").then((f) => f.default(1));
export const kept = import("./kept");
export const made = import("./kept").then((k) => new k.default());
export const size = import("./kept").then((k) => k.size);
export const data = import("./data");
export const one = import("./data").then((d) => d.one);
export const word = import("./word");
export const names = import("./names");
export const plain = import("./plain");
export const space = import("./space");
export const five = import("./space").then((s) => s.five);
export const merged = import("./merged");
export const six = import("./merged").then((m) => m.six);
export async function all() {
	const f = await import("./call");
	return f.default(2);
}
export const parts = import("./parts");
