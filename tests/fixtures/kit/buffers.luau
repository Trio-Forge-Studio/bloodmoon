-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local bloodmoon = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "bloodmoon")
local function sizeSave(save)
	local size = 3
	local items = save.items
	for i = 1, #items do
		local item = items[i]
		size += (if #item < 255 then 1 else 5) + #item
	end
	return size + (if #items < 255 then 1 else 5)
end
local function writeSave(out, at, save, level)
	local coins, items, saveLevel = save.coins, save.items, save.level
	if coins % 1 ~= 0 or coins < 0 or coins > 65535 then
		error(`coins: {coins} does not fit in u16`, level)
	end
	if saveLevel % 1 ~= 0 or saveLevel < 0 or saveLevel > 255 then
		error(`level: {saveLevel} does not fit in u8`, level)
	end
	buffer.writeu16(out, at, coins)
	buffer.writeu8(out, at + 2, saveLevel)
	at = bloodmoon.writeCount(out, at + 3, #items)
	for i = 1, #items do
		local item = items[i]
		at = bloodmoon.writeString(out, at, item)
	end
	return at
end
local function readSave(data, at)
	local len = buffer.len(data)
	if at + 3 > len then
		return nil, "too short"
	end
	local coins = buffer.readu16(data, at)
	local saveLevel = buffer.readu8(data, at + 2)
	local count
	at, count = bloodmoon.readCount(data, at + 3, 1)
	if not at then
		return nil, count
	end
	local items = {}
	for i = 1, count do
		local item
		at, item = bloodmoon.readString(data, at)
		if not at then
			return nil, item
		end
		items[i] = item
	end
	return at, {
		coins = coins,
		items = items,
		level = saveLevel,
	}
end
local function sizeEnemies(enemies)
	return (if #enemies < 255 then 1 else 5) + #enemies * 15
end
local function writeEnemies(out, at, enemies, level)
	at = bloodmoon.writeCount(out, at, #enemies)
	for i = 1, #enemies do
		local enemy = enemies[i]
		local health, id, position = enemy.health, enemy.id, enemy.position
		if health % 1 ~= 0 or health < 0 or health > 100 then
			error(`[{i - 1}].health: {health} is not a u8 from 0 to 100`, level)
		end
		if id % 1 ~= 0 or id < 0 or id > 65535 then
			error(`[{i - 1}].id: {id} does not fit in u16`, level)
		end
		local positionX, positionY, positionZ = position.X, position.Y, position.Z
		if (positionX + positionY + positionZ) * 0 ~= 0 then
			error(`[{i - 1}].position: {position} is not finite`, level)
		end
		buffer.writeu8(out, at, health)
		buffer.writeu16(out, at + 1, id)
		buffer.writef32(out, at + 3, positionX)
		buffer.writef32(out, at + 7, positionY)
		buffer.writef32(out, at + 11, positionZ)
		at += 15
	end
	return at
end
local function readEnemies(data, at)
	local count
	at, count = bloodmoon.readCount(data, at, 15)
	if not at then
		return nil, count
	end
	local enemies = table.create(count)
	for i = 1, count do
		local health = buffer.readu8(data, at)
		if health > 100 then
			return nil, "[].health: outside its limits"
		end
		local id = buffer.readu16(data, at + 1)
		local positionX, positionY, positionZ = buffer.readf32(data, at + 3), buffer.readf32(data, at + 7), buffer.readf32(data, at + 11)
		if (positionX + positionY + positionZ) * 0 ~= 0 then
			return nil, "[].position: not finite"
		end
		enemies[i] = {
			health = health,
			id = id,
			position = Vector3.new(positionX, positionY, positionZ),
		}
		at += 15
	end
	return at, enemies
end
local function sizeShape(shape)
	local size = 1
	local kind = shape.kind
	if kind == "box" then
		local label = shape.label
		size += 9 + (if label == nil then 0 else (if #label < 255 then 1 else 5) + #label)
	elseif kind == "circle" then
		size += 8
	end
	return size
end
local function writeShape(out, at, shape, level)
	local kind = shape.kind
	if kind == "box" then
		buffer.writeu8(out, at, 1)
		local h, label, w = shape.h, shape.label, shape.w
		if not (math.abs(h) <= 3.4028234663852886e+38) then
			error(`h: {h} does not fit in f32`, level)
		end
		if not (math.abs(w) <= 3.4028234663852886e+38) then
			error(`w: {w} does not fit in f32`, level)
		end
		buffer.writeu8(out, at + 1, if label == nil then 0 else 1)
		buffer.writef32(out, at + 2, h)
		buffer.writef32(out, at + 6, w)
		at += 10
		if label ~= nil then
			at = bloodmoon.writeString(out, at, label)
		end
	elseif kind == "circle" then
		buffer.writeu8(out, at, 2)
		local r = shape.r
		if r - r ~= 0 then
			error(`r: {r} is not a finite number`, level)
		end
		buffer.writef64(out, at + 1, r)
		at += 9
	else
		error(`kind: {kind} is not of the type`, level)
	end
	return at
end
local function readShape(data, at)
	local len = buffer.len(data)
	if at + 1 > len then
		return nil, "too short"
	end
	local kindNumber = buffer.readu8(data, at)
	local shape
	if kindNumber == 1 then
		if at + 10 > len then
			return nil, "too short"
		end
		local flags = buffer.readu8(data, at + 1)
		local h = buffer.readf32(data, at + 2)
		if not (math.abs(h) <= 3.4028234663852886e+38) then
			return nil, "h: not finite"
		end
		local w = buffer.readf32(data, at + 6)
		if not (math.abs(w) <= 3.4028234663852886e+38) then
			return nil, "w: not finite"
		end
		at += 10
		local label
		if bit32.btest(flags, 1) then
			at, label = bloodmoon.readString(data, at)
			if not at then
				return nil, label
			end
		end
		shape = {
			h = h,
			kind = "box",
			label = label,
			w = w,
		}
	elseif kindNumber == 2 then
		if at + 9 > len then
			return nil, "too short"
		end
		local r = buffer.readf64(data, at + 1)
		if r - r ~= 0 then
			return nil, "r: not finite"
		end
		shape = {
			kind = "circle",
			r = r,
		}
		at += 9
	else
		return nil, "kind: unknown"
	end
	return at, shape
end
local function sizeProfile(profile)
	local size = 46
	local name, pet, title = profile.name, profile.pet, profile.title
	if pet ~= nil then
		local age = pet.age
		size += 2 + (if age == nil then 0 else 1)
	end
	return size + #name + (if title == nil then 0 else (if #title < 255 then 1 else 5) + #title)
end
local function writeProfile(out, at, profile, level)
	local home, muted, name, pet, range, seen, title = profile.home, profile.muted, profile.name, profile.pet, profile.range, profile.seen, profile.title
	local homeAt, offset, tint = home.at, home.offset, home.tint
	local range1, range2 = range[1], range[2]
	if muted == nil then
		error(`muted: {muted} is not a boolean`, level)
	end
	local homeAtX, homeAtY = homeAt.X, homeAt.Y
	if (homeAtX + homeAtY) * 0 ~= 0 then
		error(`home.at: {homeAt} is not finite`, level)
	end
	local offsetXScale, offsetXOffset, offsetYScale, offsetYOffset = offset.X.Scale, offset.X.Offset, offset.Y.Scale, offset.Y.Offset
	if (offsetXScale + offsetYScale) * 0 ~= 0 then
		error(`home.offset: {offset} is not finite`, level)
	end
	local tintR, tintG, tintB = tint.R, tint.G, tint.B
	if (tintR + tintG + tintB) * 0 ~= 0 then
		error(`home.tint: {tint} is not finite`, level)
	end
	if range1 % 1 ~= 0 or range1 < -2147483648 or range1 > 2147483647 then
		error(`range[0]: {range1} does not fit in i32`, level)
	end
	if range2 % 1 ~= 0 or range2 < -2147483648 or range2 > 2147483647 then
		error(`range[1]: {range2} does not fit in i32`, level)
	end
	buffer.writeu8(out, at, (if muted then 1 else 0) + (if pet == nil then 0 else 2) + (if seen == nil then 0 else 4) + (if seen then 8 else 0) + (if title == nil then 0 else 16))
	buffer.writef32(out, at + 1, homeAtX)
	buffer.writef32(out, at + 5, homeAtY)
	buffer.writef32(out, at + 9, offsetXScale)
	buffer.writei32(out, at + 13, offsetXOffset)
	buffer.writef32(out, at + 17, offsetYScale)
	buffer.writei32(out, at + 21, offsetYOffset)
	buffer.writef32(out, at + 25, tintR)
	buffer.writef32(out, at + 29, tintG)
	buffer.writef32(out, at + 33, tintB)
	buffer.writei32(out, at + 37, range1)
	buffer.writei32(out, at + 41, range2)
	if #name > 20 then
		error(`name: {#name} bytes are more than 20`, level)
	end
	at = bloodmoon.writeString(out, at + 45, name)
	if pet ~= nil then
		local age, hungry, kind = pet.age, pet.hungry, pet.kind
		if hungry == nil then
			error(`pet.hungry: {hungry} is not a boolean`, level)
		end
		local kindNumber = if kind == "cat" then 1 elseif kind == "dog" then 2 elseif kind == "fox" then 3 else nil
		if kindNumber == nil then
			error(`pet.kind: {kind} is not of the type`, level)
		end
		buffer.writeu8(out, at, (if age == nil then 0 else 1) + (if hungry then 2 else 0))
		buffer.writeu8(out, at + 1, kindNumber)
		at += 2
		if age ~= nil then
			if age % 1 ~= 0 or age < 0 or age > 255 then
				error(`pet.age: {age} does not fit in u8`, level)
			end
			buffer.writeu8(out, at, age)
			at += 1
		end
	end
	if title ~= nil then
		at = bloodmoon.writeString(out, at, title)
	end
	return at
end
local function readProfile(data, at)
	local len = buffer.len(data)
	if at + 45 > len then
		return nil, "too short"
	end
	local flags = buffer.readu8(data, at)
	local homeAtX, homeAtY = buffer.readf32(data, at + 1), buffer.readf32(data, at + 5)
	if (homeAtX + homeAtY) * 0 ~= 0 then
		return nil, "home.at: not finite"
	end
	local offsetXScale, offsetXOffset, offsetYScale, offsetYOffset = buffer.readf32(data, at + 9), buffer.readi32(data, at + 13), buffer.readf32(data, at + 17), buffer.readi32(data, at + 21)
	if (offsetXScale + offsetYScale) * 0 ~= 0 then
		return nil, "home.offset: not finite"
	end
	local tintR, tintG, tintB = buffer.readf32(data, at + 25), buffer.readf32(data, at + 29), buffer.readf32(data, at + 33)
	if (tintR + tintG + tintB) * 0 ~= 0 then
		return nil, "home.tint: not finite"
	end
	local range1 = buffer.readi32(data, at + 37)
	local range2 = buffer.readi32(data, at + 41)
	local name
	at, name = bloodmoon.readString(data, at + 45)
	if not at then
		return nil, name
	end
	if #name > 20 then
		return nil, "name: longer than 20"
	end
	local pet
	if bit32.btest(flags, 2) then
		if at + 2 > len then
			return nil, "too short"
		end
		local petFlags = buffer.readu8(data, at)
		local kindNumber = buffer.readu8(data, at + 1)
		local kind = if kindNumber == 1 then "cat" elseif kindNumber == 2 then "dog" elseif kindNumber == 3 then "fox" else nil
		if kind == nil then
			return nil, "pet.kind: unknown"
		end
		at += 2
		local age
		if bit32.btest(petFlags, 1) then
			if at + 1 > len then
				return nil, "too short"
			end
			age = buffer.readu8(data, at)
			at += 1
		end
		pet = {
			age = age,
			hungry = bit32.btest(petFlags, 2),
			kind = kind,
		}
	end
	local title
	if bit32.btest(flags, 16) then
		at, title = bloodmoon.readString(data, at)
		if not at then
			return nil, title
		end
	end
	return at, {
		home = {
			at = Vector2.new(homeAtX, homeAtY),
			offset = UDim2.new(offsetXScale, offsetXOffset, offsetYScale, offsetYOffset),
			tint = Color3.new(tintR, tintG, tintB),
		},
		muted = bit32.btest(flags, 1),
		name = name,
		pet = pet,
		range = { range1, range2 },
		seen = if bit32.btest(flags, 4) then bit32.btest(flags, 8) else nil,
		title = title,
	}
end
local function sizeBag(bag)
	local size = 1
	local best, counts, picture, seen = bag.best, bag.counts, bag.picture, bag.seen
	local count = 0
	for key in best do
		count += 1
		size += (if #key < 255 then 1 else 5) + #key
	end
	local countsCount = 0
	for key in counts do
		countsCount += 1
		size += (if #key < 255 then 1 else 5) + #key
	end
	local seenCount = 0
	for _ in seen do
		seenCount += 1
	end
	return size + (if count < 255 then 1 else 5) + count + (if countsCount < 255 then 1 else 5) + countsCount * 2 + (if picture == nil then 0 else (if buffer.len(picture) < 255 then 1 else 5) + buffer.len(picture)) + (if seenCount < 255 then 1 else 5) + seenCount * 8
end
local rarityValues = { "common", "epic", "legendary", "rare", "uncommon" }
local rarityNumbers = {
	common = 1,
	epic = 2,
	legendary = 3,
	rare = 4,
	uncommon = 5,
}
local function writeBag(out, at, bag, level)
	local best, counts, picture, seen = bag.best, bag.counts, bag.picture, bag.seen
	buffer.writeu8(out, at, if picture == nil then 0 else 1)
	local count = 0
	for _ in best do
		count += 1
	end
	at = bloodmoon.writeCount(out, at + 1, count)
	for key, rarity in best do
		at = bloodmoon.writeString(out, at, key)
		local rarityNumber = rarityNumbers[rarity]
		if rarityNumber == nil then
			error(`best[{key}]: {rarity} is not of the type`, level)
		end
		buffer.writeu8(out, at, rarityNumber)
		at += 1
	end
	local countsCount = 0
	for _ in counts do
		countsCount += 1
	end
	at = bloodmoon.writeCount(out, at, countsCount)
	for key, value in counts do
		at = bloodmoon.writeString(out, at, key)
		if value % 1 ~= 0 or value < 0 or value > 65535 then
			error(`counts[{key}]: {value} does not fit in u16`, level)
		end
		buffer.writeu16(out, at, value)
		at += 2
	end
	if picture ~= nil then
		at = bloodmoon.writeBuffer(out, at, picture)
	end
	local seenCount = 0
	for _ in seen do
		seenCount += 1
	end
	at = bloodmoon.writeCount(out, at, seenCount)
	for entry in seen do
		if entry - entry ~= 0 then
			error(`seen[{entry}]: {entry} is not a finite number`, level)
		end
		buffer.writef64(out, at, entry)
		at += 8
	end
	return at
end
local function readBag(data, at)
	local len = buffer.len(data)
	if at + 1 > len then
		return nil, "too short"
	end
	local flags = buffer.readu8(data, at)
	local count
	at, count = bloodmoon.readCount(data, at + 1, 2)
	if not at then
		return nil, count
	end
	local best = {}
	for _ = 1, count do
		local key
		at, key = bloodmoon.readString(data, at)
		if not at then
			return nil, key
		end
		if at + 1 > len then
			return nil, "too short"
		end
		local rarity = rarityValues[buffer.readu8(data, at)]
		if rarity == nil then
			return nil, "best[]: unknown"
		end
		best[key] = rarity
		at += 1
	end
	local countsCount
	at, countsCount = bloodmoon.readCount(data, at, 3)
	if not at then
		return nil, countsCount
	end
	local counts = {}
	for _ = 1, countsCount do
		local key
		at, key = bloodmoon.readString(data, at)
		if not at then
			return nil, key
		end
		if at + 2 > len then
			return nil, "too short"
		end
		local value = buffer.readu16(data, at)
		counts[key] = value
		at += 2
	end
	local picture
	if bit32.btest(flags, 1) then
		at, picture = bloodmoon.readBuffer(data, at)
		if not at then
			return nil, picture
		end
	end
	local seenCount
	at, seenCount = bloodmoon.readCount(data, at, 8)
	if not at then
		return nil, seenCount
	end
	local seen = {}
	for _ = 1, seenCount do
		local entry = buffer.readf64(data, at)
		if entry - entry ~= 0 then
			return nil, "seen[key]: not finite"
		end
		seen[entry] = true
		at += 8
	end
	return at, {
		best = best,
		counts = counts,
		picture = picture,
		seen = seen,
	}
end
local function sizePart(part, level, depth)
	if depth > 1000 then
		error("Part: more than 1000 inside each other", level)
	end
	local size = 27
	local parts, tag = part.parts, part.tag
	for i = 1, #parts do
		local part2 = parts[i]
		size += sizePart(part2, level + 1, depth + 1)
	end
	if type(tag) == "number" then
		size += 8
	elseif type(tag) == "string" then
		size += (if #tag < 255 then 1 else 5) + #tag
	end
	return size + (if #parts < 255 then 1 else 5)
end
local function writePart(out, at, part, level, depth)
	if depth > 1000 then
		error("Part: more than 1000 inside each other", level)
	end
	local cframe, material, parts, tag = part.cframe, part.material, part.parts, part.tag
	local materialNumber = material.Value
	if materialNumber > 65535 then
		error(`Part.material: {material} needs a newer version of Bloodmoon, as its number is above 65535`, level)
	end
	if not bloodmoon.writeCFrame(out, at, cframe) then
		error(`Part.cframe: {cframe} is not finite`, level)
	end
	buffer.writeu16(out, at + 24, materialNumber)
	at = bloodmoon.writeCount(out, at + 26, #parts)
	for i = 1, #parts do
		local part2 = parts[i]
		at = writePart(out, at, part2, level + 1, depth + 1)
	end
	if type(tag) == "number" then
		buffer.writeu8(out, at, 1)
		if tag - tag ~= 0 then
			error(`Part.tag: {tag} is not a finite number`, level)
		end
		buffer.writef64(out, at + 1, tag)
		at += 9
	elseif type(tag) == "string" then
		buffer.writeu8(out, at, 2)
		at = bloodmoon.writeString(out, at + 1, tag)
	else
		error(`Part.tag: {tag} is not of the type`, level)
	end
	return at
end
local function readPart(data, at, depth)
	local len = buffer.len(data)
	if depth > 1000 then
		return nil, "Part: too many inside each other"
	end
	if at + 26 > len then
		return nil, "too short"
	end
	local cframe = bloodmoon.readCFrame(data, at)
	if cframe == nil then
		return nil, "Part.cframe: not a CFrame"
	end
	local material = Enum.Material:FromValue(buffer.readu16(data, at + 24))
	if material == nil then
		return nil, "Part.material: unknown"
	end
	local count
	at, count = bloodmoon.readCount(data, at + 26, 29)
	if not at then
		return nil, count
	end
	local parts = {}
	for i = 1, count do
		local part
		at, part = readPart(data, at, depth + 1)
		if not at then
			return nil, part
		end
		parts[i] = part
	end
	if at + 1 > len then
		return nil, "too short"
	end
	local tagKind = buffer.readu8(data, at)
	local tag
	if tagKind == 1 then
		if at + 9 > len then
			return nil, "too short"
		end
		tag = buffer.readf64(data, at + 1)
		if tag - tag ~= 0 then
			return nil, "Part.tag: not finite"
		end
		at += 9
	elseif tagKind == 2 then
		at, tag = bloodmoon.readString(data, at + 1)
		if not at then
			return nil, tag
		end
	else
		return nil, "Part.tag: unknown"
	end
	return at, {
		cframe = cframe,
		material = material,
		parts = parts,
		tag = tag,
	}
end
local function sizeFloors(floors)
	return (if #floors < 255 then 1 else 5) + #floors * 2
end
local function writeFloors(out, at, floors, level)
	at = bloodmoon.writeCount(out, at, #floors)
	for i = 1, #floors do
		local floor = floors[i]
		local material = floor.material
		local materialNumber = material.Value
		if materialNumber > 65535 then
			error(`[{i - 1}].material: {material} needs a newer version of Bloodmoon, as its number is above 65535`, level)
		end
		buffer.writeu16(out, at, materialNumber)
		at += 2
	end
	return at
end
-- What `toBuffer` and `fromBuffer` become. Each type has its functions once, at the top.
local save = {
	coins = 500,
	level = 3,
	items = { "sword", "bow" },
}
local packed = bloodmoon.toBuffer(save, 0x1CAB752EEF03, sizeSave, writeSave)
assert(buffer.len(packed) == 7 + 3 + 1 + 6 + 4)
local again = bloodmoon.fromBuffer(packed, 0x1CAB752EEF03, readSave)
assert(again.coins == 500 and again.level == 3 and table.concat(again.items, ", ") == "sword, bow")
-- The same type packed twice.
assert(buffer.tostring(bloodmoon.toBuffer(save, 0x1CAB752EEF03, sizeSave, writeSave)) == buffer.tostring(packed))
local enemies = { {
	id = 1,
	position = Vector3.new(1, 2.5, -3),
	health = 100,
}, {
	id = 65535,
	position = Vector3.new(0, 0, 0),
	health = 0,
} }
local packedEnemies = bloodmoon.toBuffer(enemies, 0x5616C680FF21, sizeEnemies, writeEnemies)
assert(buffer.len(packedEnemies) == 7 + 1 + 2 * 15)
local readEnemies1 = bloodmoon.fromBuffer(packedEnemies, 0x5616C680FF21, readEnemies)
assert(#readEnemies1 == 2 and readEnemies1[1].position == Vector3.new(1, 2.5, -3) and readEnemies1[2].id == 65535)
local shapes = { {
	kind = "circle",
	r = 0.1,
}, {
	kind = "box",
	w = 1,
	h = 2,
	label = "door",
}, {
	kind = "box",
	w = 1,
	h = 2,
} }
for _, shape in shapes do
	local back = bloodmoon.fromBuffer(bloodmoon.toBuffer(shape, 0x4E26F8EFEC5E, sizeShape, writeShape), 0x4E26F8EFEC5E, readShape)
	assert(back.kind == shape.kind)
	if back.kind == "circle" then
		assert(back.r == 0.1)
	else
		assert(shape.kind == "box" and back.label == shape.label and back.h == 2)
	end
end
local profile = {
	name = "Ada",
	muted = true,
	seen = false,
	pet = {
		kind = "fox",
		hungry = true,
	},
	home = {
		at = Vector2.new(1, 2),
		tint = Color3.fromRGB(255, 0, 128),
		offset = UDim2.new(0.5, -10, 1, 20),
	},
	range = { -5, 5 },
}
local profile2 = bloodmoon.fromBuffer(bloodmoon.toBuffer(profile, 0x71A23530B963, sizeProfile, writeProfile), 0x71A23530B963, readProfile)
assert(profile2.name == "Ada" and profile2.muted and profile2.seen == false and profile2.title == nil)
assert(profile2.pet and profile2.pet.kind == "fox" and profile2.pet.age == nil and profile2.pet.hungry)
assert(profile2.home.tint == profile.home.tint and profile2.home.offset == profile.home.offset and profile2.range[1] == -5)
local bag = {
	counts = {
		apple = 3,
		pear = 0,
	},
	best = {
		apple = "epic",
	},
	seen = {
		[1] = true,
		[2.5] = true,
	},
	picture = buffer.fromstring("abc"),
}
local bag2 = bloodmoon.fromBuffer(bloodmoon.toBuffer(bag, 0x605695C26B56, sizeBag, writeBag), 0x605695C26B56, readBag)
local _condition = bag2.counts.apple == 3 and bag2.counts.pear == 0
if _condition then
	-- ▼ ReadonlyMap.size ▼
	local _size = 0
	for _ in bag2.counts do
		_size += 1
	end
	-- ▲ ReadonlyMap.size ▲
	_condition = _size == 2
end
assert(_condition)
assert(bag2.best.apple == "epic" and bag2.seen[2.5] ~= nil and not (bag2.seen[3] ~= nil) and buffer.tostring(bag2.picture) == "abc")
local part = {
	cframe = CFrame.new(1, 2, 3),
	material = Enum.Material.Wood,
	tag = "root",
	parts = { {
		cframe = CFrame.Angles(0, 1, 0),
		material = Enum.Material.Plastic,
		tag = 7,
		parts = {},
	} },
}
local part2 = bloodmoon.fromBuffer(bloodmoon.toBuffer(part, 0xF44571812595, sizePart, writePart), 0xF44571812595, readPart)
assert(part2.cframe == part.cframe and part2.material == Enum.Material.Wood and part2.tag == "root")
assert(#part2.parts == 1 and part2.parts[1].tag == 7 and #part2.parts[1].parts == 0)
-- What does not fit is an error that names the field.
local fits, why = pcall(function()
	return bloodmoon.toBuffer({
		coins = 70000,
		level = 1,
		items = {},
	}, 0x1CAB752EEF03, sizeSave, writeSave)
end)
assert(not fits and (string.find(tostring(why), "coins: 70000 does not fit in u16", 1, true)) ~= nil)
-- Roblox may add an item that has no room in two bytes. It must not come back as another one.
local late = function(Value)
	return setmetatable({
		Value = Value,
	}, {
		__tostring = function()
			return "Enum.Material.Late"
		end,
	})
end
assert(buffer.len(bloodmoon.toBuffer({ {
	material = Enum.Material.Wood,
}, {
	material = late(65535),
} }, 0xBC43D89C6590, sizeFloors, writeFloors)) == 7 + 1 + 2 * 2)
local packs, because = pcall(function()
	return bloodmoon.toBuffer({ {
		material = Enum.Material.Wood,
	}, {
		material = late(65536),
	} }, 0xBC43D89C6590, sizeFloors, writeFloors)
end)
assert(not packs and (string.find(tostring(because), "[1].material: Enum.Material.Late needs a newer version of Bloodmoon, as its number is above 65535", 1, true)) ~= nil)
return nil
