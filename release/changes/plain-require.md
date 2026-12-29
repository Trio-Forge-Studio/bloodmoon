### Changed

- **A game's and a model's own files load each other with `require`.** `import { a } from "./shop"` becomes
  `require(ReplicatedStorage.shared.shop)` or `require(script.Parent.shop)` in place of `TS.import`. A LocalScript waits
  for the game to load before its first one. Packages are loaded as before. Two files that import each other now fail with
  Roblox's own message, which does not name the chain. Hand-written Luau in your sources that reads `_G[script]` gets
  nothing there: require the runtime library in it instead.
