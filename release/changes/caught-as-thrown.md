### Before you update

- **A text or a number that you throw no longer gets its place in front.** `catch` gets what was thrown: `e === "no coins"` is true,
  where `e` was `…:12: no coins`. Nothing stops building. Code that cut the place off can go, and it finds nothing to cut. A `warn(e)`
  no longer says where the error came from: write that into what you throw, or log `debug.traceback()` in the `catch`.

### Fixed

#### `try`, promises and generators

- **What you catch is what was thrown**, also a number, which stays a number, and also behind a `finally`, an `await` or a generator.
- With `--traces`, in `bloodmoon test` and in the warning of a promise, an error behind a `finally` or an `await` names the line of its
  `throw`. Studio's plain output names the line of the `try` behind a `finally`.
