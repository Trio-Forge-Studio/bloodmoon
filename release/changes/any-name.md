### New

- **A variable can have any name that TypeScript takes**, such as `end`, `type`, `next`, `string`, `$x` or `é`. So can a parameter, a function, a class, an
  enum or a namespace. These were refused, as with roblox-ts, because Luau has no such name or because the compiled Luau uses it. Now it has another
  name in the Luau, such as `end_1`. Fields and exports keep theirs. If your project also has to build with roblox-ts, switch on the rule
  `roblox-ts/no-invalid-identifier` in `bloodmoon.json`.

### Fixed

#### Loops and `switch`

- **The variable of a loop or a `catch` no longer takes the place of what Luau has under its name**, as in `for (const string of lines) print(text.size(), text.upper())` or
  `catch (string)`. `text.upper()` then asked the variable for `upper`, and stopped with an error or gave something else, as with roblox-ts. So it was with `table`,
  `math`, `next` and the like.
