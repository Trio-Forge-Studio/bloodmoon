// The signatures of a decorator are tried in the order of any call: those of the interface
// declared last first, those that ask for a literal before that, and others as they are written.
export {};
interface Twice {
	(target: new () => object): string;
}
interface Twice {
	(target: new () => object): void;
}
interface Wrong {
	(target: new () => object): void;
}
interface Wrong {
	(target: new () => object): string;
}
interface Good {
	(target: new () => object): void;
}
interface Bad {
	(target: new () => object): string;
}
interface GoodOverBad extends Bad {
	(target: new () => object): void;
}
interface BadOverGood extends Good {
	(target: new () => object): string;
}
interface Named {
	(target: object, key: string): string;
	(target: object, key: "count"): void;
}
interface NamedWrong {
	(target: object, key: string): void;
	(target: object, key: "count"): string;
}
interface Method {
	(target: object, key: string, more: TypedPropertyDescriptor<() => void>): string;
}
interface Method {
	(target: object, key: string, more: TypedPropertyDescriptor<() => void>): void;
}
declare const twice: Twice;
declare const wrong: Wrong;
declare const joined: Good & Bad;
declare const backwards: Bad & Good;
declare const goodOverBad: GoodOverBad;
declare const badOverGood: BadOverGood;
declare const named: Named;
declare const namedWrong: NamedWrong;
declare const method: Method;
// ---
@twice class A {}
@wrong class A {}
@joined class A {}
@backwards class A {}
@goodOverBad class A {}
@badOverGood class A {}
class A { @named count = 1; }
class A { @named other = 1; }
class A { @namedWrong count = 1; }
class A { @namedWrong other = 1; }
class A { @method go() {} }
