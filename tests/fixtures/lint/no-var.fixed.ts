// rules: no-var
declare let a: number;
export declare var b: number;
export var c = 1;
let d = 2, e = 3;
declare  /* why */  let f: number;
declare namespace N {
	let g: number;
	export var h: string;
}
declare global {
	var i: number;
	namespace M { let j: number; }
}
namespace O {
	let k = 1;
	print(k);
}
var l = 1;
var l = 2;
var m = m + 1;
let { n, o = n } = d as never;
var { p = p } = d as never;
let q = () => q;
print(r);
var r = 1;
function s() {
	let t = 1;
	if (t) {
		var u = 2;
		let v = 3;
		print(v);
	}
	return u;
}
function w(x: number) {
	switch (x) {
		case 1:
			var y = 1;
			print(y);
			break;
		default: {
			let z = 1;
			print(z);
		}
	}
	if (x) var A = 1;
	for (let B = 0; B < 1; B++) print(B);
	for (var C = 0, D = 1; C < 1; C++) print(() => C);
	for (let E of [1]) print(E);
	for (var F of [1]) print(() => F);
	for (let G in d) print(G);
	while (x) {
		var H;
		let I = 1;
		var J = 2, K;
		print(I, J, K);
		print(() => {
			let L = 1;
			return L;
		});
	}
	try {
		let M = 1;
		print(M);
	} catch (P) {
		var P = 1;
		{
			let P2 = P;
			print(P2);
		}
	}
}
hoisted();
var Q = 1;
function hoisted() {
	return Q;
}
let S = 1;
function later() {
	return S;
}
later();
var let = 1;
class T {
	static {
		let U = 1;
		print(U);
	}
	V = () => {
		let W = 1;
		return W;
	};
}
interface X {}
var X: X;
let Y = 1;
const Z = 2;
print(e, l, m, o, p, q, s, w, let, T, X, Y, Z, N, O, a, b, f);
export {};
