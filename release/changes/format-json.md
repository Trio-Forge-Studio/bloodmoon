### Before you update

- **`bloodmoon fmt --check` now looks at `.json` files too**, and can fail over files it did not see before. Run `bloodmoon fmt` once, or name the
  files to leave out in `.prettierignore`, such as `*.json` for all of them.

### New

- **`bloodmoon fmt` also formats `.json` files**, as Prettier does: `package.json`, `tsconfig.json`, `bloodmoon.json`, `*.project.json` and all others.
  Comments stay, and so does a file that `bloodmoon trace --save` wrote.
