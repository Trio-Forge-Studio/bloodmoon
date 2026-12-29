// rules: @typescript-eslint/no-misused-promises [{ "checksConditionals": false, "checksSpreads": false, "checksVoidReturn": { "arguments": false, "attributes": false, "properties": false } }]
declare const p: Promise<number>;
declare const maybe: Promise<number> | undefined;
declare const either: Promise<number> | number;
declare const list: Array<number>;
declare const event: RBXScriptSignal<(part: BasePart) => void>;
declare function make(): Promise<number>;
declare function take(f: () => void): void;
declare function gives(f: () => unknown): void;
declare function both(f: () => void | Promise<void>): void;
declare function rest(...all: Array<() => void>): void;
declare function use(...args: Array<unknown>): void;
interface Late { run(): Promise<void>; go: () => Promise<void> }
interface Wide extends Handler { done: () => Promise<void> }
declare const taken: { (f: () => void): void; (f: () => Promise<void>): void };
declare const oneOf: (f: (() => void) | number, ...more: [string, () => void]) => void;
declare const makes: () => () => void;
declare class Runner { public constructor(f: () => void); public go(): void; public static still(): void }
declare const pairs: LuaTuple<[number, string]>;
declare function run(): Promise<void>;
interface Handler { run(): void; done: () => void }
if (p) use(1);
if (maybe) use(1);
if (either) use(1);
if (!p) use(1);
while (make()) use(1);
use(p ? 1 : 2, p && 1, p || 1, p ?? 1, !maybe);
if (p === undefined) use(1);
take(async () => {});
take(make);
take(() => make());
gives(async () => {});
both(async () => {});
rest(async () => {}, () => {});
event.Connect(async (part) => { await p; use(part); });
event.Connect((part) => use(part));
task.spawn(async () => { await p; });
task.delay(1, make);
list.forEach(async (n) => { await p; use(n); });
list.filter(async (n) => n > 1);
const a: () => void = async () => {};
const b: Handler = { run: async () => {}, done: async () => {} };
const c: Handler = { async run() {}, done: make };
let d: () => void = () => {};
d = async () => {};
class Runs implements Handler { async run() {} done = async () => {}; }
class Base { go(): void {} }
class Sub extends Base { async go() {} }
function e(): () => void { return async () => {}; }
use({ ...p }, { ...make() });
new Promise<void>(async (done) => { await p; done(); });
taken(async () => {});
oneOf(async () => {}, "a", async () => {});
new Runner(async () => {});
p.finally(async () => {});
p.then(async () => {});
if (p && a) use(1);
if (a && (p || 1)) use(1);
if (p ?? 1) use(1);
use(p && a && 1, !(p && a), (p || a) ?? 1);
do use(1); while (p);
for (; p; ) use(1);
[1, 2].some(make);
pairs.find(async () => true);
let g: Handler | undefined;
g = { run: () => make(), done: () => use(1) };
g = { run, done: async function (): Promise<void> {} };
const h = { run: async () => {} };
const i: { f?: () => void } = { f: async () => {} };
const j: Array<() => void> = [async () => {}];
class Third extends Runner { public async go() {} public static async still() {} public other() {} }
class Fourth implements Late { public async run() {} public go = async () => {}; }
function k(): (() => void) | undefined { if (maybe) return make; return async () => {}; }
const l = (): (() => void) => async () => {};
const m = (): (() => void) => { return async () => {}; };
use(h, i, j, Third, Fourth, k, l, m, { ...maybe }, [...[p]], makes);
interface Never { x: number }
export { a, b, c, d, e, Runs, Sub };
