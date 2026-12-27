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
	buffer.writeu16(out, at, value.Value)
	return at + 2
end
local function sizeValue4(value)
	return (if #value < 255 then 1 else 5) + #value
end
local function writeValue5(out, at, value, level)
	at = bloodmoon.writeString(out, at, value)
	return at
end
local function sizeFolder(folder, level)
	if level > 1000 then
		error("Folder: more than 1000 inside each other", level)
	end
	local size = 0
	local files, name = folder.files, folder.name
	for i = 1, #files do
		local folder2 = files[i]
		size += sizeFolder(folder2, level + 1)
	end
	return size + (if #files < 255 then 1 else 5) + (if #name < 255 then 1 else 5) + #name
end
local function writeFolder(out, at, folder, level)
	local files, name = folder.files, folder.name
	at = bloodmoon.writeCount(out, at, #files)
	for i = 1, #files do
		local folder2 = files[i]
		at = writeFolder(out, at, folder2, level + 1)
	end
	at = bloodmoon.writeString(out, at, name)
	return at
end
-- The bytes that these values have may never change once `toBuffer` is released: games keep them. When this fails, the
-- change is wrong, not the file. Something new gets a new line.
local function hex(data)
	return (string.gsub(buffer.tostring(data), ".", function(c)
		return string.format("%02x", (string.byte(c)))
	end))
end
local function kept(data, wanted)
	assert(hex(data) == wanted, hex(data))
end
kept(bloodmoon.toBuffer({
	coins = 500,
	level = 3,
	items = { "sword", "bow" },
}, 0x924551F1, sizeSave, writeSave), "f1514592" .. "f401" .. "03" .. "02" .. "0573776f7264" .. "03626f77")
kept(bloodmoon.toBuffer({ 1, 2, 3, -1, -2, -3, 0.5, 0.1, math.huge }, 0x8CE2C90D, 34, writeNumbers), "0dc9e28c" .. "01" .. "0200" .. "03000000" .. "ff" .. "feff" .. "fdffffff" .. "0000003f" .. "9a9999999999b93f" .. "000000000000f07f")
local place = CFrame.new(1, 2, 3)
kept(bloodmoon.toBuffer({ "a", true, buffer.fromstring("b"), "only", 5, Vector3.new(1, 2, 3), Vector2.new(4, 5), Color3.new(0, 0.5, 1), UDim.new(1, -2), UDim2.new(1, 2, 3, 4), NumberRange.new(1, 2), place }, 0x1E6FD76C, sizePlain, writePlain), "6cd76f1e" .. "01" .. "0000803f0000004000004040" .. "000080400000a040" .. "000000000000003f0000803f" .. "0000803ffeffffff" .. "0000803f020000000000404004000000" .. "0000803f00000040" .. "0000803f0000004000004040" .. "000000000000000000000000" .. "0161" .. "0162")
-- The bits, eight to a byte, from the lowest: `a` is there, `b`, `c` is there, `c`, `d` is there. Then `e.f`, then `a` and `d`.
kept(bloodmoon.toBuffer({
	a = 7,
	b = false,
	c = true,
	d = "x",
	e = {
		f = 258,
	},
}, 0x15AAF44F, sizeBits, writeBits), "4ff4aa15" .. "1d" .. "0201" .. "07" .. "0178")
kept(bloodmoon.toBuffer({
	b = true,
	c = false,
	e = {
		f = 1,
	},
}, 0x15AAF44F, sizeBits, writeBits), "4ff4aa15" .. "06" .. "0100")
-- The place of each among the others in order, from 1.
kept(bloodmoon.toBuffer({ "common", "epic", "rare", 3, true }, 0x6B843B28, sizeValue, writeValue), "283b846b" .. "05" .. "01" .. "02" .. "03" .. "04" .. "05")
kept(bloodmoon.toBuffer({
	kind = "box",
	w = 1,
	label = "x",
}, 0x179EAB5F, sizeShape, writeShape), "5fab9e17" .. "01" .. "01" .. "0000803f" .. "0178")
kept(bloodmoon.toBuffer({
	kind = "circle",
	r = 1,
}, 0x179EAB5F, sizeShape, writeShape), "5fab9e17" .. "02" .. "000000000000f03f")
kept(bloodmoon.toBuffer({
	kind = "off",
}, 0x179EAB5F, sizeShape, writeShape), "5fab9e17" .. "03" .. "02")
kept(bloodmoon.toBuffer({ "x", 1, {
	a = 9,
}, Vector3.new(1, 2, 3), true }, 0x76D04CD9, sizeMixed, writeMixed), "d94cd076" .. "05" .. "040178" .. "03000000000000f03f" .. "0509" .. "010000803f0000004000004040" .. "0201")
kept(bloodmoon.toBuffer({
	a = 1,
}, 0xDF00F751, sizeValue2, writeValue2), "51f700df" .. "01" .. "0161" .. "0100")
kept(bloodmoon.toBuffer({
	a = 1,
}, 0xDF00F751, sizeValue2, writeValue2), "51f700df" .. "01" .. "0161" .. "0100")
kept(bloodmoon.toBuffer({
	[5] = true,
}, 0x999A2E8A, sizeValue3, writeValue3), "8a2e9a99" .. "01" .. "05")
kept(bloodmoon.toBuffer(Enum.Material.Wood, 0x94E457AF, 2, writeValue4), "af57e494" .. "0002")
kept(bloodmoon.toBuffer(string.rep("x", 255), 0x5685A8D8, sizeValue4, writeValue5), "d8a88556" .. "ffff000000" .. string.rep("78", 255))
kept(bloodmoon.toBuffer({
	name = "a",
	files = { {
		name = "b",
		files = {},
	} },
}, 0x720659A0, sizeFolder, writeFolder), "a0590672" .. "01" .. "00" .. "0162" .. "0161")
return nil
