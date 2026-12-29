### Fixed

#### Types and errors

- **What the signature of a method names no longer counts for type parameters that it doesn't mention.** A type declared inside a
  generic function, or `typeof` of a value from outside, made Bloodmoon order the two types of a union otherwise than TypeScript,
  so that a value could be tested as a string where it is a number.
