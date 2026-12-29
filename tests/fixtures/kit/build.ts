// What the compiler writes out of the build: `buildValue` and `packageVersion`. `build.env` is the project's `.env`.
import { buildValue, packageVersion } from "bloodmoon";

let ran = 0;
function count() {
	ran += 1;
	return ran;
}
// Read through a call: an `assert` would narrow `ran` itself.
function times(): number {
	return ran;
}

// Set in `.env`, each as the type that is read
const port = buildValue("BLOODMOON_PORT", 8080);
assert(port + 1 === 25566);
const offset = buildValue("BLOODMOON_OFFSET", 0);
assert(offset === -1500);
assert(buildValue("BLOODMOON_NAME", "Shop") === 'Night "Market" \\n');
assert(buildValue("BLOODMOON_ON", false) === true);
const group = buildValue<number>("BLOODMOON_GROUP");
assert(group === 7);
assert(buildValue<boolean>("BLOODMOON_OFF") === false);
assert(buildValue("BLOODMOON_EMPTY") === "");

// Not set
assert(buildValue("BLOODMOON_UNSET") === undefined);
assert(buildValue<number>("BLOODMOON_UNSET") === undefined);
assert(buildValue("BLOODMOON_UNSET", 'say "hi"') === 'say "hi"');
assert(buildValue("BLOODMOON_UNSET", -2) === -2);
assert(buildValue("BLOODMOON_UNSET", true));

assert(packageVersion === "1.2.3" && packageVersion.size() === 5);

// The types: `Is` is "same" only for the very same type
type Is<A, B> = (<X>() => X extends A ? 1 : 2) extends <X>() => X extends B ? 1 : 2 ? "same" : "other";
const note = buildValue("BLOODMOON_UNSET");
const n1: Is<typeof note, string | undefined> = "same";
const portRead = buildValue("BLOODMOON_PORT", 8080);
const n2: Is<typeof portRead, number> = "same";
const flagRead = buildValue("BLOODMOON_UNSET", false);
const n3: Is<typeof flagRead, boolean> = "same";
const modeRead = buildValue("BLOODMOON_MODE", "production") === "development";
const n4: Is<typeof modeRead, boolean> = "same";
const groupRead = buildValue<number>("BLOODMOON_GROUP");
const n5: Is<typeof groupRead, number | undefined> = "same";
const id: number | undefined = buildValue("BLOODMOON_GROUP");
assert(id === 7);
const orElse = buildValue("BLOODMOON_UNSET") ?? "0.0.1";
const n6: Is<typeof orElse, string> = "same";
const yes = buildValue<boolean>("BLOODMOON_ON");
const n7: Is<typeof yes, boolean | undefined> = "same";
assert(n1 === n2 && n3 === n4 && n5 === n6 && n7 === "same");

// Where the place takes anything, TypeScript makes `T` all three, and a string is read
function taken(value: unknown) {
	return value;
}
assert(taken(buildValue("BLOODMOON_GROUP")) === "7");
print(buildValue("BLOODMOON_UNSET"));
// `T` is that of the call, whatever stands around it
assert(taken(buildValue<number>("BLOODMOON_GROUP") as unknown) === 7);

// Only what runs is kept
const log: Array<string> = [];
function add(text: string) {
	log.push(text);
	return true;
}
if (buildValue("BLOODMOON_MODE", "production") === "development") {
	log.push("development");
} else {
	log.push("production");
}

const isDevelopment = buildValue("BLOODMOON_MODE", "production") === "development";
if (isDevelopment) log.push("development");
if (!isDevelopment) log.push("not development");
if (isDevelopment && count() > 0) log.push("development");
if (!isDevelopment || count() > 0) log.push("short");
if (isDevelopment || buildValue("BLOODMOON_ON", false)) {
	const own = "on";
	log.push(own);
}
const level = buildValue("BLOODMOON_PORT", 0);
if (level > 30000) log.push("high");
else if (level >= 25565) log.push("level");
else log.push("low");
// The `assert` above narrowed it
if ((packageVersion as string) === "0.0.0") log.push("zero");

// Also of `?:`, `&&`, `||` and `??`
log.push(isDevelopment ? "development" : "release");
isDevelopment && add("development");
isDevelopment || add("or");
isDevelopment ? add("development") : add("otherwise");
const shown = (isDevelopment && add("development")) || "quiet";
const unnamed = buildValue("BLOODMOON_UNSET") ?? "unnamed";
assert(shown === "quiet" && unnamed === "unnamed");
if ((buildValue("BLOODMOON_UNSET") ?? "production") === "development") log.push("development");
assert(times() === 0);

// A name before a value of the build has nothing to do
const hasRun = count() > 0;
if (hasRun && isDevelopment) log.push("development");
if (hasRun || !isDevelopment) log.push("either");

// A condition that runs something first stays
if (count() > 0 && isDevelopment) log.push("development");
if (count() > 100) log.push("many");
else if (isDevelopment) log.push("development");
else log.push("few");
assert(times() === 3);

// A branch that leaves its block
function early() {
	if (!isDevelopment) return "early";
	return "late";
}
assert(early() === "early");
let turns = 0;
while (turns < 3) {
	turns += 1;
	if (!isDevelopment) break;
	log.push("never");
}
assert(turns === 1);

// Through one `const` to another
const first = buildValue("BLOODMOON_GROUP", 0) === 7;
const second = first && !isDevelopment;
function pick() {
	if (second) return "second";
	return "none";
}
assert(pick() === "second");
assert(log.join(", ") === "production, not development, short, on, level, release, or, otherwise, either, few");

export { count };
