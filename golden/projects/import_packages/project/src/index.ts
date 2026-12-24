import { axle, bolt, count, first, Holder, kind, made, nut, options, same, sided, use, wheel, whole } from "@rbxts/gear";

let w: import("@rbxts/wheel").Wheel = first;
w = same.turn(1);
print(w.size + 1, sided("left")[0].size.size());
for (const x of sided("right")) print(x.size === "left");
print(bolt().width, nut()?.width, count + 1);
for (const x of axle.wheels()) print(x);
const other: import("@rbxts/wheel").Axle = new wheel.Axle(2);
print(other, made.wheels().size(), kind === wheel.Kind.Small);
print(options.deep ? 1 : 2, whole(1).size(), whole.version);
print(use({ a: { size: 1, turn: () => use(undefined!) } }).size);
new Holder().add(first);

const own: import("./own").Own = { list: [] };
own.list.push("a");
function show(t: typeof import("./own").stock, thing: import("./own").Thing<number[]>) {
	thing.value.push(t.a);
	for (const v of thing.value) print(v, t.b.size());
}
print(show);
