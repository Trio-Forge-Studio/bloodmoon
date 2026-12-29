### Before you update

- `i in list` asks for `list[i]`, no longer for the element before it. If you wrote `i + 1 in list` to make up for that, take the `+ 1` out.

### Fixed

#### Lists, maps, sets and strings

- **`0 in list` says whether the list has a first element.** `i in list` asked for the element before `list[i]`, so `0 in list` was always `false`,
  without an error and as with roblox-ts.
