declare const obj: { [key: string]: number };
declare let x: number;
export {};
// ---
const { 0n: value } = obj;
const { #x: value } = obj;
({ 0n: x } = obj);
({ #x: x } = obj);
for ({ 0n: x } of [obj]) {}
[{ 0n: x }] = [obj];
({ a: { 0n: x } } = { a: obj });
x = print({ a: { 0n: 1 } }) ?? 1;
function f({ 0n: value }: { [key: string]: number }) { return value; }
for (const { #x: value } of [obj]) { print(value); }
const o = { 0n: 1 };
const { 0n: value = 1, ...rest } = obj;
const o = { 0n() { return 1; } };
class C { 0n = 1; static 1n = 2; }
class C { 0n() {} }
interface I { 0n: number; readonly 1n?: string }
type T = { 0n: number };
