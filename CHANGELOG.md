# Changelog

## 0.1.0-alpha.2

- `bloodmoon pack` makes a place or a model of a Rojo project, and `bloodmoon sourcemap` its sourcemap, as `rojo build` and
  `rojo sourcemap` of Rojo 7.8.1 do, for any Rojo project, with or without TypeScript.
- `bloodmoon serve` keeps Studio up to date through Rojo's own plugin, as `rojo serve` does. It is new and has not been
  tried much, and it writes nothing back from Studio.
- `bloodmoon fmt` formats a project's `.ts` and `.tsx` files to the same bytes as Prettier 3.10.3.
  It reads the Prettier settings and ignore files a project has, in JSON or YAML, or a section
  `format` in `bloodmoon.json`. `--check` only names the files that are not formatted.
- It does not take Prettier's plugins, nor config files that are code: those are an error, and no
  file is written.
- `bloodmoon test` runs your specs, `*.spec.ts` and `*.test.ts`, without Studio, as they are: those written for
  `@rbxts/jest-globals` and those for TestEZ. It is one command with nothing else to install, and a failure points into
  your TypeScript. `bloodmoon test units` runs only the files with that in their path, `-t adds` only the tests with that
  in their name, and `-w` runs again what a change reaches.
- `bloodmoon test` uses Roblox's own Luau, but the rest of Roblox is imitated. A test that asks for a ray cast, a path, a
  text size, a data store or the network fails and says which. There is no physics: a part stays where it is put. It
  does not run specs in Studio, nor those of `@rbxts/lunit`, and it has no snapshots and no coverage.

## 0.1.0-alpha.1

The first version on npm, a prototype.

- Compiles a roblox-ts project as it is, to the same Luau as `roblox-ts@next` (3.0.0-dev-d850993),
  and refuses the same programs. What it does not support yet is an error with a place in the code.
- Takes the options of `rbxtsc`, `-w` with them.
- Runs on Windows x64, Linux x64 and arm64, and macOS arm64.
