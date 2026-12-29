// rules: roblox-ts/no-null, roblox-ts/prefer-get-players [{ "validateType": true }], @typescript-eslint/prefer-as-const
declare const list: Players;
declare const Players: { GetChildren(): Array<Instance> };

list.GetChildren();
Players.GetChildren();
export const none = null, one: 1 = 1;
