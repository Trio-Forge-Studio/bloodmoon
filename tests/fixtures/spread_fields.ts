class Kept {
	static readonly size = 1;
	readonly name = "a";
	constructor(readonly held: number) {}
}

// What a spread copies can be written to, whatever the field was.
const statics = { ...Kept };
statics.size = 1;
const fields = { ...new Kept(2) };
fields.held = 3;
fields.held += 1;
print(statics.size, fields.name, fields.held);

export {};
