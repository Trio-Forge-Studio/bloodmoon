-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local bloodmoon = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "bloodmoon")
local serialization = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "bloodmoon", "serialization")
local writeShoot, writeSave, sizeFolder, writeFolder, writeCoins, sizeB, sizeA, writeB, writeA, readB, sizeChain, writeChain, writeValue, writeSmall
function writeShoot(out, at, shoot, level)
	local aim, charge, weapon = shoot.aim, shoot.charge, shoot.weapon
	if not (math.abs(aim) <= 3.4028234663852886e+38) then
		error(`aim: {aim} does not fit in f32`, level)
	end
	if charge % 1 ~= 0 or charge < 0 or charge > 65535 then
		error(`charge: {charge} does not fit in u16`, level)
	end
	local weaponNumber = if weapon == "bow" then 1 elseif weapon == "sword" then 2 else nil
	if weaponNumber == nil then
		error(`weapon: {weapon} is not of the type`, level)
	end
	buffer.writef32(out, at, aim)
	buffer.writeu16(out, at + 4, charge)
	buffer.writeu8(out, at + 6, weaponNumber)
	return at + 7
end
local function readShoot(data, at)
	local len = buffer.len(data)
	if at + 7 > len then
		return nil, "too short"
	end
	local aim = buffer.readf32(data, at)
	if not (math.abs(aim) <= 3.4028234663852886e+38) then
		return nil, "aim: not finite"
	end
	local charge = buffer.readu16(data, at + 4)
	local weaponNumber = buffer.readu8(data, at + 6)
	local weapon = if weaponNumber == 1 then "bow" elseif weaponNumber == 2 then "sword" else nil
	if weapon == nil then
		return nil, "weapon: unknown"
	end
	return at + 7, {
		aim = aim,
		charge = charge,
		weapon = weapon,
	}
end
local function sizeSave(save)
	local size = 3
	local pets = save.pets
	for i = 1, #pets do
		local pet = pets[i]
		local name = pet.name
		size += 1 + (if #name < 255 then 1 else 5) + #name
	end
	return size
end
function writeSave(out, at, save, level)
	local coins, pets = save.coins, save.pets
	if coins % 1 ~= 0 or coins < 0 or coins > 65535 then
		error(`coins: {coins} does not fit in u16`, level)
	end
	buffer.writeu16(out, at, coins)
	if #pets > 3 then
		error(`pets: {#pets} entries are more than 3`, level)
	end
	at = bloodmoon.writeCount(out, at + 2, #pets)
	for i = 1, #pets do
		local pet = pets[i]
		local petLevel, name = pet.level, pet.name
		if petLevel % 1 ~= 0 or petLevel < 0 or petLevel > 255 then
			error(`pets[{i - 1}].level: {petLevel} does not fit in u8`, level)
		end
		buffer.writeu8(out, at, petLevel)
		at = bloodmoon.writeString(out, at + 1, name)
	end
	return at
end
local function readSave(data, at)
	local len = buffer.len(data)
	if at + 2 > len then
		return nil, "too short"
	end
	local coins = buffer.readu16(data, at)
	local count
	at, count = bloodmoon.readCount(data, at + 2, 2)
	if not at then
		return nil, count
	end
	if count > 3 then
		return nil, "pets: more than 3"
	end
	local pets = {}
	for i = 1, count do
		if at + 1 > len then
			return nil, "too short"
		end
		local petLevel = buffer.readu8(data, at)
		local name
		at, name = bloodmoon.readString(data, at + 1)
		if not at then
			return nil, name
		end
		pets[i] = {
			level = petLevel,
			name = name,
		}
	end
	return at, {
		coins = coins,
		pets = pets,
	}
end
function sizeFolder(folder, level, depth)
	if depth > 1000 then
		error("Folder: more than 1000 inside each other", level)
	end
	local size = 0
	local inside, name = folder.inside, folder.name
	for i = 1, #inside do
		local folder2 = inside[i]
		size += sizeFolder(folder2, level + 1, depth + 1)
	end
	return size + (if #inside < 255 then 1 else 5) + (if #name < 255 then 1 else 5) + #name
end
function writeFolder(out, at, folder, level, depth)
	if depth > 1000 then
		error("Folder: more than 1000 inside each other", level)
	end
	local inside, name = folder.inside, folder.name
	at = bloodmoon.writeCount(out, at, #inside)
	for i = 1, #inside do
		local folder2 = inside[i]
		at = writeFolder(out, at, folder2, level + 1, depth + 1)
	end
	at = bloodmoon.writeString(out, at, name)
	return at
end
local function readFolder(data, at, depth)
	if depth > 1000 then
		return nil, "Folder: too many inside each other"
	end
	local count
	at, count = bloodmoon.readCount(data, at, 2)
	if not at then
		return nil, count
	end
	local inside = {}
	for i = 1, count do
		local folder
		at, folder = readFolder(data, at, depth + 1)
		if not at then
			return nil, folder
		end
		inside[i] = folder
	end
	local name
	at, name = bloodmoon.readString(data, at)
	if not at then
		return nil, name
	end
	return at, {
		inside = inside,
		name = name,
	}
end
function writeCoins(out, at, coins, level)
	local n = coins.n
	if n % 1 ~= 0 or n < 0 or n > 65535 then
		error(`n: {n} does not fit in u16`, level)
	end
	buffer.writeu16(out, at, n)
	return at + 2
end
local function readCoins(data, at)
	local len = buffer.len(data)
	if at + 2 > len then
		return nil, "too short"
	end
	local n = buffer.readu16(data, at)
	return at + 2, {
		n = n,
	}
end
function sizeA(a, level, depth)
	if depth > 1000 then
		error("A: more than 1000 inside each other", level)
	end
	local b = a.b
	return 3 + (if b == nil then 0 else sizeB(b, level + 1, depth + 1))
end
function sizeB(b, level, depth)
	if depth > 1000 then
		error("B: more than 1000 inside each other", level)
	end
	local a = b.a
	return 1 + (if a == nil then 0 else sizeA(a, level + 1, depth + 1))
end
function writeA(out, at, a, level, depth)
	if depth > 1000 then
		error("A: more than 1000 inside each other", level)
	end
	local b, n = a.b, a.n
	if n % 1 ~= 0 or n < 0 or n > 65535 then
		error(`A.n: {n} does not fit in u16`, level)
	end
	buffer.writeu8(out, at, if b == nil then 0 else 1)
	buffer.writeu16(out, at + 1, n)
	at += 3
	if b ~= nil then
		at = writeB(out, at, b, level + 1, depth + 1)
	end
	return at
end
function writeB(out, at, b, level, depth)
	if depth > 1000 then
		error("B: more than 1000 inside each other", level)
	end
	local a = b.a
	buffer.writeu8(out, at, if a == nil then 0 else 1)
	at += 1
	if a ~= nil then
		at = writeA(out, at, a, level + 1, depth + 1)
	end
	return at
end
local function readA(data, at, depth)
	local len = buffer.len(data)
	if depth > 1000 then
		return nil, "A: too many inside each other"
	end
	if at + 3 > len then
		return nil, "too short"
	end
	local flags = buffer.readu8(data, at)
	local n = buffer.readu16(data, at + 1)
	at += 3
	local b
	if bit32.btest(flags, 1) then
		at, b = readB(data, at, depth + 1)
		if not at then
			return nil, b
		end
	end
	return at, {
		b = b,
		n = n,
	}
end
function readB(data, at, depth)
	local len = buffer.len(data)
	if depth > 1000 then
		return nil, "B: too many inside each other"
	end
	if at + 1 > len then
		return nil, "too short"
	end
	local flags = buffer.readu8(data, at)
	at += 1
	local a
	if bit32.btest(flags, 1) then
		at, a = readA(data, at, depth + 1)
		if not at then
			return nil, a
		end
	end
	return at, {
		a = a,
	}
end
function sizeChain(chain, level, depth)
	if depth > 1000 then
		error("Chain: more than 1000 inside each other", level)
	end
	local next = chain.next
	return 3 + (if next == nil then 0 else sizeChain(next, level + 1, depth + 1))
end
function writeChain(out, at, chain, level, depth)
	if depth > 1000 then
		error("Chain: more than 1000 inside each other", level)
	end
	local n, next = chain.n, chain.next
	if n % 1 ~= 0 or n < 0 or n > 65535 then
		error(`Chain.n: {n} does not fit in u16`, level)
	end
	buffer.writeu8(out, at, if next == nil then 0 else 1)
	buffer.writeu16(out, at + 1, n)
	at += 3
	if next ~= nil then
		at = writeChain(out, at, next, level + 1, depth + 1)
	end
	return at
end
local function readChain(data, at, depth)
	local len = buffer.len(data)
	if depth > 1000 then
		return nil, "Chain: too many inside each other"
	end
	if at + 3 > len then
		return nil, "too short"
	end
	local flags = buffer.readu8(data, at)
	local n = buffer.readu16(data, at + 1)
	at += 3
	local next
	if bit32.btest(flags, 1) then
		at, next = readChain(data, at, depth + 1)
		if not at then
			return nil, next
		end
	end
	return at, {
		n = n,
		next = next,
	}
end
function writeValue(out, at, value, level)
	if value % 1 ~= 0 or value < 1 or value > 6 then
		error(`{value} is not a u8 from 1 to 6`, level)
	end
	buffer.writeu8(out, at, value)
	return at + 1
end
local function readValue(data, at)
	local len = buffer.len(data)
	if at + 1 > len then
		return nil, "too short"
	end
	local value = buffer.readu8(data, at)
	if value < 1 or value > 6 then
		return nil, "outside its limits"
	end
	return at + 1, value
end
function writeSmall(out, at, small, level)
	local n = small.n
	if n % 1 ~= 0 or n < 0 or n > 255 then
		error(`n: {n} does not fit in u8`, level)
	end
	buffer.writeu8(out, at, n)
	return at + 1
end
local function readSmall(data, at)
	local len = buffer.len(data)
	if at + 1 > len then
		return nil, "too short"
	end
	local n = buffer.readu8(data, at)
	return at + 1, {
		n = n,
	}
end
local shoot = {
	code = 0xBF68E7D592B5,
	header = 0xF621C6BE037B,
	size = 7,
	write = writeShoot,
	read = readShoot,
}
local saves = {
	code = 0x02DCFE9C96A1,
	header = 0x3995DD8505EB,
	size = sizeSave,
	write = writeSave,
	read = readSave,
}
local folders = {
	code = 0x47D468B516A4,
	header = 0x98F3CC4526E7,
	size = sizeFolder,
	write = writeFolder,
	read = readFolder,
}
local arrow = {
	weapon = "bow",
	charge = 900,
	aim = 0.5,
}
local save = {
	coins = 7,
	pets = { {
		name = "Rex",
		level = 3,
	} },
}
local folder = {
	name = "a",
	inside = { {
		name = "b",
		inside = {},
	} },
}
-- With the type in front: the same bytes as `toBuffer`, and either reads what the other one packed.
assert(buffer.tostring(bloodmoon.toBuffer(arrow, shoot.header, shoot.size, shoot.write)) == buffer.tostring(bloodmoon.toBuffer(arrow, 0xF621C6BE037B, 7, writeShoot)))
assert(buffer.tostring(bloodmoon.toBuffer(save, saves.header, saves.size, saves.write)) == buffer.tostring(bloodmoon.toBuffer(save, 0x3995DD8505EB, sizeSave, writeSave)))
assert(bloodmoon.fromBuffer(bloodmoon.toBuffer(save, saves.header, saves.size, saves.write), 0x3995DD8505EB, readSave).pets[1].name == "Rex")
assert(bloodmoon.fromBuffer(bloodmoon.toBuffer(save, 0x3995DD8505EB, sizeSave, writeSave), saves.header, saves.read).coins == 7)
assert(bloodmoon.fromBuffer(bloodmoon.toBuffer(folder, folders.header, folders.size, folders.write), folders.header, folders.read).inside[1].name == "b")
-- Several values in one buffer, with nothing in front.
local size = serialization.size(shoot, arrow) + serialization.size(saves, save) + serialization.size(folders, folder)
local out = buffer.create(size)
local at = shoot.write(out, 0, arrow, 2, 1)
assert(at == serialization.size(shoot, arrow))
at = saves.write(out, at, save, 2, 1)
at = folders.write(out, at, folder, 2, 1)
assert(at == size)
local first, one = shoot.read(out, 0, 1)
assert(first ~= nil, "shoot")
assert(one.weapon == "bow" and one.charge == 900 and one.aim == 0.5)
local second, two = saves.read(out, first, 1)
assert(second ~= nil, "save")
assert(two.coins == 7 and two.pets[1].level == 3)
local last, three = folders.read(out, second, 1)
assert(last == size and three.inside[1].name == "b")
-- Whatever the bytes are, `read` gives a value or says why there is none.
local none, why = shoot.read(buffer.create(3), 0, 1)
assert(none == nil and why == "too short")
assert((folders.read(out, size, 1)) == nil)
local whole = { saves.read(out, first, 1) }
assert(whole[1] == second)
-- The value is looked at also where its size is always the same.
local made = 0
local function make()
	made += 1
	return arrow
end
assert(serialization.size(shoot, make()) == 7 and made == 1)
-- The error of a value that does not fit names the line that writes it. Luau may put a function as small as the writer of
-- `Coins` into its caller, also when it stands in a table, and an error in there would name another line.
local purse = {
	code = 0x70D4B523B137,
	header = 0xE8C568EFEBB6,
	size = 2,
	write = writeCoins,
	read = readCoins,
}
local shared = {
	code = 0x70D4B523B137,
	header = 0xE8C568EFEBB6,
	size = 2,
	write = writeCoins,
	read = readCoins,
}
local tooMany = {
	n = 70000,
}
local function namesLine(line, run, why)
	local isFine, message = pcall(run)
	local whole = `:{line}: {why}`
	assert(not isFine and string.sub(tostring(message), -#whole) == whole, `{message}, and not {whole}`)
end
namesLine((debug.info(1, "l")) + 2, function()
	for i = 0, 3 do
		purse.write(out, i, tooMany, 2, 1)
	end
end, "n: 70000 does not fit in u16")
namesLine((debug.info(1, "l")) + 1, function()
	purse.write(out, 0, tooMany, 2, 1)
end, "n: 70000 does not fit in u16")
namesLine((debug.info(1, "l")) + 1, function()
	return purse.write(out, 0, tooMany, 2, 1)
end, "n: 70000 does not fit in u16")
namesLine((debug.info(1, "l")) + 2, function()
	for i = 0, 3 do
		shared.write(out, i, tooMany, 2, 1)
	end
end, "n: 70000 does not fit in u16")
namesLine((debug.info(1, "l")) + 1, function()
	bloodmoon.toBuffer(tooMany, purse.header, purse.size, purse.write)
end, "n: 70000 does not fit in u16")
namesLine((debug.info(1, "l")) + 1, function()
	bloodmoon.toBuffer(tooMany, shared.header, shared.size, shared.write)
end, "n: 70000 does not fit in u16")
-- Two types that hold each other, and one that holds itself.
local both = {
	code = 0xEF07C20DC4F1,
	header = 0xCBD4E380F5CD,
	size = sizeB,
	write = writeB,
	read = readB,
}
local chains = {
	code = 0xE6096DD6B242,
	header = 0x7BA0489040D3,
	size = sizeChain,
	write = writeChain,
	read = readChain,
}
local inBoth = {
	a = {
		n = 1,
		b = {
			a = {
				n = 70000,
			},
		},
	},
}
local inChain = {
	n = 1,
	next = {
		n = 70000,
	},
}
local round = {}
round.a = {
	n = 1,
	b = round,
}
local roundChain = {
	n = 1,
}
roundChain.next = roundChain
namesLine((debug.info(1, "l")) + 1, function()
	both.write(out, 0, inBoth, 2, 1)
end, "A.n: 70000 does not fit in u16")
namesLine((debug.info(1, "l")) + 1, function()
	bloodmoon.toBuffer(inBoth, both.header, both.size, both.write)
end, "A.n: 70000 does not fit in u16")
namesLine((debug.info(1, "l")) + 1, function()
	serialization.size(both, round)
end, "B: more than 1000 inside each other")
namesLine((debug.info(1, "l")) + 1, function()
	chains.write(out, 0, inChain, 2, 1)
end, "Chain.n: 70000 does not fit in u16")
namesLine((debug.info(1, "l")) + 1, function()
	bloodmoon.toBuffer(inChain, chains.header, chains.size, chains.write)
end, "Chain.n: 70000 does not fit in u16")
namesLine((debug.info(1, "l")) + 1, function()
	serialization.size(chains, roundChain)
end, "Chain: more than 1000 inside each other")
-- `out` needs all the room that `size` says. One byte less is an error, with a fixed size and with a list.
assert(shoot.write(buffer.create(11), 4, arrow, 2, 1) == 11)
assert(not (pcall(function()
	return shoot.write(buffer.create(10), 4, arrow, 2, 1)
end)))
local needed = serialization.size(saves, save)
assert(saves.write(buffer.create(needed), 0, save, 2, 1) == needed)
assert(not (pcall(function()
	return saves.write(buffer.create(needed - 1), 0, save, 2, 1)
end)))
-- A list or a function can have one too.
assert(shared.code == purse.code and serialization.size(shared, {
	n = 5,
}) == 2)
local all = {
	limited = {
		code = 0x8CF0E0B05A23,
		header = 0x8207B5675B1C,
		size = 1,
		write = writeValue,
		read = readValue,
	},
	saves = saves,
}
local _serializer = all.limited
local five = bloodmoon.toBuffer(5, _serializer.header, _serializer.size, _serializer.write)
local _serializer_1 = all.limited
local _condition = bloodmoon.fromBuffer(five, _serializer_1.header, _serializer_1.read) == 5
if _condition then
	_condition = serialization.size(all.limited, 5) == 1
end
assert(_condition)
assert(all.limited.code ~= all.saves.code)
local function copy(by, value)
	local held = buffer.create(serialization.size(by, value) + 1)
	local stop = by.write(held, 1, value, 2, 1)
	local after, again = by.read(held, 1, 1)
	assert(after == stop and stop == buffer.len(held))
	return bloodmoon.fromBuffer(bloodmoon.toBuffer(again, by.header, by.size, by.write), by.header, by.read)
end
-- A `number` takes what a `u8` gives, and the bytes are still those of the one that was made.
local small = {
	code = 0x1EDB69DC9B36,
	header = 0xEEE0161E6601,
	size = 1,
	write = writeSmall,
	read = readSmall,
}
local wide = small
assert(serialization.size(wide, {
	n = 5,
}) == 1 and copy(wide, {
	n = 5,
}).n == 5)
assert(not (pcall(function()
	return bloodmoon.toBuffer({
		n = 300,
	}, wide.header, wide.size, wide.write)
end)))
assert(copy(shared, {
	n = 5,
}).n == 5 and copy(shoot, arrow).charge == 900)
assert(copy(all.saves, save).pets[1].name == "Rex")
assert(#copy(folders, folder).inside[1].inside == 0)
return {
	shared = shared,
}
