### New

- **The runtime library can lie in the output folder.** A Rojo project with an entry for `out/.bloodmoon` gets it there, with
  only what the game uses, and `Promise` only when something uses promises. A project with a folder `include` is built as
  before.

### Changed

- **`bloodmoon init` makes a game with one folder to build into, `out/`.** Its Rojo project calls the folders `server`,
  `shared` and `bloodmoon`.
