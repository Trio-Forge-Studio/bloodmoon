// What the compiler writes out of the build: `buildValue`, `packageVersion`, `printHere` and `warnHere`. `build.env` is the project's `.env`.
import { buildValue, packageVersion, printHere, warnHere } from "bloodmoon";

let ran = 0;
function count() {
	ran += 1;
	return ran;
}
printHere();
printHere("loaded", count());
warnHere("no price for", count(), ...[count()]);
assert(ran === 3);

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

// Only the branch that runs is kept
const log: Array<string> = [];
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
assert(ran === 3);

// A condition that runs something stays
if (count() > 0 && isDevelopment) log.push("development");
if (count() > 100) log.push("many");
else if (isDevelopment) log.push("development");
else log.push("few");
assert(ran === 5);

// As it is in a `const` of the condition
const first = buildValue("BLOODMOON_GROUP", 0) === 7;
const second = first && !isDevelopment;
function pick() {
	if (second) return "second";
	return "none";
}
assert(pick() === "second");
assert(log.join(", ") === "production, not development, short, on, few");

export { count };
