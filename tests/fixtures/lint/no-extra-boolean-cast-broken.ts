// rules: no-extra-boolean-cast
// fixes differ: a function that is always there cannot be tested, and a statement is taken for a part of the one before
declare const a: number | undefined;
declare const made: () => number;
declare const later: Promise<number>;
declare let v: number;
declare function use(...args: Array<unknown>): number;

if (!!made) use(1);
use(!!made ? 1 : 2);
if (!!later) use(1);
use(1)
!!(v = 1) ? use(1) : use(2)
use(1)
!![a] ? use(1) : use(2)
use(1)
!!`${a}` ? use(1) : use(2)
use(1)
!!-v ? use(1) : use(2);
!!{ a }.a ? use(1) : use(2);
use(() => !!{ a }.a ? 1 : 2);
export {};
