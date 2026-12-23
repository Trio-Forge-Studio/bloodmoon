// Typed remotes without a framework: one RemoteEvent or RemoteFunction per name, in a folder of
// ReplicatedStorage, with the same calls Flamework's networking offers, so that the rest of the
// game does not care which variant it is in.
import { ReplicatedStorage, RunService } from "@rbxts/services";

type Fn = (...args: never[]) => unknown;
type Args<F> = F extends (...args: infer A) => unknown ? A : never;
type Ret<F> = F extends (...args: never[]) => infer R ? R : never;

export type Validator = (args: ReadonlyArray<unknown>) => boolean;
export type Validators<T> = { readonly [K in keyof T]: Validator };

export interface ServerReceiver<F> {
	connect(listener: (player: Player, ...args: Args<F>) => void): RBXScriptConnection;
}

export interface ServerSender<F> {
	fire(players: Player | ReadonlyArray<Player>, ...args: Args<F>): void;
	broadcast(...args: Args<F>): void;
	except(players: Player | ReadonlyArray<Player>, ...args: Args<F>): void;
}

export interface ClientReceiver<F> {
	connect(listener: (...args: Args<F>) => void): RBXScriptConnection;
}

export interface ClientSender<F> {
	fire(...args: Args<F>): void;
}

export interface ServerFunction<F> {
	setCallback(callback: (player: Player, ...args: Args<F>) => Ret<F>): void;
}

export interface ClientFunction<F> {
	invoke(...args: Args<F>): Promise<Ret<F>>;
}

export type ServerEvents<In, Out> = { readonly [K in keyof In]: ServerReceiver<In[K]> } & {
	readonly [K in keyof Out]: ServerSender<Out[K]>;
};
export type ClientEvents<In, Out> = { readonly [K in keyof In]: ClientReceiver<In[K]> } & {
	readonly [K in keyof Out]: ClientSender<Out[K]>;
};
export type ServerFunctions<In> = { readonly [K in keyof In]: ServerFunction<In[K]> };
export type ClientFunctions<In> = { readonly [K in keyof In]: ClientFunction<In[K]> };

const FOLDER = "Remotes";

function folder(): Folder {
	if (RunService.IsServer()) {
		let found = ReplicatedStorage.FindFirstChild(FOLDER) as Folder | undefined;
		if (!found) {
			found = new Instance("Folder");
			found.Name = FOLDER;
			found.Parent = ReplicatedStorage;
		}
		return found;
	}
	return ReplicatedStorage.WaitForChild(FOLDER) as Folder;
}

function remote<C extends "RemoteEvent" | "RemoteFunction">(className: C, name: string): Instances[C] {
	const parent = folder();
	if (RunService.IsServer()) {
		const made = new Instance(className);
		made.Name = name;
		made.Parent = parent;
		return made as Instances[C];
	}
	return parent.WaitForChild(name) as Instances[C];
}

function playersOf(players: Player | ReadonlyArray<Player>): ReadonlyArray<Player> {
	return typeIs(players, "Instance") ? [players] : players;
}

export function createServerEvents<In extends { [K in keyof In]: Fn }, Out extends { [K in keyof Out]: Fn }>(
	incoming: Validators<In>,
	outgoing: ReadonlyArray<keyof Out & string>,
): ServerEvents<In, Out> {
	const events: Record<string, object> = {};
	for (const [name, validate] of pairs(incoming as unknown as Record<string, Validator>)) {
		const event = remote("RemoteEvent", name);
		events[name] = {
			connect: (listener: (player: Player, ...args: unknown[]) => void) =>
				event.OnServerEvent.Connect((player, ...args) => {
					if (validate(args)) listener(player, ...args);
				}),
		};
	}
	for (const name of outgoing) {
		const event = remote("RemoteEvent", name);
		events[name] = {
			fire: (players: Player | ReadonlyArray<Player>, ...args: unknown[]) => {
				for (const player of playersOf(players)) event.FireClient(player, ...args);
			},
			broadcast: (...args: unknown[]) => event.FireAllClients(...args),
			except: (players: Player | ReadonlyArray<Player>, ...args: unknown[]) => {
				const skipped = new Set(playersOf(players));
				for (const player of game.GetService("Players").GetPlayers()) {
					if (!skipped.has(player)) event.FireClient(player, ...args);
				}
			},
		};
	}
	return events as unknown as ServerEvents<In, Out>;
}

export function createClientEvents<In extends { [K in keyof In]: Fn }, Out extends { [K in keyof Out]: Fn }>(
	incoming: ReadonlyArray<keyof In & string>,
	outgoing: ReadonlyArray<keyof Out & string>,
): ClientEvents<In, Out> {
	const events: Record<string, object> = {};
	for (const name of incoming) {
		const event = remote("RemoteEvent", name);
		events[name] = {
			connect: (listener: (...args: unknown[]) => void) => event.OnClientEvent.Connect(listener),
		};
	}
	for (const name of outgoing) {
		const event = remote("RemoteEvent", name);
		events[name] = { fire: (...args: unknown[]) => event.FireServer(...args) };
	}
	return events as unknown as ClientEvents<In, Out>;
}

export function createServerFunctions<In extends { [K in keyof In]: Fn }>(incoming: Validators<In>): ServerFunctions<In> {
	const functions: Record<string, object> = {};
	for (const [name, validate] of pairs(incoming as unknown as Record<string, Validator>)) {
		const fn = remote("RemoteFunction", name);
		functions[name] = {
			setCallback: (callback: (player: Player, ...args: unknown[]) => unknown) => {
				fn.OnServerInvoke = (player, ...args) => {
					if (!validate(args)) error(`Invalid arguments to ${name}`);
					return callback(player, ...args);
				};
			},
		};
	}
	return functions as unknown as ServerFunctions<In>;
}

export function createClientFunctions<In extends { [K in keyof In]: Fn }>(
	names: ReadonlyArray<keyof In & string>,
): ClientFunctions<In> {
	const functions: Record<string, object> = {};
	for (const name of names) {
		const fn = remote("RemoteFunction", name);
		functions[name] = {
			invoke: (...args: unknown[]) => new Promise((resolve) => resolve(fn.InvokeServer(...args))),
		};
	}
	return functions as unknown as ClientFunctions<In>;
}
