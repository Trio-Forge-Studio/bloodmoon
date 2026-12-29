### Fixed

#### Names

- **The default in `({ a = b } = from)` was lost where `a` or `b` is an exported `let`.** `a` then stayed `undefined`, without an error and as with
  roblox-ts. Now `a` gets what `b` holds.
