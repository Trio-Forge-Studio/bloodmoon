// held: typed programs are being built. `release/npm/pack.mjs` leaves out what stands between such marks.
// Programs and `Effect`. The compiler knows a program by `[program]` and a failure by `[failure]`: `packages/compiler/src/lower/programs.blood`.
// No object has either of them, nor the `[Symbol.iterator]` below, which only tells TypeScript what `yield*` gives. It is a property: a
// method of the library may only be asked for by its own types, and a written return type of a `function*` asks for another one.
// Only what says `export` is there for others.
export {};

declare const program: unique symbol;
declare const failure: unique symbol;

/**
 * A program: what it gives, how it can fail, and what it needs. Nothing happens before it is run, by `yield*` in another program or by
 * {@link Effect.run}, and each run begins anew.
 */
export interface Effect<out A, out E = never, out R = never> {
	readonly [program]: { readonly a: A; readonly e: E; readonly r: R };
	readonly [Symbol.iterator]: () => Steps<Effect<A, E, R>, A>;
}
interface Steps<Y, A> {
	readonly next: (...args: ReadonlyArray<any>) => IteratorResult<Y, A>;
}
type AnyEffect = Effect<any, any, any>;

/** How the program can fail. */
export type ErrorOf<T> = T extends Effect<any, infer E, any> ? E : never;
/** What the program needs. */
export type NeedOf<T> = T extends Effect<any, any, infer R> ? R : never;
/** What `function*` gives in a program: the value `A`, by running programs `Y`. */
export type Body<A, Y> = Generator<Y, A, never>;
type From<A, Y> = [Y] extends [never] ? Effect<A> : Effect<A, ErrorOf<Y>, NeedOf<Y>>;

/** Somebody ends what is made here. */
export interface Scope {
	readonly [program]: "Scope";
}
/** It may wait, and other code runs in between. */
export interface Waits {
	readonly [program]: "Waits";
}

/** A failure: an object with a tag of its own, from {@link TaggedError}. */
export interface Tagged {
	readonly [failure]: true;
	readonly _tag: string;
}
/** What a program must not give as its value, nor a plain function: nobody would run it. */
type Lost = AnyEffect | Generator<any, any, any> | Promise<any>;
type Kept<A> = 0 extends 1 & A
	? unknown
	: [Extract<A, Lost>] extends [never]
		? unknown
		: "this is a program that nobody runs: write yield* in front of it";
/** What a plain function gives where a program could stand too. One that gives a program is refused, else a wait or a failure would pass unseen. */
export type Plain<R> = R & Kept<R>;

type NoArgs<A> = {} extends A ? void : A;
interface Fails {
	readonly [Symbol.iterator]: () => Steps<Effect<never, this>, never>;
}
export type ErrorClass<Tag extends string> = new <A extends object = {}>(args: NoArgs<A>) => Fails & { readonly _tag: Tag; readonly [failure]: true } & Readonly<A>;
/**
 * The class of a failure: `class NoCoins extends TaggedError("NoCoins")<{ missing: number }> {}`. A program fails with it by
 * `return yield* new NoCoins({ missing: 3 })`.
 */
export declare function TaggedError<const Tag extends string>(tag: string extends Tag ? never : Tag): ErrorClass<Tag>;

/** A program that runs by itself. */
export interface Running {
	readonly stop: () => void;
}

declare const GoneBase: ErrorClass<"Gone">;
/** What a program waited for was stopped before it was done. Whoever waited goes on, and answers this as any failure. */
export declare class Gone extends GoneBase {}
declare const UnavailableBase: ErrorClass<"Unavailable">;
/** A service of Roblox does not answer. */
export declare class Unavailable extends UnavailableBase<{ service: string }> {}
/** A program that runs beside the one that started it, from {@link Effect.forkScoped}. */
export interface Fiber<out A, out E> {
	/** Waits for what it gives. */
	readonly join: () => Effect<A, E | Gone, Waits>;
	readonly stop: () => void;
	readonly [program]: { readonly a: A; readonly e: E };
}

type Handlers<E extends Tagged> = { readonly [K in E["_tag"]]?: (error: Extract<E, { _tag: K }>) => AnyEffect };
type Handled<A, E, R, H> = Effect<A | GivenBy<H[keyof H]>, Exclude<E, { _tag: keyof H }> | FailsOf<H[keyof H]>, R | NeedsOf<H[keyof H]>>;
type GivenBy<H> = H extends (...args: any) => Effect<infer A, any, any> ? A : never;
type FailsOf<H> = H extends (...args: any) => Effect<any, infer E, any> ? E : never;
type NeedsOf<H> = H extends (...args: any) => Effect<any, any, infer R> ? R : never;

export declare const Effect: {
	/** A program from its steps: `Effect.gen(function* () { const save = yield* saves.of(player); return save.coins; })`. */
	readonly gen: <Y extends AnyEffect, A>(body: () => Body<A, Y>) => From<A, Y>;
	/** A function that gives a program: `const sell = Effect.fn(function* (player: Player) { … })`. */
	readonly fn: <P extends Array<any>, Y extends AnyEffect, A>(body: (...args: P) => Body<A, Y>) => (...args: P) => From<A, Y>;
	/**
	 * From plain code to a program: it runs up to its first wait before the next line does. It has to answer all its failures, and ends with
	 * what it was started in.
	 */
	readonly run: (self: Effect<unknown, never, Waits | Scope>) => Running;
	/** The same from a program: `const loading = yield* Effect.forkScoped(load(player))`. */
	readonly forkScoped: <A, E, R>(self: Effect<A, E, R>) => Effect<Fiber<A, E>, never, Exclude<R, Waits> | Scope>;
	readonly succeed: <A>(value: A & Kept<A>) => Effect<A>;
	readonly fail: <E extends Tagged>(error: E) => Effect<never, E>;
	/** Plain code that does not wait. */
	readonly sync: <A>(run: () => A & Kept<A>) => Effect<A>;
	/** A call that waits, of Roblox or of a package in Luau. */
	readonly waiting: <A>(run: () => A & Kept<A>) => Effect<A, never, Waits>;
	/** Plain code that can throw: `catch` makes a failure of what it threw. */
	readonly try: <A, E extends Tagged>(options: { readonly try: () => A; readonly catch: (error: unknown) => E }) => Effect<A, E>;
	/** The same for a call that waits. */
	readonly tryWaiting: <A, E extends Tagged>(options: { readonly try: () => A; readonly catch: (error: unknown) => E }) => Effect<A, E, Waits>;
	/** In seconds, as `task.wait`. */
	readonly wait: (seconds: number) => Effect<void, never, Waits>;
	/** Answers failures by their tag: `Effect.catchTags(shop.sell(player, "cat"), { NoCoins: ({ missing }) => Effect.succeed(missing) })`. */
	readonly catchTags: <A, E extends Tagged, R, H extends Handlers<E>>(self: Effect<A, E, R>, handlers: H) => Handled<A, E, R, H>;
	/** What `acquire` gives, and `release` runs when the scope around it ends. */
	readonly acquireRelease: <A, E, R>(acquire: Effect<A, E, R>, release: (value: A) => Effect<unknown, never, Waits>) => Effect<A, E, R | Scope>;
	/** Stops with an error, for what must never happen. */
	readonly die: (defect: unknown) => Effect<never>;
	/** Makes an error of each failure that is left. */
	readonly orDie: <A, E, R>(self: Effect<A, E, R>) => Effect<A, never, R>;
};
// end held
