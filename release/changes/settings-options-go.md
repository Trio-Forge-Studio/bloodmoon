### Before you update

- **Six options of the build are gone**, on the command line and under `rbxts` in `tsconfig.json`: `luau`, `noInclude`, `optimizedLoops`,
  `writeOnlyChanged`, `writeTransformedFiles` and `logTruthyChanges`. A build with one of them stops and says what to do. The Luau is always
  what it was without them: `.luau` files, with the runtime library beside them, and Luau's own `for` where a loop only counts. The lint rule
  `roblox-ts/lua-truthiness` finds what `logTruthyChanges` warned of.
- **If you had `noInclude`, look at your runtime library first.** A build writes it into the folder `include`, or the one that `includePath`
  names, over what is there, and removes a `RuntimeLib.lua` and a `Promise.lua` in it. Move a copy that you changed before you take the option
  out.
