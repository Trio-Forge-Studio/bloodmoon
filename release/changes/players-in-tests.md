### New

- **Players in `bloodmoon test`.** `addPlayer("Anna")` from `bloodmoon/testing` lets a player join: `PlayerAdded` fires, and the same name gets the
  same `UserId` each time. `removePlayer(anna)` lets them leave, and `asPlayer(anna, () => buy.FireServer("sword"))` runs code at their
  computer. `FireClient` reaches one player and `FireAllClients` reaches all. Players leave by themselves after each test.
  [How to test with players](https://bloodmoon-rbx.dev/docs/integrations/tests/#add-players).
