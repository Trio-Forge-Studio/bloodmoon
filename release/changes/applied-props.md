### Fixed

#### Types and errors

- `make<string>`, without a call, lists the properties of a function's type where they are declared, as TypeScript 7.1 does, also when some come
  from a second interface that it extends. Ours had those behind the others, in error messages and in `.d.ts` files.
