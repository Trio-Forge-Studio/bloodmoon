// The functions that roblox-ts writes out where they are called, seen as another type or called with `?.`. Luau has none by these names.
const said = (name: string) => (print("made", name), name);
const folder = new Instance("Folder");
print("classIs:", (classIs as (v: Instance, name: string) => boolean)(folder, "Folder"), classIs?.(folder, "Part"));
print("typeIs:", (typeIs as unknown as (v: unknown, name: string) => number)("a", "string"), typeIs?.(folder, "Instance"));
print("typeOf:", (typeOf as unknown as (v: unknown) => number)(folder), typeOf?.(1));
print("identity:", identity?.(1), (identity as (v: number) => number)?.(2) + 1);
// Given less than they take, and more.
print("less:", (typeOf as () => string)(), (typeIs as unknown as (v: unknown) => boolean)(1), (identity as () => unknown)());
print("more:", (typeOf as unknown as (v: unknown, more: string) => string)(1, said("more")));
print("in order:", (typeIs as unknown as (v: unknown, name: string) => boolean)(said("value"), said("string")));
// `assert` asks what JavaScript takes for true.
const holds = (f: () => void) => pcall(f)[0];
print("assert 0:", holds(() => (assert as (v: unknown) => void)(0)), holds(() => assert?.("")));
print("assert 1:", holds(() => (assert as (v: unknown, why: string) => void)(1, "no")), holds(() => (assert as () => void)()));
const own = {
	typeOf: (v: unknown) => "mine",
};
print("not these:", own.typeOf(1), (own.typeOf as (v: number) => string)(1));
export {};
