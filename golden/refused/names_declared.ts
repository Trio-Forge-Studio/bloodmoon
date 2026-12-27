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
print(elseif.a);
print(self);
const x: typeof end = { until: 1 };
{ const end = 1; }
