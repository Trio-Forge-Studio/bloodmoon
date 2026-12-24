// `prototype`, which the declarations give every function, and roblox-ts takes from none.
// ---
function f() {} print(f.prototype);
function f() {} print(f["prototype"]);
const f = () => 1; print(f.prototype);
class C {} print(C.prototype);
declare const f: (() => void) | (() => number); print(f.prototype);
function f() {} print(f.other);
function f() {} const held: number = f.prototype;
