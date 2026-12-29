type Own = { size: () => number };
declare const x: number[] | Own;
declare const y: Own | undefined | number[];
declare const list: number[];
declare const map: Map<string, number>;
function key(): "push" | "unshift" { return "push"; }
// ---
print(x.size()); // missed: roblox-ts takes it, and writes `#x` for an object too
print(y?.size()); // missed: roblox-ts takes it, and writes `#y` for an object too
print(x["size"]()); // missed: roblox-ts takes it, and writes `#x` for an object too
function f<T extends number[] | Own>(v: T) { return v.size(); } // missed: roblox-ts takes it, and writes `#v` for an object too
list[key()](1); // missed: roblox-ts takes it, and always pushes
print(map[key() === "push" ? "has" : "delete"]("a")); // missed: roblox-ts takes it, and always asks `has`
print(x.size?.()); // missed: roblox-ts takes it, and calls a `size` that a list does not have
