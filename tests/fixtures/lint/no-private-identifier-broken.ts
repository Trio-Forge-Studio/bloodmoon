// rules: roblox-ts/no-private-identifier
// fixes differ: the plugin's do not see the interface of a class, nor the names that roblox-ts refuses
interface Both { x: number; y(): void }
class Both { #x = 1; #z = 1; }
interface Indexed { [key: string]: unknown }
class Indexed { #x = 1; }
class Reserved { static #new() {} #__index = 1; #ok = 1; }
