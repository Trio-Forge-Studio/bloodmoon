# Bloodmoon

Make Roblox games in TypeScript. One fast program builds, lints, formats, tests and packs your game.

**This is a prototype.** Any version may change something. If your game is live, try it on a copy first.

```sh
npm install --save-dev bloodmoon
npx bloodmoon -w
```

No project yet? Start with [Your first game](https://bloodmoon-rbx.dev/docs/first-game/).

## Commands

```sh
npx bloodmoon                       # compile TypeScript to Luau
npx bloodmoon -w                    # build again on every save
npx bloodmoon lint                  # find and fix mistakes
npx bloodmoon fmt                   # format like Prettier 3.10.3
npx bloodmoon test                  # run Jest and TestEZ tests without Studio
npx bloodmoon trace                 # find the TypeScript line of an error in Roblox
npx bloodmoon pack -o game.rbxl     # build a place or model, like rojo build
npx bloodmoon sourcemap -o sourcemap.json
npx bloodmoon docs                  # open the documentation, offline
```

No other program is needed. For Visual Studio Code, there is [an extension](https://bloodmoon-rbx.dev/docs/integrations/editors/). See the
[documentation](https://bloodmoon-rbx.dev/docs/).

## What works

Packages, Rojo projects, tests with Jest or TestEZ, and Flamework 1. If something is not supported yet, you get an error at that place
in your code. See [what you can rely on](https://bloodmoon-rbx.dev/docs/compatibility/).

Projects made for [roblox-ts](https://roblox-ts.com) build without changes: write `bloodmoon` for `rbxtsc` in your scripts, with the same
options. See [Migrate a game](https://bloodmoon-rbx.dev/docs/from-roblox-ts/).

If something goes wrong, [tell us](https://github.com/Trio-Forge-Studio/bloodmoon/issues).

## Systems

| System | Needs |
|---|---|
| Windows x64 | Windows 10 |
| Linux x64 | glibc 2.34 or newer, as in Ubuntu 22.04 and Debian 12: not Alpine |
| Linux arm64 | the same |
| macOS arm64 | macOS 15 |

Each system has its program in a package of its own, an optional dependency of this one. npm
installs only yours, and nothing is downloaded by a script. So keep optional dependencies: with
`--omit=optional` there is no program.

## Known limits

With Flamework, lists that are generated from a type (such as the fields of a serializer) have another order than with roblox-ts, or with
Bloodmoon up to 0.1.0-alpha.9. Build client and server with the same version, and read
[this page](https://bloodmoon-rbx.dev/docs/flamework-order/) first if your game saves packed data: one value can arrive as another, without
an error. The
[changelog](https://github.com/Trio-Forge-Studio/bloodmoon/blob/main/CHANGELOG.md) has the other known limits.

Not affiliated with roblox-ts, Flamework or Roblox.
