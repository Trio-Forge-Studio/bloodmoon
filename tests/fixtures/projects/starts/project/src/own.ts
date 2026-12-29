export const a = new (class {
	readonly a = -0x10;
	readonly b = 0x10;
	readonly c = -1;
	/** d */
	readonly d = "it's";
	e = (/* 1 */ x /* 2 */ : /* 3 */ Array<1> /* 4 */) => /* 5 */ x;
	f = {} as /* 6 */ Array</* 7 */ 1> /* 8 */;
	/** g */
	g = 1;
	h = (/* 9 */ {} as Array<1> /* 10 */);
	i = (...b: [1, 2?]) => b;
	j = (x = {} as Array<1>) => x;
	constructor(
		/** 11 */
		public m /* 12 */ = /* 13 */ {} as Array<1>,
		/* 14 */ public n /* 15 */ : /* 16 */ Array<1> = [],
	) {}
})();
function id<T>(x: T): T {
	return x;
}
export const b = id(
	class {
		a = 1;
		readonly b = 2;
		c = {} as Array<string>;
	},
);
export const c = new b();
export const d = class {
	a = {} as Array<string>;
	readonly b = "x";
	c? = {} as Array<string>;
	d? = 1;
	constructor(x: Array<1>, y = {} as Array<1>, z?: Array<1>, ...rest: [1, Array<2>?]) {}
};
export function e<T>(t: T) {
	return class {
		a = {} as Array<string>;
		b = {} as Array<T>;
		c = (x: T) => x;
		constructor(public d = {} as Array<T>, public e: number = 1, public f = 2) {}
	};
}
export const f = e(1);
export const g = new f();
export function h() {
	return new (class {
		constructor(public a: number = 1, public b = 2) {}
	})();
}
export class Generic<T> {
	a = {} as Array<T>;
	b() {
		return { ...new Generic<string>() };
	}
	c() {
		return { ...this.d() };
	}
	d(): Generic<T> {
		return this;
	}
}
export const i = (a: any = 1, b: unknown = 1, c: Array<1> = [], d: string | undefined = "", e: 1 & 2 = undefined!, f = {} as Array<1>, g: number) => 1;
export const j = {} as typeof i;
export const k = class {
	constructor(a: any = 1, b: unknown = 1, c: Array<1> = [], d: string | undefined = "", e: 1 & 2 = undefined!, f = {} as Array<1>, g: number) {}
};
export const l = (a = 1, b?: 2, ...c: [1, 2?]) => 1;
export function m(a = 1, b: Array<1> = [], ...c: [1?]): void {}
export function n(a: Array<1> = [], ...c: [...Array<1>, 2]): void {}
export class Base<T> {
	a = {} as Array<T>;
	b() {
		return this.a;
	}
	c = {} as Array<string>;
}
export function o<T>(t: T) {
	return class Named extends Base<T> {
		e = {} as Array<T>;
	};
}
export const p = o(1);
export const r = class extends Base<string> {
	f = {} as Array<string>;
};
export const q = [l, m, n];
