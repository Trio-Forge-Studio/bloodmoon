declare const n: number;
declare function run(f: () => void): void;
// ---
export function f() { switch (n) { case 1: {⏎return 1;⏎// c⏎} case 2: return 2; }⏎return 3; } // missed: roblox-ts crashes, and this has an answer
for (;;) { switch (n) { case 1: {⏎break;⏎/* c */⏎} case 2: run(() => {}); } } // missed: roblox-ts crashes, and this has an answer
for (let i = 0; i < n; i++) {⏎run(() => print(i));⏎continue;⏎// c⏎} // missed: roblox-ts crashes, and this has an answer
export function f() { switch (n) { case 1: {⏎return 1;⏎} case 2: return 2; }⏎return 3; }
