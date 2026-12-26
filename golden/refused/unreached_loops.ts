export {};
declare const list: { a: number }[];
// ---
for ((function () { throw "1"; })(); ; ) { const n: string = 1; } // differs: roblox-ts crashes
for ((function () { throw "1"; })(); 1 > 2; wrong()) { print(1); } // differs: roblox-ts crashes
try { for ((function () { throw "1"; })(); ; ) { print(1); } } catch (e) {} const n: string = 1; // differs: roblox-ts crashes
function f(v: 0 | 1) { for ((function () { throw "1"; })(); v; v++) { print(v); } const n: string = v; } // differs: roblox-ts crashes
for (const x of (function () { throw "1"; })()) { print(x); } // differs: roblox-ts crashes
for (const x of (function (): number[] { throw "1"; })()) { const n: string = x; } // differs: roblox-ts crashes
try { for (const x of (function (): number[] { throw "1"; })()) { print(x); } } catch (e) {} const n: string = 1; // differs: roblox-ts crashes
while ((function () { throw "1"; })()) { const n: string = 1; }
for (const a of a) { a(); a; } // differs: roblox-ts crashes
for (const a of a) { a.b(); print(a); } // differs: roblox-ts crashes
for (const a of list) { for (const a of a) { a(); a; } } // differs: roblox-ts crashes
for (const a of list) { for (const b of a) { b(); b; } }
