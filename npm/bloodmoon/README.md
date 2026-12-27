# Bloodmoon

A compiler from TypeScript to Luau for Roblox. It takes a [roblox-ts](https://roblox-ts.com) project
as it is, writes the same Luau byte for byte, and refuses the same programs. It is one native
program: roblox-ts and TypeScript are not needed.

**This is a prototype.** It is young, and any version may change something. Try it on a branch, and
keep roblox-ts at hand.

```sh
npm uninstall roblox-ts
npm install --save-dev bloodmoon
```

Then call `bloodmoon` where your scripts call `rbxtsc`. The options are the same:

```json
{
	"scripts": {
		"build": "bloodmoon",
		"watch": "bloodmoon -w"
	}
}
```

This package does not bring a command `rbxtsc`, so it never takes the place of roblox-ts unasked.
Both can be installed side by side.

It matches `roblox-ts@next`, and `bloodmoon --version` says which one. If your project is on an
older roblox-ts, such as 3.0.0, some Luau changes as it would with `@next`, and the files in
`include` end in `.luau`. If the Luau differs from that of the `@next` it names, that is a bug:
[tell us](https://github.com/Trio-Forge-Studio/bloodmoon/issues).

What it does not support yet is an error with a place in your code.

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

## More commands

```sh
npx bloodmoon test                  # runs your Jest and TestEZ specs without Studio
npx bloodmoon lint                  # the rules of eslint-plugin-roblox-ts, and many general ones
npx bloodmoon fmt                   # formats like Prettier 3.10.3
npx bloodmoon pack -o game.rbxl     # a place or a model, as rojo build makes it
npx bloodmoon sourcemap -o sourcemap.json
npx bloodmoon docs                  # the documentation, offline: lists, prints and searches its pages
```

None of them needs another program.

## Known limits

With Flamework, lists that are generated from a type (the fields of a serializer, the members of a union) can have another
order than with roblox-ts. Compile client and server with the same compiler, and don't read packed data that the other
compiler wrote: one value can arrive as another, without an error. The
[changelog](https://github.com/Trio-Forge-Studio/bloodmoon/blob/main/CHANGELOG.md) has the other known limits.
