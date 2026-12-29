### New

- **`typeof x` can be compared with `"string"`, `"number"`, `"boolean"`, `"function"` and `"undefined"`**, with `===`, `!==` and in a `switch`,
  where the build refused every `typeof` before a value. `"function"` stays refused where the value can be a class, which is a table in Luau:
  write `typeIs(x, "function")` there.
