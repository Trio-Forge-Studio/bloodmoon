### New

- **Values of the build, from the package `bloodmoon`.** `buildValue("PORT", 8080)` is what a variable or `.env` had when the project was
  built, and `packageVersion` the version of its `package.json`. Where such a value settles which code runs, only that code is in the Luau.
  No plugin in `tsconfig.json` is needed.
