// rules: no-class-assign
class A {
	static b() {
		A = 1;
	}
}
A = 1;
(A as unknown) = 1;
A += 1;
A++;
[A] = [1];
({ A = 1 } = {});
for (A of [1]) print(A);
export class C {}
C = 1;
const D = class E {
	f() {
		E = 1;
		D = 2;
	}
};
let F = class {};
F = 1;
E = 1;
export function g(A: number) {
	A = 1;
}
class H {}
namespace H { export let i = 1; }
H.i = 2;
H = 1;
print(D, F, H);
