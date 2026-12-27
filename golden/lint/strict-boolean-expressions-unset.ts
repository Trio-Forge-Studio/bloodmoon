// rules: @typescript-eslint/strict-boolean-expressions, roblox-ts/lua-truthiness
/* eslint roblox-ts/lua-truthiness: "off" */
declare let nothing: {};
declare function use(): void;
if (nothing) use();
