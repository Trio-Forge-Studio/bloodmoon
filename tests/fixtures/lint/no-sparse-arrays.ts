// rules: no-sparse-arrays
declare const a: number;
declare let b: number;
declare let c: number;
declare function use(...args: Array<unknown>): void;

use([], [a], [a, ], [a, b], [,], [, a], [a, , b], [a, , ], [, , a]);
use([
	a, /* one, two */ , // three,
	(b), ,
]);
use([[, a], [a, [b, , c]]]);
[, b] = [a, 2];
[b, , c] = [1, , 3];
const [, d, , e] = [1, 2, 3, 4];
[[, b], ...[, c]] = [[1, 2], 3, 4];
for ([, b] of [[1, 2], [, 2]]) use(b);
use(d, e, ([x, , y]: Array<number>) => [x, , y]);
export {};
