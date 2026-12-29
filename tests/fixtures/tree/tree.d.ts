// Written by `bloodmoon tree`: the types of what is in the game when it starts. Do not edit it, run the command again.
// Scripts are not here: import them.
/// <reference types="@rbxts/types" />

interface ReplicatedStorage {
  /** Folder. */
  readonly Pets: ReplicatedStorage_Pets;
  readonly [CHILDREN]: {
    Pets: ReplicatedStorage_Pets;
  };
}
interface ReplicatedStorage_Pets extends Folder {
  /** Model. */
  readonly Lizzard: Model;
  readonly [CHILDREN]: {
    Lizzard: Model;
  };
}
interface StarterGui {
  /** ScreenGui. */
  readonly Hud: ScreenGui;
  readonly [CHILDREN]: {
    Hud: ScreenGui;
  };
}
interface PlayerGui {
  readonly [CHILDREN]: {
    /** ScreenGui. Copied to each player. @streams */
    Hud: ScreenGui;
  };
}
interface Workspace {
  /** Folder. */
  readonly Map: Workspace_Map;
  readonly [CHILDREN]: {
    Map: Workspace_Map;
  };
}
interface Workspace_Map extends Folder {
  /** Part. May come to a player later. @streams */
  readonly "Big Door": Part;
  /** Model. May come to a player later. @streams */
  readonly Boat: Model;
  /** Model. May come to a player later. @streams */
  readonly Cannon: Model;
  /** Part. May come to a player later. @streams */
  readonly Checkpoint: Part;
  /** Part. May come to a player later. @streams */
  readonly Door1: Part;
  /** 21 of Folder. */
  readonly [name: `Group${number}`]: Folder;
  /** Model. May come to a player later. @streams */
  readonly House: Workspace_Map_House;
  /** Model. May come to a player later. @streams */
  readonly LittleCat: Model;
  /** Model. May come to a player later. @streams */
  readonly Lizard: Model;
  /** Part. May come to a player later. @streams */
  readonly Planet: Part;
  /** Folder. */
  readonly Settings: Folder;
  /** Model. May come to a player later, with all that is in it. @streams whole */
  readonly Shop: Workspace_Map_Shop;
  /** SpawnLocation. May come to a player later. @streams */
  readonly SpawnA: SpawnLocation;
  /** Model. May come to a player later. @streams */
  readonly Table: Model;
  /** 21 of Part. They may come to a player later. @streams */
  readonly [name: `Tile${number}`]: Part;
  /** Folder. */
  readonly Yard: Workspace_Map_Yard;
  readonly [CHILDREN]: {
    "Big Door": Part;
    Boat: Model;
    Cannon: Model;
    Checkpoint: Part;
    Door1: Part;
    [name: `Group${number}`]: Folder;
    House: Workspace_Map_House;
    LittleCat: Model;
    Lizard: Model;
    /** StringValue. The dot gives Roblox's own Name. */
    Name: StringValue;
    Planet: Part;
    Settings: Folder;
    Shop: Workspace_Map_Shop;
    SpawnA: SpawnLocation;
    Table: Model;
    [name: `Tile${number}`]: Part;
    Yard: Workspace_Map_Yard;
  };
}
interface Workspace_Map_House extends Model {
  /** Part. May come to a player later. @streams */
  readonly Door: Part;
  readonly [CHILDREN]: {
    Door: Part;
  };
}
interface Workspace_Map_Shop extends Model {
  /** Part. */
  readonly Counter: Part;
  readonly [CHILDREN]: {
    Counter: Part;
  };
}
interface Workspace_Map_Yard extends Folder {
  /** 2 of Model. The dot gives any one of them. They may come to a player later. @streams */
  readonly Crate: Model;
  readonly [CHILDREN]: {
    Crate: Model;
  };
}

/** The children that `WaitForChild` and `FindFirstChild` know by name. It is not there when the game runs. */
declare const CHILDREN: unique symbol;
interface Instance {
  WaitForChild<C extends object, N extends keyof C & string>(
    this: { readonly [CHILDREN]: C },
    childName: N,
  ): C[N];
  WaitForChild<C extends object, N extends keyof C & string>(
    this: { readonly [CHILDREN]: C },
    childName: N,
    timeOut: number,
  ): C[N] | undefined;
  FindFirstChild<C extends object, N extends keyof C & string>(
    this: { readonly [CHILDREN]: C },
    childName: N,
  ): C[N] | undefined;
}
