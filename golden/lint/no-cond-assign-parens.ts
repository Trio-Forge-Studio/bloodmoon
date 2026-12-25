// rules: no-cond-assign ["except-parens"]
declare let a: number;
declare let b: number;
declare let list: Array<number>;
declare function next(): number | undefined;
declare function use(...args: Array<unknown>): void;
let found: number | undefined;

if (a = b) use(1);
if ((a = b)) use(2);
if (((a = b))) use(3);
if (a = b, a > 1) use(4);
if ((a = b) > 1) use(5);
if (a += b) use(6); else if (a = 2) use(7);
