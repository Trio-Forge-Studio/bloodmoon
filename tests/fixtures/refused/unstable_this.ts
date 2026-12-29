export {};
// ---
function callback<T>(this: T extends string ? void : defined, value: number) { return value + 1; } callback<string>(41);
function make<T>() { return { method(this: T extends undefined ? never : T, value: number) { return value + 1; } }; }⏎make<void>().method(41);
function make<T>() { return { method(this: T extends string ? never : void, value: number) { return value + 1; } }; }⏎make<number>().method(41);
function nonTupleTarget<T>(this: [T] extends T ? never : T) {}
function twoCheckElements<T>(this: [T, number] extends [void, T] ? never : T) {}
function twoTargetElements<T>(this: [T] extends [defined, T?] ? never : T) {}
function swapped<T>(this: T extends void ? T : never) {}
function member<T extends { at: unknown }>(this: T["at"]) {}
function open<T>(this: T[keyof T]) {}
function x<T extends number | string>(p: T extends number ? CFrameConstructor : typeof Map) { ({}) instanceof p; }
function x<T extends { p: CFrameConstructor }>(p: T["p"]) { ({}) instanceof p; }
