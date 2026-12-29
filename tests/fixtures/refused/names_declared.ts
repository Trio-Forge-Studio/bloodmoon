declare const end: { until: number };
declare let local: number;
declare const $a: number;
declare const ünï: Array<number>;
declare function nil(x: number): void;
declare class then { a: number; constructor(); }
declare namespace repeat { const a: number; }
declare const enum elseif { a = 1 }
declare const self: number;
// ---
print(end.until); // differs: roblox-ts crashes
local += 1; // differs: roblox-ts crashes
print({ $a }); // differs: roblox-ts crashes
for (const x of ünï) print(x); // differs: roblox-ts crashes
nil(1); // differs: roblox-ts crashes
new then(); // differs: roblox-ts crashes
class A extends then {} // differs: roblox-ts crashes
print(repeat.a); // differs: roblox-ts crashes
export { $a }; // differs: roblox-ts crashes
export { $a as other }; // differs: roblox-ts crashes
export default $a; // differs: roblox-ts crashes
export { local };
export { local as other };
export declare const until: number; print(until); // differs: roblox-ts crashes
class A { end = end; } // differs: roblox-ts crashes
void nil; // differs: roblox-ts crashes
export declare const until: number;
export declare let until: number; print(until);
const o = { end: 1, nil: 2 }; print(o.end, o.nil);
interface A { end: typeof end } let a: A | undefined; let b: then | undefined; print(a, b);
declare namespace until { const enum E { a = 1 } } print(until.E.a);
declare namespace A { const until: number; } print(A.until);
declare function f(until: number): void; f(1);
print(elseif.a);
print(self);
const x: typeof end = { until: 1 };
{ const end = 1; } // missed: it goes by another name in Luau
