// held: typed programs are being built. `release/npm/pack.mjs` leaves out what stands between such marks.
// Programs and `Effect`. The compiler knows a program by `[program]` and a failure by `[failure]`: `packages/compiler/src/lower/programs.blood`.
// No object has either of them, nor the `[Symbol.iterator]` below, which only tells TypeScript what `yield*` gives.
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

export declare const Effect: {
	/** A program from its steps: `Effect.gen(function* () { const save = yield* saves.of(player); return save.coins; })`. */
	readonly gen: <Y extends AnyEffect, A>(body: () => Body<A, Y>) => From<A, Y>;
	/** A function that gives a program: `const sell = Effect.fn(function* (player: Player) { … })`. */
	readonly fn: <P extends Array<any>, Y extends AnyEffect, A>(body: (...args: P) => Body<A, Y>) => (...args: P) => From<A, Y>;
	/** From plain code to a program: it runs up to its first wait before the next line does. It has to answer all its failures. */
	readonly run: (self: Effect<unknown, never, Waits | Scope>) => Running;
};
// end held
