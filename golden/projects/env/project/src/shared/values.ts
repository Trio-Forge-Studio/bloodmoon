// What the macros become, by where they stand.
import { $env, $NODE_ENV } from "rbxts-transform-env";

const token = $env.string("TOKEN");
let withDefault = $env.string("MISSING", "a 'default'\t");
const template = $env.string("MISSING", `the ${$env.number("PORT")!} ${token}`);
const nothing = $env.string("MISSING");
const bare = $env.string("MISSING", `plain`);
export const url = $env.string("URL")!;

export const list = [
	$env.string("FILE_ONLY"),
	$env.string("QUOTED"),
	$env.string("SPACED"),
	$env.string("ENDS"),
	$env.string("ONE"),
	$env.string("NONE"),
	$env.string("NOT"),
	$env.string("dotted.name-1"),
	$env.string("UNICODE"),
	$env.string("AGAIN"),
	$env.string("HERE"),
	$env.string("THERE"),
	$env.string("LAST"),
	$env.string("EMPTY"),
	$env.string('AGAIN', "no"),
];

export const numbers = {
	port: $env.number("PORT"),
	level: $env.number("LEVEL", 1),
	none: $env.number("MISSING"),
	hex: $env.number("MISSING", 0x10),
	big: $env.number("MISSING", 1_000_000),
	words: $env.number("TOKEN", 1.5e3),
	negative: $env.number("MISSING", -1),
};
const port = $env.number("PORT"), level = $env.number("LEVEL", 2);

export const flags = [
	$env.boolean("FLAG"),
	$env.boolean("OFF"),
	$env.boolean("EMPTY"),
	$env.boolean("EMPTY", true),
	$env.boolean("MISSING"),
	$env.boolean("MISSING", true),
	$env.boolean("MISSING", !true),
	!$env.boolean("FLAG"),
];

// Named first, before the statement.
export const joined = $env.string("TOKEN") ?? "nobody";
print($env.string("TOKEN") === "a", $env.string("TOKEN", "b") + "c", ($env.number("PORT") ?? 0) + 1);
withDefault = $env.string("MISSING", "assigned");
export function later(given = $env.string("TOKEN")) {
	// A comment.
	const own = $env.number("PORT", 1) * 2;
	return given !== undefined ? own : $env.string("SPACED")?.size();
}

export class Config {
	static readonly token = $env.string("TOKEN");
	readonly port = $env.number("PORT") ?? 1;
	name = $NODE_ENV;
	constructor(readonly level = $env.number("LEVEL")) {}
	is = $NODE_ENV === "production";
}
print(token, template, nothing, bare, port, level);
