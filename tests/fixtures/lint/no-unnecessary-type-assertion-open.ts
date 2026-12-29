// rules: @typescript-eslint/no-unnecessary-type-assertion
interface Shape { readonly n: number }
type Inputs = { readonly [key: string]: number | undefined };
type Keys<T extends Inputs> = Extract<keyof T, string>;
type Shapes<T extends Inputs> = Readonly<Record<Keys<T>, Shape>>;
declare function isRecord(v: unknown): v is Record<string | number, unknown>;
export function guarded<T extends object, K extends keyof T>(o: T, k: K, f: (v: NonNullable<T[K]>) => T[K] | undefined) {
	if (o[k] !== undefined) {
		const own = o[k]!;
		o[k] = f(o[k]!)!;
		print(own);
	}
}
export function plain<V, D extends defined>(v: V, f: (v: NonNullable<V>) => void, d: D) {
	if (v !== undefined) f(v!);
	if (v !== undefined && v !== null) f(v!);
	print(v!, d!);
}
export function named<T extends Inputs>(left: Shapes<T>, right: Shapes<T> | undefined): Shape | undefined {
	for (const [k] of pairs(left as Record<string, Shape>)) print(k);
	return (right as Record<string, Shape>)["a"] ?? (left as Shapes<T>)["b" as Keys<T>];
}
export function indexed(v: unknown, w: unknown): boolean {
	if (!isRecord(v) || !isRecord(w)) return false;
	const part = w as Partial<typeof v>;
	const same = w as Record<string | number, unknown>;
	return (v as Record<number, unknown>)[1] === part && same !== undefined;
}
export function merged<T>(base: T, over?: Partial<T>): Array<unknown> {
	if (over === undefined) return [];
	const [k, v] = next(over as object);
	return [k, v, base];
}
interface Kinds { one: Array<number>; two: Array<string> }
export function chosen<K extends keyof Kinds>(all: Partial<{ [N in keyof Kinds]: Kinds[N] }>, k: K, f: (v: Kinds[K]) => void) {
	const own = all[k];
	if (own) f(own as Kinds[K]);
}
declare const loose: any;
export const said = loose(1, k() as string), made = new loose(k() as string), later = loose.a?.(k() as string);
declare function k(): string | number;
const all = {} as Record<string, Callback>;
export const back = (): { a?: (...a: Array<unknown>) => void } => { return all as { a?: (...a: Array<unknown>) => void }; };
