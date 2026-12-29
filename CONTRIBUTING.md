# Contributing to Bloodmoon

Bloodmoon is right when the Luau does what the TypeScript does as JavaScript, but for the
[list of differences](docs/differences.md), and when it allows the programs that TypeScript allows.
"What is right" in [AGENTS.md](AGENTS.md) says it in full, and what waits for a later
version that may break code. The scripts in `tests/reference/roblox-ts/` ask roblox-ts, from which Bloodmoon began.

Read [AGENTS.md](AGENTS.md) before you start. Its rules apply to everyone who works on the
compiler, people and agents alike. [docs/architecture.md](docs/architecture.md) explains how
the compiler is built.

## Reporting a problem

Open an issue with the smallest TypeScript that shows it, what it should do or say, and what
Bloodmoon does or says. `node tests/reference/roblox-ts/diagnose.mjs FILE.ts` prints what TypeScript and roblox-ts say
of a file. Report security problems as [SECURITY.md](SECURITY.md) says instead.

We read everything, but make no promise on how fast we answer.

## Setting up

You need [Blood](https://github.com/anomalyco/blood) with `BLOOD_CC` set, and Node.js for the
scripts that drive roblox-ts. Then, once per checkout:

```sh
blood pkg fetch
node tests/reference/roblox-ts/setup.mjs
```

## Making a change

- Everything is Blood, except the scripts in `tests/`, that drive roblox-ts and TypeScript, the website and the extension for VS Code.
- Never write Luau that may be wrong. What is not supported yet is an error at its place.
- Add a fixture of your own, `tests/fixtures/NAME.ts`, and write its expected output with
  `node tests/scripts/refresh.mjs NAME`. Never edit an expected file by hand. Read the diff of the
  expected files after a refresh.
- Update the lists in [docs/support.md](docs/support.md) when a feature lands.
- When people who use Bloodmoon should know of the change, say it in a file of its own, `release/changes/NAME.md`.
  [release/changes/README.md](release/changes/README.md) has an example. Leave `CHANGELOG.md` alone: a script puts the files there before a release.

Before you open a pull request, run:

```sh
blood test
node tests/scripts/quick.mjs   # `blood check`, `blood lint` and the small things, before every push
node tests/scripts/conformance.mjs
```

## Pull requests

Keep them small: open one as soon as one useful piece works. GitHub runs these checks and
more on it, and once again on top of the latest `main` before it is merged. Say in the
description what is now supported, what is still refused, and what you ran.

Bloodmoon is under the [MIT license](LICENSE), and what you contribute is under it too. Code
you port from another project keeps that project's license. Add its notice to
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md), and say in the pull request where the code
comes from.
