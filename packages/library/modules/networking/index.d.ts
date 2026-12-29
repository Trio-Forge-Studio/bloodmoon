// held: no release has this before a real save has been through a DataStore. `release/npm/pack.mjs` leaves it out.
// What packs the messages is in `bloodmoon`, so a program that has this file has that one too.
import type {} from "..";

/** What a message to the server can be told. See {@link toServer}. */
export interface ToServerOptions {
	/**
	 * How many of it the server takes from each player in a second. That many may also come at once, and at least one. More are
	 * dropped. It is above 0: to stop taking a message for a while, say so in its listener.
	 */
	perSecond?: number;
	/** For what is sent all the time, such as where the player looks: it may get lost or come in another order. One takes at most 980 bytes. */
	unreliable?: boolean;
}

/** What a message to clients can be told. See {@link toClient}. */
export interface ToClientOptions {
	/** For what is sent all the time, such as positions: it may get lost or come in another order. One takes at most 980 bytes. */
	unreliable?: boolean;
}

/** A message from clients to the server. See {@link toServer}. */
export interface ToServer<T> {
	/** @hidden Only `toServer` makes one. */
	readonly _nominal_ToServer: unique symbol;

	/** Sends it to the server, with all other messages of this frame. Only for clients. A value that does not fit its type is an error here. */
	send(value: T): void;

	/**
	 * Calls `listener` for each one that comes. Only for the server. Messages that came before the first listener wait for it,
	 * except unreliable ones. Returns a function that stops listening.
	 */
	on(listener: (player: Player, value: T) => void): () => void;
}

/** A message from the server to clients. See {@link toClient}. */
export interface ToClient<T> {
	/** @hidden Only `toClient` makes one. */
	readonly _nominal_ToClient: unique symbol;

	/** Sends it to a player or to each player of a list. Only for the server. A value that does not fit its type is an error here. */
	send(to: Player | ReadonlyArray<Player>, value: T): void;

	/** Sends it to all players. */
	sendAll(value: T): void;

	/** Sends it to all players but one, such as the one it came from. */
	sendExcept(player: Player, value: T): void;

	/**
	 * Calls `listener` for each one that comes. Only for clients. Messages that came before the first listener wait for it,
	 * except unreliable ones. Returns a function that stops listening.
	 */
	on(listener: (value: T) => void): () => void;
}

/**
 * A message from clients to the server: `export const shoot = toServer<{ target: u16; aim: Vector3 }>({ perSecond: 20 });`
 *
 * Make it at the top of a file that both sides import. The server drops what does not fit the type.
 * A string has at most 1,000 bytes and a list, map or set at most 1,000 entries, unless its type has a `Max`: `Max<string, 5000>`.
 */
export declare function toServer<T = void>(options?: ToServerOptions): ToServer<T>;

/**
 * A message from the server to clients: `export const enemies = toClient<Array<{ id: u16; position: Vector3 }>>({ unreliable: true });`
 *
 * Make it at the top of a file that both sides import.
 * A string has at most 1,000 bytes and a list, map or set at most 1,000 entries, unless its type has a `Max`: `Max<string, 5000>`.
 */
export declare function toClient<T = void>(options?: ToClientOptions): ToClient<T>;

/**
 * Calls `listener` when the server dropped something that came from a player: a text that says why, and which message it was, if that
 * is known. Nobody is kicked. An honest player can have `"too many"`, the other reasons come from cheaters. Returns a function that stops listening.
 */
export declare function onRefused(listener: (player: Player, reason: string, message: string | undefined) => void): () => void;
