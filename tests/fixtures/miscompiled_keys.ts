// What roblox-ts gets wrong: keys that are numbers. `bloodmoon/no-miscompiled` warns of each line that `run/miscompiled_keys.json` lets differ.
/** Prints what `f` gives, or that it threw. */
function show(name: string, f: () => unknown) {
	const [ok, value] = pcall(f);
	print(name, ok ? value : "threw");
}

const quoted = { "16": "a", "1.5": "b", ["18"]: "c", 17: "d", "01": "e" };
show("quoted, read by number", () => quoted[16]);
show("quoted fraction, read by number", () => quoted[1.5]);
show("quoted in brackets, read by number", () => quoted[18]);
show("quoted, read by string", () => quoted["16"]);
show("number, read by number", () => quoted[17]);
show("number, read by string", () => quoted["17"]);
show("no number, read by string", () => quoted["01"]);
show("quoted, taken out by number", () => {
	const { 16: found } = quoted;
	return found;
});

const byNumber: Record<number, string> = { "1": "a", 2: "b" };
show("quoted in a list of numbers", () => [1].map(i => byNumber[i])[0]);
show("number in a list of numbers", () => [2].map(i => byNumber[i])[0]);
const byName: Record<string, string> = { "1": "a", 2: "b" };
show("quoted in a list of names", () => ["1"].map(i => byName[i])[0]);
show("number in a list of names", () => ["2"].map(i => byName[i])[0]);

class Slots {
	"3" = "a";
	4 = "b";
}
show("quoted field", () => new Slots()[3]);
show("number field", () => new Slots()[4]);
export {};
