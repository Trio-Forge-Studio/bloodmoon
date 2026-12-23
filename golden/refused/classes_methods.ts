class Base {
	n = 1;
	method() {
		return this.n;
	}
	take(value: number) {
		return value;
	}
	field = () => 1;
	run(callback: () => number) {
		return callback();
	}
	hold(maker: { make(): number }) {
		return maker.make();
	}
}
interface Methods {
	m(): number;
	one(a: number): number;
	f: () => number;
}
type Plain = (a: number) => number;
type Self = (this: Base, a: number) => number;
type Given<T> = (this: T, a: number) => number;
declare const base: Base;
declare const methods: Methods;
declare const plain: Plain;
declare const self: Self;
declare const made: Given<Base>;
declare const bare: Given<void>;
declare const flag: boolean;
declare let either: Plain | undefined;
declare function wantPlain(callback: Plain): void;
declare function wantSelf(callback: Self): void;
declare function wantAny(callback: Callback): void;
declare function generic<T>(value: T): T;
declare function many(...callbacks: Plain[]): void;
declare function maybe(callback?: Plain): void;
const none = () => 1;
const nonePlain = none;
let changing = () => 1;
const oneArg = (a: number) => a;
const rest = (...a: number[]) => 1;
const optional = (a?: number) => 1;
const forced = (() => 1) as () => number;
function declared() {
	return 1;
}
function takes(a: number) {
	return a;
}
function hidden(): number;
function hidden(a?: number): number {
	return a ?? 1;
}
// ---
wantPlain(plain);
wantPlain(self);
wantSelf(plain);
wantSelf(self);
wantSelf(none);
wantSelf(oneArg);
wantSelf(() => 1);
wantSelf((a) => a);
wantSelf(function () { return 1; });
wantSelf(function (a) { return a; });
wantSelf(function (this: Base) { return this.n; });
wantPlain(function (this: void) { return 1; });
wantPlain(made as never);
wantPlain(bare);
wantSelf(made);
wantSelf(bare);
wantAny(plain);
wantAny(self);
wantAny(base.method);
generic(self);
generic<Plain>(self);
many(plain, self);
maybe(self);
maybe(undefined);
const a1: Plain = self;
const a2: Self = plain;
const a3: Self = none;
const a4: Self = nonePlain;
const a5: Self = changing;
const a6: Self = rest;
const a7: Self = optional;
const a8: Self = forced;
const a9: Self = declared;
const a10: Self = takes;
const a11: Self = hidden;
const a12 = self as Plain;
const a13 = (plain as unknown) as Self;
const a14: Plain = flag ? plain : self; // differs: the message or its place
const a15: Plain = either ?? self; // differs: the message or its place
const a16: Plain[] = [plain, self];
const a17: Self[] = [none];
const a18: Methods = { m: none, one: oneArg, f: none };
const a19: Methods = { m: none, one: () => 1, f: none };
const a20: Methods = { m: () => 1, one() { return 1; }, f: () => 1 };
const a21: Methods = { m() { return 1; }, one() { return 1; }, f() { return 1; } };
const a22: { m(): number } = { m: function () { return 1; } };
const a23: { m(): number } = { m: rest };
const a24: { m(): number } = { m: declared };
const a25: { m(): number } = { m: hidden };
const a26: { none(): number } = { none };
const a27: { changing(): number } = { changing };
const a28: { rest(): number } = { rest };
const a29: Methods = { ...methods };
const a30: Methods = methods;
either = self;
either = plain;
either = base.method;
const r1 = (): Plain => self;
function r2(): Plain { return self; }
function r3(): Self { return none; }
base.run(none);
base.run(base.field);
base.run(base.method);
base.run(() => base.method());
base.hold({ make: none });
base.hold({ make: base.field });
base.hold({ make() { return 1; } });
class B1 extends Base { method = none; }
class B2 extends Base { method = () => 1; }
class B3 extends Base { field = function (this: Base) { return 1; }; }
function t2<T>(f: (this: T, a: number) => void) { const g = f; }
function t3<T>(this_: T, f: Given<T>) { f; }
function t4<T extends Base>(value: T, f: (this: T) => void) { const h = { value, f }; h.f; }
function t5<T extends Base>(value: { f(this: T): void } & T) { value.f(); }
function t6<T>(value: { f(this: T): void } & T) { value.f(); }
function t7<T>(value: { f(this: T | number): void } & T) { value.f(); }
function t8<T extends void | Base>(value: { f(this: T): void } & T & Base) { const v = value.f !== undefined; }
function t9<T>(value: { f(this: T & {}): void } & T) { const v = value as { f(this: T & {}): void } & T & {}; v.f(); }
wantSelf(none as Plain);
wantSelf(oneArg as Self);
wantPlain((self as unknown) as Plain);
