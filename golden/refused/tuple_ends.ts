export {};
// ---
function f<A extends unknown[]>(x: [...A, number], y: [...A, number, number, number]) { x = y; }
function f<A extends unknown[]>(x: [...A, number], y: [...A, number, number, number, number]) { x = y; } // differs: roblox-ts crashes, and Bloodmoon refuses it
function f<A extends unknown[]>(x: [number, ...A], y: [...A, number, number, number, number]) { x = y; }
function f<A extends unknown[]>(x: [...A], y: [string, string, string]) { x = y; }
function f<A extends unknown[]>(x: [string, ...A, number], y: [string, ...A, number, number, number, number, number]) { x = y; } // differs: roblox-ts crashes, and Bloodmoon refuses it
function f<A extends unknown[]>(x: [...A, ...A], y: [...A, number, number, number, number]) { x = y; }
