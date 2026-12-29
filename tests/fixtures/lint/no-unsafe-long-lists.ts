// rules: @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-argument, @typescript-eslint/no-unsafe-return
// Lists of more than four elements, held against a written type: whether what is said hangs on their common type.
class Box<T> {
	constructor(public held: T) {}
}
class A extends Box<string> {
	ownA = 1;
}
class B extends Box<string> {
	ownB = 1;
}
class C extends Box<string> {
	ownC = 1;
}
class D extends Box<string> {
	ownD = 1;
}
class E extends Box<string> {
	ownE = 1;
}
class F extends Box<string> {
	ownF = 1;
}
class G extends Box<string> {
	ownG = 1;
}
class More extends A {
	more = 1;
}
declare const loose: Box<any>, one: any, a: A, b: B, c: C, d: D, e: E, f: F, g: G, more: More;
declare function take(list: Box<string>[], other?: Box<number>[]): void;
declare function take_all(...lists: Box<string>[][]): void;

export const many: Box<string>[] = [loose, a, b, c, d, e, f, g];
export let many_later: ReadonlyArray<Box<string>>;
many_later = [loose, a, b, c, d, e, f, g];
take([loose, a, b, c, d, e, f, g]);
take_all([loose, a, b, c, d, e, f, g], [loose, a, b, c, d, e, f, g]);
export function many_back(): Box<string>[] {
	return [loose, a, b, c, d, e, f, g];
}
export const many_arrow = (): Box<string>[] => [loose, a, b, c, d, e, f, g];
export class ManyField {
	list: Box<string>[] = [loose, a, b, c, d, e, f, g];
}

export const last: Box<string>[] = [a, more, b, c, d, e, f, g, loose];
export let last_later: ReadonlyArray<Box<string>>;
last_later = [a, more, b, c, d, e, f, g, loose];
take([a, more, b, c, d, e, f, g, loose]);
take_all([a, more, b, c, d, e, f, g, loose], [a, more, b, c, d, e, f, g, loose]);
export function last_back(): Box<string>[] {
	return [a, more, b, c, d, e, f, g, loose];
}
export const last_arrow = (): Box<string>[] => [a, more, b, c, d, e, f, g, loose];
export class LastField {
	list: Box<string>[] = [a, more, b, c, d, e, f, g, loose];
}

export const same: Box<string>[] = [loose, loose, loose, loose, loose, loose];
export let same_later: ReadonlyArray<Box<string>>;
same_later = [loose, loose, loose, loose, loose, loose];
take([loose, loose, loose, loose, loose, loose]);
take_all([loose, loose, loose, loose, loose, loose], [loose, loose, loose, loose, loose, loose]);
export function same_back(): Box<string>[] {
	return [loose, loose, loose, loose, loose, loose];
}
export const same_arrow = (): Box<string>[] => [loose, loose, loose, loose, loose, loose];
export class SameField {
	list: Box<string>[] = [loose, loose, loose, loose, loose, loose];
}

export const with_any: Box<string>[] = [a, b, c, d, e, one, f, g];
export let with_any_later: ReadonlyArray<Box<string>>;
with_any_later = [a, b, c, d, e, one, f, g];
take([a, b, c, d, e, one, f, g]);
take_all([a, b, c, d, e, one, f, g], [a, b, c, d, e, one, f, g]);
export function with_any_back(): Box<string>[] {
	return [a, b, c, d, e, one, f, g];
}
export const with_any_arrow = (): Box<string>[] => [a, b, c, d, e, one, f, g];
export class With_anyField {
	list: Box<string>[] = [a, b, c, d, e, one, f, g];
}

export const right: Box<string>[] = [a, more, b, c, d, e, f, g];
export let right_later: ReadonlyArray<Box<string>>;
right_later = [a, more, b, c, d, e, f, g];
take([a, more, b, c, d, e, f, g]);
take_all([a, more, b, c, d, e, f, g], [a, more, b, c, d, e, f, g]);
export function right_back(): Box<string>[] {
	return [a, more, b, c, d, e, f, g];
}
export const right_arrow = (): Box<string>[] => [a, more, b, c, d, e, f, g];
export class RightField {
	list: Box<string>[] = [a, more, b, c, d, e, f, g];
}
