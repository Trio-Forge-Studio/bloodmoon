<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="brand/lockup-stacked-dark.png">
    <img src="brand/lockup-stacked.png" alt="Bloodmoon" width="280">
  </picture>
</p>

Bloodmoon builds your roblox-ts game into the same Luau as roblox-ts, from one native program.
Only the command changes.

> [!WARNING]
> Bloodmoon is a prototype and is not ready for production. Keep roblox-ts in your project,
> and compare what the two write before you ship anything Bloodmoon compiled.

## What you get

- **The same Luau.** It aims at what `roblox-ts@next` writes, byte for byte, and at the same
  errors.
- **Nothing to change.** Your `tsconfig.json`, packages, types and Rojo project stay.
- **Flamework built in**, as 1.3.2, and so are `rbxts-transform-debug` and
  `rbxts-transform-env`.
- **No guessing.** What Bloodmoon cannot build yet is an error at its place.
- **One program.** It runs without Node.js.

## Speed

Bloodmoon exists to make builds faster than roblox-ts. The figures will go here when the
benchmark has them.

<!-- Speed figures go here: for each project, the time roblox-ts takes and the time Bloodmoon takes, from the benchmark. -->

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

`out/server/players.luau`, as both Bloodmoon and roblox-ts write it, below the comment that
heads every file:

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

In a roblox-ts project:

```sh
npm install --save-dev bloodmoon
```

Then write `bloodmoon` for `rbxtsc` in the scripts of `package.json`. It runs on Windows x64, macOS on
Apple silicon, and Linux x64 and arm64 with glibc 2.34 or newer. The
[documentation](https://bloodmoon-rbx.dev/docs/installation/) goes step by step.

To build it from source, you need [Blood](https://github.com/anomalyco/blood), and a C compiler in
`BLOOD_CC` (on Linux, Clang 16 or newer):

```sh
git clone https://github.com/Trio-Forge-Studio/bloodmoon
cd bloodmoon
blood pkg fetch
blood build -o bloodmoon.exe   # on Windows; elsewhere -o bloodmoon
```

Blood can also build for a Linux with musl instead of glibc, which has not been tried with Bloodmoon. musl has no `mallopt`:
take `heap.blood` out, with its call in `main.blood` and its name in `package.blood`.

## Use

Run it where you would run `rbxtsc`, with the same options, in a script or behind `npx`:

```sh
bloodmoon                      # build the project in this folder
bloodmoon -p path/to/project   # build another one
bloodmoon -w                   # build again after each change
bloodmoon src/shared/module.ts # print the Luau of one file
```

[The command](docs/support.md#the-command) has every option, and what watch mode does.

## Not supported yet

- Transformers other than the three built in.
- Flamework in projects that refer to each other.
- Some TypeScript options. Bloodmoon names each one it does not follow.
- Importing from a module declared without a body, `declare module "x";`.
- Some refusals give another message or place than roblox-ts's.

The full lists: [what works](docs/support.md), [Flamework](docs/flamework.md) and
[the other transformers](docs/transformers.md).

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
- [Flamework](https://github.com/rbxts-flamework/transformer), MIT, © 2021 Flamework: `flamework/`.
- [rbxts-transform-debug](https://github.com/roblox-aurora/rbxts-transform-debug), MIT, © 2020
  Jonathan: `debug/`, with its Git part from
  [git-repo-info](https://github.com/rwjblue/git-repo-info), MIT, © 2022 rwjblue.
- [rbxts-transform-env](https://github.com/roblox-aurora/rbxts-transform-env), MIT, © 2020
  Jonathan: `env/`, with how it reads `.env` from [dotenv](https://github.com/motdotla/dotenv),
  BSD-2-Clause, © 2015 Scott Motte.
- [Hashids](https://github.com/niieani/hashids.js), MIT, © 2012-2021 Bazyli Brzóska and Ivan
  Akimov, which Flamework uses for short identifiers.

[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) has their licenses in full, and says what was
changed. The name is Blood plus the moon Lua is named after.

## License

[MIT](LICENSE). The parts ported from other projects keep their own licenses.

Not affiliated with roblox-ts, Flamework or Roblox.
