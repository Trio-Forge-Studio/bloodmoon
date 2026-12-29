### New

- **One line in `tsconfig.json` takes the options a build asks for**: `"extends": "bloodmoon/tsconfig.json"`. The file comes with the npm
  package, and has your code in `src/` and the Luau in `out/`. What your own file says counts over it. A build that misses an option names
  this line, and `bloodmoon init` writes it. A file that says all the options itself needs no change.

### Changed

- **`moduleResolution` may be left out of `tsconfig.json`.** It is then `Node`, as TypeScript 5.9 takes it beside `"module": "commonjs"`.
