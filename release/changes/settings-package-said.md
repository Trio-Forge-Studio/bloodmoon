### Before you update

- **A package says that it is one**, with `"type": "package"` in the section `build` of `bloodmoon.json`, or `--type package`. A scoped
  name in `package.json`, such as `@me/thing`, no longer makes a package: without a type the project is a game or a model, as its Rojo
  project says. **If you publish a package, add the line.** A project with a scoped name and no type is told: the build stops where it
  writes declarations or `package.json` names its `types`, and warns otherwise.
