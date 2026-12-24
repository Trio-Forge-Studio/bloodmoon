import { Players } from "@rbxts/services";
import { EnemyKindId, ItemId, QuestId } from "../../shared/types/ids";
import { NotificationTone } from "../../shared/types/notifications";
import { allItems } from "../../shared/config/items";
import { ENEMIES } from "../../shared/config/enemies";
import { QUESTS } from "../../shared/config/quests";
import { Result, err, ok } from "../../shared/util/result";
import { COMMAND_PREFIXES } from "./config";

export type ArgKind = "number" | "integer" | "string" | "player" | "item" | "enemy" | "quest";

export type ArgValue<K extends ArgKind> = K extends "number" | "integer"
	? number
	: K extends "string"
		? string
		: K extends "player"
			? Player
			: K extends "item"
				? ItemId
				: K extends "enemy"
					? EnemyKindId
					: QuestId;

export interface ArgSpec<K extends ArgKind = ArgKind> {
	readonly name: string;
	readonly kind: K;
	readonly optional?: boolean;
}

/** The values a list of argument specs parses to, optional ones possibly undefined. */
export type ArgValues<A extends ReadonlyArray<ArgSpec>> = {
	-readonly [I in keyof A]: A[I] extends ArgSpec<infer K>
		? A[I] extends { readonly optional: true }
			? ArgValue<K> | undefined
			: ArgValue<K>
		: never;
};

/** What commands may do. The command service fills it in from the real services. */
export interface CommandHost {
	readonly give: (player: Player, item: ItemId, amount: number) => boolean;
	readonly addExperience: (player: Player, amount: number) => void;
	readonly addCoins: (player: Player, amount: number) => void;
	readonly levelOf: (player: Player) => number;
	readonly forceWave: (wave: number) => void;
	readonly skipPhase: () => void;
	readonly spawn: (kind: EnemyKindId, position: Vector3) => number;
	readonly clearEnemies: () => void;
	readonly aliveCount: () => number;
	readonly notify: (player: Player, tone: NotificationTone, title: string, body?: string) => void;
}

export interface CommandContext {
	readonly caller: Player;
	readonly host: CommandHost;
	readonly registry: CommandRegistry;
	readonly reply: (text: string, tone?: NotificationTone) => void;
}

export interface CommandDefinition<A extends ReadonlyArray<ArgSpec> = ReadonlyArray<ArgSpec>> {
	readonly name: string;
	readonly aliases?: ReadonlyArray<string>;
	readonly description: string;
	readonly args: A;
	run(context: CommandContext, args: ArgValues<A>): void;
}

/** Keeps the type of `args` exact, so that `run` sees the values it parses to. */
export function defineCommand<A extends ReadonlyArray<ArgSpec>>(definition: CommandDefinition<A>): CommandDefinition {
	return definition as unknown as CommandDefinition;
}

/** Splits a message into words, keeping "quoted words" together. */
export function tokenize(message: string): string[] {
	const words = new Array<string>();
	let current = "";
	let quoted = false;
	for (const [char] of message.gmatch(".")) {
		const c = char as string;
		if (c === '"') {
			quoted = !quoted;
		} else if (!quoted && (c === " " || c === "\t")) {
			if (current !== "") words.push(current);
			current = "";
		} else {
			current += c;
		}
	}
	if (current !== "") words.push(current);
	return words;
}

function normalise(text: string) {
	const [result] = text.lower().gsub("[%s_%-]", "");
	return result;
}

/** Finds the one entry whose name starts with `text`, or the one it names exactly. */
function lookup<T>(text: string, entries: ReadonlyArray<[string, T]>, what: string): Result<T, string> {
	const wanted = normalise(text);
	const matches = entries.filter(([name]) => normalise(name).sub(1, wanted.size()) === wanted);
	const exact = matches.find(([name]) => normalise(name) === wanted);
	if (exact) return ok(exact[1]);
	if (matches.size() === 1) return ok(matches[0][1]);
	if (matches.isEmpty()) return err(`No ${what} matches "${text}"`);
	return err(`"${text}" could be ${matches.map(([name]) => name).join(", ")}`);
}

type Parser<K extends ArgKind> = (text: string, caller: Player) => Result<ArgValue<K>, string>;

const PARSERS: { readonly [K in ArgKind]: Parser<K> } = {
	number: (text) => {
		const value = tonumber(text);
		return value !== undefined ? ok(value) : err(`"${text}" is not a number`);
	},
	integer: (text) => {
		const value = tonumber(text);
		return value !== undefined && math.floor(value) === value ? ok(value) : err(`"${text}" is not a whole number`);
	},
	string: (text) => ok(text),
	player: (text, caller) => {
		if (text === "me") return ok(caller);
		const entries = new Array<[string, Player]>();
		for (const player of Players.GetPlayers()) {
			entries.push([player.Name, player]);
			if (player.DisplayName !== player.Name) entries.push([player.DisplayName, player]);
		}
		return lookup(text, entries, "player");
	},
	item: (text) => {
		const entries = new Array<[string, ItemId]>();
		for (const item of allItems()) {
			entries.push([item.id, item.id]);
			entries.push([item.name, item.id]);
		}
		return lookup(text, entries, "item");
	},
	enemy: (text) => {
		const entries = new Array<[string, EnemyKindId]>();
		for (const [id, enemy] of ENEMIES) {
			entries.push([id, id]);
			entries.push([enemy.name, id]);
		}
		return lookup(text, entries, "enemy");
	},
	quest: (text) => {
		const entries = new Array<[string, QuestId]>();
		for (const [id, quest] of QUESTS) {
			entries.push([id, id]);
			entries.push([quest.title, id]);
		}
		return lookup(text, entries, "quest");
	},
};

export function parseArgs<A extends ReadonlyArray<ArgSpec>>(specs: A, words: ReadonlyArray<string>, caller: Player) {
	// Written by index: a skipped optional leaves a hole, and the ones after keep their places.
	const values = new Array<defined>();
	for (let i = 0; i < specs.size(); i++) {
		const spec = specs[i];
		const word = words[i];
		if (word === undefined) {
			if (spec.optional) continue;
			return err(`Missing <${spec.name}>`);
		}
		const parsed = (PARSERS[spec.kind] as Parser<ArgKind>)(word, caller);
		if (!parsed.ok) return err(`<${spec.name}>: ${parsed.error}`);
		values[i] = parsed.value;
	}
	if (words.size() > specs.size()) return err(`Too many arguments: expected ${specs.size()}`);
	return ok(values as unknown as ArgValues<A>);
}

export function usage(command: CommandDefinition) {
	const args = command.args.map(({ name, optional }) => (optional ? `[${name}]` : `<${name}>`));
	return [`${COMMAND_PREFIXES[0]}${command.name}`, ...args].join(" ");
}

export class CommandRegistry {
	private readonly commands = new Map<string, CommandDefinition>();
	private readonly ordered = new Array<CommandDefinition>();

	register(...commands: CommandDefinition[]): this {
		for (const command of commands) {
			for (const name of [command.name, ...(command.aliases ?? [])]) {
				if (this.commands.has(name)) error(`Command name ${name} is taken`);
				this.commands.set(name, command);
			}
			this.ordered.push(command);
		}
		return this;
	}

	list(): ReadonlyArray<CommandDefinition> {
		return this.ordered;
	}

	find(name: string) {
		return this.commands.get(name.lower());
	}

	/** Runs `message` if it is a command. Answers whether it was one. */
	execute(message: string, context: Omit<CommandContext, "registry">): boolean {
		const prefix = COMMAND_PREFIXES.find((p) => message.sub(1, p.size()) === p);
		if (prefix === undefined) return false;
		const words = [...tokenize(message.sub(prefix.size() + 1))];
		const name = words.shift();
		if (name === undefined) return false;
		const command = this.find(name);
		const full: CommandContext = { ...context, registry: this };
		if (!command) {
			full.reply(`Unknown command ${name}. Try ${prefix}help`, "warning");
			return true;
		}
		const parsed = parseArgs(command.args, words, context.caller);
		if (!parsed.ok) {
			full.reply(`${parsed.error}. Usage: ${usage(command)}`, "error");
			return true;
		}
		const [success, problem] = pcall(() => command.run(full, parsed.value));
		if (!success) full.reply(`${command.name} failed: ${tostring(problem)}`, "error");
		return true;
	}
}
