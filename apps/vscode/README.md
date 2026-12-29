# Bloodmoon for VS Code

Write TypeScript for Roblox, and see what is wrong before you build. This extension brings the linter, the formatter and the Luau of
[Bloodmoon](https://bloodmoon-rbx.dev), a toolchain for making Roblox games in TypeScript, into your editor. It works in roblox-ts projects too.

![VS Code underlines a variable, and the light bulb offers to fix the problem or to disable the rule for this line](https://raw.githubusercontent.com/Trio-Forge-Studio/bloodmoon/HEAD/apps/vscode/images/fix.webp)

- **Problems while you type.** The extension underlines what `bloodmoon lint` finds, with the rules and settings of your
  `bloodmoon.json`. That is the recommended rules of ESLint, typescript-eslint and roblox-ts, and some of our own about Roblox.
- **What a build refuses.** Code that roblox-ts cannot compile, or that Bloodmoon does not support yet, is an error in the editor.
  In a project with Flamework or another transformer, a few of these show only in a build.
- **Fixes.** The light bulb fixes one problem. If you want, saving a file fixes all that can be fixed.
- **Formatting.** You get what `bloodmoon fmt` writes, with the Prettier settings of your project.
- **The Luau beside your TypeScript.** Click the button at the top right of a TypeScript file, or run **Show Luau Beside**. You see what a build
  writes for the file, and it changes while you type. The extension marks the lines that belong to the cursor, on either side.

![A TypeScript file and its Luau side by side, with the lines of the statement at the cursor marked](https://raw.githubusercontent.com/Trio-Forge-Studio/bloodmoon/HEAD/apps/vscode/images/luau.webp)

Type errors, hovers and completions still come from VS Code's own TypeScript.

Bloodmoon is a prototype, and this extension is a preview.

## Install

The extension runs the Bloodmoon of your project, so that the editor and the command line say the same:

```sh
npm install --save-dev bloodmoon@latest
```

Your project can still compile with roblox-ts. If your Bloodmoon is too old for the extension, a message says how to update it.

If VS Code cannot find global types such as `Array`, it uses another TypeScript than your project: see [TypeScript version](#typescript-version).

The extension starts only in a project with a `bloodmoon.json`, or with `bloodmoon`, `roblox-ts` or `@rbxts/compiler-types` in a
`package.json`. It does nothing in other projects, nor in a folder that you have not
[trusted](https://code.visualstudio.com/docs/editor/workspace-trust), because it runs a program of that folder.

## Format on save

Choose Bloodmoon as the formatter for TypeScript in the `.vscode/settings.json` of your project:

```json
{
	"[typescript]": {
		"editor.defaultFormatter": "Rofoundry.bloodmoon",
		"editor.formatOnSave": true
	},
	"[typescriptreact]": {
		"editor.defaultFormatter": "Rofoundry.bloodmoon",
		"editor.formatOnSave": true
	}
}
```

Your user settings are not the place for it: in a project without Bloodmoon, VS Code would then not format TypeScript at all.

The options are those of your Prettier config files, or of the section `format` of `bloodmoon.json`:
[formatting](https://bloodmoon-rbx.dev/docs/commands/fmt/).

## Fix on save

To make the fixes of `bloodmoon lint --fix` each time you save, add this to the same file, or to your user settings:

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

The page about [linting](https://bloodmoon-rbx.dev/docs/commands/lint/) has every rule, its options and the comments that turn it off.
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

## TypeScript version

If VS Code cannot find global types such as `Array`, or marks `moduleResolution` in your `tsconfig.json` as deprecated, it uses a newer
TypeScript than your project. Run **TypeScript: Select TypeScript Version** with a TypeScript file open, and choose **Use Workspace Version**.

## When something is wrong

Click `{}` beside the language in the status bar: it says which version of Bloodmoon runs, or what is wrong. The output has the
details. When it says that a build stops at type errors in the file, what else a build refuses there shows once they are gone.

While your `bloodmoon.json` has an error, the linter shows nothing. The error is in the Problems view then.

On Windows, a program that runs cannot be replaced. If installing a new version of Bloodmoon fails because a file is in use,
close VS Code and install again.

Report a problem on [GitHub](https://github.com/Trio-Forge-Studio/bloodmoon/issues). The extension sends nothing about you or
your code anywhere.
