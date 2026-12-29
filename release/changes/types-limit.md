### Fixed

#### Types and errors

- **A type that never comes to an end is an error, TS2589, and no longer takes all the memory there is.** One statement may make two million new
  types. The largest one in 126 public projects makes 158,503.
