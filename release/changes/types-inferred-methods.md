### Fixed

#### Types and errors

- **A right program could be refused with `unknown` for what a generic function infers.** It did so where a value got a method from an interface
  it extends, and the method comes back with the type parameter of that interface beside one of its own, such as
  `mix<U>(other: Box<U>): Box<T | U>`: `take(full)` gave `unknown` where TypeScript gives `number`.
