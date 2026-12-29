### Before you update

- **The word before an error for code that cannot become Luau is `bloodmoon`**, where it was `roblox-ts`: `error bloodmoon: ...`, and
  `"code": "bloodmoon"` with `--json`. If a script of yours looks for the old word, change it there. The names of the lint rules stay, such as
  `roblox-ts/no-null`. Errors of the runtime library in the game begin with `Bloodmoon:` too.

### Changed

- **An error for code that cannot become Luau says what to write instead**, and no longer sends you to roblox-ts. For a getter, for example, it was
  a link to an issue there, and is now `Use methods instead, such as getHealth() and setHealth(value)`.
