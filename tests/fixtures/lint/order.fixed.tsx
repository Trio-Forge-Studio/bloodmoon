// rules: roblox-ts/no-null, roblox-ts/lua-truthiness, roblox-ts/prefer-task-library
export {};
declare const word: string;
const é = "𝒳é"; if (word) task.wait(undefined ? 1 : 2); if (!(word && task.spawn(() => undefined))) task.delay(0, () => word || task.wait());
