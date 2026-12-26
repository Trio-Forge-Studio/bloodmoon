// rules: @typescript-eslint/prefer-optional-chain
// fixes differ: the real rule's change what the program does
declare let text: string | undefined;
declare let count: number | undefined;
declare let big: bigint | undefined;
declare let flag: boolean | undefined;
declare let loose: any;
declare let dark: unknown;
declare let thing: object | undefined;
declare let blank: {} | undefined;
declare let gone: void;
declare let never: never;
declare let no: false | { b: string };
declare let none: "" | { b: string } | undefined;
declare let zero: 0 | { b: string };
declare let one: 1 | { b: string } | undefined;
declare let yes: true | { b: string } | undefined;
declare let brand: (string & { _brand: 1 }) | undefined;
declare let sign: symbol | undefined;
declare let pick: "a" | "b" | undefined;
enum Word { Empty = "", Full = "a" }
enum Count { None, One }
declare let word: Word | undefined;
declare let step: Count | undefined;
interface Loose { a?: { b?: string }; toString(): string }
declare function use(...args: Array<unknown>): void;
function all() {
	use(text && text.size(), count && count.toFixed(), big && big.toString(), flag && flag.valueOf(), loose && loose.b, loose && loose.b && loose.b.c);
	use(!text || !text.size(), !count || !count.toFixed(), !big || !big.toString(), !flag || !flag.valueOf(), !loose || !loose.b);
	use(thing && thing.toString(), blank && blank.toString(), gone && gone, never && never.b, brand && brand.size(), sign && sign.toString(), pick && pick.size());
	use(no && no.b, !no || no.b, !no || !no.b, none && none.b, !none || !none.b, zero && zero.b, !zero || !zero.b, one && one.valueOf(), yes && yes.valueOf());
	use(word && word.size(), !word || !word.size(), step && step.toString(), !step || !step.toString(), loose != null && loose.b, loose !== undefined && loose.b);
	use(dark && (dark as Loose).a, (dark as Loose) && (dark as Loose).a, (dark as Loose).a && (dark as Loose).a!.b);
}
function open<T extends Loose | undefined, U extends Loose, V, K extends keyof Loose>(t: T, u: U, v: V, key: K, x: U["a"], y: U[K], z: Array<U> | undefined, w: Partial<U> | undefined) {
	use(t && t.a, u && u.a, u.a && u.a.b, x && x.b, y && y.toString(), z && z[0], z && z[0].a, w && w.a, w && w.a && w.a.b, v && v, t !== undefined && t.a !== undefined, u[key] && u[key].toString());
	use(!t || !t.a, !x || !x.b, x !== undefined && x.b !== undefined);
}
