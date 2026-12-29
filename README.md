<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/brand/lockup-stacked-dark.png">
    <img src="docs/brand/lockup-stacked.png" alt="Bloodmoon" width="280">
  </picture>
</p>

Write TypeScript. Ship Roblox games. Bloodmoon is one fast program that builds, lints, formats, tests and packs your game.

> [!WARNING]
> Bloodmoon is a prototype and is not ready for production. If your game is live, keep the compiler that you
> build it with today, and try Bloodmoon on a copy.

```sh
npm install --save-dev bloodmoon
npx bloodmoon -w
```

No project yet? Start with [Your first game](https://bloodmoon-rbx.dev/docs/first-game/).

## Commands

| Command | What it does |
|---|---|
| `bloodmoon` | Compiles TypeScript to Luau |
| `bloodmoon -w` | Builds again on every save |
| `bloodmoon lint` | Finds and fixes mistakes, with rules for Roblox |
| `bloodmoon fmt` | Formats your code like Prettier |
| `bloodmoon test` | Runs Jest and TestEZ tests without Studio, or in it with `--roblox` |
| `bloodmoon trace` | Finds the line of TypeScript for an error in Roblox |
| `bloodmoon pack` | Builds a place or model file, like `rojo build` |
| `bloodmoon docs` | Opens the documentation in the terminal, offline |

For Visual Studio Code, there is [an extension](https://bloodmoon-rbx.dev/docs/integrations/editors/): problems, formatting and the Luau of a
file while you type. The [documentation](https://bloodmoon-rbx.dev/docs/) has every command, option and lint rule.

## What works

- **Packages, Rojo projects, and tests with Jest or TestEZ.**
- **Projects made for roblox-ts**, without changes. See [Migrate a game](https://bloodmoon-rbx.dev/docs/from-roblox-ts/).
- **Flamework 1**, until one large version that will no longer support it. `rbxts-transform-debug` and `rbxts-transform-env` are built in too.
- **No guessing.** If Bloodmoon cannot build something yet, it reports an error at that place.

See [what you can rely on](https://bloodmoon-rbx.dev/docs/compatibility/). The [speed page](https://bloodmoon-rbx.dev/docs/speed/) has the build
times.

## An example

`src/server/players.ts`:

```ts
const Players = game.GetService("Players");

export function greet(player: Player) {
	print(player.Name, player.UserId + 1);
	const character = player.Character ?? player.CharacterAdded.Wait()[0];
	const humanoid = character.FindFirstChildOfClass("Humanoid");
	if (humanoid) {
		humanoid.Health = math.min(humanoid.Health + 10, humanoid.MaxHealth);
		humanoid.Died.Once(() => print(`${player.Name} died`));
	}
}

for (const player of Players.GetPlayers()) greet(player);
```

`out/server/players.luau`, without the comment at the top of every file:

```luau
local Players = game:GetService("Players")
local function greet(player)
	print(player.Name, player.UserId + 1)
	local character = player.Character or (player.CharacterAdded:Wait())
	local humanoid = character:FindFirstChildOfClass("Humanoid")
	if humanoid then
		humanoid.Health = math.min(humanoid.Health + 10, humanoid.MaxHealth)
		humanoid.Died:Once(function()
			return print(`{player.Name} died`)
		end)
	end
end
for _, player in Players:GetPlayers() do
	greet(player)
end
return {
	greet = greet,
}
```

## Install

```sh
npm install --save-dev bloodmoon
```

It runs on Windows x64, macOS on Apple silicon, and Linux x64 and arm64 with glibc 2.34 or newer. See
[Install](https://bloodmoon-rbx.dev/docs/installation/).

To build it from source, you need [Blood](https://github.com/anomalyco/blood), and a C compiler in
`BLOOD_CC` (on Linux, Clang 16 or newer):

```sh
git clone https://github.com/Trio-Forge-Studio/bloodmoon
cd bloodmoon
blood pkg fetch
blood build bloodmoon.main -o bloodmoon.exe   # on Windows; elsewhere -o bloodmoon
```

Blood can also build for a Linux with musl instead of glibc, which has not been tried with Bloodmoon. musl has no `mallopt`:
in `apps/bloodmoon`, take `src/heap.blood` out, with its call in `src/main.blood` and its name in `package.blood`.

## Not supported yet

- Transformers other than the three built in.
- Flamework in projects that refer to each other.
- Some TypeScript options. Bloodmoon names each one it does not follow.
- Importing from a module declared without a body, `declare module "x";`.

The full lists: [what works](docs/support.md), [Flamework](docs/flamework.md) and
[the other transformers](docs/transformers.md).

## In this repository

| Folder | What |
|---|---|
| [apps](apps) | The program `bloodmoon`, the website, and the extension for VS Code |
| [packages](packages) | What the program is made of: compiler, linter, formatter, test runner, language server and more |
| [tests](tests) | Programs with their expected Luau, and what checks them |
| [benchmark](benchmark) | The game that the build times are measured with, and the results |
| [docs](docs) | How it works inside |

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) and [how the compiler works](docs/architecture.md).
Report security problems as [SECURITY.md](SECURITY.md) says, not in a public issue.

## Credits

Bloodmoon is not a fork, but much of it is translated from these projects:

- [TypeScript](https://github.com/microsoft/TypeScript), Apache 2.0, © Microsoft: the parser,
  binder and checker, and the error messages.
- [roblox-ts](https://github.com/roblox-ts/roblox-ts), MIT, © 2018-2026 roblox-ts: the lowering,
  the diagnostics, the runtime library and the tests. Also its packages `@roblox-ts/luau-ast`,
  `@roblox-ts/rojo-resolver` and `@roblox-ts/path-translator`, MIT, © 2022 roblox-ts.
- [roblox-lua-promise](https://github.com/evaera/roblox-lua-promise), MIT, © 2019 Eryn L. K.:
  the runtime's `Promise.luau`.
- [Flamework](https://github.com/rbxts-flamework/transformer), MIT, © 2021 Flamework: `packages/compiler/src/flamework/`.
- [rbxts-transform-debug](https://github.com/roblox-aurora/rbxts-transform-debug), MIT, © 2020
  Jonathan: `packages/compiler/src/debug/`, with its Git part from
  [git-repo-info](https://github.com/rwjblue/git-repo-info), MIT, © 2022 rwjblue.
- [rbxts-transform-env](https://github.com/roblox-aurora/rbxts-transform-env), MIT, © 2020
  Jonathan: `packages/compiler/src/env/` and `packages/compiler/src/environment/`, with how it reads `.env` from
  [dotenv](https://github.com/motdotla/dotenv), BSD-2-Clause, © 2015 Scott Motte.
- [Hashids](https://github.com/niieani/hashids.js), MIT, © 2012-2021 Bazyli Brzóska and Ivan
  Akimov, which Flamework uses for short identifiers.

[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) has their licenses in full, and says what was
changed. The name is Blood plus the moon Lua is named after.

## License

[MIT](LICENSE). The parts ported from other projects keep their own licenses.

Not affiliated with roblox-ts, Flamework or Roblox.
