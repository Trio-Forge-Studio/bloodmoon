# Bloodmoon

Make Roblox games in TypeScript. One fast program builds, lints, formats, tests and packs your game.

**This is a prototype.** Any version may change something. If your game is live, keep roblox-ts at hand.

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

## Compatible with roblox-ts

Bloodmoon builds [roblox-ts](https://roblox-ts.com) projects as they are, Flamework 1 included. It writes the same Luau as
`roblox-ts@next`, and `bloodmoon --version` prints which version that is. Replace `rbxtsc` with `bloodmoon` in your scripts, with the same
options. Both can be installed side by side. See [Migrate a game](https://bloodmoon-rbx.dev/docs/from-roblox-ts/).

If the Luau differs, that is a bug: [tell us](https://github.com/Trio-Forge-Studio/bloodmoon/issues).
If something is not supported yet, you get an error at that place in your code.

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

With Flamework, lists that are generated from a type (such as the fields of a serializer) can have another
order than with roblox-ts. Compile client and server with the same compiler, and don't read packed data that the other
compiler wrote: one value can arrive as another, without an error. The
[changelog](https://github.com/Trio-Forge-Studio/bloodmoon/blob/main/CHANGELOG.md) has the other known limits.

Not affiliated with roblox-ts, Flamework or Roblox.
