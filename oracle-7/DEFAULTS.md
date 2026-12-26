# What a project does not say

Defaults that TypeScript 6.0 or 7.0 changed after 5.9.3. The rule: where a project says nothing, it is what it was in 5.9.3.

`stock.cjs` runs roblox-ts on 6.0.3, `settings.mjs` writes the settings for 7.1.2. "By name" means that roblox-ts refuses a project
that does not say it (`validateCompilerOptions.ts`), so its default counts for nothing.

| Setting | 5.9.3 | 6.0.3 and 7.1.2 | In `stock.cjs` | In `settings.mjs` and `types.mjs` |
|---|---|---|---|---|
| `strict` and all it brings | off | on | by name | by name |
| `module` | by the target: CommonJS | by the target: ES modules | by name | by name |
| `moduleResolution` | by the module: Node | `bundler`, mostly | by name | by name, then written as `bundler` |
| `allowSyntheticDefaultImports` | off | on | by name | by name |
| `esModuleInterop` | off | on; 7 cannot turn it off | off | 6.0.3 says what it changes |
| `target` | ES5 | ES2025; 7 has no ES5 | ES5 | ES2015, and 6.0.3 says what ES5 changes |
| `useDefineForClassFields` | by the target: off below ES2022 | the same rule | follows `target` | follows `target` |
| `types` | every package of the type roots | none | every package | `*` |
| `rootDir` | the folder all files share | the folder of `tsconfig.json` | the shared folder | without it nothing is told of where to write |
| `noUncheckedSideEffectImports` | off | on | off | written: off |
| `resolveJsonModule` | off with `Node` | on with `bundler` | `Node` stays, so off | written |
| `resolvePackageJsonExports`, `resolvePackageJsonImports` | off with `Node` | on with `bundler` | `Node` stays, so off | written: off |
| `libReplacement` | on | off | no matter: `noLib` is asked for by name | the same |

`rootDir` may be missing in a project of roblox-ts when it says `rootDirs`. `output.mjs` has a program for each row that is not by name,
but for `types` and `libReplacement`.
