// rules: no-extra-boolean-cast
declare const a: number | undefined;
declare const b: boolean;
declare const box: { a?: { b?: number }; f: () => boolean } | undefined;
declare let v: number;
declare function use(...args: Array<unknown>): number;
class Made {}

if (!!a) use(1);
if ((!!a)) use(1);
if (!(!a)) use(1); else if(!!a)use(2);
if (!!(a)) use(1);
if (!!(a || b)) use(1);
if (!!(a, b)) use(1);
if (!!(v = 1)) use(1);
if (!! a) use(1);
if (!! /* why */ a) use(1);
if (!!a /* why */) use(1);
if (/* why */ !!a) use(1);
if (!!box?.a?.b) use(1);
if (!!a!) use(1);
if (!!(a as number)) use(1);
if (!!a && b) use(1);
if (b || !!a) use(1);
if (!!a === b) use(1);
if (!a) use(1);
if (!!!a) use(1);
if (!!!!a) use(1);
while (!!a) use(1);
do use(1); while (!!a);
do use(1); while(!!a)
for (; !!a;) use(1);
for (let i = !!a; !!b; use(!!i)) use(1);
use(!!a, !!!a, !!!!a, !!!(a || b), !!!(a as number), !!!a!, !!!-v, !!!(v + 1), !!!use(1), !!!new Made());
use(!(!!a), !(!!(a && b)), !(!!(v = 1)), !!(b ? a : b), !!!(b ? a : b));
use(!!a ? 1 : 2, (!!a) ? 1 : 2, !!(a || b) ? 1 : 2, !!(a ?? b) ? 1 : 2, !!(b ? a : b) ? 1 : 2, !!(v = 1) ? 1 : 2, !!(() => 1) ? 1 : 2);
use(!!(a as number) ? 1 : 2, !!(v > 1) ? 1 : 2, !!(a, b) ? 1 : 2, b ? !!a : !!b);
const f = (): number => !!a ? 1 : 2;
function g(): number { return!!a ? 1 : 2; }
function h(): number { return!!(a || b) ? 1 : 2; }
function i(): number { return!![a] ? 1 : 2; }
function j(): number { return!!"x" ? 1 : 2; }
use(f, g, h, i, j, !!use(1), [!!a], { a: !!a });
export {};
