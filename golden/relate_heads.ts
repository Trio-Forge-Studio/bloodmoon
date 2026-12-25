// What can be called has the members of `Function` in a comparison too, although it lists none.
interface Caller {
	(): void;
}
interface Maker {
	(): number;
	(name: string): string;
}
interface HasPrototype {
	prototype: never;
}

const plain = () => {};
const caller: Caller = plain;

function make(this: void): number;
function make(this: void, name: string): string;
function make(this: void, name?: string): number | string {
	return name ?? 1;
}
const maker: Maker = make;

const all: Array<Function> = [caller, maker, plain, () => 1];
const first: Function = caller;
const second: Function = maker;
const third: HasPrototype = caller;
const fourth: HasPrototype = plain;
print(all.size(), first === all[0], second === all[1], third !== undefined, fourth !== undefined);
