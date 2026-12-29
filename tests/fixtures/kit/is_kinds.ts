// Types that say one thing in two ways, and answers that hang on neither's place.
import { is } from "bloodmoon";
import type { Between, f32, i8, u16, u8 } from "bloodmoon";

function check(value: unknown, wanted: boolean, isRight: (value: unknown) => boolean) {
	assert(isRight(value) === wanted, `${value}`);
}

// `1` and `"1"` are two keys for Luau. So they are no tag together, and `z` tells these two apart.
type Quoted = { "1": "a"; z: "y" };
type Bare = { 1: "b"; z: "x" };
for (const isRight of [(v: unknown) => is<Quoted | Bare>(v), (v: unknown) => is<Bare | Quoted>(v)]) {
	check({ "1": "a", z: "y" }, true, isRight);
	check({ 1: "b", z: "x" }, true, isRight);
	check({ 1: "a", z: "y" }, false, isRight);
	check({ "1": "b", z: "x" }, false, isRight);
}

// The name of a field from an enum is a string as any other, also of the field that tells objects apart.
enum Key {
	Kind = "kind",
}
type Named = { [Key.Kind]: "a"; n: u8 } | { [Key.Kind]: "b"; s: string };
check({ kind: "a", n: 1 }, true, v => is<Named>(v));
check({ kind: "b", s: "x" }, true, v => is<Named>(v));
check({ kind: "b", n: 1 }, false, v => is<Named>(v));

// A limit that no number reaches.
type FromZero = Between<number, 0, 1e999>;
check(0, true, v => is<FromZero>(v));
check(1e300, true, v => is<FromZero>(v));
check(-1, false, v => is<FromZero>(v));
check(math.huge, false, v => is<FromZero>(v));
check(5, true, v => is<Between<number, -1e999, 5>>(v));
check(6, false, v => is<Between<number, -1e999, 5>>(v));

// Two kinds of number at once: what fits both.
for (const isRight of [(v: unknown) => is<u8 & f32>(v), (v: unknown) => is<f32 & u8>(v), (v: unknown) => is<u16 & u8>(v)]) {
	check(255, true, isRight);
	check(256, false, isRight);
	check(1.5, false, isRight);
}
check(127, true, v => is<i8 & u16>(v));
check(-1, false, v => is<i8 & u16>(v));
