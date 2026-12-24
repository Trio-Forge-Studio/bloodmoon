// Casts and assignments of what a conditional type with infer gives, and of the keys of it.
// ---
type EM<T, K> = ExcludeMembers<{ [P in keyof T]: P extends K ? number : undefined }, undefined>;⏎export function f<T extends object, K extends keyof T, U>(q: { [P in K]: number }, u: U, k: K) {⏎  ({} as Reconstruct<UnionToIntersection<{ [P in K]: number }>>) as EM<T, K>;⏎}
// ---
type EM<T, K> = ExcludeMembers<{ [P in keyof T]: P extends K ? number : undefined }, undefined>;⏎export function f<T extends object, K extends keyof T, U>(q: { [P in K]: number }, u: U, k: K) {⏎  ({} as UnionToIntersection<{ [P in K]: number }>) as EM<T, K>;⏎}
// ---
export function f<T extends object, K extends keyof T, U>(q: { [P in K]: number }, u: U, k: K) {⏎  ({} as Reconstruct<UnionToIntersection<{ [P in K]: number }>>) as { [P in K]: number };⏎}
// ---
export function f<T extends object, K extends keyof T, U>(q: { [P in K]: number }, u: U, k: K) {⏎  ({} as Reconstruct<UnionToIntersection<{ [P in K]: number }>>) as { [P in K]: string };⏎}
// ---
export function f<T extends object, K extends keyof T, U>(q: { [P in K]: number }, u: U, k: K) {⏎  ({} as Reconstruct<UnionToIntersection<U>>) as { [P in K]: string };⏎}
// ---
export function f<T extends object, K extends keyof T, U>(q: { [P in K]: number }, u: U, k: K) {⏎  ({} as Reconstruct<UnionToIntersection<U>>) as T;⏎}
// ---
export function f<T extends object, K extends keyof T, U>(q: { [P in K]: number }, u: U, k: K) {⏎  ({} as Reconstruct<U>) as { [P in K]: string };⏎} // wording: the lines that say why
// ---
export function f<T extends object, K extends keyof T, U>(q: { [P in K]: number }, u: U, k: K) {⏎  ({} as Reconstruct<U>) as { [P in keyof T]: string };⏎} // wording: the lines that say why
// ---
export function f<T extends object, K extends keyof T, U>(q: { [P in K]: number }, u: U, k: K) {⏎  ({} as { [P in K]: string }) as Reconstruct<U>;⏎} // wording: the lines that say why
// ---
export function f<T extends object, K extends keyof T, U>(q: { [P in K]: number }, u: U, k: K) {⏎  k as keyof UnionToIntersection<{ [P in K]: number }>;⏎}
// ---
export function f<T extends object, K extends keyof T, U>(q: { [P in K]: number }, u: U, k: K) {⏎  k as keyof UnionToIntersection<U>;⏎}
// ---
export function f<T extends object, K extends keyof T, U>(q: { [P in K]: number }, u: U, k: K) {⏎  ({} as keyof UnionToIntersection<U>) as K;⏎}
// ---
export function f<T extends object, K extends keyof T, U>(q: { [P in K]: number }, u: U, k: K) {⏎  ({} as keyof U) as K;⏎} // wording: the lines that say why
// ---
export function f<T extends object, K extends keyof T, U>(q: { [P in K]: number }, u: U, k: K) {⏎  k as keyof U;⏎} // wording: the lines that say why
// ---
export function f<T extends object, K extends keyof T, U>(q: { [P in K]: number }, u: U, k: K) {⏎  const a: keyof UnionToIntersection<U> = k;⏎} // wording: shown without its alias
// ---
export function f<T extends object, K extends keyof T, U>(q: { [P in K]: number }, u: U, k: K) {⏎  const b: keyof UnionToIntersection<{ [P in K]: number }> = k;⏎} // wording: shown without its alias
// ---
export function f<T extends object, K extends keyof T, U>(q: { [P in K]: number }, u: U, k: K) {⏎  const c: K = {} as keyof UnionToIntersection<{ [P in K]: number }>;⏎}
// ---
export function f<T extends object, K extends keyof T, U>(q: { [P in K]: number }, u: U, k: K) {⏎  const d: 1 = {} as keyof UnionToIntersection<{ [P in K]: number }>;⏎}
// ---
type Own<T extends Callback> = (...args: Parameters<T>) => void;⏎function a<T extends Own<T>>(p: Parameters<T>, t: T) {⏎  const x: readonly unknown[] = p;⏎}
// ---
type Own<T extends Callback> = (...args: Parameters<T>) => void;⏎function a<T extends Own<T>>(p: Parameters<T>, t: T) {⏎  for (const q of p) print(q);⏎}
// ---
type Own<T extends Callback> = (...args: Parameters<T>) => void;⏎function a<T extends Own<T>>(p: Parameters<T>, t: T) {⏎  t(...p);⏎}
// ---
type Own<T extends Callback> = (...args: Parameters<T>) => void;⏎function a<T extends Own<T>>(p: Parameters<T>, t: T) {⏎  const s = [...p]; const n: 1 = s;⏎}
// ---
type Own<T extends Callback> = (...args: Parameters<T>) => void;⏎function a<T extends Own<T>>(p: Parameters<T>, t: T) {⏎  const n: 1 = p.size();⏎}
// ---
type Own<T extends Callback> = (...args: Parameters<T>) => void;⏎function a<T extends Own<T>>(p: Parameters<T>, t: T) {⏎  const m: 1 = p[0];⏎} // wording: shown without its alias
// ---
type Own<T extends Callback> = (...args: Parameters<T>) => void;⏎function a<T extends Own<T>>(p: Parameters<T>, t: T) {⏎  const z: 1 = p;⏎}
// ---
function b<T extends new () => InstanceType<T>>(p: InstanceType<T>, t: T) {⏎  const n: 1 = p;⏎}
// ---
function b<T extends new () => InstanceType<T>>(p: InstanceType<T>, t: T) {⏎  p.foo;⏎}
// ---
function b<T extends new () => InstanceType<T>>(p: InstanceType<T>, t: T) {⏎  return new t() || p;⏎}
// ---
function b<T extends new () => InstanceType<T>>(p: InstanceType<T>, t: T) {⏎  const o: 1 = p || 1;⏎} // wording: shown without its alias
