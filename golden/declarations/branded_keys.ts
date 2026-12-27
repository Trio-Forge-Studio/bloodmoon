// The key of a mapped type that is an intersection is put together anew, and has no name of an alias then.
type Id<T> = number & { readonly brand: unique symbol; readonly of: T };
type Word = string & { readonly word: true };
declare const id: Id<1>;
declare const other: Id<2>;
declare const word: Word;

const byId: { [K in typeof id]?: 1 } = {};
const byEither: { [K in Id<1> | Id<2>]?: K } = {};
const byWord: Record<Word, 1> = {};
const byOpen: { [K in (string & {}) | "a"]?: 1 } = {};
const list = { a: id, b: other };

export const one = byId;
export const either = byEither;
export const words = byWord;
export const open = byOpen;
export const both = { byId, byWord };
export const all: { [K in (typeof list)[keyof typeof list]]?: 1 } = {};
export const again = all;
export const held = [id];
