-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local bloodmoon = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "bloodmoon")
local function readSaveV1(data, at)
	local len = buffer.len(data)
	if at + 2 > len then
		return nil, "too short"
	end
	local coins = buffer.readu16(data, at)
	return at + 2, {
		coins = coins,
	}
end
local function readSaveV2(data, at)
	local len = buffer.len(data)
	if at + 4 > len then
		return nil, "too short"
	end
	local coins = buffer.readu16(data, at)
	local gems = buffer.readu16(data, at + 2)
	return at + 4, {
		coins = coins,
		gems = gems,
	}
end
local function readSave(data, at)
	local len = buffer.len(data)
	if at + 4 > len then
		return nil, "too short"
	end
	local coins = buffer.readu16(data, at)
	local gems = buffer.readu16(data, at + 2)
	local count
	at, count = bloodmoon.readCount(data, at + 4, 1)
	if not at then
		return nil, count
	end
	if count > 3 then
		return nil, "pets: more than 3"
	end
	local pets = {}
	for i = 1, count do
		local pet
		at, pet = bloodmoon.readString(data, at)
		if not at then
			return nil, pet
		end
		pets[i] = pet
	end
	return at, {
		coins = coins,
		gems = gems,
		pets = pets,
	}
end
local function writeSaveV1(out, at, saveV1, level)
	local coins = saveV1.coins
	if coins % 1 ~= 0 or coins < 0 or coins > 65535 then
		error(`coins: {coins} does not fit in u16`, level)
	end
	buffer.writeu16(out, at, coins)
	return at + 2
end
local function writeSaveV2(out, at, saveV2, level)
	local coins, gems = saveV2.coins, saveV2.gems
	if coins % 1 ~= 0 or coins < 0 or coins > 65535 then
		error(`coins: {coins} does not fit in u16`, level)
	end
	if gems % 1 ~= 0 or gems < 0 or gems > 65535 then
		error(`gems: {gems} does not fit in u16`, level)
	end
	buffer.writeu16(out, at, coins)
	buffer.writeu16(out, at + 2, gems)
	return at + 4
end
local function sizeSave(save)
	local size = 5
	local pets = save.pets
	for i = 1, #pets do
		local pet = pets[i]
		size += (if #pet < 255 then 1 else 5) + #pet
	end
	return size
end
local function writeSave(out, at, save, level)
	local coins, gems, pets = save.coins, save.gems, save.pets
	if coins % 1 ~= 0 or coins < 0 or coins > 65535 then
		error(`coins: {coins} does not fit in u16`, level)
	end
	if gems % 1 ~= 0 or gems < 0 or gems > 65535 then
		error(`gems: {gems} does not fit in u16`, level)
	end
	buffer.writeu16(out, at, coins)
	buffer.writeu16(out, at + 2, gems)
	if #pets > 3 then
		error(`pets: {#pets} entries are more than 3`, level)
	end
	at = bloodmoon.writeCount(out, at + 4, #pets)
	for i = 1, #pets do
		local pet = pets[i]
		at = bloodmoon.writeString(out, at, pet)
	end
	return at
end
local function readValue(data, at)
	local len = buffer.len(data)
	if at + 2 > len then
		return nil, "too short"
	end
	local coins = buffer.readu16(data, at)
	if coins > 100 then
		return nil, "coins: outside its limits"
	end
	return at + 2, {
		coins = coins,
	}
end
-- A save whose type changes: the old ones are still read, and what cannot be read is an error, never an empty save.
local function load(data)
	if data == nil then
		return {
			coins = 0,
			gems = 0,
			pets = {},
		}
	end
	if bloodmoon.isBufferOf(data, 0x4CB7B250C197) then
		local _object = table.clone(bloodmoon.fromBuffer(data, 0x4CB7B250C197, readSaveV1))
		setmetatable(_object, nil)
		_object.gems = 0
		_object.pets = {}
		return _object
	end
	if bloodmoon.isBufferOf(data, 0xE5D3E516CC87) then
		local _object = table.clone(bloodmoon.fromBuffer(data, 0xE5D3E516CC87, readSaveV2))
		setmetatable(_object, nil)
		_object.pets = {}
		return _object
	end
	return bloodmoon.fromBuffer(data, 0xFFBDB260B12F, readSave)
end
local fresh = load(nil)
assert(fresh.coins == 0 and #fresh.pets == 0)
local first = load(bloodmoon.toBuffer({
	coins = 500,
}, 0x4CB7B250C197, 2, writeSaveV1))
assert(first.coins == 500 and first.gems == 0 and #first.pets == 0)
local second = load(bloodmoon.toBuffer({
	coins = 500,
	gems = 7,
}, 0xE5D3E516CC87, 4, writeSaveV2))
assert(second.coins == 500 and second.gems == 7 and #second.pets == 0)
local packed = bloodmoon.toBuffer({
	coins = 500,
	gems = 7,
	pets = { "cat" },
}, 0xFFBDB260B12F, sizeSave, writeSave)
local now = load(packed)
assert(now.coins == 500 and now.gems == 7 and table.concat(now.pets, ", ") == "cat")
-- It looks at the type alone.
assert(bloodmoon.isBufferOf(packed, 0xFFBDB260B12F) and not bloodmoon.isBufferOf(packed, 0xE5D3E516CC87))
assert(not bloodmoon.isBufferOf("a string", 0xFFBDB260B12F) and not bloodmoon.isBufferOf(nil, 0xFFBDB260B12F) and not bloodmoon.isBufferOf(buffer.create(3), 0xFFBDB260B12F))
-- What was packed as another type is still a buffer.
local function bytesOfOthers(data)
	if bloodmoon.isBufferOf(data, 0x4CB7B250C197) then
		return 0
	end
	return if data then buffer.len(data) else 0
end
assert(bytesOfOthers(packed) == buffer.len(packed) and bytesOfOthers(bloodmoon.toBuffer({
	coins = 1,
}, 0x4CB7B250C197, 2, writeSaveV1)) == 0 and bytesOfOthers(nil) == 0)
-- Each error, at the line of the call.
local line = 0
local function refuses(run, why)
	local ok, said = pcall(run)
	local whole = `:{line + 1}: fromBuffer: {why}`
	assert(not ok and string.sub(tostring(said), -#whole) == whole, `{said}, and not {whole}`)
end
refuses(function()
	line = (debug.info(1, "l"))
	bloodmoon.fromBuffer(nil, 0xFFBDB260B12F, readSave)
end, "there is no data")
refuses(function()
	line = (debug.info(1, "l"))
	bloodmoon.fromBuffer("a string", 0xFFBDB260B12F, readSave)
end, "this is a string, not a buffer")
refuses(function()
	line = (debug.info(1, "l"))
	bloodmoon.fromBuffer(buffer.fromstring("\x01"), 0xFFBDB260B12F, readSave)
end, "too short")
-- What a later version of Bloodmoon may pack.
refuses(function()
	local later = buffer.fromstring(buffer.tostring(packed))
	buffer.writeu8(later, 0, 7)
	assert(not bloodmoon.isBufferOf(later, 0xFFBDB260B12F))
	line = (debug.info(1, "l"))
	bloodmoon.fromBuffer(later, 0xFFBDB260B12F, readSave)
end, "format 7, which this version of Bloodmoon does not know")
-- A server that was not updated yet, with the save of one that was.
refuses(function()
	line = (debug.info(1, "l"))
	bloodmoon.fromBuffer(packed, 0xE5D3E516CC87, readSaveV2)
end, "this was packed as another type (0xFFBDB260B12F, not 0xE5D3E516CC87)")
local function changed(change, size)
	if size == nil then
		size = buffer.len(packed)
	end
	local data = buffer.create(size)
	buffer.copy(data, 0, packed, 0, math.min(size, buffer.len(packed)))
	change(data)
	assert(bloodmoon.isBufferOf(data, 0xFFBDB260B12F))
	return data
end
refuses(function()
	local cut = changed(function() end, buffer.len(packed) - 1)
	line = (debug.info(1, "l"))
	bloodmoon.fromBuffer(cut, 0xFFBDB260B12F, readSave)
end, "too short")
refuses(function()
	local longer = changed(function() end, buffer.len(packed) + 1)
	line = (debug.info(1, "l"))
	bloodmoon.fromBuffer(longer, 0xFFBDB260B12F, readSave)
end, "there are more bytes than the type has")
refuses(function()
	local lie = changed(function(data)
		return buffer.writeu8(data, 11, 4)
	end, 21)
	line = (debug.info(1, "l"))
	bloodmoon.fromBuffer(lie, 0xFFBDB260B12F, readSave)
end, "pets: more than 3")
-- A limit is not in the type that stands in front, so what was packed before it is looked at, and refused.
refuses(function()
	local rich = bloodmoon.toBuffer({
		coins = 500,
	}, 0x4CB7B250C197, 2, writeSaveV1)
	assert(bloodmoon.isBufferOf(rich, 0x4CB7B250C197))
	line = (debug.info(1, "l"))
	bloodmoon.fromBuffer(rich, 0x4CB7B250C197, readValue)
end, "coins: outside its limits")
return nil
