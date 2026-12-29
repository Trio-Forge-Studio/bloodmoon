type Own<T> = { t: T };
export class Values<T> {
	a = 1;
	b = "x";
	c = () => 1;
	readonly d = 1;
	e = {} as Array<T>;
	f = {} as Own<string>;
	g = (x: T): Array<T> => [x];
	h = undefined;
	i = `a${1}`;
	readonly j = "q";
	k = {} as Own<T>;
	l = (x = {} as Array<T>) => x;
	readonly m = `t`;
	n = -1;
	o = true;
	p? = {} as Array<string>;
	q? = 1;
	readonly r? = 1;
	readonly s? = "a" as "a" | "b";
	readonly t = "a" as const;
	u = { z: {} as Array<string> } as const;
	readonly v = `a${"b"}` as const;
	static readonly w = {} as Array<1>;
}
export class Marked {
	a? = {} as string | undefined;
	b? = {} as Array<string> | undefined;
	c? = {} as () => void;
	d? = {} as { a: 1 };
	e? = {} as 1 & 2;
	f? = undefined;
	g? = () => 1;
	h? = `a${1}`;
	readonly i? = `a${1}`;
	readonly j? = (1);
	readonly k = (1);
	l? = (1);
	m? = 1 as const;
	n? = ({} as Array<string>);
	o? = true;
	p? = -1;
	r? = [1];
	s? = { a: {} as Array<1> };
	t? = {} as unknown;
	u? = {} as any;
	v? = (1) as const;
	readonly w? = "a'";
	x? = {} as Array<1> | 2;
}
export class Params {
	constructor(
		public a: Array<string>,
		public b = 1,
		readonly c = 2,
		public d = {} as Array<string>,
		readonly e = [1],
		public f = (x: Array<1>) => x,
		public g?: Array<string>,
		public h = "a" as const,
		public i: Array<1> | undefined = undefined,
		public j?: unknown,
		public k?: any,
		public l?: () => void,
		public m?: string,
	) {}
}
export class Left {
	k = 1;
	l = 1;
	m? = 1;
	n = {} as Array<string>;
	o? = {} as Array<string>;
}
export class Right {
	k? = "x";
	l?: string;
	m? = "x";
	n? = {} as Array<1>;
	o? = {} as Array<1>;
}
export function same<T>(x: T): { [K in keyof T]: T[K] } {
	return undefined!;
}
export function part<T>(x: T): { [K in keyof T]?: T[K] } {
	return undefined!;
}
export function lists<T>(x: T): { [K in keyof T]: Array<T[K]> } {
	return undefined!;
}
export function whole<T>(x: T): { [K in keyof T]-?: T[K] } {
	return undefined!;
}
export function named<T>(x: T): { [K in keyof T as K extends string ? `my${K}` : never]: T[K] } {
	return undefined!;
}
export function filled<T>(x: T) {
	return {
		a: (y = x, z: Array<T>) => y,
		b: (y: T | undefined = x) => y,
		c: (y = x) => y,
		d: (y = 1) => y,
		e: (y: T = x) => y,
		f: (y?: T) => y,
		g: (y: Array<1> | undefined = undefined) => x,
		h: (y = {} as Array<T>) => y,
		i: (y = {} as Array<1>, z = (w: T) => w) => x,
		j: (y?: Array<1>, ...z: [Array<1>, T?]) => x,
	};
}
