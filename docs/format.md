# The formatter

`bloodmoon fmt` writes what Prettier 3.10.3 writes, byte for byte, for `.ts`, `.tsx`, `.d.ts` and `.json`.
Prettier decides: when the two differ, ours is wrong. It lives in `packages/format/src/` and reads files with the
compiler's own parser, `packages/syntax/src/`.

## From a file to a file

| Step | Files | In Prettier |
|---|---|---|
| Source to the compiler's tree | `packages/syntax/src/`, with `Ast.keeps_tokens` | |
| To the tree Prettier's TypeScript parser gives | `convert*.blood`, `tree.blood` | typescript-estree and `parse/postprocess` |
| Comments, from between the tokens, each given to a node | `comments.blood`, `handle_comments.blood` | `main/comments/attach.js`, `language-js/comments` |
| To a document | `printer.blood`, `print_*.blood`, `parentheses.blood`, `questions.blood` | `main/ast-to-doc.js`, `language-js/print`, `parentheses`, `utilities` |
| To text | `doc.blood`, `layout.blood`, `width.blood` | `document/` |

The code follows Prettier's function by function, and says the name of the one it follows where ours
has another. Translated parts are under Prettier's license, in `THIRD_PARTY_NOTICES.md`.

- `Tree`: nodes by number, 0 is none. `t.kind(id)`, `t.kid(id, .Key)`, `t.all(id, .Key)` for a list,
  `t.has(id, FLAG)`, `t.name(id)` for a name, an operator or a kind, `t.raw(id)`, `t.parent(id)`,
  `t.key(id)` for the property it is in, which is what Prettier's `path.key` says.
- `Docs`: documents by number, `EMPTY` is `""`. `p.cat([...])` makes a list, `p.s("text")` a text,
  `p.group`, `p.indent`; the rest is in `p.d`. `LINE`, `SOFTLINE`, `HARDLINE` are ready-made.
- `p.print(t, id)` prints a node with its comments and parentheses, once: the document is kept.
  With `Args` it is made anew.
- Where Prettier's code tests a document for being empty, ours tests for `EMPTY`. `p.cat` of
  nothing is not `EMPTY`, as `[]` is true in JavaScript.

## What it must never do

Damage a file. One with a syntax error is left alone. What is not supported is an error with a
place (`not_yet`), never a guess. A comment nobody printed is an error. Before a file is written,
the result is read again and must have the same tree and the same comments (`rewrite.blood`).

## What it refuses

Some files that Prettier formats are an error with a place here, and stay as they are:

- Templates in which Prettier formats another language: CSS (`` css`...` ``, `styled.a`), GraphQL (`` gql`...` ``),
  HTML (`` html`...` ``) and Markdown (`` markdown`...` ``). None of the 91 public projects has one, and each
  language would need a parser and a printer. With `embeddedLanguageFormatting: "off"` they are printed as they
  stand, as with Prettier.
- `with (a) b` and `import defer`.

## JSON

`json_files.blood` reads a `.json` into the same tree, under a node `JsonRoot`, and hands its comments to
`Tree.attach`. The printers of TypeScript then print it, as in Prettier. `Options.language` says which kind it is:

| Language | For | What is different from TypeScript |
|---|---|---|
| `Json` | Every other `.json`, such as `tsconfig.json`, `bloodmoon.json` and `*.project.json` | Double quotes around every string and name, no comma after the last, a value stays on the line of its name |
| `JsonStringify` | `package.json`, `package-lock.json`, `composer.json` | A printer of its own, `Printer.plain_json`: one thing to a line, numbers as they are. A comment is an error |
| `Jsonc`, `Json5` | A `.json` for which the config file has this `parser` | `Jsonc`: the commas of `trailingComma`. `Json5`: also the quotes of TypeScript |

- Pragmas do not count in `Json`. In `JsonStringify` none is put in.
- Beside what is no JSON for Prettier either, templates are refused. In `JsonStringify` so are holes in arrays and
  a `+` before a number: Prettier drops them, and the file would say something else.
- A file that `bloodmoon trace --save` wrote stays as it is. It is known by how it begins (`traces.is_saved`).
- Without a `parser` the name decides. `.jsonc`, `.json5` and names without an ending, such as `.prettierrc`, are not
  formatted.

## Which files, with which options

`bloodmoon fmt [--check] [FILE|DIR|GLOB...]` takes what Prettier's own command would take, those of
`.ts`, `.tsx` and `.json`: the current folder when nothing is named, without `node_modules`, `.git` and what
`.gitignore` and `.prettierignore` of the current folder leave out. Files in other languages, also
`.mts`, `.cts` and `.js`, are passed over.

| Step | Files | In Prettier |
|---|---|---|
| The command | `command.blood` | `cli/format.js` |
| Folders, globs, ignore files | `files.blood`, `globs.blood`, `braces.blood`, `ignore.blood` | `cli/expand-patterns.js`, `utilities/ignore.js`, fast-glob, micromatch, ignore |
| The options of a file | `settings.blood`, `editorconfig.blood` | `config/`, `main/normalize-format-options.js`, vnopts |
| JSON, JSON5 and YAML | `json.blood`, `yaml.blood`, to `Setting` | |
| Pragmas, the byte order mark, the check, writing | `rewrite.blood`, `pragma.blood` | `main/core.js`, `language-js/pragma.js` |

- The nearest folder with a config file decides: `package.json` or `package.yaml` with a `prettier`
  key, then `.prettierrc` (JSON or YAML), `.json`, `.yml`, `.yaml`, `.json5`. Its `overrides` that fit
  come on top. `.editorconfig` stands behind all of it.
- Refused, with the name of the file, and then nothing at all is written: config files that are code
  or TOML, a config from a package, `plugins`, a `parser` other than `typescript`, a wrong value. For
  a `.json`, `plugins` and an unknown `parser` are only a warning. A config file that
  cannot be used and counts for `.json` files alone is a warning too, and those files stay as they are. An
  unknown option is only a warning, and one for another language says nothing.
- `yaml.blood` reads what config files hold: maps, lists, both also in brackets, texts on one line,
  comments. Anchors, tags, texts over several lines and the like are an error with a place. So are
  globs like `!(a)` and `+(a)`.
- All globs become JavaScript regular expressions, as in the packages, which `regex.blood` runs.
- The section `format` of `bloodmoon.json` holds what a `.prettierrc.json` can, `overrides` too, and
  counts before the files of Prettier in the same folder. `packages/compiler/src/settings/` reads that file.

Files are formatted on all cores, or on `--cores N`. There is no cache: what has not changed is read,
formatted and found to be the same.

Every option is known before the first file is written. A file is written only when it changes, and
only after its result was read again and says the same: the same tree, the same comments, and the same
words, names and signs in the same order, which also finds what the parser leaves out of its tree. A few
files come out otherwise when they are formatted a second time, with Prettier too, and are written as it
writes them. A file is written beside the old one and then takes its place, with the same permissions; one that has
several names is written where it is. A file with an error stays, and the others go on.

| Exit code | |
|---|---|
| 0 | All is formatted |
| 1 | `--check` named files that are not |
| 2 | Something was wrong: a file, a config file, or the command line |

## Checks

```sh
node tests/reference/prettier/setup.mjs                    # once: Prettier, and its source to read
node tests/reference/prettier/tree.mjs --compare PATH...   # our tree against that of Prettier's parser
node tests/scripts/format.mjs PATH...                  # our output against Prettier's; -v shows the differences
node tests/scripts/format.mjs --with=semi=false PATH...    # the same with options
node tests/scripts/format.mjs --refresh                # rewrite the expected files of tests/fixtures/format/
node tests/scripts/format-settings.mjs --random=400  # files, options and exit codes against Prettier's
node tests/reference/prettier/characters.mjs               # rewrite packages/format/src/characters.blood, when the pin moves
blood test -k format
```

Without a path both take the fixtures of `tests/fixtures/` and the benchmark game. Prettier's own tests are in
`tests/reference/prettier/prettier/tests/format/`. `BLOODMOON` names another program than `./bloodmoon.exe`.

For a `.json` Prettier chooses its parser by the name of the file.

`tests/fixtures/format/NAME.ts` with `NAME.ts.txt` is what `blood test` compares; a first line
`// with: semi=false,tabWidth=4` gives options. After a refresh, read the diff.

By hand, `bloodmoon fmt --print FILE...` prints the result, `--print-with OPTIONS FILE...` with options,
`--tree` the tree, and `--same` and `--same-with OPTIONS` name the files whose result would not say the same.
