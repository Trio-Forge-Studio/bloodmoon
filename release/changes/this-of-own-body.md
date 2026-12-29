### Fixed

#### Builds, `--watch` and the command line

- **A method that comes to use `this` reaches the files that call it through a function type.** If a `function` or a class inside
  the method already used a `this` of its own, those files were not built again: they went on calling the method without its
  object, where a build from nothing refuses it.
