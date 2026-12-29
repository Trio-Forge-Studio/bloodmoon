### Fixed

#### Lists, maps, sets and strings

- Texts of tagged templates and of enums arrive as they are, which they did not with roblox-ts either. A line break at the start was lost, as
  in `` tag`\n…` `` or `A = "\n…"`. A `\` counted as an escape of Luau, so that `` tag`\\65` `` was `A`. With a carriage return, a zero or a
  `\` at the end the Luau did not load, or Bloodmoon refused the template.

#### The library `bloodmoon`

- `match` of `bloodmoon` takes a case whose name is a text with an escape, such as `"a\nb"`, where the value has that text as its type, and a name
  in backticks. Both were refused.
