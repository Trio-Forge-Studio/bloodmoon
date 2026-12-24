# The npm packages

`bloodmoon` is what a project installs. The program itself is in `@bloodmoon-rbx/win32-x64`,
`@bloodmoon-rbx/linux-x64`, `@bloodmoon-rbx/linux-arm64` and `@bloodmoon-rbx/darwin-arm64`: optional
dependencies of `bloodmoon` with the same version, of which a package manager installs only the one
whose `os`, `cpu` and `libc` fit. No package has an install script. `include/` is inside the program.
The scope without `-rbx` belongs to somebody else.

```sh
node npm/build.mjs bloodmoon.exe
node npm/pack.mjs win32-x64=bloodmoon.exe   # makes npm/out/*.tgz, with as many systems as are given
node npm/try.mjs                            # installs them in a project, builds it, compares with roblox-ts
```

`try.mjs` serves the packages from a registry on this machine (`registry.mjs`), so nothing is
published to try them. Everything is `"private": true`, which npm refuses to publish.
The workflow `packages.yml` does the same for all four systems. Only a person starts it, and it
publishes nothing either.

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
