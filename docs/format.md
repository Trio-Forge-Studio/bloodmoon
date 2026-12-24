# The formatter

`bloodmoon fmt` writes what Prettier 3.10.3 writes, byte for byte, for `.ts`, `.tsx` and `.d.ts`.
Prettier decides: when the two differ, ours is wrong. It lives in `format/` and reads files with the
compiler's own parser, `syntax/`.

## From a file to a file

| Step | Files | In Prettier |
|---|---|---|
| Source to the compiler's tree | `syntax/`, with `Ast.keeps_tokens` | |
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
the result is read again and must have the same tree and the same comments.

## Checks

```sh
node oracle-format/setup.mjs                    # once: Prettier, and its source to read
node oracle-format/tree.mjs --compare PATH...   # our tree against that of Prettier's parser
node golden/format.mjs PATH...                  # our output against Prettier's; -v shows the differences
node golden/format.mjs --with=semi=false PATH...    # the same with options
node golden/format.mjs --refresh                # rewrite the expected files of golden/format/
node oracle-format/characters.mjs               # rewrite format/characters.blood, when the pin moves
blood test -k format
```

Without a path both take the fixtures of `golden/` and the benchmark game. Prettier's own tests are in
`oracle-format/prettier/tests/format/`. `BLOODMOON` names another program than `./bloodmoon.exe`.

`golden/format/NAME.ts` with `NAME.ts.txt` is what `blood test` compares; a first line
`// with: semi=false,tabWidth=4` gives options. After a refresh, read the diff.

By hand, `bloodmoon fmt --print FILE...` prints the result, `--print-with OPTIONS FILE...` with options,
`--tree` the tree, and `--same` names the files whose result would not say the same.
