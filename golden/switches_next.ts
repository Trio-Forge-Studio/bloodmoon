declare function num(): number;
declare function text(): string;
declare const o: { a: number; f(): number; kind: "a" | "b" };
declare const xs: Array<number>;
enum E { A, B }
const enum CE { A = 5, B = 6 }
enum S { X = "x", Y = "y" }
let v = num();
const c = num();

switch (v) { case 1: print(1); break; case 2: print(2); }
switch (v) { case c: print(1); break; case 2: print(2); }
switch (v) { case num(): print(1); break; case 2: print(2); }
switch (v) { case -1: print(1); }
switch (c) { case v: print(1); case num(): print(2); case o.a: print(3); default: print(4); }
switch (o.a) { case 1: print(1); }
switch (o.f()) { case 1: print(1); case 2: { print(2); } case 3: { print(3); break; } }
switch (v++) { case 1: print(1); }
switch (v as number) { case E.A: print(1); break; case E["B"]: print(2); break; case CE.A: print(3); }
switch (text()) { case S.X: print(1); case S.Y: print(2); case `t`: print(3); default: }
switch (v) { case 1: const v = 1; print(v); case 2: print(v!); }
switch (v) { case 1: function v2() {} print(v2); break; default: print(v); }
switch (true) { case v > 1: print(1); case v > 2 && c > 1: print(2); break; case (v < 1): print(3); }
switch (o.kind) { case "a": print(1); break; case "b": print(2); }
switch (v) { case 1: case 2: print(12); break; case 3: default: print(3); case 4: print(4); }
switch (v) { default: print(0); }
switch (v) {}
switch (v) { case 1: ; { print(1); } ; case 2: }
switch (v) { case (num(), 1): print(1); case c ? 1 : 2: print(2); case c + 1: print(3); case v + 1: print(4); }
switch (v) { case 1: if (c) break; print(1); case 2: { return_(); } }
function return_() {
	switch (v) {
		case 1:
			return 1;
		case 2:
			return 2;
		case 3:
			v = 4;
	}
	return 3;
}
function param(p: number, q: { k: E }) {
	switch (p) { case 1: p = 2; case 2: print(p); }
	switch (p) { case q.k: p = 2; case 2: print(p); }
	switch (q.k) { case E.A: print(1); break; case E.B: print(2); }
}
print(param);
export let shared = 1;
switch (shared) { case 1: print(1); case 2: print(2); }
const alias = E;
switch (c) { case alias.A: print(1); }
export {};
