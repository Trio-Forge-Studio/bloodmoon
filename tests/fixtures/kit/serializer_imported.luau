-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local serialization = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "bloodmoon", "serialization")
local bloodmoon = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "bloodmoon")
-- A serializer of another file: an error names the line that writes, and not one over there.
local shared = require(ReplicatedStorage.TS.serializer).shared
local out = buffer.create(8)
assert(shared.write(out, 0, {
	n = 5,
}, 2, 1) == 2 and serialization.size(shared, {
	n = 5,
}) == 2)
local after, value = shared.read(out, 0, 1)
assert(after == 2 and value.n == 5)
assert(bloodmoon.fromBuffer(bloodmoon.toBuffer({
	n = 6,
}, shared.header, shared.size, shared.write), shared.header, shared.read).n == 6)
local function namesLine(line, run)
	local isFine, message = pcall(run)
	local whole = `:{line}: n: 70000 does not fit in u16`
	assert(not isFine and string.sub(tostring(message), -#whole) == whole, `{message}, and not {whole}`)
end
namesLine((debug.info(1, "l")) + 2, function()
	for i = 0, 3 do
		shared.write(out, i, {
			n = 70000,
		}, 2, 1)
	end
end)
namesLine((debug.info(1, "l")) + 1, function()
	return shared.write(out, 0, {
		n = 70000,
	}, 2, 1)
end)
namesLine((debug.info(1, "l")) + 1, function()
	bloodmoon.toBuffer({
		n = 70000,
	}, shared.header, shared.size, shared.write)
end)
return nil
