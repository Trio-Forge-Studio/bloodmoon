// held: typed programs are being built. `release/npm/pack.mjs` leaves out what stands between such marks.
// What a game is made of: services, what belongs to players and characters, listeners, and objects with a tag. The functions of our types
// are properties, as roblox-ts keeps methods and functions apart: a service hands on `saves.of` as it is.
import type { Body, Effect, NeedOf, Plain, Scope, Waits } from "./effect";

// Only what says `export` is there for others.
export {};

declare const service: unique symbol;
declare const object: unique symbol;

/** A program that has answered all its failures. */
type Handler = Effect<any, never, any>;
/** What runs later by itself: the services it uses are needed here, and somebody ends it. */
type Later<R> = Effect<void, never, Exclude<R, Scope | Waits> | Scope>;

/** The class of a service. `yield* Shop` gives what its body gave, and starts it before that. */
export interface ServiceClass<Self, Id extends string, Shape, Needs> extends Effect<Shape, never, Self> {
	new (never: never): { readonly [service]: Id; readonly Shape: Shape; readonly Needs: Needs };
}
/**
 * A part of the game that starts once, after the services it uses:
 * `class Shop extends Service<Shop>()("Shop", function* () { const saves = yield* Saves; …; return { sell }; }) {}`.
 *
 * Its body answers its own failures. What it begins ends with it, and begins only when the body is done.
 */
export declare function Service<Self>(): {
	<const Id extends string, Y extends Handler, A>(id: Id, body: () => Body<A, Y>): ServiceClass<Self, Id, A, Exclude<NeedOf<Y>, Scope | Waits>>;
	<const Id extends string, A, R>(id: Id, body: Effect<A, never, R>): ServiceClass<Self, Id, A, Exclude<R, Scope | Waits>>;
};
/**
 * Written on the body of a service, `function* (): Gives<Selling, Saves>`: what it gives, and which services it uses. Write the functions of
 * the shape as properties, `sell: (player: Player) => Effect<…>`.
 */
export type Gives<Shape, Uses = never> = Generator<Effect<any, never, Uses | Scope | Waits>, Shape, never>;
/** Starts all services, each after those it uses. One that waits holds up only those that use it. */
export declare function start(): void;

/** All that can be listened to: Roblox's events, and those of a package that have a `Connect`. */
export interface Signal<A extends Array<unknown>> {
	Connect(run: (...args: A) => void): { Disconnect(): void };
}
/** Runs `run` each time `signal` fires, until the scope around it ends. A plain function cannot keep anything: write a program for that. */
export declare function on<A extends Array<unknown>, R>(signal: Signal<A>, run: (...args: A) => Plain<R>): Effect<void, never, Scope>;
export declare function on<A extends Array<unknown>, Y extends Handler>(signal: Signal<A>, run: (...args: A) => Body<void, Y>): Later<NeedOf<Y>>;
/** Runs `run` every `seconds`, for the first time after `seconds`. A turn is left out while the last one still works. */
export declare function every<R>(seconds: number, run: () => Plain<R>): Effect<void, never, Scope>;
export declare function every<Y extends Handler>(seconds: number, run: () => Body<void, Y>): Later<NeedOf<Y>>;
/** Runs `run` when the scope around it ends. */
export declare function cleanup<R>(run: () => Plain<R>): Effect<void, never, Scope>;
export declare function cleanup<Y extends Handler>(run: () => Body<void, Y>): Later<NeedOf<Y>>;

/** Runs for each player, also for those already there. What it begins ends when the player leaves, before the save closes. */
export declare function onPlayer<Y extends Handler>(body: (player: Player) => Body<void, Y>): Later<NeedOf<Y>>;
/** Runs for each character, also for those already there. What it begins ends with the character. In `onPlayer` it is for that player only. */
export declare function onCharacter<Y extends Handler>(body: (character: Model, player: Player) => Body<void, Y>): Later<NeedOf<Y>>;
/** One value for each player, forgotten when they leave: `const visit = yield* perPlayer(() => ({ said: 0 }))`. `first` cannot wait. */
export declare function perPlayer<T>(first: (player: Player) => T): Effect<{ readonly of: (player: Player) => T | undefined }, never, Scope>;

/** A tag of Roblox with the attributes that go with it, for server and client. */
export interface Tag<I extends Instance, A extends object> {
	/** Sets the attributes, then adds the tag. */
	readonly add: (instance: I, attributes: A) => void;
	readonly [object]: (instance: I, attributes: A) => void;
}
export declare function tag<I extends Instance, A extends object = {}>(name: string): Tag<I, A>;
/** What `yield* Doors` gives: the way to the objects there are now. */
export interface Components<I extends Instance, A extends object, Shape> {
	readonly add: (instance: I, attributes: A) => void;
	readonly remove: (instance: I) => void;
	/** What the body gave for this instance, once it is done. */
	readonly of: (instance: Instance) => Shape | undefined;
	readonly all: () => ReadonlyArray<Shape>;
}
/**
 * Runs for each instance in the game that has the tag: `class Doors extends Component<Doors>()("Doors", "Door", function* (model: Door) { … }) {}`.
 * The first name is that of the class, as for a service, the second that of the tag, or what {@link tag} gave. What it begins ends when the
 * tag or the instance goes. The attributes are a state object: whoever reads one follows it.
 */
export declare function Component<Self>(): {
	<const Id extends string, I extends Instance, A extends object, Y extends Handler, Shape>(
		name: Id,
		tag: Tag<I, A>,
		body: (instance: I, attributes: Readonly<A>) => Body<Shape, Y>,
	): ServiceClass<Self, Id, Components<I, A, Shape>, Exclude<NeedOf<Y>, Scope | Waits>>;
	<const Id extends string, I extends Instance, A extends object, Y extends Handler, Shape>(
		name: Id,
		tag: string,
		body: (instance: I, attributes: A) => Body<Shape, Y>,
	): ServiceClass<Self, Id, Components<I, A, Shape>, Exclude<NeedOf<Y>, Scope | Waits>>;
};
// end held
