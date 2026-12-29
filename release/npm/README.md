# The npm packages

`bloodmoon` is what a project installs. The program itself is in `@rofoundry/bloodmoon-win32-x64`,
`@rofoundry/bloodmoon-linux-x64`, `@rofoundry/bloodmoon-linux-arm64` and `@rofoundry/bloodmoon-darwin-arm64`: optional
dependencies of `bloodmoon` with the same version, of which a package manager installs only the one
whose `os`, `cpu` and `libc` fit. No package has an install script. `include/` is inside the program.
Beside the program lies a second one, `bloodmoon-luau`, which `bloodmoon test` starts (`apps/bloodmoon-luau/`). It is no
command of the package. The declarations of the library `bloodmoon/...` (`packages/library/`) are in `bloodmoon` itself, where TypeScript looks for them.

```sh
node release/npm/build.mjs bloodmoon.exe
node apps/bloodmoon-luau/build.mjs bloodmoon-luau.exe   # pack.mjs takes it from beside the other
node release/npm/pack.mjs win32-x64=bloodmoon.exe   # makes npm/out/*.tgz, with as many systems as are given
node release/npm/try.mjs                            # installs them in a project, builds it, compares with roblox-ts
```

`build.mjs` builds the program with profile data: it builds it once with counters in it, runs that
over the fixtures, the refused programs and the small benchmark game, and builds it again with what
was counted, so that Clang makes fast what runs most (`release/build.mjs`). This needs
`npm ci --prefix tests/reference/roblox-ts`, `node tests/reference/typescript/setup.mjs` and the `llvm-profdata` that belongs to the Clang in `BLOOD_CC`. Without
them it makes a plain release build and says why, or stops when given `--profile-required`, as the
workflow does. `--plain` asks for a plain build. Before and after, the benchmark game has to come out
as roblox-ts has it, or there is no program.

`try.mjs` serves the packages from a registry on this machine (`registry.mjs`), so nothing is
published to try them. Everything is `"private": true`, which npm refuses to publish, but with
`--release`. The workflow `packages.yml` does the same for all four systems, and publishes nothing
either.

`nightly.yml` starts it every night as a release does, when `main` has moved. When the packages do not build, it opens the issue "The
packages of main do not build" with the step and the commits since the last green night, or adds to it, and closes it once they build
again. Without a machine for one of the systems it says "not known". By hand: `gh workflow run nightly.yml --ref main`.

## A release

1. A pull request with the version in `apps/bloodmoon/package.blood`, `apps/bloodmoon/src/main.blood` and `packages/library/src/cut.blood`, and what is new under
   `## VERSION` in `CHANGELOG.md`: `node release/changes.mjs VERSION` writes it there from the files of `release/changes/`, and deletes them. Read it,
   and add by hand what people have to know first. No pull request with such a file may be merged between this one and the release: `release.yml` stops
   when it finds one. Run `node packages/docs/copy.mjs` for it, so that `bloodmoon docs` shows the site's pages as they are then.
2. Has it got slower since the last release? When it is on `main`: `gh workflow run packages.yml --ref main`, which publishes
   nothing, and when that run is done, on a Linux machine with little else to do:
   `node benchmark/since.mjs --run RUN`. It builds three games with that program and with the one on npm, in turns, on one core, and takes
   a few minutes.
   - Exit 0, not slower: go on.
   - Exit 1, slower by more than 3 %: find the cause and repair it. Or the coordinator accepts it, and the figure goes under
     `## VERSION` in `CHANGELOG.md`.
   - Exit 3, it cannot tell: that is no yes. Run it again when less runs on the machine.
   - A line `MORE MEMORY` stops nothing, but should have a reason.
   - When Bloodmoon takes another number of cores by itself than in the last release, run it a second time with `--usual-cores`: that
     compares how long people wait.
   - When the last release went out although it was slower, compare with the one before it as well: `--against VERSION`. Against the slow one
     alone, the next would pass without having repaired anything.
3. When the checks of `main` are green:
   `gh workflow run release.yml --ref main -f version=VERSION`. Add `-f marketplace=true` when the extension for VS Code should go to the
   Marketplace too: see below.
4. When npm has it, deploy the site from a commit of `main` with that version: `npm ci`, `npm run build` and `npx wrangler deploy` in `apps/site/`. Its pages
   describe the version on npm, so it goes online after a release and not after each merge.

`release.yml` looks whether that commit may go out (`release.mjs check`), builds and tries the four
systems, and publishes the five packages (`release.mjs publish`). npm takes some minutes before it
serves a new version, in any order, and can list a version before its file is there. So the run sends
`bloodmoon` only once the four programs can be installed, and ends when `bloodmoon` can be too. When it
stops halfway, run its failed job again, not a new release: it goes on with the same files. A version on
npm can never be used again, so after something worse, take the next one.

Then it makes a release on GitHub, `vVERSION`, with what the changelog says and the extension for VS Code, `bloodmoon-vscode.vsix`, which the website
links to. That part holds up nothing on npm. Under the version, the changelog must have no `<!--`: such a comment marks an open question, and
`release.mjs check` stops there.

With `-f marketplace=true` the same file goes to the Marketplace of VS Code, as `Rofoundry.bloodmoon`, also only once npm has the version.
Without it, the job `marketplace` is skipped and the run is green all the same. The extension has a version of its own, in
`apps/vscode/package.json`: raise it with each change that people should get. The Marketplace takes a version once, and when it has it already,
that job ends green and publishes nothing. When the job fails, run it again: npm is not touched. But when the Marketplace refused what is in
the file, that would send the same file again: change it first, and raise its version.

The extension can go out alone, between two versions of Bloodmoon: `gh workflow run release.yml --ref main -f marketplace=true`, without a
version. The run tests it, builds it and sends it to the Marketplace. npm and the releases on GitHub stay as they are, so the website keeps
offering the file of the last release.

There is no token anywhere: npm trusts `release.yml` of this repository, with the environment `npm`, and so does the Marketplace, by a
policy of the publisher `Rofoundry` under "Trusted Publishing". If one of these three names changes, so must the setting of each package on
npm, and that policy.

npm gives the first version of a package the tag `latest`, and `npm install bloodmoon` takes that
tag. So while there is no stable version, each new one gets `latest`, or newcomers would get the
oldest for ever. After the first stable version, an alpha is tagged `alpha`.

npm trusts a workflow only for a package that exists, so the first version is published by hand,
with `first-release.ps1`. `node release/npm/try_release.mjs` tries all this against a registry on this
machine, and with `--hand` the script too, on Windows.

## The launcher

`bloodmoon.js` finds the program and starts it, which costs the start of Node on every build. The
package of a system therefore names the command `bloodmoon` too. npm links the command of the package
that comes first by name, and `@` comes before letters, so `node_modules/.bin/bloodmoon` is the
program itself. That is how npm behaves, not something it promises: where it is otherwise, as with
pnpm, Yarn, Bun and `npm install --global`, the launcher runs and does the same more slowly.

Printing the version took this long on a Windows laptop, the median of 13: the program 19 ms, npm's
link to it 61 ms, the launcher 115 ms, `npm run` 0.8 s, `npx` 1.7 s.

The launcher also says in one line what is wrong when there is no program for a system, or its
package is missing.

## `rbxtsc`

None of these packages has a command `rbxtsc`. With npm it would take the place of roblox-ts's own
without a word, as `@` comes first, in a project that has both.
So a project that changes to Bloodmoon also writes `bloodmoon` for `rbxtsc` in its scripts. If that
turns out to be in the way, a second small package could bring only `rbxtsc`, for those who install
it on purpose. There is none.
