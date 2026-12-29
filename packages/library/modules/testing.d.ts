
// held: the names of these three may still change with the framework
/**
 * Lets a player join, and gives them back. `PlayerAdded` fires, and the player gets a character unless `CharacterAutoLoads` is
 * off. The same name always gets the same `UserId`, so a player who comes back finds what was saved.
 *
 * Whoever joins during a test leaves after it. Whoever joins in `beforeAll` stays for the whole file.
 *
 * Only for tests that `bloodmoon test` runs, and not in Roblox Studio.
 */
export declare function addPlayer(name: string, userId?: number): Player;

/** Lets a player leave. `PlayerRemoving` fires, and nothing runs at their computer any more. */
export declare function removePlayer(player: Player): void;

/**
 * Calls `run` at the computer of a player, and returns what it returns. There `Players.LocalPlayer` is this player, and what the
 * server receives comes from them. What `run` starts or connects stays with this player afterwards.
 */
export declare function asPlayer<T>(player: Player, run: () => T): T;
// end held
