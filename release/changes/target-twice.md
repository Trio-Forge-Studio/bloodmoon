### Fixed

#### Functions and classes

- `(f().n)++` calls `f` once. With the target in parentheses, behind a `!` or a cast, and the value used, `f` was called twice, as with
  roblox-ts, for `++` and for `--`.
