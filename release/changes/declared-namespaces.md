### Fixed

#### Types and errors

- **A namespace in a `.d.ts` file exports what it holds, also without the word `declare`.** With `export namespace Shapes { interface Box { … } }` in a package,
  `Shapes.Box` was the error TS2694, "has no exported member".
