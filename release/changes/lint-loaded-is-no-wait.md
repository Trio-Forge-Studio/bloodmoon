### Changed

- **`bloodmoon/no-missing-wait` reports more.** `game.Loaded` and `game.IsLoaded()` no longer make it quiet: after them, parts of the map near
  the player may still be missing. `Workspace.PersistentLoaded` now does so only for a model that comes with all that is in it. Wait for what you
  read with `WaitForChild`.
