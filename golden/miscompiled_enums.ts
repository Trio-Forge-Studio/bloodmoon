// What roblox-ts gets wrong: members of enums. `bloodmoon/no-miscompiled` warns of each line that `run/miscompiled_enums.json` lets differ.
/** Prints what `f` gives, or that it threw. */
function show(name: string, f: () => unknown) {
	const [ok, value] = pcall(f);
	print(name, ok ? value : "threw");
}
declare function measured(): number;

const enum Fast {
	One = 1,
	Text = "abc",
}
show("const enum", () => Fast.Text.upper());
show("const enum, by key", () => Fast["Text"].upper());
show("const enum, optional", () => Fast.Text?.upper());
show("const enum, a number", () => Fast.One.idiv(1));
show("in parentheses", () => (Fast.Text).upper());
show("under a !", () => Fast.Text!.upper());
show("in a variable", () => {
	const text = Fast.Text;
	return text.upper();
});

show("bare member", () => {
	enum Kind {
		First = measured(),
		Second = First + 1,
	}
	return Kind.Second;
});
show("bare member that is constant", () => {
	enum Kind {
		First = 4,
		Second = math.max(First, 1),
	}
	return Kind.Second;
});
show("bare member in a constant", () => {
	enum Kind {
		First = 4,
		Second = First + 1,
	}
	return Kind.Second;
});
show("member by its enum", () => {
	enum Kind {
		First = measured(),
		Second = Kind.First + 1,
	}
	return Kind.Second;
});
export {};
