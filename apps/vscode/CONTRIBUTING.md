# Working on the extension

The extension finds Bloodmoon, starts `bloodmoon lsp` and shows how it is. Whatever another editor could use belongs in the
server: [docs/editor.md](https://github.com/Trio-Forge-Studio/bloodmoon/blob/main/docs/editor.md).

| | |
|---|---|
| `src/project.ts` | Which folders are projects, and the command that installs Bloodmoon there |
| `src/program.ts` | Finds the program |
| `src/files.ts` | The changes on the disk that the server hears of |
| `src/server.ts` | One process of the server with its client, from its start to its end |
| `src/luau.ts`, `src/lines.ts` | The Luau beside the TypeScript, and which line belongs to which |
| `src/extension.ts` | When a server runs, and what the user sees of it |

```sh
npm ci
npm test                # needs no display: the extension as it ships, in the window of test/window.cjs
npm run test:editor     # in a real VS Code, which it downloads. Without a display: xvfb-run -a npm run test:editor
npm run package         # makes bloodmoon-VERSION.vsix
code --install-extension bloodmoon-0.2.0.vsix
```

The tests need Node 24.5 or newer. Both kinds use `test/server.cjs`, which plays the part of the server. To see VS Code with the real
one: `node tests/reference/roblox-ts/setup.mjs` once, in the folder of the repository, then `BLOODMOON=/path/to/bloodmoon npm run test:editor`.
`test/editor/run.ts` names what else can be set.

A run of the checks by hand tries that on Windows too, and keeps the package beside the program for a day: `gh run download RUN -n
bloodmoon-vscode`.

The build stops when `THIRD_PARTY_NOTICES.md` lacks a package that goes into the bundle.

`README.md` is also the page in the Marketplace. Its pictures are in `images/`, 960 by 600 points at double density, and the page loads them from `main` by
their whole address, so the package does not carry them. The icon comes from `docs/brand/`.
