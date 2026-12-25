# Changelog

## 0.1.0-alpha.2

- `bloodmoon pack` makes a place or a model of a Rojo project, and `bloodmoon sourcemap` its sourcemap, as `rojo build` and
  `rojo sourcemap` of Rojo 7.8.1 do, for any Rojo project, with or without TypeScript.
- `bloodmoon serve` keeps Studio up to date through Rojo's own plugin, as `rojo serve` does. It is new and has not been
  tried much, and it writes nothing back from Studio.

## 0.1.0-alpha.1

The first version on npm, a prototype.

- Compiles a roblox-ts project as it is, to the same Luau as `roblox-ts@next` (3.0.0-dev-d850993),
  and refuses the same programs. What it does not support yet is an error with a place in the code.
- Takes the options of `rbxtsc`, `-w` with them.
- Runs on Windows x64, Linux x64 and arm64, and macOS arm64.
