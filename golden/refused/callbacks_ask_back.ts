// What a callback returns is asked for where it must be known, and that is a circle when it asks back.
// ---
declare class Horn { constructor(options: { count?: () => number }); id: number }⏎export const horn = new Horn({ count: () => horn.id });
declare class Horn { constructor(options: { count?: () => unknown }); id: number }⏎export const horn = new Horn({ count: () => horn.id });
declare function gen<T>(run: () => T): { stop(): number; value: T };⏎export const made = gen(() => made.stop());
declare function counted(run: () => number): { stop(): string };⏎export const made = counted(() => made.stop());
