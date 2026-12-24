<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="brand/lockup-stacked-dark.png">
    <img src="brand/lockup-stacked.png" alt="Bloodmoon" width="280">
  </picture>
</p>

Bloodmoon compiles TypeScript to Luau for Roblox. It writes the same Luau as roblox-ts,
Flamework included, from one native program.

> [!WARNING]
> Bloodmoon is a prototype and is not ready for production. Keep roblox-ts in your project,
> and compare what the two write before you ship anything Bloodmoon compiled.

## Why Bloodmoon

- **The same output as roblox-ts.** Bloodmoon follows `roblox-ts@next`, with TypeScript
  5.9.3. It aims at the same Luau byte for byte, and at refusing the same programs with the
  same errors. Since the output is the same, you can go back to roblox-ts at any time.
- **One program.** Bloodmoon is a native executable written in
  [Blood](https://github.com/anomalyco/blood). It compiles your project without Node.js or
  the TypeScript compiler, and reads your packages from `node_modules` as roblox-ts does.
- **Nothing to change in your game.** Your packages, your types and your `tsconfig.json` stay
  as they are: only the command changes, from `rbxtsc` to `bloodmoon`.
- **Flamework built in.** It does what `rbxts-transformer-flamework` 1.3.2 does to your code,
  with no transformer to install.
- **Errors, not wrong code.** What Bloodmoon cannot compile yet is an error at its place in
  the source. It does not write Luau it is unsure of.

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

`out/server/players.luau`, below the comment that heads every file. Bloodmoon and roblox-ts
both write this:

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

Bloodmoon has no release yet. Prebuilt executables and an npm package are planned.

Until then, build it from source. You need Blood, with a C compiler set in `BLOOD_CC`:

```sh
git clone https://github.com/Trio-Forge-Studio/bloodmoon
cd bloodmoon
blood pkg fetch
blood build -o bloodmoon.exe
```

## Use

Bloodmoon reads a roblox-ts project as it is: `tsconfig.json`, the Rojo project file and
`node_modules`, with your `@rbxts` packages where npm put them. It matches `roblox-ts@next`
and the `@rbxts/compiler-types` that goes with it. Run it where you would run `rbxtsc`:

```sh
bloodmoon                      # build the project in this folder
bloodmoon -p path/to/project   # build another one
bloodmoon -w                   # go on, and build again after each change
bloodmoon --json               # print problems as JSON
bloodmoon --cores 1            # use one core: less memory, but longer for a large project
bloodmoon --version            # its own version, and that of the roblox-ts it matches
```

It takes the options of `rbxtsc`, on the command line or under `rbxts` in `tsconfig.json`:
`--type`, `--rojo`, `-i`/`--includePath`, `--noInclude`, `--luau`, `--verbose`,
`--writeOnlyChanged`, `--writeTransformedFiles`, `--logTruthyChanges`, `--optimizedLoops` and
`--allowCommentDirectives`. A file that would not change is never written again, with or without
`--writeOnlyChanged`.

With `-w` (or `--watch`) it says what `rbxtsc -w` says and sees a save within 0.3 s. As there, a
change to `node_modules` or to the output does not start a build, but the next one takes it in.

The system tells it of changes. Where the system does not, as on some network drives or for Windows
folders seen from WSL, the first save can take ten seconds to be seen. `--usePolling` asks for the
files' times instead, which sees every save at once but keeps the processor busy: 4% of one core for
150 files on a Windows laptop, and 14% for 600, where being told takes less than 1%.

[`docs/support.md`](docs/support.md) says what Bloodmoon supports today.

When nothing changed since the last build, Bloodmoon says what that one said and stops. After a
change it compiles only the files the change can reach, but for projects with `declaration`.
For this it keeps two small files in `node_modules/.cache/bloodmoon`, which you can delete at any time.

To see the Luau of one file, give its path. It uses the packages of the nearest folder whose
`node_modules` has `@rbxts/compiler-types`:

```sh
bloodmoon src/shared/module.ts               # print the Luau
bloodmoon src/shared/module.ts -o out.luau   # or write it to a file
```

In a terminal, problems show with the source line underlined. As in roblox-ts, type errors
come first.

## Next to roblox-ts and Flamework

|  | roblox-ts | Bloodmoon |
|---|---|---|
| Written in | TypeScript, run by Node.js | Blood, compiled to a native program |
| Types checked by | TypeScript 5.9.3 | its own checker, which follows TypeScript 5.9.3 |
| Output | Luau | the same Luau |
| Flamework | `rbxts-transformer-flamework`, a transformer you install | built in, as of 1.3.2 |
| `rbxts-transform-debug`, `rbxts-transform-env` | transformers you install | built in |
| Other transformers | yes | refused |
| Watch mode | yes | yes |

Bloodmoon is not a fork. It is written anew in Blood from a reading of roblox-ts's and
Flamework's source, and checked against what they write. Where roblox-ts does something
surprising, Bloodmoon does the same, since its output is defined as roblox-ts's. The
exceptions are a few programs on which roblox-ts crashes or writes Luau that does not load;
Bloodmoon refuses those.

Flamework turns on when `tsconfig.json` lists `rbxts-transformer-flamework` in `plugins`.
[`docs/flamework.md`](docs/flamework.md) says what works. `rbxts-transform-debug` and
`rbxts-transform-env` turn on the same way; see [`docs/transformers.md`](docs/transformers.md).

## Not supported yet

- Transformers other than Flamework's, `rbxts-transform-debug` and `rbxts-transform-env`.
- `declarationMap`, and Flamework in projects that refer to each other.
- Some TypeScript options. Bloodmoon names each one it does not follow when it meets it.
- `declare module` for a module that has no file.
- `jsx` other than `react`, and `jsxImportSource`.
- From Flamework: some globs and constraints, and `guardGenerationDedupLimit`.
- Some refusals give another message or place than roblox-ts's.

[`docs/support.md`](docs/support.md) has the full list, and what works.

## Documentation

- [What works and what does not](docs/support.md)
- [Flamework in Bloodmoon](docs/flamework.md)
- [Other transformers in Bloodmoon](docs/transformers.md)
- [How the compiler works](docs/architecture.md), for those who work on it
- A documentation site is planned.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md). Report security problems as
[SECURITY.md](SECURITY.md) says, not in a public issue.

## Credits

Much of Bloodmoon is ported from these projects, and it could not exist without them:

- [TypeScript](https://github.com/microsoft/TypeScript), Apache 2.0, © Microsoft. Bloodmoon's
  parser, binder and checker are translated from TypeScript's source, among others
  `checker.ts` and `binder.ts`, and changed to fit Bloodmoon. Its error messages are
  TypeScript's own.
- [roblox-ts](https://github.com/roblox-ts/roblox-ts), MIT, © 2018-2026 roblox-ts. Bloodmoon's
  lowering is translated from its transformer. Bloodmoon reports its diagnostics, ships its
  runtime library with each project, and is tested against its test suite. It also follows
  roblox-ts's packages `@roblox-ts/luau-ast`, `@roblox-ts/rojo-resolver` and
  `@roblox-ts/path-translator`, MIT, © 2022 roblox-ts.
- [roblox-lua-promise](https://github.com/evaera/roblox-lua-promise), MIT, © 2019 Eryn L. K.,
  is the `Promise.luau` of that runtime library.
- [Flamework](https://github.com/rbxts-flamework/transformer), MIT, © 2021 Flamework.
  `flamework/` is translated from its transformer.
- [rbxts-transform-debug](https://github.com/roblox-aurora/rbxts-transform-debug), MIT, © 2020
  Jonathan. `debug/` is translated from it, and its Git part from
  [git-repo-info](https://github.com/rwjblue/git-repo-info), MIT, © 2022 rwjblue.
- [rbxts-transform-env](https://github.com/roblox-aurora/rbxts-transform-env), MIT, © 2020
  Jonathan. `env/` is translated from it, and how it reads `.env` from
  [dotenv](https://github.com/motdotla/dotenv), BSD-2-Clause, © 2015 Scott Motte.
- [Hashids](https://github.com/niieani/hashids.js), MIT, © 2012-2021 Bazyli Brzóska and Ivan
  Akimov, which Flamework uses for short identifiers.

[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) has their licenses in full, and says what
was changed.

The name is Blood plus the moon Lua is named after.

## License

Bloodmoon is under the [MIT license](LICENSE). The parts ported from other projects keep
their own licenses, which [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) gives in full.
