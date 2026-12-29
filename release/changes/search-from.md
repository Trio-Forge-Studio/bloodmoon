### Fixed

#### Lists, maps, sets and strings

- **`list.indexOf(value, start)` and `includes` take any `start`**, as in JavaScript: `-1` begins at the last element, `undefined` and `NaN` at the
  first, and a number beyond the end finds nothing. A start below 0 stopped the game with "index out of range", as with roblox-ts.
