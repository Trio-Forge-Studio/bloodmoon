### New

- **A build warns when the list of a data store call is used as one value.** `const saved = store.GetAsync(key)` keeps the saved value
  and a `DataStoreKeyInfo` in a list. A test such as `typeIs(saved, "number")` then fails for every player, and what you save after it
  can replace their data. Write `const [saved] = store.GetAsync(key)`. `bloodmoon build` and `--watch` now say so, as `bloodmoon lint`
  did before. This covers `GetAsync`, `UpdateAsync`, `IncrementAsync`, `RemoveAsync` and `GetVersionAsync`. The Luau does not change.
