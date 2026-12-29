export {};
declare function dec<T>(target: T): T; declare function open(): { close(): void }; declare let using: number;
// ---
@dec using 1
@dec using x
@dec using;
@dec let;
@dec using = 1;
@dec⏎using 1;⏎@dec⏎using x;
@dec @dec using 1
@dec const 1
@dec let 1
@dec 1
@dec x = 1;
using 1
using = 1;
@dec export using 1
