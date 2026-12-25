// rules: no-extra-boolean-cast
declare const a: number | undefined;
declare const b: boolean;
declare const list: Array<number>;
declare function use(...args: Array<unknown>): number;

if (Boolean(a)) use(1);
if ((Boolean)(a)) use(1);
if (Boolean()) use(1);
if (Boolean(a, b)) use(1);
if (Boolean(...list)) use(1);
if (Boolean(/* why */ a)) use(1);
if (Boolean(/* why */)) use(1);
if (Boolean(a) && b) use(1);
if (Boolean?.(a)) use(1);
if (new Boolean(a)) use(1);
if (Boolean(use(1), a)) use(1);
use(!Boolean(a), !Boolean(), !(Boolean()), ! /* why */ Boolean(), !Boolean(a || b), !Boolean(a ? 1 : 2));
use(Boolean(!!a), new Boolean(!!a), Boolean(b, !!a), Boolean(Boolean(a)), Boolean(!!(a, b)), Boolean(!!(a || b)));
use(Boolean(a) ? 1 : 2, Boolean(a ? 1 : 2) ? 1 : 2, Boolean(a));
while (Boolean(a)) use(1);
if (Boolean(1)) use(1);
export {};
