### New

- **`for…of`, `[...x]`, `f(...x)`, `const [a, b] = x` and `yield*` go over a class, an object or an interface that has a `[Symbol.iterator]` of its own.** The
  first four were refused, as with roblox-ts, or worked only in part. A loop that ends early, by `break`, `return` or an error, calls the `return` of
  the iterator if it has one, and so does a pattern that does not take everything. A type with nothing but `[Symbol.iterator]`, such as
  `Iterable<number>`, is still refused in the first four: write the type of what you give, such as `number[]` or the name of the class. Asking for
  `[Symbol.iterator]` without a call, as in `Symbol.iterator in x`, works on a class or an object of your own, and is an error where `x` may be a
  list, a set, a map, a string or a generator.

### Fixed

#### `try`, promises and generators

- **`yield*` goes over lists, sets, maps and strings.** It took generators only: with anything else the script stopped with an error or did not load, as
  with roblox-ts. Behind the bare type `Iterable`, a list, a set, a map or a string still stops it.

#### Types and errors

- `yield*`, `for…of` and `[...x]` over an instance of a subclass give the subclass where the iterator of its base class gives `this`:
  with `*[Symbol.iterator](): Generator<this, void, undefined>` in `Team`, `yield* red` gives a `Red`, not a `Team`, so that `m.color` is no error.
