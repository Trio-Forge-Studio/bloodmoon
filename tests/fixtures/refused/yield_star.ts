// What `yield*` can't go through: a value that may be of two kinds which no Luau tells apart when it runs.
// ---
function* each(from: number[] | Set<number>) { yield* from; } // missed: roblox-ts reads `next` from the value, which stops with an error
class Own { own = 1; *[Symbol.iterator]() { yield 1; } } function* each(from: number[] | Own) { yield* from; } // missed: roblox-ts reads `next` from the value, which stops with an error
function* each(from: Map<string, number> | Generator<[string, number], void, undefined>) { yield* from; } // missed: roblox-ts reads `next` from the value, which stops with an error unless it is a generator
function* each(from: number[] | string[]) { yield* from; }
class Own { own = 1; *[Symbol.iterator]() { yield 1; } } function* each(from: Own | Iterable<number>) { yield* from; }
function* each() { yield* 5; }
class Own { [Symbol.iterator]() { return { next: 1 }; } } function* each() { yield* new Own(); }
