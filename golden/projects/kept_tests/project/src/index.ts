import main, { form, holder, key, part, part as piece, parts, Things } from "./core";
import * as core from "./core";
import { part as passed } from "./passed";

// A test where it stands narrows what is imported.
if (part) print(part.Name);
if (part && part.Name === "a") print(part.Name);
if (main) print(main.Name);
if (piece) print(piece.Name);
if (passed) print(passed.Name);
if (core.part) print(core.part.Name);
if (holder.part) print(holder.part.Name);
if (Things.thing) print(Things.thing.Name);
if (form.kind === "round") print(form.radius);
switch (form.kind) {
	case "flat":
		print(form.width);
}
switch (true) {
	case part !== undefined:
		print(part.Name);
}
while (part) {
	print(part.Name);
	break;
}

// A constant of this file that has what is imported keeps its tests.
const mine = part;
const there = mine !== undefined;
if (there) print(mine.Name);
const own = form;
const { kind } = own;
if (kind === "round") print(own.radius);
const named = parts[key];
if (named) print(named.Name);
