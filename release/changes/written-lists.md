### Fixed

#### Types and errors

- **A list that is written inside a `type` elsewhere no longer changes which type a union puts last.** `ReturnType<UnionToIntersection<M>>` and
  `infer` take the last one. It could be another one because a function in another file has `type X = number[]` inside, also when nobody uses it.
  The Luau was then wrong without an error, as in `if (list[0])`, which took `0` for true. It could also depend on how many cores the build used.
