// rules: roblox-ts/no-null, roblox-ts/lua-truthiness, roblox-ts/prefer-task-library
export {};
declare const word: string;
const é = "𝒳é"; if (word) wait(null ? 1 : 2); if (!(word && spawn(() => null))) delay(0, () => word || wait());
