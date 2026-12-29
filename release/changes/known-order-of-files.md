### Known faults

- **Whether one generic type fits another can still hang on the order of the files or the number of cores.** It takes types that lead back to
  each other, as `interface Node<T> { value: T; group: Group<T> }` and `interface Group<T> { parent: Node<T[]> }` do, or one that holds itself
  with a larger argument, as in `interface Row<T> { value: T; children: Row<T[]> }`. Then one build can refuse what another takes, or choose
  another overload and write other Luau. TypeScript 7.1 refuses more of the second kind than Bloodmoon does. 0.1.0-alpha.11 has this too. A later
  version fixes it. Until then, a full build with `--cores 1` always gives the same answer for the same files.
