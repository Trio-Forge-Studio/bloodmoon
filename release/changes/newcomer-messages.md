### Changed

- **The error for a value that only browsers have now says what to use in Roblox**, for `console`, `Math`, `JSON`, `Date`, `setTimeout`, `setInterval`, `parseInt`,
  `parseFloat` and `Error`. `console.log("hi")` gives `Cannot find name 'console', which Roblox does not have. Use print(…), or warn(…), instead.` It used to
  tell you to add `dom` to `lib`, which does not help in Roblox. Its number is the same, TS2584 or TS2304.
- The error for options that are missing in `tsconfig.json` leads to our page about them, no longer to that of roblox-ts.
