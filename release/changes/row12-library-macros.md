### New

- **Values of the build, from the package `bloodmoon`.** `buildValue("PORT", 8080)` is what a variable or `.env` had when the project was
  built, `packageVersion` the version of its `package.json`, and `printHere` and `warnHere` print with the file and line of the call. Where
  such a value settles the condition of an `if`, only the branch that runs is in the Luau. No plugin in `tsconfig.json` is needed.
