### Fixed

#### Types and errors

- **A cast no longer needs the type of what is being typed**, as in `function f(a = (f as (x: number) => number)(3)) {…}`
  or `({ f: own } as O).f(3)` in a default of `own`. It was refused with TS7022, where TypeScript takes it.
