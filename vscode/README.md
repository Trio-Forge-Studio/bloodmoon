# Bloodmoon for VS Code

Linting and formatting for [roblox-ts](https://roblox-ts.com) projects, by [Bloodmoon](https://bloodmoon-rbx.dev), a compiler
from TypeScript to Luau.

- **Problems while you type.** What `bloodmoon lint` finds is underlined in the editor and listed in the Problems view, with the
  rules and settings of your `bloodmoon.json`.
- **What a build refuses.** What roblox-ts cannot compile and what Bloodmoon does not support yet, without a build. In a project
  with Flamework or another transformer, a few of these show only in a build.
- **Quick fixes.** The light bulb offers the fix of a problem. If you want, saving a file fixes all that can be fixed.
- **Formatting.** What `bloodmoon fmt` writes, with the Prettier settings of your project.
- **The Luau beside your TypeScript.** The button at the top right of a TypeScript file, or the command **Show Luau Beside**, shows
  what a build writes for the file. It changes while you type. The lines that belong to the cursor are marked, on either side.

Type errors, hovers and completions still come from VS Code's own TypeScript. If it marks `moduleResolution` in your
`tsconfig.json` as deprecated, VS Code uses a newer TypeScript than your project: run **TypeScript: Select TypeScript Version**
with a TypeScript file open, and choose **Use Workspace Version**.

This extension is a preview, as Bloodmoon is.

## Install

The extension runs the Bloodmoon of your project, so that the editor and the command line say the same:

```sh
npm install --save-dev bloodmoon@latest
```

Your project can still compile with roblox-ts. If your Bloodmoon is too old for the extension, a message says how to update it.

The extension starts only in a project with a `bloodmoon.json`, or with `bloodmoon`, `roblox-ts` or `@rbxts/compiler-types` in a
`package.json`. It does nothing in other projects, nor in a folder that you have not
[trusted](https://code.visualstudio.com/docs/editor/workspace-trust), because it runs a program of that folder.

## Format on save

Choose Bloodmoon as the formatter for TypeScript in your `settings.json`:

```json
{
	"[typescript]": {
		"editor.defaultFormatter": "rofoundry.bloodmoon",
		"editor.formatOnSave": true
	},
	"[typescriptreact]": {
		"editor.defaultFormatter": "rofoundry.bloodmoon",
		"editor.formatOnSave": true
	}
}
```

The options are those of your Prettier config files, or of the section `format` of `bloodmoon.json`:
[formatting](https://bloodmoon-rbx.dev/docs/commands/fmt/).

## Fix on save

To make the fixes of `bloodmoon lint --fix` each time you save, add this to your `settings.json`:

```json
{
	"editor.codeActionsOnSave": {
		"source.fixAll.bloodmoon": "explicit"
	}
}
```

With `"explicit"` this happens when you save, but not when VS Code saves by itself after a delay. The fixes come before the formatting. If they would
break your build, the file stays as it is and the output of the extension says why. The command **Fix All** of VS Code makes the same fixes once.

If your settings already have `"source.fixAll": "explicit"`, that includes Bloodmoon. You need a Bloodmoon newer than
0.1.0-alpha.9 for this.

## Lint

Rules, options and comments that turn a rule off are described on the page about [linting](https://bloodmoon-rbx.dev/docs/commands/lint/).
If you also use the ESLint extension, a problem that both find is shown twice. You can turn either of them off.

## Settings

| Setting | Default | |
|---|---|---|
| `bloodmoon.path` | | The `bloodmoon` program to run. When empty, it is the one of the project, or else the one on the `PATH`. |
| `bloodmoon.lint.enable` | `true` | Show the problems of `bloodmoon lint` and offer fixes. What a build refuses shows in any case. |
| `bloodmoon.format.enable` | `true` | Offer Bloodmoon as a formatter. |
| `bloodmoon.trace.server` | `off` | Write the messages between VS Code and the server to the output: `messages`, or `verbose` for all of each. |

`bloodmoon.path` has to name the program itself, not a script such as `node_modules/.bin/bloodmoon.cmd`. You need it with Yarn's
Plug'n'Play, where there is no `node_modules`.

## Commands

- **Bloodmoon: Show Luau Beside**
- **Bloodmoon: Restart Server**
- **Bloodmoon: Show Output**

## When something is wrong

Click `{}` beside the language in the status bar: it says which version of Bloodmoon runs, or what is wrong. The output has the
details. When it says that a build stops at type errors in the file, what else a build refuses there shows once they are gone.

On Windows, a program that runs cannot be replaced. If installing a new version of Bloodmoon fails because a file is in use,
close VS Code and install again.

Report a problem on [GitHub](https://github.com/Trio-Forge-Studio/bloodmoon/issues). The extension sends nothing about you or
your code anywhere.
