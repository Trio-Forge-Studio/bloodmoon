// rules: no-compare-neg-zero
declare const x: number;
declare function use(...args: Array<unknown>): void;

use(x === -0, -0 === x, x !== -0, x < -0, x <= -0, x > -0, x >= -0);
use(x === (-0), x === -(0), (x) === ((-0)), x === -0.0, x === -0x0, x === -0e5, x === -.0);
use(x === 0, x === +0, x === -1, x === - -0, x + -0, x === -(-0), -0 - x);
use(x === -0 as unknown, (x === -0) === (-0 === x));
if (x
	=== -0) use(1);
switch (x) {
	case -0:
		use(2);
}
export {};
