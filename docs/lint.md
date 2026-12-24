# The linter

`bloodmoon lint` looks for code that compiles but is probably wrong in Luau. It reads a project once,
with the checker the compiler has, so that rules which need types cost no second program.

```sh
bloodmoon lint                  # the project of the current folder
bloodmoon lint src/a.ts src/ui  # only these files and folders of it
bloodmoon lint -p game          # the project in the folder `game`
bloodmoon lint --fix            # repair what can be repaired, and tell of the rest
bloodmoon lint --json           # the problems as a JSON array, as `bloodmoon --json` has them
```

It ends with 0 when there is no error (warnings may be left), 1 when there is one, and 2 when it could
not look: a wrong option, settings that mean nothing, a project that cannot be read. Type errors are the
compiler's to tell. A file with a syntax error is not linted, and its error is shown instead.

The files are those of `tsconfig.json` and what they import inside the project, declarations too.

## Settings

They are in the section `lint` of `bloodmoon.json`, in the project's folder or one above it. The nearest
file counts. It may hold comments. Without it, the rules below are as their column says.

```json
{
	"lint": {
		"rules": {
			"roblox-ts/lua-truthiness": "warn",
			"roblox-ts/no-null": ["error"]
		},
		"ignores": ["src/generated", "**/*.gen.ts"],
		"recommended": true
	}
}
```

- `rules`: `off`, `warn` or `error` (or 0, 1, 2) for each rule, or a list of that and an object of
  options, as in ESLint. Rules have the names they have there. One that is not here changes nothing: the
  linter says so, unless the compiler refuses what it is about anyway (`lint/needless.blood`).
- `ignores`: files and folders to leave alone, from the folder of `bloodmoon.json`.
- `recommended`: with `false`, only the rules that `rules` names run.

## Comments

ESLint's comments work as they do there, with a reason after ` -- ` or without:

```ts
/* eslint-disable */                    // from here on, every rule, or those named after it
/* eslint-enable roblox-ts/no-null */   // on again
wait(); // eslint-disable-line roblox-ts/prefer-task-library
// eslint-disable-next-line
/* eslint roblox-ts/no-null: "off" */   // for the whole file
```

`bloodmoon-disable`, `bloodmoon-enable`, `bloodmoon-disable-line` and `bloodmoon-disable-next-line` mean the same.
They are for projects that run ESLint too: it complains of names it does not know in its own comments,
and does not look at these.

What comments say of rules that are not here is no mistake. ESLint can also report comments that silence
nothing; that is not here yet.

## Rules

From [eslint-plugin-roblox-ts](https://github.com/roblox-ts/eslint-plugin-roblox-ts) 1.5.0. Same rule,
same place, same text and same fix (but that a text which names `eslint.config` names `bloodmoon.json`): `node oracle-lint/refresh.mjs` writes what the real one says of the
files in `golden/lint`, and the tests compare.

| Rule | Usually | Types | Fix |
|---|---|---|---|
| `roblox-ts/lua-truthiness` | error | yes | |
| `roblox-ts/no-null` | error | | yes |
| `roblox-ts/prefer-task-library` | error | | yes |

## Adding a rule

1. Write `golden/lint/NAME.ts` with what the rule should and should not say, and run
   `node oracle-lint/refresh.mjs NAME`.
2. Give it a file of its own in `lint/`, with a function that looks at one node, and its lines in
   `lint/rules.blood`. `lint/found.blood` has what it reports with, `lint/types.blood` what it can ask
   of types. ESLint's tree has no parentheses: `bare` and `around` step over them.
3. `blood test lint/golden_tests.blood`, then the table above.
