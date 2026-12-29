### Fixed

#### Types and errors

- A library that forgets a global type, such as `ReadonlyArray`, `Promise` or `Generator`, no longer stops the compiler with a
  `blood trap`. Without `ReadonlyArray` a readonly list is an `Array`, and the other types are missed as TypeScript misses them.
