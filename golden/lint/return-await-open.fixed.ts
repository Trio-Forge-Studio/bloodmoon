// rules: @typescript-eslint/return-await ["always"]
// fixes differ: with `await` a type parameter becomes an `Awaited<T>`, which is no `T`
export async function a<T>(p: Promise<T>): Promise<T> { return await p; }
export async function b<T>(p: Promise<T | undefined>): Promise<T | undefined> { return await p; }
export async function c<T>(p: Promise<Array<T>>) { return await p; }
export async function d<T>(p: Promise<T>, n: Promise<number>) { return p ? await n : p; }
export async function e<T extends object, K extends keyof T>(p: Promise<T[K]>): Promise<T[K]> { return await p; }
export async function f<T>(p: Promise<T>): Promise<T> { try { return p; } catch { return await p; } }
export const g = async <T>(p: Promise<T>): Promise<T> => await p;
export async function h<T>(p: Promise<T>, n: Promise<number>): Promise<number> { print(p); return await n; }
