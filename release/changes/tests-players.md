### Fixed

#### `bloodmoon test`

- **`Changed` fires before `GetPropertyChangedSignal` in a test**, as in Roblox, whichever was connected first. It was the other way round, so a test that
  looked at the order could pass here and fail in the game.
- **A player who opens a data store or a memory store in a test gets Roblox's own words**, `DataStore can't be accessed from client`, and also for
  `ListDataStoresAsync`, which worked before.
