-- Compiled with roblox-ts v3.0.0-dev-d850993
local quote = 1
local backslash = 2
local newline = 3
local mixed = 4
local empty = 5
local reserved = 6
return {
	['a"b'] = quote,
	["a\\b"] = backslash,
	["line\nbreak"] = newline,
	["a\\b'\"c"] = mixed,
	[""] = empty,
	["end"] = reserved,
}
