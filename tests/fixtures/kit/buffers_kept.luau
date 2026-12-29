-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local bloodmoon = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "bloodmoon")
local sizeDir, sizeEntry, writeDir, writeEntry, sizeInner, sizeOuter, writeInner, writeOuter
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
local function writeNumbers(out, at, numbers, level)
	local numbers1, numbers2, numbers3, numbers4, numbers5, numbers6, numbers7, numbers8, numbers9 = numbers[1], numbers[2], numbers[3], numbers[4], numbers[5], numbers[6], numbers[7], numbers[8], numbers[9]
	if numbers1 % 1 ~= 0 or numbers1 < 0 or numbers1 > 255 then
		error(`[0]: {numbers1} does not fit in u8`, level)
	end
	if numbers2 % 1 ~= 0 or numbers2 < 0 or numbers2 > 65535 then
		error(`[1]: {numbers2} does not fit in u16`, level)
	end
	if numbers3 % 1 ~= 0 or numbers3 < 0 or numbers3 > 4294967295 then
		error(`[2]: {numbers3} does not fit in u32`, level)
	end
	if numbers4 % 1 ~= 0 or numbers4 < -128 or numbers4 > 127 then
		error(`[3]: {numbers4} does not fit in i8`, level)
	end
	if numbers5 % 1 ~= 0 or numbers5 < -32768 or numbers5 > 32767 then
		error(`[4]: {numbers5} does not fit in i16`, level)
	end
	if numbers6 % 1 ~= 0 or numbers6 < -2147483648 or numbers6 > 2147483647 then
		error(`[5]: {numbers6} does not fit in i32`, level)
	end
	if not (math.abs(numbers7) <= 3.4028234663852886e+38) then
		error(`[6]: {numbers7} does not fit in f32`, level)
	end
	if numbers8 - numbers8 ~= 0 then
		error(`[7]: {numbers8} is not a finite number`, level)
	end
	buffer.writeu8(out, at, numbers1)
	buffer.writeu16(out, at + 1, numbers2)
	buffer.writeu32(out, at + 3, numbers3)
	buffer.writei8(out, at + 7, numbers4)
	buffer.writei16(out, at + 8, numbers5)
	buffer.writei32(out, at + 10, numbers6)
	buffer.writef32(out, at + 14, numbers7)
	buffer.writef64(out, at + 18, numbers8)
	buffer.writef64(out, at + 26, numbers9)
	return at + 34
end
local function sizePlain(plain)
	local plain1, plain3 = plain[1], plain[3]
	return 89 + (if #plain1 < 255 then 1 else 5) + #plain1 + (if buffer.len(plain3) < 255 then 1 else 5) + buffer.len(plain3)
end
local function writePlain(out, at, plain, level)
	local plain1, plain2, plain3, plain4, plain5, plain6, plain7, plain8, plain9, plain10, plain11, plain12 = plain[1], plain[2], plain[3], plain[4], plain[5], plain[6], plain[7], plain[8], plain[9], plain[10], plain[11], plain[12]
	if plain4 ~= "only" then
		error(`[3]: {plain4} is not of the type`, level)
	end
	if plain5 ~= 5 then
		error(`[4]: {plain5} is not of the type`, level)
	end
	if plain2 == nil then
		error(`[1]: {plain2} is not a boolean`, level)
	end
	local plain6X, plain6Y, plain6Z = plain6.X, plain6.Y, plain6.Z
	if (plain6X + plain6Y + plain6Z) * 0 ~= 0 then
		error(`[5]: {plain6} is not finite`, level)
	end
	local plain7X, plain7Y = plain7.X, plain7.Y
	if (plain7X + plain7Y) * 0 ~= 0 then
		error(`[6]: {plain7} is not finite`, level)
	end
	local plain8R, plain8G, plain8B = plain8.R, plain8.G, plain8.B
	if (plain8R + plain8G + plain8B) * 0 ~= 0 then
		error(`[7]: {plain8} is not finite`, level)
	end
	local plain9Scale, plain9Offset = plain9.Scale, plain9.Offset
	if plain9Scale * 0 ~= 0 then
		error(`[8]: {plain9} is not finite`, level)
	end
	local plain10XScale, plain10XOffset, plain10YScale, plain10YOffset = plain10.X.Scale, plain10.X.Offset, plain10.Y.Scale, plain10.Y.Offset
	if (plain10XScale + plain10YScale) * 0 ~= 0 then
		error(`[9]: {plain10} is not finite`, level)
	end
	local plain11Min, plain11Max = plain11.Min, plain11.Max
	if (plain11Min + plain11Max) * 0 ~= 0 then
		error(`[10]: {plain11} is not finite`, level)
	end
	buffer.writeu8(out, at, if plain2 then 1 else 0)
	buffer.writef32(out, at + 1, plain6X)
	buffer.writef32(out, at + 5, plain6Y)
	buffer.writef32(out, at + 9, plain6Z)
	buffer.writef32(out, at + 13, plain7X)
	buffer.writef32(out, at + 17, plain7Y)
	buffer.writef32(out, at + 21, plain8R)
	buffer.writef32(out, at + 25, plain8G)
	buffer.writef32(out, at + 29, plain8B)
	buffer.writef32(out, at + 33, plain9Scale)
	buffer.writei32(out, at + 37, plain9Offset)
	buffer.writef32(out, at + 41, plain10XScale)
	buffer.writei32(out, at + 45, plain10XOffset)
	buffer.writef32(out, at + 49, plain10YScale)
	buffer.writei32(out, at + 53, plain10YOffset)
	buffer.writef32(out, at + 57, plain11Min)
	buffer.writef32(out, at + 61, plain11Max)
	if not bloodmoon.writeCFrame(out, at + 65, plain12) then
		error(`[11]: {plain12} is not finite`, level)
	end
	at = bloodmoon.writeString(out, at + 89, plain1)
	at = bloodmoon.writeBuffer(out, at, plain3)
	return at
end
local function sizeBits(bits)
	local a, d = bits.a, bits.d
	return 3 + (if a == nil then 0 else 1) + (if d == nil then 0 else (if #d < 255 then 1 else 5) + #d)
end
local function writeBits(out, at, bits, level)
	local a, b, c, d, e = bits.a, bits.b, bits.c, bits.d, bits.e
	local f = e.f
	if b == nil then
		error(`b: {b} is not a boolean`, level)
	end
	if f % 1 ~= 0 or f < 0 or f > 65535 then
		error(`e.f: {f} does not fit in u16`, level)
	end
	buffer.writeu8(out, at, (if a == nil then 0 else 1) + (if b then 2 else 0) + (if c == nil then 0 else 4) + (if c then 8 else 0) + (if d == nil then 0 else 16))
	buffer.writeu16(out, at + 1, f)
	at += 3
	if a ~= nil then
		if a % 1 ~= 0 or a < 0 or a > 255 then
			error(`a: {a} does not fit in u8`, level)
		end
		buffer.writeu8(out, at, a)
		at += 1
	end
	if d ~= nil then
		at = bloodmoon.writeString(out, at, d)
	end
	return at
end
local function sizeValue(value)
	return (if #value < 255 then 1 else 5) + #value
end
local rarityValues = { "common", "epic", "rare", 3, true }
local rarityNumbers = {
	common = 1,
	epic = 2,
	rare = 3,
	[3] = 4,
	[true] = 5,
}
local function writeValue(out, at, value, level)
	at = bloodmoon.writeCount(out, at, #value)
	for i = 1, #value do
		local rarity = value[i]
		local rarityNumber = rarityNumbers[rarity]
		if rarityNumber == nil then
			error(`[{i - 1}]: {rarity} is not of the type`, level)
		end
		buffer.writeu8(out, at, rarityNumber)
		at += 1
	end
	return at
end
local function sizeShape(shape)
	local size = 1
	local kind = shape.kind
	if kind == "box" then
		local label = shape.label
		size += 5 + (if label == nil then 0 else (if #label < 255 then 1 else 5) + #label)
	elseif kind == "circle" then
		size += 8
	elseif kind == "none" or kind == "off" then
		size += 1
	end
	return size
end
local function writeShape(out, at, shape, level)
	local kind = shape.kind
	if kind == "box" then
		buffer.writeu8(out, at, 1)
		local label, w = shape.label, shape.w
		if not (math.abs(w) <= 3.4028234663852886e+38) then
			error(`w: {w} does not fit in f32`, level)
		end
		buffer.writeu8(out, at + 1, if label == nil then 0 else 1)
		buffer.writef32(out, at + 2, w)
		at += 6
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
	elseif kind == "none" or kind == "off" then
		buffer.writeu8(out, at, 3)
		local shapeKind = shape.kind
		local shapeKindNumber = if shapeKind == "none" then 1 elseif shapeKind == "off" then 2 else nil
		if shapeKindNumber == nil then
			error(`kind: {shapeKind} is not of the type`, level)
		end
		buffer.writeu8(out, at + 1, shapeKindNumber)
		at += 2
	else
		error(`kind: {kind} is not of the type`, level)
	end
	return at
end
local function sizeMixed(mixed)
	local size = 0
	for i = 1, #mixed do
		local entry = mixed[i]
		if typeof(entry) == "Vector3" then
			size += 12
		elseif type(entry) == "boolean" then
			size += 1
		elseif type(entry) == "number" then
			size += 8
		elseif type(entry) == "string" then
			size += (if #entry < 255 then 1 else 5) + #entry
		elseif type(entry) == "table" then
			size += 1
		end
		size += 1
	end
	return size + (if #mixed < 255 then 1 else 5)
end
local function writeMixed(out, at, mixed, level)
	at = bloodmoon.writeCount(out, at, #mixed)
	for i = 1, #mixed do
		local entry = mixed[i]
		if typeof(entry) == "Vector3" then
			buffer.writeu8(out, at, 1)
			local entryX, entryY, entryZ = entry.X, entry.Y, entry.Z
			if (entryX + entryY + entryZ) * 0 ~= 0 then
				error(`[{i - 1}]: {entry} is not finite`, level)
			end
			buffer.writef32(out, at + 1, entryX)
			buffer.writef32(out, at + 5, entryY)
			buffer.writef32(out, at + 9, entryZ)
			at += 13
		elseif type(entry) == "boolean" then
			buffer.writeu8(out, at, 2)
			if entry == nil then
				error(`[{i - 1}]: {entry} is not a boolean`, level)
			end
			buffer.writeu8(out, at + 1, if entry then 1 else 0)
			at += 2
		elseif type(entry) == "number" then
			buffer.writeu8(out, at, 3)
			if entry - entry ~= 0 then
				error(`[{i - 1}]: {entry} is not a finite number`, level)
			end
			buffer.writef64(out, at + 1, entry)
			at += 9
		elseif type(entry) == "string" then
			buffer.writeu8(out, at, 4)
			at = bloodmoon.writeString(out, at + 1, entry)
		elseif type(entry) == "table" then
			buffer.writeu8(out, at, 5)
			local a = entry.a
			if a % 1 ~= 0 or a < 0 or a > 255 then
				error(`[{i - 1}].a: {a} does not fit in u8`, level)
			end
			buffer.writeu8(out, at + 1, a)
			at += 2
		else
			error(`[{i - 1}]: {entry} is not of the type`, level)
		end
	end
	return at
end
local function sizeValue2(value)
	local size = 0
	local count = 0
	for key in value do
		count += 1
		size += (if #key < 255 then 1 else 5) + #key
	end
	return size + (if count < 255 then 1 else 5) + count * 2
end
local function writeValue2(out, at, value, level)
	local count = 0
	for _ in value do
		count += 1
	end
	at = bloodmoon.writeCount(out, at, count)
	for key, valueValue in value do
		at = bloodmoon.writeString(out, at, key)
		if valueValue % 1 ~= 0 or valueValue < 0 or valueValue > 65535 then
			error(`[{key}]: {valueValue} does not fit in u16`, level)
		end
		buffer.writeu16(out, at, valueValue)
		at += 2
	end
	return at
end
local function sizeValue3(value)
	local count = 0
	for _ in value do
		count += 1
	end
	return (if count < 255 then 1 else 5) + count
end
local function writeValue3(out, at, value, level)
	local count = 0
	for _ in value do
		count += 1
	end
	at = bloodmoon.writeCount(out, at, count)
	for entry in value do
		if entry % 1 ~= 0 or entry < 0 or entry > 255 then
			error(`[{entry}]: {entry} does not fit in u8`, level)
		end
		buffer.writeu8(out, at, entry)
		at += 1
	end
	return at
end
local function writeValue4(out, at, value, level)
	local valueNumber = value.Value
	if valueNumber > 65535 then
		error(`{value} needs a newer version of Bloodmoon, as its number is above 65535`, level)
	end
	buffer.writeu16(out, at, valueNumber)
	return at + 2
end
local function sizeValue4(value)
	return (if #value < 255 then 1 else 5) + #value
end
local function writeValue5(out, at, value, level)
	at = bloodmoon.writeString(out, at, value)
	return at
end
local function sizeFolder(folder, level, depth)
	if depth > 1000 then
		error("Folder: more than 1000 inside each other", level)
	end
	local size = 0
	local files, name = folder.files, folder.name
	for i = 1, #files do
		local folder2 = files[i]
		size += sizeFolder(folder2, level + 1, depth + 1)
	end
	return size + (if #files < 255 then 1 else 5) + (if #name < 255 then 1 else 5) + #name
end
local function writeFolder(out, at, folder, level, depth)
	if depth > 1000 then
		error("Folder: more than 1000 inside each other", level)
	end
	local files, name = folder.files, folder.name
	at = bloodmoon.writeCount(out, at, #files)
	for i = 1, #files do
		local folder2 = files[i]
		at = writeFolder(out, at, folder2, level + 1, depth + 1)
	end
	at = bloodmoon.writeString(out, at, name)
	return at
end
local function writeValue6(out, at, value, level)
	if not bloodmoon.writeCFrame(out, at, value) then
		error(`{value} is not finite`, level)
	end
	return at + 24
end
local function sizeValue5(value)
	return (if #value < 255 then 1 else 5) + #value
end
local function writeValue7(out, at, value, level)
	at = bloodmoon.writeCount(out, at, #value)
	for i = 1, #value do
		local entry = value[i]
		if entry ~= "sword" then
			error(`[{i - 1}]: {entry} is not of the type`, level)
		end
		buffer.writeu8(out, at, 0)
		at += 1
	end
	return at
end
local function sizeValue6(value)
	local count = 0
	for _ in value do
		count += 1
	end
	return (if count < 255 then 1 else 5) + count
end
local function writeValue8(out, at, value, level)
	local count = 0
	for _ in value do
		count += 1
	end
	at = bloodmoon.writeCount(out, at, count)
	for key, valueValue in value do
		if key ~= "only" then
			error(`[{key}]: {key} is not of the type`, level)
		end
		buffer.writeu8(out, at, 0)
		at += 1
		if valueValue ~= true then
			error(`[{key}]: {valueValue} is not of the type`, level)
		end
	end
	return at
end
local function sizeValue7(value)
	return (if #value < 255 then 1 else 5) + #value
end
local function writeValue9(out, at, value, level)
	at = bloodmoon.writeCount(out, at, #value)
	for i = 1, #value do
		local entry = value[i]
		if entry == nil then
			error(`[{i - 1}]: {entry} is not a boolean`, level)
		end
		buffer.writeu8(out, at, if entry then 1 else 0)
		at += 1
	end
	return at
end
local function sizeValue8(value)
	local size = 0
	for i = 1, #value do
		local entry = value[i]
		local entry1, entry2 = entry[1], entry[2]
		size += 1 + (if #entry1 < 255 then 1 else 5) + #entry1 + (if entry2 == nil then 0 else 1)
	end
	return size + (if #value < 255 then 1 else 5)
end
local function writeValue10(out, at, value, level)
	at = bloodmoon.writeCount(out, at, #value)
	for i = 1, #value do
		local entry = value[i]
		local entry1, entry2, entry3 = entry[1], entry[2], entry[3]
		buffer.writeu8(out, at, (if entry2 == nil then 0 else 1) + (if entry3 == nil then 0 else 2) + (if entry3 then 4 else 0))
		at = bloodmoon.writeString(out, at + 1, entry1)
		if entry2 ~= nil then
			if entry2 % 1 ~= 0 or entry2 < 0 or entry2 > 255 then
				error(`[{i - 1}][1]: {entry2} does not fit in u8`, level)
			end
			buffer.writeu8(out, at, entry2)
			at += 1
		end
	end
	return at
end
local function writeValue11(out, at, value, level)
	local value1, value2, value3, value4, value5, value6, value7, value8, value9 = value[1], value[2], value[3], value[4], value[5], value[6], value[7], value[8], value[9]
	if value1 == nil then
		error(`[0]: {value1} is not a boolean`, level)
	end
	if value2 == nil then
		error(`[1]: {value2} is not a boolean`, level)
	end
	if value3 == nil then
		error(`[2]: {value3} is not a boolean`, level)
	end
	if value4 == nil then
		error(`[3]: {value4} is not a boolean`, level)
	end
	if value5 == nil then
		error(`[4]: {value5} is not a boolean`, level)
	end
	if value6 == nil then
		error(`[5]: {value6} is not a boolean`, level)
	end
	if value7 == nil then
		error(`[6]: {value7} is not a boolean`, level)
	end
	if value8 == nil then
		error(`[7]: {value8} is not a boolean`, level)
	end
	if value9 == nil then
		error(`[8]: {value9} is not a boolean`, level)
	end
	buffer.writeu8(out, at, (if value1 then 1 else 0) + (if value2 then 2 else 0) + (if value3 then 4 else 0) + (if value4 then 8 else 0) + (if value5 then 16 else 0) + (if value6 then 32 else 0) + (if value7 then 64 else 0) + (if value8 then 128 else 0))
	buffer.writeu8(out, at + 1, if value9 then 1 else 0)
	return at + 2
end
local function sizeValue9(value)
	local size = 0
	local count = 0
	for key, valueValue in value do
		count += 1
		size += (if #key < 255 then 1 else 5) + #key
		local b = valueValue.b
		size += 2 + (if b == nil then 0 else (if #b < 255 then 1 else 5) + #b)
	end
	return size + (if count < 255 then 1 else 5)
end
local function writeValue12(out, at, value, level)
	local count = 0
	for _ in value do
		count += 1
	end
	at = bloodmoon.writeCount(out, at, count)
	for key, valueValue in value do
		at = bloodmoon.writeString(out, at, key)
		local a, b = valueValue.a, valueValue.b
		if a % 1 ~= 0 or a < 0 or a > 255 then
			error(`[{key}].a: {a} does not fit in u8`, level)
		end
		buffer.writeu8(out, at, if b == nil then 0 else 1)
		buffer.writeu8(out, at + 1, a)
		at += 2
		if b ~= nil then
			at = bloodmoon.writeString(out, at, b)
		end
	end
	return at
end
local function sizeValue10(value)
	local size = 0
	local count = 0
	for entry in value do
		count += 1
		if type(entry) == "number" then
			size += 8
		elseif type(entry) == "string" then
			size += (if #entry < 255 then 1 else 5) + #entry
		end
		size += 1
	end
	return size + (if count < 255 then 1 else 5)
end
local function writeValue13(out, at, value, level)
	local count = 0
	for _ in value do
		count += 1
	end
	at = bloodmoon.writeCount(out, at, count)
	for entry in value do
		if type(entry) == "number" then
			buffer.writeu8(out, at, 1)
			if entry - entry ~= 0 then
				error(`[{entry}]: {entry} is not a finite number`, level)
			end
			buffer.writef64(out, at + 1, entry)
			at += 9
		elseif type(entry) == "string" then
			buffer.writeu8(out, at, 2)
			at = bloodmoon.writeString(out, at + 1, entry)
		else
			error(`[{entry}]: {entry} is not of the type`, level)
		end
	end
	return at
end
local function sizeValue11(value)
	local size = 0
	for i = 1, #value do
		local odd = value[i]
		local oddValue = odd["odd key"]
		if oddValue == "a;b" then
			size += 1
		elseif oddValue == "it's" then
			local y = odd.y
			size += (if #y < 255 then 1 else 5) + #y
		end
		size += 1
	end
	return size + (if #value < 255 then 1 else 5)
end
local function writeValue14(out, at, value, level)
	at = bloodmoon.writeCount(out, at, #value)
	for i = 1, #value do
		local odd = value[i]
		local oddValue = odd["odd key"]
		if oddValue == "a;b" then
			buffer.writeu8(out, at, 1)
			local x = odd.x
			if x % 1 ~= 0 or x < 0 or x > 255 then
				error(`[{i - 1}].x: {x} does not fit in u8`, level)
			end
			buffer.writeu8(out, at + 1, x)
			at += 2
		elseif oddValue == "it's" then
			buffer.writeu8(out, at, 2)
			local y = odd.y
			at = bloodmoon.writeString(out, at + 1, y)
		else
			error(`[{i - 1}].['odd key']: {oddValue} is not of the type`, level)
		end
	end
	return at
end
local function sizeValue12(value)
	return (if #value < 255 then 1 else 5) + #value
end
local signsValues = { "a|b", "back\\slash", "c;d", "it's", "}", "é" }
local signsNumbers = {
	["a|b"] = 1,
	["back\\slash"] = 2,
	["c;d"] = 3,
	["it's"] = 4,
	["}"] = 5,
	["é"] = 6,
}
local function writeValue15(out, at, value, level)
	at = bloodmoon.writeCount(out, at, #value)
	for i = 1, #value do
		local signs = value[i]
		local signsNumber = signsNumbers[signs]
		if signsNumber == nil then
			error(`[{i - 1}]: {signs} is not of the type`, level)
		end
		buffer.writeu8(out, at, signsNumber)
		at += 1
	end
	return at
end
local function sizeValue13(value)
	return (if #value < 255 then 1 else 5) + #value
end
local stepsValues = { -1, -2.25, 0.5, 10, 1e+21 }
local stepsNumbers = {
	[-1] = 1,
	[-2.25] = 2,
	[0.5] = 3,
	[10] = 4,
	[1e+21] = 5,
}
local function writeValue16(out, at, value, level)
	at = bloodmoon.writeCount(out, at, #value)
	for i = 1, #value do
		local steps = value[i]
		local stepsNumber = stepsNumbers[steps]
		if stepsNumber == nil then
			error(`[{i - 1}]: {steps} is not of the type`, level)
		end
		buffer.writeu8(out, at, stepsNumber)
		at += 1
	end
	return at
end
local function sizeNames(names)
	local value, namesValue = names["1a"], names["odd;key"]
	return 3 + (if #value < 255 then 1 else 5) + #value + (if namesValue == nil then 0 else 1)
end
local function writeNames(out, at, names, level)
	local value, namesValue, value2, value3 = names["1a"], names["end"], names["odd;key"], names["}"]
	if namesValue % 1 ~= 0 or namesValue < 0 or namesValue > 255 then
		error(`['end']: {namesValue} does not fit in u8`, level)
	end
	if value3 % 1 ~= 0 or value3 < 0 or value3 > 255 then
		error(`['\}']: {value3} does not fit in u8`, level)
	end
	buffer.writeu8(out, at, if value2 == nil then 0 else 1)
	buffer.writeu8(out, at + 1, namesValue)
	buffer.writeu8(out, at + 2, value3)
	at = bloodmoon.writeString(out, at + 3, value)
	if value2 ~= nil then
		if value2 % 1 ~= 0 or value2 < 0 or value2 > 255 then
			error(`['odd;key']: {value2} does not fit in u8`, level)
		end
		buffer.writeu8(out, at, value2)
		at += 1
	end
	return at
end
local function writeValue17(out, at, value, level)
	local valueValue, two = value[1], value.two
	if valueValue % 1 ~= 0 or valueValue < 0 or valueValue > 255 then
		error(`[1]: {valueValue} does not fit in u8`, level)
	end
	if two % 1 ~= 0 or two < 0 or two > 255 then
		error(`two: {two} does not fit in u8`, level)
	end
	buffer.writeu8(out, at, valueValue)
	buffer.writeu8(out, at + 1, two)
	return at + 2
end
local function writeValue18(out, at, value, level)
	buffer.writeu32(out, at, value.Value)
	return at + 4
end
function sizeEntry(entry, level, depth)
	if depth > 1000 then
		error("Entry: more than 1000 inside each other", level)
	end
	local within = entry.within
	return 2 + (if within == nil then 0 else sizeDir(within, level + 1, depth + 1))
end
function sizeDir(dir, level, depth)
	if depth > 1000 then
		error("Dir: more than 1000 inside each other", level)
	end
	local size = 0
	local files, name = dir.files, dir.name
	for i = 1, #files do
		local entry = files[i]
		size += sizeEntry(entry, level + 1, depth + 1)
	end
	return size + (if #files < 255 then 1 else 5) + (if #name < 255 then 1 else 5) + #name
end
function writeEntry(out, at, entry, level, depth)
	if depth > 1000 then
		error("Entry: more than 1000 inside each other", level)
	end
	local entrySize, within = entry.size, entry.within
	if entrySize % 1 ~= 0 or entrySize < 0 or entrySize > 255 then
		error(`Entry.size: {entrySize} does not fit in u8`, level)
	end
	buffer.writeu8(out, at, if within == nil then 0 else 1)
	buffer.writeu8(out, at + 1, entrySize)
	at += 2
	if within ~= nil then
		at = writeDir(out, at, within, level + 1, depth + 1)
	end
	return at
end
function writeDir(out, at, dir, level, depth)
	if depth > 1000 then
		error("Dir: more than 1000 inside each other", level)
	end
	local files, name = dir.files, dir.name
	at = bloodmoon.writeCount(out, at, #files)
	for i = 1, #files do
		local entry = files[i]
		at = writeEntry(out, at, entry, level + 1, depth + 1)
	end
	at = bloodmoon.writeString(out, at, name)
	return at
end
local function sizeChain(chain, level, depth)
	if depth > 1000 then
		error("Chain: more than 1000 inside each other", level)
	end
	local chain2 = chain[2]
	return 2 + (if chain2 == nil then 0 else sizeChain(chain2, level + 1, depth + 1))
end
local function writeChain(out, at, chain, level, depth)
	if depth > 1000 then
		error("Chain: more than 1000 inside each other", level)
	end
	local chain1, chain2 = chain[1], chain[2]
	if chain1 % 1 ~= 0 or chain1 < 0 or chain1 > 255 then
		error(`Chain[0]: {chain1} does not fit in u8`, level)
	end
	buffer.writeu8(out, at, if chain2 == nil then 0 else 1)
	buffer.writeu8(out, at + 1, chain1)
	at += 2
	if chain2 ~= nil then
		at = writeChain(out, at, chain2, level + 1, depth + 1)
	end
	return at
end
local function sizeTree(tree, level, depth)
	if depth > 1000 then
		error("Tree: more than 1000 inside each other", level)
	end
	local size = 1
	local kind = tree.kind
	if kind == "leaf" then
		size += 4
	elseif kind == "node" then
		local left, right = tree.left, tree.right
		size += 1 + sizeTree(left, level + 1, depth + 1) + (if right == nil then 0 else sizeTree(right, level + 1, depth + 1))
	end
	return size
end
local function writeTree(out, at, tree, level, depth)
	if depth > 1000 then
		error("Tree: more than 1000 inside each other", level)
	end
	local kind = tree.kind
	if kind == "leaf" then
		buffer.writeu8(out, at, 1)
		local value = tree.value
		if not (math.abs(value) <= 3.4028234663852886e+38) then
			error(`Tree.value: {value} does not fit in f32`, level)
		end
		buffer.writef32(out, at + 1, value)
		at += 5
	elseif kind == "node" then
		buffer.writeu8(out, at, 2)
		local left, right = tree.left, tree.right
		buffer.writeu8(out, at + 1, if right == nil then 0 else 1)
		at = writeTree(out, at + 2, left, level + 1, depth + 1)
		if right ~= nil then
			at = writeTree(out, at, right, level + 1, depth + 1)
		end
	else
		error(`Tree.kind: {kind} is not of the type`, level)
	end
	return at
end
function sizeInner(inner, level, depth)
	if depth > 1000 then
		error("Inner: more than 1000 inside each other", level)
	end
	local n, next = inner.n, inner.next
	return 1 + (if #n < 255 then 1 else 5) + #n + (if next == nil then 0 else sizeInner(next, level + 1, depth + 1))
end
function sizeOuter(outer, level, depth)
	if depth > 1000 then
		error("Outer: more than 1000 inside each other", level)
	end
	local n, next = outer.n, outer.next
	return 2 + #n + (if next == nil then 0 else sizeInner(next, level + 1, depth + 1))
end
local function sizeValue14(value, level)
	local a = value.a
	return 1 + sizeOuter(a, level + 1, 1)
end
function writeInner(out, at, inner, level, depth)
	if depth > 1000 then
		error("Inner: more than 1000 inside each other", level)
	end
	local n, next = inner.n, inner.next
	buffer.writeu8(out, at, if next == nil then 0 else 1)
	at = bloodmoon.writeString(out, at + 1, n)
	if next ~= nil then
		at = writeInner(out, at, next, level + 1, depth + 1)
	end
	return at
end
function writeOuter(out, at, outer, level, depth)
	if depth > 1000 then
		error("Outer: more than 1000 inside each other", level)
	end
	local n, next = outer.n, outer.next
	buffer.writeu8(out, at, if next == nil then 0 else 1)
	if #n > 5 then
		error(`Outer.n: {#n} bytes are more than 5`, level)
	end
	at = bloodmoon.writeString(out, at + 1, n)
	if next ~= nil then
		at = writeInner(out, at, next, level + 1, depth + 1)
	end
	return at
end
local function writeValue19(out, at, value, level)
	local a, z = value.a, value.z
	if z % 1 ~= 0 or z < 0 or z > 255 then
		error(`z: {z} does not fit in u8`, level)
	end
	buffer.writeu8(out, at, z)
	at = writeOuter(out, at + 1, a, level + 1, 1)
	return at
end
local function sizeValue15(value, level)
	local a = value.a
	return 1 + sizeInner(a, level + 1, 1)
end
local function writeValue20(out, at, value, level)
	local a, z = value.a, value.z
	if z % 1 ~= 0 or z < 0 or z > 255 then
		error(`z: {z} does not fit in u8`, level)
	end
	buffer.writeu8(out, at, z)
	at = writeInner(out, at + 1, a, level + 1, 1)
	return at
end
local function sizeValue16(value)
	return (if #value < 255 then 1 else 5) + #value
end
local function writeValue21(out, at, value, level)
	at = bloodmoon.writeCount(out, at, #value)
	for i = 1, #value do
		local entry = value[i]
		if entry % 1 ~= 0 or entry < 0 or entry > 255 then
			error(`[{i - 1}]: {entry} does not fit in u8`, level)
		end
		buffer.writeu8(out, at, entry)
		at += 1
	end
	return at
end
local function writeValue22(out, at, value, level)
	local c = value.c
	if c == nil then
		error(`c: {c} is not a boolean`, level)
	end
	buffer.writeu8(out, at, if c then 1 else 0)
	return at + 1
end
local function sizeValue17(value)
	local size = 0
	for i = 1, #value do
		local grouped = value[i]
		local kind = grouped.kind
		if kind == "a" or kind == "b" then
			size += 2
		elseif kind == "box" then
			size += 1
		end
		size += 1
	end
	return size + (if #value < 255 then 1 else 5)
end
local function writeValue23(out, at, value, level)
	at = bloodmoon.writeCount(out, at, #value)
	for i = 1, #value do
		local grouped = value[i]
		local kind = grouped.kind
		if kind == "a" or kind == "b" then
			buffer.writeu8(out, at, 1)
			local groupedKind, n = grouped.kind, grouped.n
			local groupedKindNumber = if groupedKind == "a" then 1 elseif groupedKind == "b" then 2 else nil
			if groupedKindNumber == nil then
				error(`[{i - 1}].kind: {groupedKind} is not of the type`, level)
			end
			if n % 1 ~= 0 or n < 0 or n > 255 then
				error(`[{i - 1}].n: {n} does not fit in u8`, level)
			end
			buffer.writeu8(out, at + 1, groupedKindNumber)
			buffer.writeu8(out, at + 2, n)
			at += 3
		elseif kind == "box" then
			buffer.writeu8(out, at, 2)
			local n = grouped.n
			if n % 1 ~= 0 or n < 0 or n > 255 then
				error(`[{i - 1}].n: {n} does not fit in u8`, level)
			end
			buffer.writeu8(out, at + 1, n)
			at += 2
		else
			error(`[{i - 1}].kind: {kind} is not of the type`, level)
		end
	end
	return at
end
local function sizeValue18(value)
	local size = 0
	for i = 1, #value do
		local twice = value[i]
		size += 1
	end
	return size + (if #value < 255 then 1 else 5)
end
local function writeValue24(out, at, value, level)
	at = bloodmoon.writeCount(out, at, #value)
	for i = 1, #value do
		local twice = value[i]
		local a = twice.a
		if a == "x" then
			buffer.writeu8(out, at, 1)
			local z = twice.z
			if z ~= "2" then
				error(`[{i - 1}].z: {z} is not of the type`, level)
			end
			at += 1
		elseif a == "y" then
			buffer.writeu8(out, at, 2)
			local z = twice.z
			if z ~= "1" then
				error(`[{i - 1}].z: {z} is not of the type`, level)
			end
			at += 1
		else
			error(`[{i - 1}].a: {a} is not of the type`, level)
		end
	end
	return at
end
-- The bytes that these values have may never change once `toBuffer` is released: games keep them. When this fails, the
-- change is wrong, not the file. Something new gets a new line.
-- Each value is also read back from the text of its type alone: `packages/library/modules/buffer_text.help.luau` says why.
-- Of `packages/library/modules/buffer_text.help.luau`: reads `data` from the text of its type, and compares it with `value`.
local function hex(data)
	return (string.gsub(buffer.tostring(data), ".", function(c)
		return string.format("%02x", (string.byte(c)))
	end))
end
local function kept(value, data, text, wanted)
	assert(hex(data) == wanted, hex(data))
	readsFromText(data, text, value)
end
-- For a turn of `CFrame.Angles`, whose last bits differ between machines. What is read are the kept bytes themselves.
local function keptTurn(value, data, text, wanted)
	local old = buffer.create(#wanted / 2)
	for i = 0, buffer.len(old) - 1 do
		buffer.writeu8(old, i, tonumber(string.sub(wanted, 2 * i + 1, 2 * i + 2), 16))
	end
	-- Seven bytes in front, and six numbers.
	assert(buffer.len(data) == buffer.len(old) and string.sub(hex(data), 1, 14) == string.sub(wanted, 1, 14), hex(data))
	for i = 7, 27, 4 do
		assert(math.abs(buffer.readf32(data, i) - buffer.readf32(old, i)) < 1e-5, hex(data))
	end
	readsFromText(old, text, value)
	readsFromText(data, text, value)
end
local value1 = {
	coins = 500,
	level = 3,
	items = { "sword", "bow" },
}
kept(value1, bloodmoon.toBuffer(value1, 0x1CAB752EEF03, sizeSave, writeSave), "{coins:u16;items:[string];level:u8}", "0103ef2e75ab1c" .. "f401" .. "03" .. "02" .. "0573776f7264" .. "03626f77")
local value2 = { 1, 2, 3, -1, -2, -3, 0.5, 0.1, math.huge }
kept(value2, bloodmoon.toBuffer(value2, 0x833D90F779D0, 34, writeNumbers), "(u8;u16;u32;i8;i16;i32;f32;f64;f64)", "01d079f7903d83" .. "01" .. "0200" .. "03000000" .. "ff" .. "feff" .. "fdffffff" .. "0000003f" .. "9a9999999999b93f" .. "000000000000f07f")
local place = CFrame.new(1, 2, 3)
local value3 = { "a", true, buffer.fromstring("b"), "only", 5, Vector3.new(1, 2, 3), Vector2.new(4, 5), Color3.new(0, 0.5, 1), UDim.new(1, -2), UDim2.new(1, 2, 3, 4), NumberRange.new(1, 2), place }
kept(value3, bloodmoon.toBuffer(value3, 0xBA79FB7858E7, sizePlain, writePlain), "(string;boolean;buffer;'only';5;Vector3;Vector2;Color3;UDim;UDim2;NumberRange;CFrame)", "01e75878fb79ba" .. "01" .. "0000803f0000004000004040" .. "000080400000a040" .. "000000000000003f0000803f" .. "0000803ffeffffff" .. "0000803f020000000000404004000000" .. "0000803f00000040" .. "0000803f0000004000004040" .. "000000000000000000000000" .. "0161" .. "0162")
-- The bits, eight to a byte, from the lowest: `a` is there, `b`, `c` is there, `c`, `d` is there. Then `e.f`, then `a` and `d`.
local value4 = {
	a = 7,
	b = false,
	c = true,
	d = "x",
	e = {
		f = 258,
	},
}
kept(value4, bloodmoon.toBuffer(value4, 0xF388F67AF6A7, sizeBits, writeBits), "{a?:u8;b:boolean;c?:boolean;d?:string;e:{f:u16}}", "01a7f67af688f3" .. "1d" .. "0201" .. "07" .. "0178")
local value5 = {
	b = true,
	c = false,
	e = {
		f = 1,
	},
}
kept(value5, bloodmoon.toBuffer(value5, 0xF388F67AF6A7, sizeBits, writeBits), "{a?:u8;b:boolean;c?:boolean;d?:string;e:{f:u16}}", "01a7f67af688f3" .. "06" .. "0100")
-- The place of each among the others in order, from 1.
local value6 = { "common", "epic", "rare", 3, true }
kept(value6, bloodmoon.toBuffer(value6, 0x1558E8C3AD06, sizeValue, writeValue), "['common'|'epic'|'rare'|3|true]", "0106adc3e85815" .. "05" .. "01" .. "02" .. "03" .. "04" .. "05")
local value7 = {
	kind = "box",
	w = 1,
	label = "x",
}
kept(value7, bloodmoon.toBuffer(value7, 0x121D3024897E, sizeShape, writeShape), "by 'kind'<'box'={label?:string;w:f32};'circle'={r:f64};'none'|'off'={kind:'none'|'off'}>", "017e8924301d12" .. "01" .. "01" .. "0000803f" .. "0178")
local value8 = {
	kind = "circle",
	r = 1,
}
kept(value8, bloodmoon.toBuffer(value8, 0x121D3024897E, sizeShape, writeShape), "by 'kind'<'box'={label?:string;w:f32};'circle'={r:f64};'none'|'off'={kind:'none'|'off'}>", "017e8924301d12" .. "02" .. "000000000000f03f")
local value9 = {
	kind = "off",
}
kept(value9, bloodmoon.toBuffer(value9, 0x121D3024897E, sizeShape, writeShape), "by 'kind'<'box'={label?:string;w:f32};'circle'={r:f64};'none'|'off'={kind:'none'|'off'}>", "017e8924301d12" .. "03" .. "02")
local value10 = { "x", 1, {
	a = 9,
}, Vector3.new(1, 2, 3), true }
kept(value10, bloodmoon.toBuffer(value10, 0x8AAD7748CB8B, sizeMixed, writeMixed), "[either<Vector3;boolean;f64;string;{a:u8}>]", "018bcb4877ad8a" .. "05" .. "040178" .. "03000000000000f03f" .. "0509" .. "010000803f0000004000004040" .. "0201")
local value11 = {
	a = 1,
}
kept(value11, bloodmoon.toBuffer(value11, 0x1D1A9340AA6E, sizeValue2, writeValue2), "map<string;u16>", "016eaa40931a1d" .. "01" .. "0161" .. "0100")
local value12 = {
	a = 1,
}
kept(value12, bloodmoon.toBuffer(value12, 0x1D1A9340AA6E, sizeValue2, writeValue2), "map<string;u16>", "016eaa40931a1d" .. "01" .. "0161" .. "0100")
local value13 = {
	[5] = true,
}
kept(value13, bloodmoon.toBuffer(value13, 0x4D17C83F7A9F, sizeValue3, writeValue3), "set<u8>", "019f7a3fc8174d" .. "01" .. "05")
local value14 = Enum.Material.Wood
kept(value14, bloodmoon.toBuffer(value14, 0x72A93B7E12B6, 2, writeValue4), "Enum.Material", "01b6127e3ba972" .. "0002")
local value15 = string.rep("x", 255)
kept(value15, bloodmoon.toBuffer(value15, 0xE0D8FAAF8C13, sizeValue4, writeValue5), "string", "01138caffad8e0" .. "ffff000000" .. string.rep("78", 255))
local value16 = {
	name = "a",
	files = { {
		name = "b",
		files = {},
	} },
}
kept(value16, bloodmoon.toBuffer(value16, 0xDAFA9AB7D76A, sizeFolder, writeFolder), "#0={files:#1=[@0];name:string}", "016ad7b79afada" .. "01" .. "00" .. "0162" .. "0161")
-- A rotation, and half a turn: the axis, as long as the angle.
local value17 = CFrame.new(1, 2, 3) * CFrame.Angles(1, 2, 3)
keptTurn(value17, bloodmoon.toBuffer(value17, 0x580898CBB6CA, 24, writeValue6), "CFrame", "01cab6cb980858" .. "0000803f0000004000004040" .. "560ef8bf1279073f27c9a4bf")
local value18 = CFrame.new(4, 5, 6) * CFrame.Angles(0, math.pi, 0)
keptTurn(value18, bloodmoon.toBuffer(value18, 0x580898CBB6CA, 24, writeValue6), "CFrame", "01cab6cb980858" .. "000080400000a0400000c040" .. "00000080da0f49c000000080")
-- Entries with nothing to write take a byte each, so do those that are only bits.
local value19 = { "sword", "sword" }
kept(value19, bloodmoon.toBuffer(value19, 0x6AD0861FEE78, sizeValue5, writeValue7), "['sword']", "0178ee1f86d06a" .. "02" .. "00" .. "00")
local value20 = {
	only = true,
}
kept(value20, bloodmoon.toBuffer(value20, 0x475E7EF21055, sizeValue6, writeValue8), "map<'only';true>", "015510f27e5e47" .. "01" .. "00")
local value21 = { true, false }
kept(value21, bloodmoon.toBuffer(value21, 0xB6A9D5456FC6, sizeValue7, writeValue9), "[boolean]", "01c66f45d5a9b6" .. "02" .. "01" .. "00")
-- What may be missing inside a list, and more than eight bits.
local value22 = { { "a" }, { "b", 7, false }, { "c", nil, true } }
kept(value22, bloodmoon.toBuffer(value22, 0xE51D1F10F1DF, sizeValue8, writeValue10), "[(string;u8?;boolean?)]", "01dff1101f1de5" .. "03" .. "000161" .. "03016207" .. "060163")
local value23 = { true, false, true, false, false, false, false, false, true }
kept(value23, bloodmoon.toBuffer(value23, 0xBF8F62F3BC2D, 2, writeValue11), "(boolean;boolean;boolean;boolean;boolean;boolean;boolean;boolean;boolean)", "012dbcf3628fbf" .. "0501")
local value24 = {
	k = {
		a = 1,
		b = "x",
	},
}
kept(value24, bloodmoon.toBuffer(value24, 0xB0809AE3481F, sizeValue9, writeValue12), "map<string;{a:u8;b?:string}>", "011f48e39a80b0" .. "01" .. "016b" .. "01010178")
local value25 = {
	x = true,
}
kept(value25, bloodmoon.toBuffer(value25, 0x0B6D92E8004E, sizeValue10, writeValue13), "set<either<f64;string>>", "014e00e8926d0b" .. "01" .. "020178")
-- Names and values with the signs of the text itself in them.
local value26 = { {
	["odd key"] = "it's",
	y = "z",
}, {
	["odd key"] = "a;b",
	x = 9,
} }
kept(value26, bloodmoon.toBuffer(value26, 0x84120B34453C, sizeValue11, writeValue14), "[by 'odd key'<'a;b'={x:u8};'it\\'s'={y:string}>]", "013c45340b1284" .. "02" .. "02017a" .. "0109")
local value27 = { "a|b", "back\\slash", "c;d", "it's", "}", "é" }
kept(value27, bloodmoon.toBuffer(value27, 0xA455F9EF9B63, sizeValue12, writeValue15), "['a|b'|'back\\\\slash'|'c;d'|'it\\'s'|'}'|'é']", "01639beff955a4" .. "06" .. "010203040506")
local value28 = { -1, -2.25, 0.5, 10, 1e21 }
kept(value28, bloodmoon.toBuffer(value28, 0xAB8FD5EE7B14, sizeValue13, writeValue16), "[-1|-2.25|0.5|10|1e+21]", "01147beed58fab" .. "05" .. "0102030405")
local value29 = {
	["odd;key"] = 1,
	["}"] = 2,
	["end"] = 3,
	["1a"] = "x",
}
kept(value29, bloodmoon.toBuffer(value29, 0x8FA4F0E1BCFD, sizeNames, writeNames), "{'1a':string;end:u8;'odd;key'?:u8;'}':u8}", "01fdbce1f0a48f" .. "01" .. "03" .. "02" .. "0178" .. "01")
local value30 = {
	[1] = 5,
	two = 6,
}
kept(value30, bloodmoon.toBuffer(value30, 0xA86B2C0E0740, 2, writeValue17), "{1:u8;two:u8}", "0140070e2c6ba8" .. "05" .. "06")
local value31 = Enum.ReservedHighlightId.Active
kept(value31, bloodmoon.toBuffer(value31, 0xE64B36243E19, 4, writeValue18), "Enum.ReservedHighlightId:4", "01193e24364be6" .. "00000200")
-- Types that hold each other, and themselves.
local value32 = {
	name = "a",
	files = { {
		size = 1,
		within = {
			name = "b",
			files = {},
		},
	}, {
		size = 2,
	} },
}
kept(value32, bloodmoon.toBuffer(value32, 0xB0F4F9842754, sizeDir, writeDir), "#0={files:#1=[#2={size:u8;within?:@0}];name:string}", "01542784f9f4b0" .. "02" .. "0101000162" .. "0002" .. "0161")
local value33 = { 1, { 2 } }
kept(value33, bloodmoon.toBuffer(value33, 0x7611A487DDDB, sizeChain, writeChain), "#0=(u8;@0?)", "01dbdd87a41176" .. "0101" .. "0002")
local value34 = {
	kind = "node",
	left = {
		kind = "leaf",
		value = 1,
	},
	right = {
		kind = "leaf",
		value = 2,
	},
}
kept(value34, bloodmoon.toBuffer(value34, 0x2DF99FB5CCC1, sizeTree, writeTree), "#0=by 'kind'<'leaf'={value:f32};'node'={left:@0;right?:@0}>", "01c1ccb59ff92d" .. "0201" .. "010000803f" .. "0100000040")
-- One that leads to itself has bits of its own, and a limit changes nothing about that.
local value35 = {
	a = {
		n = "x",
		next = {
			n = "y",
		},
	},
	z = 9,
}
kept(value35, bloodmoon.toBuffer(value35, 0x5D5019D519FA, sizeValue14, writeValue19), "{a:#0={n:string;next?:@0};z:u8}", "01fa19d519505d" .. "09" .. "010178" .. "000179")
local value36 = {
	a = {
		n = "x",
		next = {
			n = "y",
		},
	},
	z = 9,
}
kept(value36, bloodmoon.toBuffer(value36, 0x5D5019D519FA, sizeValue15, writeValue20), "{a:#0={n:string;next?:@0};z:u8}", "01fa19d519505d" .. "09" .. "010178" .. "000179")
local many = {}
for i = 0, 299 do
	table.insert(many, i % 256)
end
local _exp = bloodmoon.toBuffer(many, 0xEF67379A67CD, sizeValue16, writeValue21)
local _arg0 = function(x)
	return string.format("%02x", x)
end
-- ▼ ReadonlyArray.map ▼
local _newValue = table.create(#many)
for _k, _v in many do
	_newValue[_k] = _arg0(_v, _k - 1, many)
end
-- ▲ ReadonlyArray.map ▲
kept(many, _exp, "[u8]", "01cd679a3767ef" .. "ff2c010000" .. table.concat(_newValue, ""))
-- A field that can only be `undefined` takes no bit.
local value37 = {
	a = nil,
	c = true,
}
kept(value37, bloodmoon.toBuffer(value37, 0x6A091663572A, 1, writeValue22), "{a?:undefined;b?:undefined;c:boolean}", "012a576316096a" .. "01")
-- The objects of a union in the order of their first tag. Where one has several, its field says which it is.
local value38 = { {
	kind = "b",
	n = 5,
}, {
	kind = "box",
	n = 6,
} }
kept(value38, bloodmoon.toBuffer(value38, 0x9168FB6A5CAF, sizeValue17, writeValue23), "[by 'kind'<'a'|'b'={kind:'a'|'b';n:u8};'box'={n:u8}>]", "01af5c6afb6891" .. "02" .. "010205" .. "0206")
-- Of two fields that could be the tag, it is the first by name.
local value39 = { {
	z = "1",
	a = "y",
}, {
	z = "2",
	a = "x",
} }
kept(value39, bloodmoon.toBuffer(value39, 0xF904C529866F, sizeValue18, writeValue24), "[by 'a'<'x'={z:'2'};'y'={z:'1'}>]", "016f8629c504f9" .. "02" .. "02" .. "01")
return nil
