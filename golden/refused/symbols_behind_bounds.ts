export {};
declare const mark: symbol; declare const some: symbol | undefined; declare const either: string | symbol; declare const loose: any;
interface Table { a: number; b: string }
let text = "";
// ---
function f<T, K extends keyof T>(of: T, key: K) { return `${key}`; }
function f<T>(of: T, key: keyof T) { return `a ${key} b`; }
function f<T, K extends keyof T>(of: T, key: K) { return "a" + key; }
function f<T, K extends keyof T>(of: T, key: K) { return key + "a"; }
function f<T, K extends keyof T>(of: T, key: K) { text += key; }
function f<T extends string | symbol>(key: T) { return `${key}`; }
function f<T extends symbol>(key: T) { return `${key}` + key; }
function f<T extends string>(key: T | symbol) { return `${key}`; }
function f<T extends object>(of: T) { for (const [key] of pairs(of)) print(`${key as keyof T}`); }
function f<T, K extends keyof T>(of: T, key: K) { return key < "a"; }
function f<T, K extends keyof T>(of: T, key: K) { return -key; }
function f<T, K extends keyof T>(of: T, key: K) { return +key; }
function f<T, K extends keyof T>(of: T, key: K) { return ~key; }
function f<T, K extends keyof T & string>(of: T, key: K) { return `${key}` + key; }
function f<T, K extends Extract<keyof T, string>>(of: T, key: K) { return `${key}` + key; }
function f<T, K extends Exclude<keyof T, string>>(of: T, key: K) { return `${key}`; }
function f<K extends keyof Table>(key: K) { return `${key}` + key; }
function f<T extends Table, K extends keyof T>(key: K) { return `${key}`; }
function f<T extends string>(of: Record<T, number>, key: keyof Record<T, number>) { return `${key}`; }
function f<T>(key: T) { return `${key}`; }
function f<T extends unknown>(key: T) { return "a" + key; }
function f<T extends string | number>(key: T) { return `${key}` + key; }
function f<T, K extends keyof T>(of: T, key: K) { return `${tostring(key)}` + `${key as string}`; }
function f<T, K extends keyof T>(of: T, key: K) { if (typeIs(key, "string")) return `${key}`; }
function f<T, K extends keyof T>(of: T, key: K): `${K & string}` { return `${key}` as never; }
function f<T extends Record<string | number | symbol, unknown>>(of: T, key: keyof T) { return `${key}`; }
class A<T> { constructor(private key: keyof T) {} name() { return `${this.key}`; } }
text += mark;
text = `${either}`;
const n = -some;
const n = +some;
const n = +mark;
const s = loose + mark;
const s = `${mark as symbol & { a: 1 }}`;
function f<T extends symbol>(key: T | string) { return `${key}`; }
function f<T, K extends keyof T>(of: T, key: K | string) { return "a" + key; }
