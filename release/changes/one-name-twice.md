### New

- **A warning where an import can find the wrong module.** With `pets.ts` beside a folder `pets/`, the game has two things called `pets`, and Roblox
  gives the first one it finds. An import of `./pets/dog` could wait forever, without a word from the build. It now names both, and says what to do.
  Copied files count too: `.luau`, `.json` and models.
