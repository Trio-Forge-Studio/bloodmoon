// rules: no-extra-boolean-cast [{ "enforceForLogicalOperands": true }]
declare const a: number | undefined;
declare const b: boolean;
declare const n: number;
declare let v: number;
declare function use(...args: Array<unknown>): number;

if (!!a && b) use(1);
if (b || !!a) use(1);
if (b && (!!a || !!n)) use(1);
if (!!(a && n) && b) use(1);
if (!!(a || n) && b) use(1);
if (b && !!(a && n)) use(1);
if (b && !!(a || n)) use(1);
if (!!(a && n) || b) use(1);
if (b || !!(a && n)) use(1);
if (b || !!(a ?? n)) use(1);
if (!!(a ?? n) && b) use(1);
if (b || !!(v = 1)) use(1);
if (!!a ?? b) use(1);
if (a ?? !!b) use(1);
if ((!!a, b)) use(1);
if ((b, !!a)) use(1);
if (b ? !!a : !!n) use(1);
if (!!a === b && !!a) use(1);
use(!!a && b, !(!!a && b), (!!a || b) ? 1 : 2, b && !!a);
if (b&&!!a) use(1);
