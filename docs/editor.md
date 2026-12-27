# Bloodmoon in an editor

`bloodmoon lsp` is a server for editors, by the Language Server Protocol. The extension in `vscode/` starts it for VS
Code; any other editor with a client for that protocol can start it too. This page is the design. The table at its end
says what works.

## Who says what

| | From |
|---|---|
| Type errors, hovers, completions, renames, imports | VS Code's own TypeScript, as today |
| Problems of `bloodmoon lint`, and their fixes | the server |
| Formatting, also on save, as `bloodmoon fmt` | the server |
| What roblox-ts refuses, what Bloodmoon does not support, what is wrong with the Rojo project | the server |
| The Luau of the file, beside it, following the cursor | the server, on request |

Nothing shows twice: the server never sends a problem with a TypeScript code, nor a syntax error. When Bloodmoon finds
type errors in a file, it does not look for refusals there, as a build does not. The status item of the
editor says so and how many there are, because a build would stop at them even where VS Code's TypeScript, which can be
another version, sees nothing.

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
a layer there (`editor/desk.blood`) that

- gives the text of an open document instead of the file, so that unsaved code is what is checked, and
- remembers every other answer until the editor tells of a change to a file, so that a second look at the project asks
  the disk for nothing.

Nobody tells of a package that was installed, as editors do not watch `node_modules`. So the first key after ten seconds of
rest makes the server ask the disk again.

So the reading of a project, its packages, its settings and its Rojo files is that of the command line, and
cannot differ from it.

Goals, on the medium game of `benchmark/` (594 files) and the large one (2,401): the first answer in 20 ms on both,
the second in 100 and 200 ms after the pause. In watch mode an edited leaf now takes about half a second on the large one, but
that is a whole build: it looks at every file, checks where everything goes in Roblox and writes. If the goals
are missed, the next step is to keep the binding of the declarations as well, not to answer less.

## Memory

The server keeps, for each project with an open file, the declarations of its packages and the trees of the files that open
ones reach. That is a part of what watch mode keeps, so watch mode is the limit: about 260 MiB on the large game. Checkers
are not kept between answers. A project with no open file is let go after a few minutes.

## Safety

- The server ends when its input does, also in the middle of an answer. So it goes with the editor, and there is one for each
  window.
- The server writes no file. Fixes and formatting go to the editor as edits, which it can undo.
- Formatting that cannot be sure (`docs/format.md`) gives no edit, and says why once.
- A fix from the light bulb is one fix, which the user chose. Fixing everything on save has to hold to what `lint --fix`
  promises, that a program which compiled still does, so it comes only with that check.
- The extension starts the program from the project's own `node_modules`, so the editor says what the build says. As that runs
  code of the folder, it does so only in a workspace the user trusts. Otherwise a path in the settings, or the `PATH`.

## How it is built

| Where | What |
|---|---|
| `editor/wire.blood` | Messages: `Content-Length` and JSON, in and out |
| `editor/desk.blood` | The open documents, and the layer over the file system |
| `editor/places.blood` | Bytes to the lines and UTF-16 columns of the protocol, and back |
| `editor/server.blood` | What each message asks for; who works on what, on which thread |
| `editor/problems.blood` | The rules over one document, with and without its program |
| `project/around.blood` | The program around one file, over what is kept |
| `vscode/` | The extension: finds the program, starts it, shows the Luau |

The extension is TypeScript, as VS Code asks for it, and as thin as can be: whatever another editor could use
belongs in the server.

## What works

| Piece | |
|---|---|
| 1. Lint while typing, fixes, "disable this rule here", formatting | in work |
| 2. What roblox-ts refuses, what is not supported | |
| 3. The Luau beside the TypeScript, following the cursor | |
| 4. Fix everything on save; the problems of files that are not open | |

Open: what to say in a project with Flamework before a save. Its transformer changes the code that is
lowered, so refusals are only sure after it.
