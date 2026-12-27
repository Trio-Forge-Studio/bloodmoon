// What packs the messages is in `bloodmoon`, so a program that has this file has that one too.
import type {} from "..";

/** What a message to the server can be told. See {@link toServer}. */
export interface ToServerOptions {
	/** How many of it the server takes from each player in a second. That many may also come at once. More are dropped. */
	perSecond?: number;
	/** For what is sent all the time, such as where the player looks: it may get lost or come in another order. */
	unreliable?: boolean;
}

/** What a message to clients can be told. See {@link toClient}. */
export interface ToClientOptions {
	/** For what is sent all the time, such as positions: it may get lost or come in another order. */
	unreliable?: boolean;
}

/** What a request can be told. See {@link request}. */
export interface RequestOptions {
	/** How many of it the server takes from each player in a second. That many may also come at once. More are rejected. */
	perSecond?: number;
	/** How many seconds a client waits for the answer. 10 if you say nothing. */
	timeout?: number;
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

/** A question of a client that the server answers. See {@link request}. */
export interface Request<T, R> {
	/** @hidden Only `request` makes one. */
	readonly _nominal_Request: unique symbol;

	/**
	 * Asks the server. Only for clients. The promise is rejected with one of these strings: `"no answer in time"`,
	 * `"too many requests"`, `"error on the server"`, or `"an instance is missing or of another class"`.
	 */
	ask(value: T): Promise<R>;

	/** Says what answers it: one function, which may be `async`. Only for the server. When it fails, the client only learns that it did. */
	answer(answer: (player: Player, value: T) => R | Promise<R>): void;
}

/**
 * A message from clients to the server: `export const shoot = toServer<{ target: u16; aim: Vector3 }>({ perSecond: 20 });`
 *
 * Make it at the top of a file that both sides import. The server drops what does not fit the type.
 */
export declare function toServer<T = void>(options?: ToServerOptions): ToServer<T>;

/**
 * A message from the server to clients: `export const enemies = toClient<Array<{ id: u16; position: Vector3 }>>({ unreliable: true });`
 *
 * Make it at the top of a file that both sides import.
 */
export declare function toClient<T = void>(options?: ToClientOptions): ToClient<T>;

/**
 * A question of a client that the server answers: `export const buy = request<{ item: "sword" | "bow" }, { coins: number }>();`
 *
 * Make it at the top of a file that both sides import. The server drops what does not fit the type.
 */
export declare function request<T = void, R = void>(options?: RequestOptions): Request<T, R>;

/**
 * Calls `listener` when the server dropped something that came from a player: a text that says why, and which message it was, if that
 * is known. Nobody is kicked. An honest player can have `"too many"`, the other reasons come from cheaters. Returns a function that stops listening.
 */
export declare function onRefused(listener: (player: Player, reason: string, message: string | undefined) => void): () => void;
