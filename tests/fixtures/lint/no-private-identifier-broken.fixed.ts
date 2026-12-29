// rules: roblox-ts/no-private-identifier
// fixes differ: the plugin's do not see the interface of a class, nor the names that roblox-ts refuses
interface Both { x: number; y(): void }
class Both { private x = 1; private z = 1; }
interface Indexed { [key: string]: unknown }
class Indexed { private x = 1; }
class Reserved { private static new() {} private __index = 1; private ok = 1; }
