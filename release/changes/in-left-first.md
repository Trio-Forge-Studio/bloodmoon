### Fixed

#### Lists, maps, sets and strings

- **The left side of `in` runs before the right one.** `next() in load()` called `load` first, and `key in load()` read `key` only after `load` had run. If
  `load` changes `key`, the answer was wrong, without an error and as with roblox-ts.
