### Before you update

- Where generic types lead back to each other, whether one use of them fits another is now the same in every order of your files. A build that
  went through only in one order can stop now, and a call can pick another overload than before.

### Fixed

#### Types and errors

- **Whether one use of a generic type fits another no longer hangs on the order of the files or the number of cores.** It could where generic types
  lead back to each other, as in `interface Node<T> { value: T; group: Group<T> }` and `interface Group<T> { parent: Node<T[]> }`, and so could the
  Luau. The types of such a circle are now measured together, from the first one on by the path of its file and the place in it. Here a
  `Group<number>` is a `Group<string>`, as `Node` comes first. TypeScript and roblox-ts refuse that where `Group` is the first of the two they
  come to. A circle that goes only through a type nobody wrote, such as the return type of a method that has none, is measured as before.
  Not this: where a generic type holds itself with a larger argument, as in `interface Row<T> { value: T; children: Row<T[]> }`, whether it
  fits another type can still hang on the order of the files or the number of cores, and so can the Luau. TypeScript 7.1 refuses more of these
  than Bloodmoon does.
