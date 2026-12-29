-- Run by `../ours.mjs`: puts a call `__ran(LINE);` where Luau of our own differs from stock roblox-ts's, so that a
-- run tells whether it came there. A call that cannot stand before its line, which is then in the middle of a
-- statement, goes up to where the statement begins.
local fs = require("@lune/fs")
local luau = require("@lune/luau")
local process = require("@lune/process")
local serde = require("@lune/serde")

local from, to = process.args[1], process.args[2]
local out = {}
for i, job in serde.decode("json", fs.readFile(from)) do
	local lines = string.split(job.luau, "\n")
	local places = job.places
	table.sort(places, function(a, b)
		return a > b
	end)
	for _, place in places do
		for at = math.min(place, #lines), 1, -1 do
			table.insert(lines, at, `__ran({place});`)
			if pcall(luau.compile, table.concat(lines, "\n")) then
				break
			end
			table.remove(lines, at)
		end
	end
	out[i] = table.concat(lines, "\n")
end
fs.writeFile(to, serde.encode("json", out))
