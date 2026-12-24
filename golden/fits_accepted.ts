// Types that TypeScript's own tests take, each in a namespace of its own.
export namespace LongTuples {
	type T0 = [any, any, any, any, any, any, any, any]; type T3 = [...T0, ...T0]; type T4 = [...T3, ...T3]; type T5 = [...T4, ...T4];
	type T6 = [...T5, ...T5]; type T7 = [...T6, ...T6]; type T8 = [...T7, ...T7]; type T9 = [...T8, ...T8];
}
export namespace Boxes {
	type RecBox<T> = T | Box<RecBox<T>>; interface Box<T> { value: T };
	type InfBox<T> = Box<InfBox<T>>;
	declare function unbox<T>(box: RecBox<T>): T;
	declare let b3: InfBox<string>; declare let b4: { value: { value: { value: typeof b4 }}};
	export function run() {
		unbox(b3); unbox(b4);
		unbox({ value: { value: { value: { value: { value: { value: 5 }}}}}});
	}
}
export namespace Unpacked {
	type Unpack1<T> = T extends (infer U)[] ? Unpack1<U> : T; type Unpack2<T> = T extends (infer U)[] ? Unpack2<U> : T;
	function f20<T, U extends T>(x: Unpack1<T>, y: Unpack2<T>) { x = y; y = x; f20(y, x); }
}
export namespace Constrained {
	class Foo {
		myFunc<T extends Foo>(arg: T) {}
	}
	class Bar {
		myFunc<T extends Bar>(arg: T) {}
	}
	export function run() {
		const myVar: Foo = new Bar();
	}
}
export namespace Keys {
	type Test1<K1 extends keyof any, K2 extends keyof any> =
		MustBeKey<Extract<K1, keyof any> & K1 & K2>;
	type Test2<K1 extends keyof any, K2 extends keyof any> =
		MustBeKey<K1 & K2 & Extract<K1, keyof any>>;
	type MustBeKey<K extends keyof any> = K;
	type AnyKey = number | string | symbol;
	type ReturnTypeKeyof<Obj extends object> = Obj extends object
		? [keyof Obj] extends [never]
			? never
			: { [Key in keyof Obj as string]-?: () => Key }[string]
		: never;
	type KeyIfSignatureOfObject<
		Obj extends object,
		Key extends AnyKey,
		ReturnTypeKeys = ReturnTypeKeyof<Obj>,
	> = ReturnTypeKeys extends () => Key ? ((() => Key) extends ReturnTypeKeys ? Key : never) : never;
	export type Reduced1<Obj extends object, Key extends AnyKey, Value, ObjKeys extends keyof Obj = keyof Obj> =
		Key extends KeyIfSignatureOfObject<Obj, Key>
			? Key extends ObjKeys
				? { [K in Key]: Value }
				: never
			: never;
	export type Reduced2<Obj extends object, Key extends AnyKey, Value, ObjKeys extends keyof Obj = keyof Obj> =
		Key extends AnyKey
			? Key extends KeyIfSignatureOfObject<Obj, Key>
				? Key extends ObjKeys
								? { [K in Key]: Value }
								: never
				: never
			: never;
}
export namespace Indexes {
	type KeysWithoutStringIndex<T> =
		{ [K in keyof T]: string extends K ? never : K } extends { [_ in keyof T]: infer U }
		? U
		: never
	type test = KeysWithoutStringIndex<{ [index: string]: string; foo: string; bar: 'baz' }>
	export type RemoveIdxSgn<T> = Pick<T, KeysWithoutStringIndex<T>>
}
export namespace Distributed {
	type Foo<K> = K extends unknown ? { a: number } : unknown
	const createDefaultExample = <K,>(x: K): Foo<K> & { x: K; } => {
		return { a: 1, x: x };
	}
}
export namespace Meets {
	type T00<K extends "a" | "b"> = K & "a";
	type T01<K extends "a" | "b"> = K & "c";
	type T02<K extends "a" | "b"> = K & string;
	type T10<K extends string> = K & "a";
	type T11<K extends string> = K & "c";
	type T12<K extends string> = K & string;
	type T20<K extends "a" | "b" | "c"> = K & ("a" | "b" | "c");
	type T21<K extends "a" | "b" | "c"> = ("a" | "b" | "c") & K;
	type T22<K extends "a" | "b" | "c"> = K & ("a" | "b");
	type T23<K extends "a" | "b" | "c"> = ("a" | "b") & K;
	type T30<K extends "a" | "b"> = K & ("a" | "b" | "c");
	type T31<K extends "a" | "b"> = ("a" | "b" | "c") & K;
	type T32<K extends "a" | "b"> = K & ("a" | "b");
	type T33<K extends "a" | "b"> = ("a" | "b") & K;
	type T40<K extends {}> = K & undefined;
	type T41<K extends {}> = K & null;
	type T42<K extends {}> = K & object;
	type T43<K extends {}> = K & {};
	type T50<K extends "a" | 0> = K & "a";
	type T51<K extends "a" | 0> = K & "b";
	type T52<K extends "a" | 0> = K & string;
	type T53<K extends "a" | 0> = K & 0;
	type T54<K extends "a" | 0> = K & 1;
	type T55<K extends "a" | 0> = K & number;
	type T60<T extends "a" | "b", U extends T> = U & "a";
	type T61<T extends "a" | "b", U extends T> = U & ("a" | "b");
	type T62<T extends "a" | "b", U extends T> = U & ("a" | "b" | "c");
	type T63<T extends "a" | "b", U extends T> = U & string;
	type T70<T extends "a" | "b", U extends T | "c"> = U & "a";
	type T71<T extends "a" | "b", U extends T | "c"> = U & ("a" | "b");
	type T72<T extends "a" | "b", U extends T | "c"> = U & ("a" | "b" | "c");
	type T73<T extends "a" | "b", U extends T | "c"> = U & string;
	declare function isA(x: any): x is "a";
	declare function isB(x: any): x is "b";
	declare function isC(x: any): x is "c";
	function foo<K extends "a" | "b">(x: K) {
		if (isA(x)) {
		x;
		}
		if (isB(x)) {
		x;
		}
		if (isC(x)) {
		x;
		}
		if (isA(x) || isB(x)) {
		x;
		}
		if (!(isA(x) || isB(x))) {
		return;
		}
		x;
	}
	type OptionOne = {
		kind: "one";
		s: string;
	};
	type OptionTwo = {
		kind: "two";
		x: number;
		y: number;
	};
	type Options = OptionOne | OptionTwo;
	type OptionHandlers = {
		[K in Options['kind']]: (option: Options & { kind: K }) => string;
	}
	const optionHandlers: OptionHandlers = {
		"one": option => option.s,
		"two": option => option.x + "," + option.y,
	};
	function handleOption<K extends Options['kind']>(option: Options & { kind: K }): string {
		const kind = option.kind;
		const handler = optionHandlers[kind];
		return handler(option);
	};
}
export namespace Rests {
	type SS1 = string;
	type SS2 = "1" | "2" | "3";
	class I<SS extends string>{
		f() {
			let w: [...args: { [S in SS]: [a: number]; }[SS]] = [1];
			let x: [t: "AAA", ...args: { [S in SS]: [a: number]; }[SS]] = ["AAA", 1];
		}
	}
	export function run() {
		let y: [t: "AAA", ...args: { [S in SS1]: [a: number]; }[SS1]] = ["AAA", 1];
		let z: [t: "AAA", ...args: { [S in SS2]: [a: number]; }[SS2]] = ["AAA", 1];
	}
}
export namespace Passed {
	declare const f: <T>(f: (x: T) => unknown) => (x: T) => unknown;
	declare const g: <T extends unknown>(x: { foo: T }) => unknown;
	export function run() {
		const h = f(g);
		type FirstParameter<T> = T extends (x: infer P) => unknown ? P : unknown;
		type X = FirstParameter<typeof h>["foo"];
	}
}
export namespace Results {
	type Results<T> = {
		[K in keyof T]: {
		data: T[K];
		onSuccess: (data: T[K]) => void;
		};
	};
	type Errors<E> = {
		[K in keyof E]: {
		error: E[K];
		onError: (data: E[K]) => void;
		};
	};
	declare function withTupleLike<T extends { 0: unknown }, E extends { 0: unknown }>(
		arg: Results<T> & Errors<E>
	): [T, E];
	export function run() {
		const res = withTupleLike([
			{
			data: "foo",
			onSuccess: (dataArg) => {
					dataArg;
			},
			error: 404,
			onError: (errorArg) => {
					errorArg;
			},
			},
			{
			data: true,
			onSuccess: (dataArg) => {
					dataArg;
			},
			error: 500,
			onError: (errorArg) => {
					errorArg;
			},
			},
		]);
	}
}
export namespace Fields {
	class Bar<T> {
		num!: number;
		Value = callme(this).num;
		Field: number = callme(this).num;
	}
	declare function callme(x: Bar<any>): Bar<any>;
	declare function callme(x: object): string;
}
export namespace Foos {
	class Bar<T> {
		num!: number;
		Value = callme(new Foo(this)).bar.num;
		Field: number = callme(new Foo(this)).bar.num;
	}
	declare function callme(x: Foo<any>): Foo<any>;
	declare function callme(x: object): string;
	class Foo<T> {
		bar!: Bar<T>;
		constructor(bar: Bar<T>) {
			this.bar = bar;
		}
	}
}
export namespace Contexts {
	interface Foo<A> {
		a: A;
		b: (x: A) => void;
	}
	declare function canYouInferThis<A>(fn: () => Foo<A>): A;
	function goofus <ARGS extends any[]> (f: (...args: ARGS) => any ) {}
	export function run() {
		const result = canYouInferThis(() => ({
			a: { BLAH: 33 },
			b: x => { }
		}))
		result.BLAH;
		goofus((a: string) => ({ dog() { return a; } }));
		goofus((a: string) => ({ dog: function() { return a; } }));
	}
}
