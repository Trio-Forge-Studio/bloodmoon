# Forms of getters and setters, tried by hand in Lune

For the work on getters and setters. **Take this folder out before the pull request is made.**

- `time.luau`: the forms, timed. `lune run time.luau`
- `waits.luau`: a metamethod can't wait.
- `runs.luau`: what does work inside `__index`: a generator, `pcall`, a throw, a loop; `__iter` beside `pairs`.
- `protected.luau`: `table.clone` and `table.freeze` refuse a table with a protected metatable.
