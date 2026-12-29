### Before you update

- **The settings of the build are in `bloodmoon.json`**, in a section `build`: `type`, `rojo`, `includePath` and `allowCommentDirectives`.
  A section `rbxts` in `tsconfig.json`, or in a file that it extends, stops the build and every other command that reads the project, and says
  for each setting what to write. The paths in `build` start from the folder of `bloodmoon.json`.
- **A `bloodmoon.json` that cannot be read now stops the build** too, not only the linter and the formatter.
