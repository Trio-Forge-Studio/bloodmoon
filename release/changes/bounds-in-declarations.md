### Fixed

#### Types and errors

- Using a member of an interface that a package declares as `interface Itself<S extends Itself<S>> extends S { list: number[] }` no longer ends the
  compiler with a stack overflow.
