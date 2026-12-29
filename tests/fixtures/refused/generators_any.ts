declare function use(x: unknown): void;
// ---
const f: () => any = function* () { const x = yield 2; };
const f: () => any = function* () { (yield 2)!; };
const f: () => any = function* () { yield 2; };
const f: () => any = function* () { use(yield 2); };
const f: () => any = function* () { const x: number = yield 2; };
const f: () => unknown = function* () { const x = yield 2; };
const f: () => Generator<number, void, string> = function* () { const x: number = yield 2; };
const o: { m(): any } = { *m() { const x = yield 2; } };
function* f(): any { const x = yield 2; }
const f: () => any = function* () { yield (x => x); };
