// What isn't an object gives nothing when it is spread. In Luau it stops with an error.
const tell = (name: string, f: () => object) => {
	const [ok, value] = pcall(f);
	print(`${name}: ${ok ? "goes on" : "stops"}`);
};
declare const amount: unknown;
declare const label: unknown;
declare const held: unknown;
declare const none: { a?: number } | undefined;

tell("number", () => ({ ...(amount || {}) }));
tell("text", () => ({ ...(label || {}) }));
tell("object", () => ({ ...(held || {}) }));
tell("nothing", () => ({ ...none, b: 1 }));
export {};
