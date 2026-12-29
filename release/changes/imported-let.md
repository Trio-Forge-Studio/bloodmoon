### Before you update

- An imported `let` has the value that it has in its file at that moment, no longer the one from when the file loaded. If your code counts on the
  old value, keep it yourself: `const first = count;`.

### Fixed

#### Names

- **An imported `let` now has the value that it has in its file at that moment.** After `import { count } from "./state"`, `count` stayed what it was
  when the file loaded, without an error and as with roblox-ts: a `count++` in `state.ts` did not show, and `while (count < 10) add()` never ended.
  What is imported besides, such as a `const` or a function, is written as before. Through a third file, `export { count } from "./state"`, the
  value still stays the first one.
