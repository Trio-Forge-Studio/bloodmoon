# What is new

Each pull request that people should read about brings a file of its own in this folder, `NAME.md`, and writes nothing into
`CHANGELOG.md`. Take the name of your branch, so that nobody else has it. The file has a heading of the changelog, and your lines:

```md
### Fixed

#### Loops and `switch`

- **A counting loop sees every write to its variable**, also behind a `!`, as in `for (let i = 0; i < 9; i++) { i! += 2; }`.
  A line that goes on begins with two spaces.
```

- Under `### Before you update`, `### New`, `### Changed`, `### Faster` and `### Known faults` the lines come right away. Only `### Fixed` has
  smaller headings.
  `release/changes.mjs` has the list of all of them, and prints it when a heading is not in it.
- A file may have more than one heading.
- Something that stops a build that went through until now, or for which people have to do something, goes under `### Before you update` too.
- `node release/changes.mjs --check` says whether the file is right. GitHub runs it for every pull request.

Before a version goes out, `node release/changes.mjs VERSION` puts all files into `CHANGELOG.md` and deletes them: by heading, and under each by
the names of the files.
