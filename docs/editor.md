# Bloodmoon in an editor

`bloodmoon lsp` is a server for editors, by the Language Server Protocol. The extension in `apps/vscode/` starts it for VS
Code; any other editor with a client for that protocol can start it too. This page is the design. The table at its end
says what works.

## Who says what

| | From |
|---|---|
| Type errors, hovers, completions, renames, imports | VS Code's own TypeScript, as today |
| Problems of `bloodmoon lint`, and their fixes | the server |
| Formatting, also on save, as `bloodmoon fmt` | the server |
| What roblox-ts refuses, what Bloodmoon does not support, what is wrong with the Rojo project | the server |
| What is wrong with `bloodmoon.json`, as a problem of that file while a document needs it (`packages/editor/src/wrong_settings.blood`) | the server |
| The Luau of the file, beside it, following the cursor | the server, on request |

Nothing shows twice: the server never sends a problem with a TypeScript code, nor a syntax error. Where a rule such as
`roblox-ts/no-null` is about what a build refuses there, only the rule speaks, because it may have a fix, and always as an error. When Bloodmoon finds
type errors in a file, it does not look for refusals there, as a build does not. The status item of VS Code
says so and how many there are, because a build would stop at them even where VS Code's TypeScript, which can be
another version, sees nothing. Another editor gets that count when it asks for it (`bloodmoon lsp --help`).

What a build refuses comes from the lowering itself, `lower.tree` as for a build, with where the project puts each file
(`packages/compiler/src/project/lowered.blood`). So there is no second list of what is refused. A file that does not
parse hides what is refused only in itself and in those that import it, as the types they get from it are not known. A problem that has no place, of the Rojo project or the name of
a file, is a message, once.

With a transformer in the project, what is lowered is not what was written, and only a build runs them: Flamework's looks at the whole
program. So the server lowers the source and leaves out what stands where a transformer may write something else
(`may_change` in `packages/editor/src/refusals.blood`): in a macro and its arguments, in the import of the macros, in a decorator, in an `if` on a name with a `$`, and in a write to
`x.attributes.name`. It shows fewer there than a build rather than one that a build does not have.

## The Luau beside

An editor names one open document in the notice `bloodmoon/showLuau`, and gets its Luau in a notice `bloodmoon/luau`, at once and
after each change, with the second answer below. It is lowered then in any case, so only printing comes on top. `bloodmoon lsp --help` has the
fields.

- The Luau is that of a build, byte for byte. Which line comes from which is known as for `bloodmoon trace`: it is lowered with a mark before
  each statement, and the marks are taken out again (`packages/compiler/src/traces/lines.blood`). A line belongs to a statement, not to a part of one. The
  list of exports at the end belongs to none.
- Where a build writes no Luau, for type errors, a refusal or a file that does not parse, the notice says why. The extension leaves the Luau
  from before in place and says that above it.
- With a transformer in the project the server shows the Luau of the source as it is written. When anything in the file is what a transformer may
  change, by the same `may_change` as for refusals, the notice says so, and the extension shows that above the Luau. Running Flamework after each
  pause would mean reading the whole program.
- The extension has one such view in a window. It goes with the file at hand, marks the lines that belong to the cursor, and a click in the Luau
  marks the line of TypeScript. It opens as a preview, as a text without a file, so nobody edits it by mistake.

## Fixing on save

The server has the code action `source.fixAll.bloodmoon`, so an author turns this on as for any other linter, with `editor.codeActionsOnSave`
of VS Code. There is no setting of our own, and nothing changes on save until then. The editor makes the edits, then asks for the formatting.

In the first seconds after its start, VS Code can give up on such a save, and the file stays unsaved, or save without the fixes: save again.
It cancels its question when any extension registers code actions meanwhile, and its own ones do so then. That is the same for every
extension that fixes on save.

- The fixes are those of `bloodmoon lint --fix`, in the same rounds, for this one file (`packages/editor/src/fixes.blood`). They come as small edits, by lines, so
  that the cursor stays where it is.
- As with `--fix`, all fixes of the file are left out when they would bring an error of types or something that a build refuses. The output says which
  error it is.
- Such an error can show in another file. All that others see of a file are its declarations, so the server writes those from before and
  after. Only when they differ it reads the whole project, and looks at the files that import this one.
- An editor that asks without naming a kind, as for the light bulb, does not get this action, because it takes longer than a single fix.
- It does not wait for the pause in typing. When the last answer covers the text as it is and has no fix, there is nothing to do.

## How an answer comes at once

After a key, three things happen, each on its own, and a newer key makes an older answer worthless.

1. **The file alone, after each key.** The text is parsed and the rules without types look at it. That costs what the
   file costs, whatever the size of the game. Problems that need types stay from the last time, moved along with the text.
2. **The file in its program, after a short pause in typing.** The rules with types, and the lowering for what is refused.
   Only this file is checked and lowered, over the declarations and trees that are kept in memory, and only what
   it reaches is in the program. The game's size counts only as far as the file reaches into it.
3. **The other open files, after that, and after a save.** What this file shows to its importers may have changed what is
   wrong in them.

Formatting never waits for 2 or 3: it runs on the thread of 1, and needs no program.

What makes this work without a second compiler: everything in Bloodmoon asks for files through `std.sys.Fs`. The server puts
a layer there (`packages/editor/src/desk.blood`) that

- gives the text of an open document instead of the file, so that unsaved code is what is checked, and
- remembers every other answer until the editor tells of a change to a file, so that a second look at the project asks
  the disk for nothing.

Nobody tells of a package that was installed, as editors do not watch `node_modules`. So the first key after ten seconds of
rest makes the server ask the disk again.

So the reading of a project, its packages, its settings and its Rojo files is that of the command line, and
cannot differ from it.

Goals, on the medium game of `benchmark/` (594 files) and the large one (2,401): the first answer in 20 ms on both,
the second in 100 and 200 ms after the pause. In watch mode an edited leaf takes about half a second on the large one, but
that is a whole build: it looks at every file, checks where everything goes in Roblox and writes.

Measured with the first two pieces, over 13 files of each game, three keys in each, on a machine that others used too. The second
answer is counted from the key, with the pause of 150 ms in it.

| Game | First answer | Second answer | Memory |
|---|---|---|---|
| Small, 195 files | 3 ms, 34 at most | 210 ms, 211 at most | 77 MiB |
| Medium, 594 files | 2 ms, 9 at most | 192 ms, 261 at most | 73 MiB |
| Large, 2,401 files | 4 ms, 5 at most | 200 ms, 201 at most | 119 MiB |

What the server settles on has to be what `bloodmoon lint --json` says of the same texts. It was, for some files of each of
these games and of 88 public projects, and after random edits to open documents that were not saved.

## Memory

The server keeps, for each project with an open file, the declarations of its packages and the trees of the files that open
ones reach. That is a part of what watch mode keeps, about 260 MiB on the large game: the server takes 119 there. Checkers
are not kept between answers. A project with no open file is let go after a few minutes.

## Safety

- The server ends when its input does, also in the middle of an answer. So it goes with the editor, and there is one for each
  window.
- The server writes no file. Fixes and formatting go to the editor as edits, which it can undo.
- Formatting that cannot be sure (`docs/format.md`) gives no edit, and says why once.
- A fix from the light bulb is one fix, which the user chose. Fixing everything on save holds to what `lint --fix`
  promises: a program that compiled still does.
- The extension starts the program from the project's own `node_modules`, so the editor says what the build says. As that runs
  code of the folder, it does so only in a workspace the user trusts. Otherwise a path in the settings, or the `PATH`.

## How it is built

| Where | What |
|---|---|
| `packages/editor/src/wire.blood` | Messages: `Content-Length` and JSON, in and out |
| `packages/editor/src/desk.blood` | The open documents, and the layer over the file system |
| `packages/editor/src/places.blood` | Bytes to the lines and UTF-16 columns of the protocol, and back |
| `packages/editor/src/server.blood` | What each message asks for; who works on what, on which thread |
| `packages/editor/src/problems.blood` | The rules over one document, with and without its program |
| `packages/editor/src/refusals.blood` | What a build refuses in one document |
| `packages/editor/src/fixes.blood` | All fixes of one document, and whether they bring an error |
| `packages/editor/src/luau.blood` | The Luau of one document, and which line comes from which |
| `packages/compiler/src/project/around.blood` | The program around one file, over what is kept |
| `apps/vscode/` | The extension: finds the program, starts it, shows the Luau |

The extension is TypeScript, as VS Code asks for it, and as thin as can be: whatever another editor could use
belongs in the server.

## What works

| Piece | |
|---|---|
| 1. Lint while typing, fixes, "disable this rule here", formatting | yes |
| 2. What roblox-ts refuses, what is not supported | yes |
| 3. The Luau beside the TypeScript, following the cursor | yes |
| 4. Fix everything on save | yes |
| 5. The problems of files that are not open | no, until somebody asks |
