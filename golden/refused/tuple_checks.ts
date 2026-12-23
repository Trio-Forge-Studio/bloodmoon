type Row = [number, number];
type Pair = LuaTuple<Row>;
declare function pair(): Pair;
function capture<T>(p: T) { return () => p; }
export {};
// ---
capture(pair());
capture<Pair>(pair());
const fn = capture<Pair>; // differs: Bloodmoon does not read `f<T>` without a call yet
function hold<T extends number[]>(v: T) { return v; } hold(pair());
type Maybe = LuaTuple<[] | Row>;⏎function read(): Maybe { return pair(); }⏎function run<T extends unknown[]>(fn: () => LuaTuple<T>, value: T) { return fn(); }⏎run(read, read());
type Maybe = LuaTuple<[] | Row>;⏎function read(): Maybe { return pair(); }⏎function run<T extends unknown[]>(fn: () => LuaTuple<T>, other: () => T) { return fn(); }⏎run(read, read);
type Read<T extends unknown[]> = (value: T) => LuaTuple<T>;⏎function run<T extends unknown[]>(fn: Read<T>) {}⏎run<Pair>(pair);
interface Reader<T extends unknown[]> {⏎(): LuaTuple<T>;⏎send: (fn: () => T) => number;⏎}⏎declare const read: Reader<Pair>;⏎function run<T extends unknown[]>(fn: Reader<T> | (() => LuaTuple<T>)) {⏎const row: T = fn();⏎return "send" in fn ? fn.send(() => row) : 0;⏎}⏎run<Pair>(read);
interface Reader<T extends unknown[], K> {⏎(): LuaTuple<T>;⏎kind: K;⏎get: () => T;⏎}⏎declare const read: Reader<Pair, "one">;⏎function run<T extends unknown[]>(fn: Reader<T, "one"> | Reader<T, "two">) {⏎return fn.get()[1];⏎}⏎run<Pair>(read);
class Box<T> { constructor(public value: T) {} } export const C = Box<Pair>; // differs: Bloodmoon does not read `f<T>` without a call yet
type Read<T> = () => T;⏎type Get<T, K extends keyof T> = Read<T[K]>;⏎function make<T, K extends keyof T>(v: T, k: K): Get<T, K> { return () => v[k]; }⏎export const read = make({ p: pair() }, "p");
interface Box<T> { read(): T }⏎declare function make<T>(value: T): LuaTuple<[Box<T>]>;⏎function bind<T, K extends keyof T>(v: T, k: K) { return make(v[k]); }⏎const [box] = bind({ p: pair() }, "p");
function read<T, K extends keyof T>(v: T, k: K) { return () => v[k]; }⏎function make<T, A extends keyof T, B extends keyof T>(v: T, a: A, b: B) {⏎return { one: read(v, a), two: read(v, b) };⏎}⏎export const api = make({ p: pair(), n: 1 }, "n", "p");
interface Box<T> { read(): T }⏎type Api<T, K extends keyof T> = Box<Box<T[K]>>;⏎declare function make<T, K extends keyof T>(v: T, key: K): Api<T, K>;⏎const box = make({ p: pair() }, "p");
interface Api<T, K extends keyof T> { read: () => T[K] }⏎declare const api: Api<{ p: Pair }, "p">;⏎export const { read: get } = api;
function make<T, K extends keyof T>(v: T, k: K, ok: boolean) {⏎if (ok) { return { ok: true as const, read: () => v[k] }; }⏎return { ok: false as const };⏎}⏎export const api = make({ p: pair() }, "p", true);
class Box<T> { constructor(public value: T) {} } new Box(pair());
class Box<T> { value?: T; } new Box<Pair>();
xpcall(() => 1, pair);
[1].map(pair);
[1].mapFiltered(() => pair());
[pair()].reduce((a, b) => a);
function read<F extends () => Row>(f: F) { return f(); } read(pair);
const read = async () => pair();
function get<T, K extends keyof T>(obj: T, k: K) { return { child: { read: () => obj[k] } }; }⏎export const api = get({ p: pair() }, "p");
function get<T, K extends keyof T>(obj: T, k: K) { return { read: true ? () => obj[k] : undefined }; }⏎export const api = get({ p: pair() }, "p");
type Many = LuaTuple<Row | [number, number, number]>;⏎type MapRow<A extends number[], V> = { [K in keyof A]: V };⏎function read(): Many { return pair(); }⏎declare function store<T extends number[]>(fn: () => LuaTuple<T>): LuaTuple<[...MapRow<T, () => T>]>;⏎store(read);
type Maybe = LuaTuple<[] | Row>;⏎function read(): Maybe { return pair(); }⏎declare function wrap<T extends number[], U extends [number]>(⏎fn: () => LuaTuple<T>, slots: U⏎): LuaTuple<[true, ...(T extends number[] ? [() => T] : never)]>;⏎wrap(read, [1]);
type Maybe = LuaTuple<[] | Row>;⏎function read(): Maybe { return pair(); }⏎declare function wrap<T extends number[], U extends [number]>(⏎fn: () => LuaTuple<T>, slots: U⏎): LuaTuple<[true, ...({ [K in keyof U]: () => T })]>;⏎wrap(read, [1]);
type Maybe = LuaTuple<[] | Row>;⏎function read(): Maybe { return pair(); }⏎declare function wrap<T extends number[], U extends [number]>(⏎fn: () => LuaTuple<T>, slots: U⏎): LuaTuple<[true, ...({ [K in keyof T]: K extends "0" ? () => T : T[number] })]>;⏎wrap(read, [1]);
type Maybe = LuaTuple<[] | Row>;⏎function read(): Maybe { return pair(); }⏎declare function wrap<T extends number[], U extends [number]>(⏎fn: () => LuaTuple<T>, slots: U⏎): LuaTuple<[true, ...(T extends number[] ? [() => LuaTuple<[() => T]>] : never)]>;⏎wrap(read, [1]);
type Maybe = LuaTuple<[] | Row>;⏎function read(): Maybe { return pair(); }⏎declare function wrap<T extends number[], U extends [number]>(⏎fn: () => LuaTuple<T>, slots: U⏎): LuaTuple<[true, ...(T extends number[] ? [{ read: () => T }] : never)]>;⏎wrap(read, [1]);
type Maybe = LuaTuple<[] | Row>;⏎type Sink<T> = { send: (load: () => T) => number };⏎function read(): Maybe { return pair(); }⏎function send(load: () => Maybe) { return select("#", ...load()); }⏎function run<T extends unknown[]>(this: Sink<T>, fn: () => LuaTuple<T>) {⏎const value: T = fn();⏎return this.send(() => value);⏎}⏎const obj = { run, send };⏎obj.run(read);
type Maybe = LuaTuple<[] | Row>;⏎type Sink<T> = { send: (load: () => T) => number };⏎function read(): Maybe { return pair(); }⏎function send(load: () => Maybe) { return select("#", ...load()); }⏎function run<T extends unknown[], C extends Sink<T>>(fn: () => LuaTuple<T>, sink: C) {⏎const value: T = fn();⏎return sink.send(() => value);⏎}⏎run(read, { send });
type Maybe = LuaTuple<[] | Row>;⏎type Sink<T> = { send: (load: () => T) => number };⏎function read(): Maybe { return pair(); }⏎function send(load: () => Maybe) { return select("#", ...load()); }⏎function make<T extends unknown[]>(fn: () => LuaTuple<T>) {⏎const value: T = fn();⏎return function (this: Sink<T>): LuaTuple<T> {⏎this.send(() => value);⏎return fn();⏎};⏎}⏎const obj = { run: make(read), send };⏎obj.run();
interface Read<T extends unknown[]> { (): LuaTuple<T>; get(): T }⏎declare const read: Read<Pair>;⏎function run<T extends unknown[]>(fn: Read<T>) { return fn.get()[1]; }⏎run<Pair>(read);
interface Read<T extends unknown[]> { (): LuaTuple<T>; [key: string]: () => T }⏎declare const read: Read<Pair>;⏎function run<T extends unknown[]>(fn: Read<T>) { return fn["get"]()[1]; }⏎run<Pair>(read);
interface Read<T extends unknown[]> { (): LuaTuple<T>; [key: number]: () => T }⏎declare const read: Read<Pair>;⏎function run<T extends unknown[]>(fn: Read<T>) { return fn[1]()[1]; }⏎run<Pair>(read);
function store<T extends unknown[]>(fn: () => LuaTuple<T>) {⏎const value: T = fn();⏎const send = (consume: (read: () => T) => number) => consume(() => value);⏎return () => value;⏎}⏎store<Pair>(pair);
function store<T extends unknown[]>(fn: () => LuaTuple<T>) {⏎const value: T = fn();⏎const send = (consume: (read: () => T) => number) => consume(() => value);⏎return send;⏎}⏎store<Pair>(pair);
function store<T extends unknown[]>(fn: () => LuaTuple<T>) {⏎const value: T = fn();⏎const send = (consume: (read: () => T) => number) => consume(() => value);⏎return $tuple(send);⏎}⏎store<Pair>(pair);
interface Box<T> { read(): T }⏎interface Api<T, K extends keyof T> extends Box<T[K]> {}⏎declare const api: Api<{ p: Pair }, "p">;⏎const name = "read";⏎print((api.read())[1]);
interface Box<T> { read: new () => T }⏎interface Api<T, K extends keyof T> extends Box<T[K]> {}⏎declare const api: Api<{ p: Pair }, "p">;⏎const name = "read";⏎new api.read();
interface Box<T> { read(): T }⏎interface Api<T, K extends keyof T> extends Box<T[K]> {}⏎declare const api: Api<{ p: Pair }, "p">;⏎const name = "read";⏎print(((api[name])())[1]);
interface Box<T> { read?: () => T }⏎interface Api<T, K extends keyof T> extends Box<T[K]> {}⏎declare const api: Api<{ p: Pair }, "p">;⏎const name = "read";⏎export const { read: get = pair } = api;
interface Box<T> { read?: () => T }⏎interface Api<T, K extends keyof T> extends Box<T[K]> {}⏎declare const api: Api<{ p: Pair }, "p">;⏎const name = "read";⏎export const { [name]: get } = api;
function show<T>(v: T) { print(v); } const fn: (v: Pair) => void = show;
const fn: <T extends Pair>(p: T) => () => T = capture;
class Box<T> { constructor(public value: T) {} }⏎const C: new (value: Pair) => { value: Pair } = Box;
class Box<T> {⏎constructor(private value: T) {}⏎read() { return this.value; }⏎}⏎declare function load(): typeof Box | undefined;⏎const C: (new (value: Pair) => { read(): Pair }) | undefined = load();
interface Both { (): Row; new (): Pair } declare const both: Both; const C: new () => Row = both;
[1].map<Row>(pair);
const fn = pair satisfies () => Row;
const fn: () => Row = ((pair));
interface Read { (): Row; (s: string): Pair } const f: Read = pair;
function read(): Row { return [3, 4]; }⏎function choose(first: boolean) {⏎if (first) { return pair; }⏎return read;⏎}
function show(fn: () => Pair): number;⏎function show(fn: () => Row): number { return fn()[1]; }⏎print(show(pair));
const fns = [pair, (): Row => pair()];
const fn = true as boolean ? pair : (): Row => pair();
const fn: (p: Pair) => () => Pair = capture;
function box<T>(p: T) { return { read: () => p }; }⏎const fn: (p: Pair) => { read: () => Pair } = box;
function read(): Pair; function read(): Row { return pair(); }
function get(v: Pair): () => Pair; function get<T>(v: T) { return () => v; }
function read(): Pair | undefined { return pair(); }
declare function read(): Pair | undefined; read();
declare const C: new () => Pair | undefined; new C();
