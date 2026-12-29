-- Run by `../compiles.mjs`: gives each file to Luau's own compiler, and writes what it says of those it refuses.
local fs = require("@lune/fs")
local luau = require("@lune/luau")
local process = require("@lune/process")
local serde = require("@lune/serde")

local out = {}
for i, source in serde.decode("json", fs.readFile(process.args[1])) do
	local fine, why = pcall(luau.compile, source)
	-- Lune puts its own calls behind what Luau says.
	out[i] = if fine then "" else string.match(tostring(why), "syntax error: ([^\n]*)") or tostring(why)
end
fs.writeFile(process.args[2], serde.encode("json", out))
