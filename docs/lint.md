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

What they say of rules that are not here is no mistake. ESLint can also report comments that silence
nothing; that is not here yet.

## Rules

From [eslint-plugin-roblox-ts](https://github.com/roblox-ts/eslint-plugin-roblox-ts) 1.5.0. Same rule,
same place and same text, but that a text which names `eslint.config` names `bloodmoon.json`. Same fix too,
but for [those listed below](#where-our-fix-is-not-the-plugins). `node oracle-lint/refresh.mjs` writes what
the real one says of the files in `golden/lint`, and the tests compare.

| Rule | Usually | Types | Fix |
|---|---|---|---|
| `roblox-ts/lua-truthiness` | error | yes | |
| `roblox-ts/misleading-lua-tuple-checks` | error | yes | yes |
| `roblox-ts/no-array-pairs` | error | yes | |
| `roblox-ts/no-null` | error | | yes |
| `roblox-ts/no-object-math` | error | yes | yes |
| `roblox-ts/no-post-fix-new` | error | yes | yes |
| `roblox-ts/no-preceding-spread-element` | off, refused | | |
| `roblox-ts/no-undeclared-scope` | off, refused | | |
| `roblox-ts/prefer-get-players` | error | with `validateType` | yes |
| `roblox-ts/prefer-task-library` | error | | yes |
| `roblox-ts/size-method` | error | yes | yes |

"Refused" means that the compiler refuses what the rule is about, with or without the linter, and that
the rule has no fix to add to that. The plugin has these on. Here they wait until the settings name them.
Of undeclared scopes the compiler lets imports pass that leave no Luau, such as `import type`.

Options: `roblox-ts/prefer-get-players` takes `{ "validateType": true }`, to go by the type and not by the
name `Players`.

Other differences:

- `(X?.new)()` makes the plugin's `no-post-fix-new` fail. Here nothing is said of it.
- `no-object-math` goes by the name of a type. The plugin also takes the name of a function or method for
  one, as in `function UDim() {}` and then `UDim + 1`. Here nothing is said of that.

## Where our fix is not the plugin's

The problem has the same rule, place and text here too. Only the fix is another, where the plugin's would
break the code or change what it means: ours writes it right, or there is none. Everywhere else it is the
same, also in its spaces.

- `misleading-lua-tuple-checks`: after a line that ends without a semicolon, `x = get()` becomes
  `;[x] = get()`, and `a as T && b` becomes `;(a as T)[0] && b`. `(x) = get()` becomes `[x] = get()`, not
  `([x]) = get()`. None for a type of the program's own called `LuaTuple` that is no array.
- `no-object-math`: `2 * (a + b)` becomes `(a + b).mul(2)`, not `a + b.mul(2))`. `(2) * a` becomes `a.mul(2)`,
  `a * (2 + n)` becomes `a.mul(2 + n)`, `-(a + b)` becomes `(a + b).mul(-1)`, `await p + a` becomes
  `(await p).add(a)`, `a + (f(), b)` becomes `a.add((f(), b))`, and `(a) /* + */ + (b)` becomes `(a).add(b)`.
  None for a type of the program's own called `Vector3` or the like.
- `no-post-fix-new`: `(X.new)()` becomes `new X()`, not `new X)()`. `f().X.new()` becomes `new (f().X)()`, not
  `new f().X()`. None for `X?.new()`, `X.new?.()`, `a?.X.new()` and `super.new()`, and none where `X` has some
  `new` after all, such as `{ new: any }`.
- `prefer-get-players`: none for a `Players` that is not known to have `GetPlayers`.
- `prefer-task-library`: none where `wait`, `delay` or `spawn` is a function of the program's own, or where the
  file has another `task`.
- `size-method`: `(a ?? b).length` becomes `(a ?? b).size()`, not `a ?? b.size()`, and `a?.length` becomes
  `a?.size()`, not `a.size()`. None where no call can stand, as in `a.length = 0` and `(map.size as F)()`.
- All of them: `return(a).length` becomes `return a.size()`, not `returna.size()`.

## Adding a rule

1. Write `golden/lint/NAME.ts` with what the rule should and should not say, and run
   `node oracle-lint/refresh.mjs NAME`. Where the plugin's fix is wrong, put the case in a fixture that says
   `// fixes differ: WHY` below its first line, what ours writes in `lint/repairs_tests.blood`, and a line in
   the section above.
2. Give it a file of its own in `lint/`, with a function that looks at one node, and its lines in
   `lint/rules.blood`. `lint/found.blood` has what it reports with, `lint/types.blood` what it can ask
   of types. ESLint's tree has no parentheses: `bare` and `around` step over them.
3. `blood test lint/golden_tests.blood`, then the table above.
