// Every way to use `match` of `bloodmoon`. `node packages/library/run.mjs` runs what becomes of it.
import { match } from "bloodmoon";

type State = "idle" | "walk" | "run";
interface Circle {
	kind: "circle";
	r: number;
}
interface Box {
	kind: "box";
	w: number;
	h: number;
}
interface Line {
	kind: "line";
	length: number;
}
const enum Mode {
	Slow,
	Fast,
}
enum Color {
	Red = "red",
	Blue = "blue",
}

// A value for each case
function speedOf(state: State) {
	return match(state, { idle: 0, walk: 16, run: 24 });
}
assert(speedOf("idle") === 0 && speedOf("run") === 24);

// By the property that tells objects apart
function areaOf(shape: Circle | Box) {
	return match(shape, "kind", {
		circle: s => math.pi * s.r ** 2,
		box: ({ w, h }) => w * h,
	});
}
assert(areaOf({ kind: "box", w: 2, h: 3 }) === 6 && areaOf({ kind: "circle", r: 1 }) === math.pi);

// From three cases on, the property is read once
function sizeOf(shape: Circle | Box | Line) {
	return match(shape, "kind", { circle: s => 2 * s.r, box: s => math.max(s.w, s.h), line: s => s.length });
}
assert(sizeOf({ kind: "line", length: 4 }) === 4);

// All others
const nameOf = (state?: State) => match(state, { run: "fast", _: other => `not fast: ${other}` });
assert(nameOf("run") === "fast" && nameOf() === "not fast: nil");

// Numbers, booleans and members of an enum
const wordOf = (n: number) => match(n, { 1: "one", [-1]: "minus one", 0.5: "half", _: "many" });
assert(wordOf(1) === "one" && wordOf(-1) === "minus one" && wordOf(0.5) === "half" && wordOf(7) === "many");
const others = (text: string) => match(text, { a: 1, "_": 2 });
assert(others("a") === 1 && others("b") === 2 && others("_") === 2);
type Answer = { ok: true; value: number } | { ok: false; why: string };
const told = (answer: Answer) => match(answer, "ok", { true: a => `${a.value}`, false: a => a.why });
assert(told({ ok: true, value: 3 }) === "3" && told({ ok: false, why: "no" }) === "no");
const rate = (mode: Mode) => match(mode, { [Mode.Slow]: 1, [Mode.Fast]: 2 });
assert(rate(Mode.Fast) === 2);
const paint = (color: Color) => match(color, { [Color.Red]: new Color3(1, 0, 0), [Color.Blue]: new Color3(0, 0, 1) });
assert(paint(Color.Blue).B === 1);

// Only the case that fits runs, and the value is worked out once
const log: Array<string> = [];
function say(text: string) {
	log.push(text);
	return text;
}
const said = match(say("a") as "a" | "b", { a: say("first"), b: say("second") });
assert(said === "first" && log.join(" ") === "a first");
const twice = match(say("c"), { _: text => `${say("d")} ${text} ${text}` });
assert(twice === "d c c" && log.join(" ") === "a first c d");

// Statements in a case
function describe(shape: Circle | Box) {
	const text = match(shape, "kind", {
		circle: s => {
			const across = 2 * s.r;
			return `${across} wide`;
		},
		box: s => `${s.w} wide`,
	});
	return text;
}
assert(describe({ kind: "circle", r: 2 }) === "4 wide" && describe({ kind: "box", w: 5, h: 1 }) === "5 wide");

// As a statement
let sum = 0;
function add(shape: Circle | Box) {
	match(shape, "kind", {
		circle: s => {
			sum += s.r;
		},
		box: s => (sum += s.w * s.h),
	});
}
add({ kind: "circle", r: 1 });
add({ kind: "box", w: 2, h: 5 });
assert(sum === 11);

// A function that leaves early, and one from elsewhere, are called
const half = (s: Circle) => s.r / 2;
function firstOf(shape: Circle | Box, list: Array<number>) {
	return match(shape, "kind", {
		circle: half,
		box: s => {
			for (const n of list) if (n > s.w) return n;
			return 0;
		},
	});
}
assert(firstOf({ kind: "box", w: 2, h: 0 }, [1, 2, 3, 4]) === 3 && firstOf({ kind: "circle", r: 3 }, []) === 1.5);

// `return` gives the value of its case, and goes on after the `match`
function counted(state: State) {
	const steps = match(state, {
		idle: () => {
			return 0;
		},
		_: () => {
			return 2;
		},
	});
	return steps + 1;
}
assert(counted("idle") === 1 && counted("run") === 3);

// A variable that changes, and a name that means something else inside
let current: State = "walk" as State;
const later = match(current, { idle: s => () => s as State, walk: s => () => s, run: s => () => s });
current = "run";
assert(later() === "walk");
function shadowed(shape: Circle | Box) {
	return match(shape, "kind", {
		circle: s => [1, 2].map(shape => shape * s.r),
		box: s => [s.w],
	});
}
assert(shadowed({ kind: "circle", r: 3 })[1] === 6);

// A value that no type knows of
const [ok, why] = pcall(() => speedOf("fly" as State));
assert(!ok && string.find(why as string, "match: no case for fly")[0] !== undefined);
