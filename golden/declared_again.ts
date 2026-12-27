// Fields that a class declares again without a value, where TypeScript does not mind.
declare const S: unique symbol;
const K = "k";
const N = 5;
enum E {
	X = "x",
}
class Named {
	[S] = 1;
	[K] = 2;
	[N] = 3;
	[E.X] = 4;
	plain = 5;
	plenty?: number = 6;
	loose: number | undefined = 7;
}
// A name that has to be looked up is never said to overwrite.
class Again extends Named {
	[S]!: number;
	[K]!: number;
	[N]!: number;
	[E.X]!: number;
	declare plain: number;
	sum() {
		return this[S] + this[K] + this[N] + this[E.X] + this.plain;
	}
}
const again = new Again();
print(again.sum());
again[S] = 10;
again[K] = 20;
print(again[S], again.k, again.sum());
// A field that the constructor sets, also to nothing.
class Emptied extends Named {
	plain: number;
	plenty?: number;
	loose: number | undefined;
	constructor(empty: boolean) {
		super();
		(this).plain = 8;
		this!.plenty = undefined;
		if (empty) this.loose = undefined;
		else this["loose"] = 9;
	}
}
const emptied = new Emptied(true);
print(emptied.plain, emptied.plenty, emptied.loose, new Emptied(false).loose);
// A class without a name, and one that a second class declares again.
const Third = class extends Again {
	[S]!: number;
	[K]: number;
	constructor() {
		super();
		this[K] = 30;
	}
};
print(new Third().sum());
