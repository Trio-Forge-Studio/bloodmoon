// rules: @typescript-eslint/no-unsafe-enum-comparison
enum Fruit { Apple, Pear = 5, Plum }
enum Tool { Saw = "saw", Axe = "axe" }
enum Mixed { No = 0, Yes = "yes" }
enum Single { Only = 1 }
enum Text { Only = "only" }
enum Same { One = 1, Uno = 1 }
declare function count(): number;
enum Worked { Out = count(), Given = 3 }
enum JustWorked { Out = count() }
enum Empty {}
const enum Fixed { A = 1, B }
namespace Shop {
	export enum Fruit { Apple, Pear }
}
enum Tool { File = "file" }
declare const fruit: Fruit;
declare const apple: Fruit.Apple;
declare const tool: Tool;
declare const mixed: Mixed;
declare const shop: Shop.Fruit;
declare const either: Fruit | Tool;
declare const known: Fruit | 7;
declare const maybe: Fruit | undefined;
declare const branded: Fruit & { brand: 1 };
declare const n: number;
declare const s: string;
declare const u: unknown;
declare const loose: any;
declare const never: never;
declare const some: number | string;
declare const literal: 0 | 5;
declare const word: `saw${string}`;
declare const loud: Uppercase<string>;
declare const tagged: number & { tag: "a" };
declare const list: Array<Fruit>;
declare const optional: number | undefined;
declare const out: Array<boolean>;
out.push(fruit === 0, 0 === fruit, fruit === 5, fruit !== n, n < fruit, fruit > 1, fruit <= 1, fruit >= 1);
out.push(fruit === Fruit.Apple, Fruit.Apple === apple, apple === Fruit.Pear, fruit === known, known === 7, known === 0);
out.push(tool === "saw", "saw" !== tool, tool === s, tool === word, tool === loud, tool === Tool.File, tool === "none");
out.push(mixed === 0, mixed === "yes", mixed === some, mixed === Mixed.Yes, mixed === n, mixed === s);
out.push(shop === fruit, shop === Shop.Fruit.Apple, shop === Fruit.Apple, either === fruit, either === tool, either === n);
out.push(fruit === loose, fruit === u, fruit === never, fruit === some, fruit === literal, fruit === tagged, tagged === fruit);
out.push(maybe === 1, maybe === undefined, maybe === optional, optional === fruit, branded === 1, branded === n);
out.push(Single.Only === 1, Text.Only === "only", Same.One === Same.Uno, Same.One === 1, Fixed.A === n);
out.push(Worked.Out === 1, Worked.Given === 3, Worked.Out === n, JustWorked.Out === n, JustWorked.Out === fruit, Worked.Given === s);
out.push(Worked.Out === s, Worked.Out === "a", fruit === JustWorked.Out);
out.push((fruit) === (0), list[0] === 1, list.size() === fruit, (fruit as number) === 0, fruit === (0 as Fruit));
out.push(fruit + 1 === 2, (fruit === 0) === true, typeIs(fruit, "number") && fruit === 0);
declare const empty: Empty;
out.push(empty === n, empty === fruit);
function generic<T extends Fruit, U extends number>(t: T, u: U) {
	out.push(t === 0, t === Fruit.Apple, fruit === u, t === n);
}
switch (fruit) {
	case 0:
		break;
	case Fruit.Pear:
		break;
	case (6): {
		break;
	}
	default:
}
switch (tool) {
	case "saw":
	case "axe": break;
}
switch (n) {
	case Fruit.Apple:
		break;
	case 1:
}
switch (true) {
	case fruit === 0:
	case fruit === Fruit.Pear:
}
if (fruit === Fruit.Apple) {
	out.push(fruit === 0);
} else {
	out.push(fruit === 5);
}
const Parts = Enum.PartType;
out.push(Parts.Ball === Enum.PartType.Ball, Parts.Ball.Value === 0, Enum.KeyCode.A.Value === fruit);
export { generic };
