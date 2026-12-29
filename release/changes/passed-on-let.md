### Fixed

#### Names

- **An imported `let` that is exported again is there.** After `import { count } from "./state"`, `export { count }` and `export default count`
  left the export out, so that those who import it got nothing, without an error and as with roblox-ts. `export default count` now gives the value
  of its line, as in JavaScript. `export { count }` gives the value that `count` has when the file has loaded, as `export { count } from "./state"`
  does: a later change in `state.ts` does not show there.
