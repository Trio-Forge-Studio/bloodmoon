### Fixed

#### Functions and classes

- **A function works above the line that declares it,** as in JavaScript. `start(); function start() { … }` stopped with an error at the call, as with
  roblox-ts, and so did a function that another one called too early. One that was only read there, `const all = [start]`, was nothing, without an
  error. The function now stands in the Luau before its first use.
  `bloodmoon/no-miscompiled` no longer warns of it.
