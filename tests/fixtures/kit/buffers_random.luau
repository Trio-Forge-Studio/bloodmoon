-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local bloodmoon = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "bloodmoon")
local sizeFolder, sizeFile, writeFolder, writeFile, readFolder
local function writeNumbers(out, at, numbers, level)
	local a, b, c, d, e, f, g, h, i, j, k = numbers.a, numbers.b, numbers.c, numbers.d, numbers.e, numbers.f, numbers.g, numbers.h, numbers.i, numbers.j, numbers.k
	if a % 1 ~= 0 or a < 0 or a > 255 then
		error(`a: {a} does not fit in u8`, level)
	end
	if b % 1 ~= 0 or b < 0 or b > 65535 then
		error(`b: {b} does not fit in u16`, level)
	end
	if c % 1 ~= 0 or c < 0 or c > 4294967295 then
		error(`c: {c} does not fit in u32`, level)
	end
	if d % 1 ~= 0 or d < -128 or d > 127 then
		error(`d: {d} does not fit in i8`, level)
	end
	if e % 1 ~= 0 or e < -32768 or e > 32767 then
		error(`e: {e} does not fit in i16`, level)
	end
	if f % 1 ~= 0 or f < -2147483648 or f > 2147483647 then
		error(`f: {f} does not fit in i32`, level)
	end
	if not (math.abs(g) <= 3.4028234663852886e+38) then
		error(`g: {g} does not fit in f32`, level)
	end
	if h - h ~= 0 then
		error(`h: {h} is not a finite number`, level)
	end
	if not (i >= 0 and i <= 0.10000000149011612) then
		error(`i: {i} is not a f32 from 0 to 0.10000000149011612`, level)
	end
	if not (j >= -1 and j <= 1) then
		error(`j: {j} is not a number from -1 to 1`, level)
	end
	if k % 1 ~= 0 or k < -5 or k > 5 then
		error(`k: {k} is not a i8 from -5 to 5`, level)
	end
	buffer.writeu8(out, at, a)
	buffer.writeu16(out, at + 1, b)
	buffer.writeu32(out, at + 3, c)
	buffer.writei8(out, at + 7, d)
	buffer.writei16(out, at + 8, e)
	buffer.writei32(out, at + 10, f)
	buffer.writef32(out, at + 14, g)
	buffer.writef64(out, at + 18, h)
	buffer.writef32(out, at + 26, i)
	buffer.writef64(out, at + 30, j)
	buffer.writei8(out, at + 38, k)
	return at + 39
end
local function readNumbers(data, at)
	local len = buffer.len(data)
	if at + 39 > len then
		return nil, "too short"
	end
	local a = buffer.readu8(data, at)
	local b = buffer.readu16(data, at + 1)
	local c = buffer.readu32(data, at + 3)
	local d = buffer.readi8(data, at + 7)
	local e = buffer.readi16(data, at + 8)
	local f = buffer.readi32(data, at + 10)
	local g = buffer.readf32(data, at + 14)
	if not (math.abs(g) <= 3.4028234663852886e+38) then
		return nil, "g: not finite"
	end
	local h = buffer.readf64(data, at + 18)
	if h - h ~= 0 then
		return nil, "h: not finite"
	end
	local i = buffer.readf32(data, at + 26)
	if not (i >= 0 and i <= 0.10000000149011612) then
		return nil, "i: outside its limits"
	end
	local j = buffer.readf64(data, at + 30)
	if not (j >= -1 and j <= 1) then
		return nil, "j: outside its limits"
	end
	local k = buffer.readi8(data, at + 38)
	if k < -5 or k > 5 then
		return nil, "k: outside its limits"
	end
	return at + 39, {
		a = a,
		b = b,
		c = c,
		d = d,
		e = e,
		f = f,
		g = g,
		h = h,
		i = i,
		j = j,
		k = k,
	}
end
local function sizeBits(bits)
	local bitsData, value, inner, bitsLevel, bitsValue, bitsOut = bits.data, bits["end"], bits.inner, bits.level, bits["odd key"], bits.out
	local innerAt = inner.at
	return 4 + (if bitsData == nil then 0 else 1) + (if value == nil then 0 else 1) + (if innerAt == nil then 0 else 2) + (if #bitsLevel < 255 then 1 else 5) + #bitsLevel + (if bitsValue == nil then 0 else 12) + (if bitsOut == nil then 0 else (if #bitsOut < 255 then 1 else 5) + #bitsOut)
end
local function writeBits(out, at, bits, level)
	local a, bitsAt, b, c, d, bitsData, e, value, f, inner, bitsLevel, bitsValue, bitsOut = bits.a, bits.at, bits.b, bits.c, bits.d, bits.data, bits.e, bits["end"], bits.f, bits.inner, bits.level, bits["odd key"], bits.out
	local innerAt, deep, on = inner.at, inner.deep, inner.on
	local deepOn = deep.on
	if e == nil then
		error(`e: {e} is not a boolean`, level)
	end
	if f == nil then
		error(`f: {f} is not a boolean`, level)
	end
	if deepOn == nil then
		error(`inner.deep.on: {deepOn} is not a boolean`, level)
	end
	if on == nil then
		error(`inner.on: {on} is not a boolean`, level)
	end
	if bitsAt % 1 ~= 0 or bitsAt < 0 or bitsAt > 255 then
		error(`at: {bitsAt} does not fit in u8`, level)
	end
	buffer.writeu8(out, at, (if a == nil then 0 else 1) + (if a then 2 else 0) + (if b == nil then 0 else 4) + (if b then 8 else 0) + (if c == nil then 0 else 16) + (if c then 32 else 0) + (if d == nil then 0 else 64) + (if d then 128 else 0))
	buffer.writeu8(out, at + 1, (if bitsData == nil then 0 else 1) + (if e then 2 else 0) + (if value == nil then 0 else 4) + (if f then 8 else 0) + (if innerAt == nil then 0 else 16) + (if deepOn then 32 else 0) + (if on then 64 else 0) + (if bitsValue == nil then 0 else 128))
	buffer.writeu8(out, at + 2, if bitsOut == nil then 0 else 1)
	buffer.writeu8(out, at + 3, bitsAt)
	at += 4
	if bitsData ~= nil then
		local bitsDataLen = bitsData.len
		if bitsDataLen % 1 ~= 0 or bitsDataLen < 0 or bitsDataLen > 255 then
			error(`data.len: {bitsDataLen} does not fit in u8`, level)
		end
		buffer.writeu8(out, at, bitsDataLen)
		at += 1
	end
	if value ~= nil then
		if value % 1 ~= 0 or value < 0 or value > 255 then
			error(`['end']: {value} does not fit in u8`, level)
		end
		buffer.writeu8(out, at, value)
		at += 1
	end
	if innerAt ~= nil then
		if innerAt % 1 ~= 0 or innerAt < 0 or innerAt > 65535 then
			error(`inner.at: {innerAt} does not fit in u16`, level)
		end
		buffer.writeu16(out, at, innerAt)
		at += 2
	end
	at = bloodmoon.writeString(out, at, bitsLevel)
	if bitsValue ~= nil then
		local bitsValueX, bitsValueY, bitsValueZ = bitsValue.X, bitsValue.Y, bitsValue.Z
		if (bitsValueX + bitsValueY + bitsValueZ) * 0 ~= 0 then
			error(`['odd key']: {bitsValue} is not finite`, level)
		end
		buffer.writef32(out, at, bitsValueX)
		buffer.writef32(out, at + 4, bitsValueY)
		buffer.writef32(out, at + 8, bitsValueZ)
		at += 12
	end
	if bitsOut ~= nil then
		at = bloodmoon.writeString(out, at, bitsOut)
	end
	return at
end
local function readBits(data, at)
	local len = buffer.len(data)
	if at + 4 > len then
		return nil, "too short"
	end
	local flags = buffer.readu8(data, at)
	local flags2 = buffer.readu8(data, at + 1)
	local flags3 = buffer.readu8(data, at + 2)
	local bitsAt = buffer.readu8(data, at + 3)
	at += 4
	local bitsData
	if bit32.btest(flags2, 1) then
		if at + 1 > len then
			return nil, "too short"
		end
		local bitsDataLen = buffer.readu8(data, at)
		bitsData = {
			len = bitsDataLen,
		}
		at += 1
	end
	local value
	if bit32.btest(flags2, 4) then
		if at + 1 > len then
			return nil, "too short"
		end
		value = buffer.readu8(data, at)
		at += 1
	end
	local innerAt
	if bit32.btest(flags2, 16) then
		if at + 2 > len then
			return nil, "too short"
		end
		innerAt = buffer.readu16(data, at)
		at += 2
	end
	local bitsLevel
	at, bitsLevel = bloodmoon.readString(data, at)
	if not at then
		return nil, bitsLevel
	end
	local bitsValue
	if bit32.btest(flags2, 128) then
		if at + 12 > len then
			return nil, "too short"
		end
		local bitsValueX, bitsValueY, bitsValueZ = buffer.readf32(data, at), buffer.readf32(data, at + 4), buffer.readf32(data, at + 8)
		if (bitsValueX + bitsValueY + bitsValueZ) * 0 ~= 0 then
			return nil, "['odd key']: not finite"
		end
		bitsValue = Vector3.new(bitsValueX, bitsValueY, bitsValueZ)
		at += 12
	end
	local bitsOut
	if bit32.btest(flags3, 1) then
		at, bitsOut = bloodmoon.readString(data, at)
		if not at then
			return nil, bitsOut
		end
	end
	return at, {
		a = if bit32.btest(flags, 1) then bit32.btest(flags, 2) else nil,
		at = bitsAt,
		b = if bit32.btest(flags, 4) then bit32.btest(flags, 8) else nil,
		c = if bit32.btest(flags, 16) then bit32.btest(flags, 32) else nil,
		d = if bit32.btest(flags, 64) then bit32.btest(flags, 128) else nil,
		data = bitsData,
		e = bit32.btest(flags2, 2),
		["end"] = value,
		f = bit32.btest(flags2, 8),
		inner = {
			at = innerAt,
			deep = {
				on = bit32.btest(flags2, 32),
			},
			on = bit32.btest(flags2, 64),
		},
		level = bitsLevel,
		["odd key"] = bitsValue,
		out = bitsOut,
	}
end
local function sizeLists(lists)
	local size = 0
	local lists1, lists2, lists3, lists4, lists5, lists6 = lists[1], lists[2], lists[3], lists[4], lists[5], lists[6]
	for i = 1, #lists2 do
		local entry = lists2[i]
		size += (if #entry < 255 then 1 else 5) + #entry
	end
	for i = 1, #lists5 do
		local entry = lists5[i]
		local name = entry.name
		size += 1 + (if name == nil then 0 else (if #name < 255 then 1 else 5) + #name)
	end
	for i = 1, #lists6 do
		local entry = lists6[i]
		local entry2 = entry[2]
		size += 2 + (if entry2 == nil then 0 else (if #entry2 < 255 then 1 else 5) + #entry2)
	end
	return size + (if #lists1 < 255 then 1 else 5) + #lists1 + (if #lists2 < 255 then 1 else 5) + (if #lists3 < 255 then 1 else 5) + #lists3 + (if #lists4 < 255 then 1 else 5) + #lists4 + (if #lists5 < 255 then 1 else 5) + (if #lists6 < 255 then 1 else 5)
end
local entryValues = { "a", "b\034'\096{\\\010", "c", "d", "e", "f" }
local entryNumbers = {
	a = 1,
	["b\034'\096{\\\010"] = 2,
	c = 3,
	d = 4,
	e = 5,
	f = 6,
}
local function writeLists(out, at, lists, level)
	local lists1, lists2, lists3, lists4, lists5, lists6 = lists[1], lists[2], lists[3], lists[4], lists[5], lists[6]
	at = bloodmoon.writeCount(out, at, #lists1)
	for i = 1, #lists1 do
		local entry = lists1[i]
		if entry == nil then
			error(`[0][{i - 1}]: {entry} is not a boolean`, level)
		end
		buffer.writeu8(out, at, if entry then 1 else 0)
		at += 1
	end
	at = bloodmoon.writeCount(out, at, #lists2)
	for i = 1, #lists2 do
		local entry = lists2[i]
		at = bloodmoon.writeCount(out, at, #entry)
		for i2 = 1, #entry do
			local entry2 = entry[i2]
			if entry2 % 1 ~= 0 or entry2 < 0 or entry2 > 255 then
				error(`[1][{i - 1}][{i2 - 1}]: {entry2} does not fit in u8`, level)
			end
			buffer.writeu8(out, at, entry2)
			at += 1
		end
	end
	at = bloodmoon.writeCount(out, at, #lists3)
	for i = 1, #lists3 do
		local entry = lists3[i]
		if entry ~= "only" then
			error(`[2][{i - 1}]: {entry} is not of the type`, level)
		end
		buffer.writeu8(out, at, 0)
		at += 1
	end
	at = bloodmoon.writeCount(out, at, #lists4)
	for i = 1, #lists4 do
		local entry = lists4[i]
		local entryNumber = entryNumbers[entry]
		if entryNumber == nil then
			error(`[3][{i - 1}]: {entry} is not of the type`, level)
		end
		buffer.writeu8(out, at, entryNumber)
		at += 1
	end
	at = bloodmoon.writeCount(out, at, #lists5)
	for i = 1, #lists5 do
		local entry = lists5[i]
		local name, on = entry.name, entry.on
		if on == nil then
			error(`[4][{i - 1}].on: {on} is not a boolean`, level)
		end
		buffer.writeu8(out, at, (if name == nil then 0 else 1) + (if on then 2 else 0))
		at += 1
		if name ~= nil then
			at = bloodmoon.writeString(out, at, name)
		end
	end
	at = bloodmoon.writeCount(out, at, #lists6)
	for i = 1, #lists6 do
		local entry = lists6[i]
		local entry1, entry2 = entry[1], entry[2]
		if entry1 % 1 ~= 0 or entry1 < 0 or entry1 > 255 then
			error(`[5][{i - 1}][0]: {entry1} does not fit in u8`, level)
		end
		buffer.writeu8(out, at, if entry2 == nil then 0 else 1)
		buffer.writeu8(out, at + 1, entry1)
		at += 2
		if entry2 ~= nil then
			at = bloodmoon.writeString(out, at, entry2)
		end
	end
	return at
end
local function readLists(data, at)
	local len = buffer.len(data)
	local count
	at, count = bloodmoon.readCount(data, at, 1)
	if not at then
		return nil, count
	end
	local lists1 = table.create(count)
	for i = 1, count do
		local flags = buffer.readu8(data, at)
		lists1[i] = bit32.btest(flags, 1)
		at += 1
	end
	local lists2Count
	at, lists2Count = bloodmoon.readCount(data, at, 1)
	if not at then
		return nil, lists2Count
	end
	local lists2 = {}
	for i = 1, lists2Count do
		local entryCount
		at, entryCount = bloodmoon.readCount(data, at, 1)
		if not at then
			return nil, entryCount
		end
		local entry = table.create(entryCount)
		for i2 = 1, entryCount do
			local entryEntry = buffer.readu8(data, at)
			entry[i2] = entryEntry
			at += 1
		end
		lists2[i] = entry
	end
	local lists3Count
	at, lists3Count = bloodmoon.readCount(data, at, 1)
	if not at then
		return nil, lists3Count
	end
	local lists3 = table.create(lists3Count)
	for i = 1, lists3Count do
		lists3[i] = "only"
		at += 1
	end
	local lists4Count
	at, lists4Count = bloodmoon.readCount(data, at, 1)
	if not at then
		return nil, lists4Count
	end
	local lists4 = table.create(lists4Count)
	for i = 1, lists4Count do
		local entry = entryValues[buffer.readu8(data, at)]
		if entry == nil then
			return nil, "[3][]: unknown"
		end
		lists4[i] = entry
		at += 1
	end
	local lists5Count
	at, lists5Count = bloodmoon.readCount(data, at, 1)
	if not at then
		return nil, lists5Count
	end
	local lists5 = {}
	for i = 1, lists5Count do
		if at + 1 > len then
			return nil, "too short"
		end
		local flags = buffer.readu8(data, at)
		at += 1
		local name
		if bit32.btest(flags, 1) then
			at, name = bloodmoon.readString(data, at)
			if not at then
				return nil, name
			end
		end
		lists5[i] = {
			name = name,
			on = bit32.btest(flags, 2),
		}
	end
	local lists6Count
	at, lists6Count = bloodmoon.readCount(data, at, 2)
	if not at then
		return nil, lists6Count
	end
	local lists6 = {}
	for i = 1, lists6Count do
		if at + 2 > len then
			return nil, "too short"
		end
		local flags = buffer.readu8(data, at)
		local entry1 = buffer.readu8(data, at + 1)
		at += 2
		local entry2
		if bit32.btest(flags, 1) then
			at, entry2 = bloodmoon.readString(data, at)
			if not at then
				return nil, entry2
			end
		end
		lists6[i] = { entry1, entry2 }
	end
	return at, { lists1, lists2, lists3, lists4, lists5, lists6 }
end
local function sizeTables(tables)
	local size = 1
	local any, byItem, byPlace, kinds, mixed, short = tables.any, tables.byItem, tables.byPlace, tables.kinds, tables.mixed, tables.short
	local count = 0
	for _ in any do
		count += 1
	end
	local byItemCount = 0
	for _, value in byItem do
		byItemCount += 1
		for i = 1, #value do
			local entry = value[i]
			size += (if #entry < 255 then 1 else 5) + #entry
		end
		size += if #value < 255 then 1 else 5
	end
	local byPlaceCount = 0
	for _ in byPlace do
		byPlaceCount += 1
	end
	local kindsCount = 0
	for _ in kinds do
		kindsCount += 1
	end
	local mixedCount = 0
	for key in mixed do
		mixedCount += 1
		if type(key) == "number" then
			size += 8
		elseif type(key) == "string" then
			size += (if #key < 255 then 1 else 5) + #key
		end
		size += 1
	end
	local shortCount = 0
	for _ in short do
		shortCount += 1
	end
	return size + (if count < 255 then 1 else 5) + count * 8 + (if byItemCount < 255 then 1 else 5) + byItemCount * 2 + (if byPlaceCount < 255 then 1 else 5) + byPlaceCount * 13 + (if kindsCount < 255 then 1 else 5) + kindsCount + (if mixedCount < 255 then 1 else 5) + mixedCount + shortCount
end
local function writeTables(out, at, tables, level)
	local any, byItem, byPlace, kinds, mixed, short = tables.any, tables.byItem, tables.byPlace, tables.kinds, tables.mixed, tables.short
	local count = 0
	for _ in any do
		count += 1
	end
	at = bloodmoon.writeCount(out, at, count)
	for entry in any do
		buffer.writef64(out, at, entry)
		at += 8
	end
	local byItemCount = 0
	for _ in byItem do
		byItemCount += 1
	end
	at = bloodmoon.writeCount(out, at, byItemCount)
	for key, value in byItem do
		local keyNumber = key.Value
		if keyNumber > 65535 then
			error(`byItem[{key}]: {key} needs a newer version of Bloodmoon, as its number is above 65535`, level)
		end
		buffer.writeu16(out, at, keyNumber)
		at += 2
		at = bloodmoon.writeCount(out, at, #value)
		for i = 1, #value do
			local entry = value[i]
			at = bloodmoon.writeString(out, at, entry)
		end
	end
	local byPlaceCount = 0
	for _ in byPlace do
		byPlaceCount += 1
	end
	at = bloodmoon.writeCount(out, at, byPlaceCount)
	for key, value in byPlace do
		local keyX, keyY, keyZ = key.X, key.Y, key.Z
		if (keyX + keyY + keyZ) * 0 ~= 0 then
			error(`byPlace[{key}]: {key} is not finite`, level)
		end
		buffer.writef32(out, at, keyX)
		buffer.writef32(out, at + 4, keyY)
		buffer.writef32(out, at + 8, keyZ)
		at += 12
		if value == nil then
			error(`byPlace[{key}]: {value} is not a boolean`, level)
		end
		buffer.writeu8(out, at, if value then 1 else 0)
		at += 1
	end
	local kindsCount = 0
	for _ in kinds do
		kindsCount += 1
	end
	at = bloodmoon.writeCount(out, at, kindsCount)
	for kind in kinds do
		local kindNumber = if kind == "x" then 1 elseif kind == "y" then 2 elseif kind == 3 then 3 else nil
		if kindNumber == nil then
			error(`kinds[{kind}]: {kind} is not of the type`, level)
		end
		buffer.writeu8(out, at, kindNumber)
		at += 1
	end
	local mixedCount = 0
	for _ in mixed do
		mixedCount += 1
	end
	at = bloodmoon.writeCount(out, at, mixedCount)
	for key, value in mixed do
		if type(key) == "number" then
			buffer.writeu8(out, at, 1)
			if key - key ~= 0 then
				error(`mixed[{key}]: {key} is not a finite number`, level)
			end
			buffer.writef64(out, at + 1, key)
			at += 9
		elseif type(key) == "string" then
			buffer.writeu8(out, at, 2)
			at = bloodmoon.writeString(out, at + 1, key)
		else
			error(`mixed[{key}]: {key} is not of the type`, level)
		end
		local on = value.on
		buffer.writeu8(out, at, (if on == nil then 0 else 1) + (if on then 2 else 0))
		at += 1
	end
	local shortCount = 0
	for _ in short do
		shortCount += 1
	end
	if shortCount > 6 then
		error(`short: {shortCount} entries are more than 6`, level)
	end
	at = bloodmoon.writeCount(out, at, shortCount)
	for entry in short do
		if entry % 1 ~= 0 or entry < 0 or entry > 255 then
			error(`short[{entry}]: {entry} does not fit in u8`, level)
		end
		buffer.writeu8(out, at, entry)
		at += 1
	end
	return at
end
local function readTables(data, at)
	local len = buffer.len(data)
	local count
	at, count = bloodmoon.readCount(data, at, 8)
	if not at then
		return nil, count
	end
	local any = {}
	for _ = 1, count do
		local entry = buffer.readf64(data, at)
		if entry ~= entry then
			return nil, "any[key]: not a number"
		end
		any[entry] = true
		at += 8
	end
	local byItemCount
	at, byItemCount = bloodmoon.readCount(data, at, 3)
	if not at then
		return nil, byItemCount
	end
	local byItem = {}
	for _ = 1, byItemCount do
		if at + 2 > len then
			return nil, "too short"
		end
		local key = Enum.Material:FromValue(buffer.readu16(data, at))
		if key == nil then
			return nil, "byItem[key]: unknown"
		end
		local valueCount
		at, valueCount = bloodmoon.readCount(data, at + 2, 1)
		if not at then
			return nil, valueCount
		end
		local value = {}
		for i = 1, valueCount do
			local entry
			at, entry = bloodmoon.readString(data, at)
			if not at then
				return nil, entry
			end
			value[i] = entry
		end
		byItem[key] = value
	end
	local byPlaceCount
	at, byPlaceCount = bloodmoon.readCount(data, at, 13)
	if not at then
		return nil, byPlaceCount
	end
	local byPlace = {}
	for _ = 1, byPlaceCount do
		local keyX, keyY, keyZ = buffer.readf32(data, at), buffer.readf32(data, at + 4), buffer.readf32(data, at + 8)
		if (keyX + keyY + keyZ) * 0 ~= 0 then
			return nil, "byPlace[key]: not finite"
		end
		local flags = buffer.readu8(data, at + 12)
		byPlace[Vector3.new(keyX, keyY, keyZ)] = bit32.btest(flags, 1)
		at += 13
	end
	local kindsCount
	at, kindsCount = bloodmoon.readCount(data, at, 1)
	if not at then
		return nil, kindsCount
	end
	local kinds = {}
	for _ = 1, kindsCount do
		local kindNumber = buffer.readu8(data, at)
		local kind = if kindNumber == 1 then "x" elseif kindNumber == 2 then "y" elseif kindNumber == 3 then 3 else nil
		if kind == nil then
			return nil, "kinds[key]: unknown"
		end
		kinds[kind] = true
		at += 1
	end
	local mixedCount
	at, mixedCount = bloodmoon.readCount(data, at, 3)
	if not at then
		return nil, mixedCount
	end
	local mixed = {}
	for _ = 1, mixedCount do
		if at + 1 > len then
			return nil, "too short"
		end
		local keyKind = buffer.readu8(data, at)
		local key
		if keyKind == 1 then
			if at + 9 > len then
				return nil, "too short"
			end
			key = buffer.readf64(data, at + 1)
			if key - key ~= 0 then
				return nil, "mixed[key]: not finite"
			end
			at += 9
		elseif keyKind == 2 then
			at, key = bloodmoon.readString(data, at + 1)
			if not at then
				return nil, key
			end
		else
			return nil, "mixed[key]: unknown"
		end
		if at + 1 > len then
			return nil, "too short"
		end
		local flags = buffer.readu8(data, at)
		mixed[key] = {
			on = if bit32.btest(flags, 1) then bit32.btest(flags, 2) else nil,
		}
		at += 1
	end
	local shortCount
	at, shortCount = bloodmoon.readCount(data, at, 1)
	if not at then
		return nil, shortCount
	end
	if shortCount > 6 then
		return nil, "short: more than 6"
	end
	local short = {}
	for _ = 1, shortCount do
		local entry = buffer.readu8(data, at)
		short[entry] = true
		at += 1
	end
	return at, {
		any = any,
		byItem = byItem,
		byPlace = byPlace,
		kinds = kinds,
		mixed = mixed,
		short = short,
	}
end
local function sizeData(data2)
	local raw = data2.raw
	return 80 + (if buffer.len(raw) < 255 then 1 else 5) + buffer.len(raw)
end
local materialNames = {
	Plastic = true,
	Wood = true,
}
local function writeData(out, at, data2, level)
	local data2At, color, flat, material, one, pad, range, raw, data2Size = data2.at, data2.color, data2.flat, data2.material, data2.one, data2.pad, data2.range, data2.raw, data2.size
	local colorR, colorG, colorB = color.R, color.G, color.B
	if (colorR + colorG + colorB) * 0 ~= 0 then
		error(`color: {color} is not finite`, level)
	end
	local flatX, flatY = flat.X, flat.Y
	if (flatX + flatY) * 0 ~= 0 then
		error(`flat: {flat} is not finite`, level)
	end
	local materialNumber = material.Value
	if materialNumber > 65535 then
		error(`material: {material} needs a newer version of Bloodmoon, as its number is above 65535`, level)
	end
	if not materialNames[one.Name] then
		error(`one: {one} is not of the type`, level)
	end
	local oneNumber = one.Value
	if oneNumber > 65535 then
		error(`one: {one} needs a newer version of Bloodmoon, as its number is above 65535`, level)
	end
	local padScale, padOffset = pad.Scale, pad.Offset
	if padScale * 0 ~= 0 then
		error(`pad: {pad} is not finite`, level)
	end
	local rangeMin, rangeMax = range.Min, range.Max
	if (rangeMin + rangeMax) * 0 ~= 0 then
		error(`range: {range} is not finite`, level)
	end
	local data2SizeXScale, data2SizeXOffset, data2SizeYScale, data2SizeYOffset = data2Size.X.Scale, data2Size.X.Offset, data2Size.Y.Scale, data2Size.Y.Offset
	if (data2SizeXScale + data2SizeYScale) * 0 ~= 0 then
		error(`size: {data2Size} is not finite`, level)
	end
	if not bloodmoon.writeCFrame(out, at, data2At) then
		error(`at: {data2At} is not finite`, level)
	end
	buffer.writef32(out, at + 24, colorR)
	buffer.writef32(out, at + 28, colorG)
	buffer.writef32(out, at + 32, colorB)
	buffer.writef32(out, at + 36, flatX)
	buffer.writef32(out, at + 40, flatY)
	buffer.writeu16(out, at + 44, materialNumber)
	buffer.writeu16(out, at + 46, oneNumber)
	buffer.writef32(out, at + 48, padScale)
	buffer.writei32(out, at + 52, padOffset)
	buffer.writef32(out, at + 56, rangeMin)
	buffer.writef32(out, at + 60, rangeMax)
	buffer.writef32(out, at + 64, data2SizeXScale)
	buffer.writei32(out, at + 68, data2SizeXOffset)
	buffer.writef32(out, at + 72, data2SizeYScale)
	buffer.writei32(out, at + 76, data2SizeYOffset)
	at = bloodmoon.writeBuffer(out, at + 80, raw)
	return at
end
local function readData(data, at)
	local len = buffer.len(data)
	if at + 80 > len then
		return nil, "too short"
	end
	local dataAt = bloodmoon.readCFrame(data, at)
	if dataAt == nil then
		return nil, "at: not a CFrame"
	end
	local colorR, colorG, colorB = buffer.readf32(data, at + 24), buffer.readf32(data, at + 28), buffer.readf32(data, at + 32)
	if (colorR + colorG + colorB) * 0 ~= 0 then
		return nil, "color: not finite"
	end
	local flatX, flatY = buffer.readf32(data, at + 36), buffer.readf32(data, at + 40)
	if (flatX + flatY) * 0 ~= 0 then
		return nil, "flat: not finite"
	end
	local material = Enum.Material:FromValue(buffer.readu16(data, at + 44))
	if material == nil then
		return nil, "material: unknown"
	end
	local one = Enum.Material:FromValue(buffer.readu16(data, at + 46))
	if one == nil or not materialNames[one.Name] then
		return nil, "one: unknown"
	end
	local padScale, padOffset = buffer.readf32(data, at + 48), buffer.readi32(data, at + 52)
	if padScale * 0 ~= 0 then
		return nil, "pad: not finite"
	end
	local rangeMin, rangeMax = buffer.readf32(data, at + 56), buffer.readf32(data, at + 60)
	if (rangeMin + rangeMax) * 0 ~= 0 or rangeMin > rangeMax then
		return nil, "range: not finite"
	end
	local dataSizeXScale, dataSizeXOffset, dataSizeYScale, dataSizeYOffset = buffer.readf32(data, at + 64), buffer.readi32(data, at + 68), buffer.readf32(data, at + 72), buffer.readi32(data, at + 76)
	if (dataSizeXScale + dataSizeYScale) * 0 ~= 0 then
		return nil, "size: not finite"
	end
	local raw
	at, raw = bloodmoon.readBuffer(data, at + 80)
	if not at then
		return nil, raw
	end
	return at, {
		at = dataAt,
		color = Color3.new(colorR, colorG, colorB),
		flat = Vector2.new(flatX, flatY),
		material = material,
		one = one,
		pad = UDim.new(padScale, padOffset),
		range = NumberRange.new(rangeMin, rangeMax),
		raw = raw,
		size = UDim2.new(dataSizeXScale, dataSizeXOffset, dataSizeYScale, dataSizeYOffset),
	}
end
local function sizeJson(json, level, depth)
	if depth > 1000 then
		error("Json: more than 1000 inside each other", level)
	end
	local size = 1
	if type(json) == "boolean" then
		size += 1
	elseif type(json) == "number" then
		size += 8
	elseif type(json) == "string" then
		size += (if #json < 255 then 1 else 5) + #json
	elseif type(json) == "table" then
		for i = 1, #json do
			local json2 = json[i]
			size += sizeJson(json2, level + 1, depth + 1)
		end
		size += if #json < 255 then 1 else 5
	end
	return size
end
local function writeJson(out, at, json, level, depth)
	if depth > 1000 then
		error("Json: more than 1000 inside each other", level)
	end
	if type(json) == "boolean" then
		buffer.writeu8(out, at, 1)
		if json == nil then
			error(`Json: {json} is not a boolean`, level)
		end
		buffer.writeu8(out, at + 1, if json then 1 else 0)
		at += 2
	elseif type(json) == "number" then
		buffer.writeu8(out, at, 2)
		if json - json ~= 0 then
			error(`Json: {json} is not a finite number`, level)
		end
		buffer.writef64(out, at + 1, json)
		at += 9
	elseif type(json) == "string" then
		buffer.writeu8(out, at, 3)
		at = bloodmoon.writeString(out, at + 1, json)
	elseif type(json) == "table" then
		buffer.writeu8(out, at, 4)
		at = bloodmoon.writeCount(out, at + 1, #json)
		for i = 1, #json do
			local json2 = json[i]
			at = writeJson(out, at, json2, level + 1, depth + 1)
		end
	else
		error(`Json: {json} is not of the type`, level)
	end
	return at
end
local function readJson(data, at, depth)
	local len = buffer.len(data)
	if depth > 1000 then
		return nil, "Json: too many inside each other"
	end
	if at + 1 > len then
		return nil, "too short"
	end
	local jsonKind = buffer.readu8(data, at)
	local json
	if jsonKind == 1 then
		if at + 2 > len then
			return nil, "too short"
		end
		local flags = buffer.readu8(data, at + 1)
		json = bit32.btest(flags, 1)
		at += 2
	elseif jsonKind == 2 then
		if at + 9 > len then
			return nil, "too short"
		end
		json = buffer.readf64(data, at + 1)
		if json - json ~= 0 then
			return nil, "Json: not finite"
		end
		at += 9
	elseif jsonKind == 3 then
		at, json = bloodmoon.readString(data, at + 1)
		if not at then
			return nil, json
		end
	elseif jsonKind == 4 then
		local count
		at, count = bloodmoon.readCount(data, at + 1, 2)
		if not at then
			return nil, count
		end
		json = {}
		for i = 1, count do
			local json2
			at, json2 = readJson(data, at, depth + 1)
			if not at then
				return nil, json2
			end
			json[i] = json2
		end
	else
		return nil, "Json: unknown"
	end
	return at, json
end
function sizeFile(file, level, depth)
	if depth > 1000 then
		error("File: more than 1000 inside each other", level)
	end
	local folder = file.folder
	return 5 + (if folder == nil then 0 else sizeFolder(folder, level + 1, depth + 1))
end
function sizeFolder(folder, level, depth)
	if depth > 1000 then
		error("Folder: more than 1000 inside each other", level)
	end
	local size = 1
	local files, name, parent = folder.files, folder.name, folder.parent
	for i = 1, #files do
		local file = files[i]
		size += sizeFile(file, level + 1, depth + 1)
	end
	return size + (if #files < 255 then 1 else 5) + (if #name < 255 then 1 else 5) + #name + (if parent == nil then 0 else sizeFolder(parent, level + 1, depth + 1))
end
function writeFile(out, at, file, level, depth)
	if depth > 1000 then
		error("File: more than 1000 inside each other", level)
	end
	local folder, fileSize = file.folder, file.size
	if fileSize % 1 ~= 0 or fileSize < 0 or fileSize > 4294967295 then
		error(`File.size: {fileSize} does not fit in u32`, level)
	end
	buffer.writeu8(out, at, if folder == nil then 0 else 1)
	buffer.writeu32(out, at + 1, fileSize)
	at += 5
	if folder ~= nil then
		at = writeFolder(out, at, folder, level + 1, depth + 1)
	end
	return at
end
function writeFolder(out, at, folder, level, depth)
	if depth > 1000 then
		error("Folder: more than 1000 inside each other", level)
	end
	local files, name, parent = folder.files, folder.name, folder.parent
	buffer.writeu8(out, at, if parent == nil then 0 else 1)
	at = bloodmoon.writeCount(out, at + 1, #files)
	for i = 1, #files do
		local file = files[i]
		at = writeFile(out, at, file, level + 1, depth + 1)
	end
	at = bloodmoon.writeString(out, at, name)
	if parent ~= nil then
		at = writeFolder(out, at, parent, level + 1, depth + 1)
	end
	return at
end
local function readFile(data, at, depth)
	local len = buffer.len(data)
	if depth > 1000 then
		return nil, "File: too many inside each other"
	end
	if at + 5 > len then
		return nil, "too short"
	end
	local flags = buffer.readu8(data, at)
	local fileSize = buffer.readu32(data, at + 1)
	at += 5
	local folder
	if bit32.btest(flags, 1) then
		at, folder = readFolder(data, at, depth + 1)
		if not at then
			return nil, folder
		end
	end
	return at, {
		folder = folder,
		size = fileSize,
	}
end
function readFolder(data, at, depth)
	local len = buffer.len(data)
	if depth > 1000 then
		return nil, "Folder: too many inside each other"
	end
	if at + 1 > len then
		return nil, "too short"
	end
	local flags = buffer.readu8(data, at)
	local count
	at, count = bloodmoon.readCount(data, at + 1, 5)
	if not at then
		return nil, count
	end
	local files = {}
	for i = 1, count do
		local file
		at, file = readFile(data, at, depth + 1)
		if not at then
			return nil, file
		end
		files[i] = file
	end
	local name
	at, name = bloodmoon.readString(data, at)
	if not at then
		return nil, name
	end
	local parent
	if bit32.btest(flags, 1) then
		at, parent = readFolder(data, at, depth + 1)
		if not at then
			return nil, parent
		end
	end
	return at, {
		files = files,
		name = name,
		parent = parent,
	}
end
local function sizeTree(tree, level, depth)
	if depth > 1000 then
		error("Tree: more than 1000 inside each other", level)
	end
	local size = 1
	local kind = tree.kind
	if kind == "leaf" then
		size += 4
	elseif kind == "node" or kind == "root" then
		local left, right = tree.left, tree.right
		size += 2 + sizeTree(left, level + 1, depth + 1) + (if right == nil then 0 else sizeTree(right, level + 1, depth + 1))
	end
	return size
end
local function writeTree(out, at, tree, level, depth)
	if depth > 1000 then
		error("Tree: more than 1000 inside each other", level)
	end
	local kind = tree.kind
	if kind == "empty" then
		buffer.writeu8(out, at, 1)
		at += 1
	elseif kind == "leaf" then
		buffer.writeu8(out, at, 2)
		local value = tree.value
		if not (math.abs(value) <= 3.4028234663852886e+38) then
			error(`Tree.value: {value} does not fit in f32`, level)
		end
		buffer.writef32(out, at + 1, value)
		at += 5
	elseif kind == "node" or kind == "root" then
		buffer.writeu8(out, at, 3)
		local treeKind, left, right = tree.kind, tree.left, tree.right
		local treeKindNumber = if treeKind == "node" then 1 elseif treeKind == "root" then 2 else nil
		if treeKindNumber == nil then
			error(`Tree.kind: {treeKind} is not of the type`, level)
		end
		buffer.writeu8(out, at + 1, if right == nil then 0 else 1)
		buffer.writeu8(out, at + 2, treeKindNumber)
		at = writeTree(out, at + 3, left, level + 1, depth + 1)
		if right ~= nil then
			at = writeTree(out, at, right, level + 1, depth + 1)
		end
	else
		error(`Tree.kind: {kind} is not of the type`, level)
	end
	return at
end
local function readTree(data, at, depth)
	local len = buffer.len(data)
	if depth > 1000 then
		return nil, "Tree: too many inside each other"
	end
	if at + 1 > len then
		return nil, "too short"
	end
	local kindNumber = buffer.readu8(data, at)
	local tree
	if kindNumber == 1 then
		tree = {
			kind = "empty",
		}
		at += 1
	elseif kindNumber == 2 then
		if at + 5 > len then
			return nil, "too short"
		end
		local value = buffer.readf32(data, at + 1)
		if not (math.abs(value) <= 3.4028234663852886e+38) then
			return nil, "Tree.value: not finite"
		end
		tree = {
			kind = "leaf",
			value = value,
		}
		at += 5
	elseif kindNumber == 3 then
		if at + 3 > len then
			return nil, "too short"
		end
		local flags = buffer.readu8(data, at + 1)
		local kindNumber2 = buffer.readu8(data, at + 2)
		local kind = if kindNumber2 == 1 then "node" elseif kindNumber2 == 2 then "root" else nil
		if kind == nil then
			return nil, "Tree.kind: unknown"
		end
		local left
		at, left = readTree(data, at + 3, depth + 1)
		if not at then
			return nil, left
		end
		local right
		if bit32.btest(flags, 1) then
			at, right = readTree(data, at, depth + 1)
			if not at then
				return nil, right
			end
		end
		tree = {
			kind = kind,
			left = left,
			right = right,
		}
	else
		return nil, "Tree.kind: unknown"
	end
	return at, tree
end
-- Random values of many types go into a buffer and come back, and bytes that are no good give an error of `fromBuffer`, never one of Luau.
local seed = 1
local function draw(most)
	seed = (seed * 48271) % 2147483647
	return seed % (most + 1)
end
local chance = function()
	return draw(1000) < 500
end
local pick = function(list)
	return list[draw(#list - 1) + 1]
end
local maybe = function(make)
	return if chance() then make() else nil
end
-- Now and then around the length where a count takes five bytes.
local many = function()
	return if draw(40) == 0 then 250 + draw(10) else draw(4)
end
local function text()
	local letters = {}
	do
		local i = many()
		local _shouldIncrement = false
		while true do
			if _shouldIncrement then
				i -= 1
			else
				_shouldIncrement = true
			end
			if not (i > 0) then
				break
			end
			table.insert(letters, string.char(draw(255)))
		end
	end
	return table.concat(letters, "")
end
local float = function()
	return if chance() then draw(100) else ((draw(2000000) - 1000000) / 7) * 10 ^ (draw(40) - 20)
end
local function single()
	local lane = buffer.create(4)
	buffer.writef32(lane, 0, float())
	return buffer.readf32(lane, 0)
end
local function list(make)
	local out = {}
	do
		local i = many()
		local _shouldIncrement = false
		while true do
			if _shouldIncrement then
				i -= 1
			else
				_shouldIncrement = true
			end
			if not (i > 0) then
				break
			end
			table.insert(out, make())
		end
	end
	return out
end
local vector = function()
	return Vector3.new(single(), single(), single())
end
-- In Lune an equal `Vector3` is another key. In Roblox it is the same one.
local function at(map, wanted)
	local found = map[wanted]
	if found ~= nil or not (typeof(wanted) == "Vector3") then
		return found
	end
	for key, value in pairs(map) do
		if key == wanted then
			return value
		end
	end
end
local function same(a, b)
	if typeof(a) ~= typeof(b) then
		return false
	end
	if typeof(a) == "CFrame" and typeof(b) == "CFrame" then
		return a.Position == b.Position and (a.LookVector - b.LookVector).Magnitude < 1e-5
	end
	if type(a) == "buffer" and type(b) == "buffer" then
		return buffer.tostring(a) == buffer.tostring(b)
	end
	if not (type(a) == "table") or not (type(b) == "table") then
		return a == b
	end
	for key, value in pairs(a) do
		if not same(value, at(b, key)) then
			return false
		end
	end
	for key in pairs(b) do
		if at(a, key) == nil then
			return false
		end
	end
	return true
end
local function goesThrough(name, make, pack, read)
	local attempt = function(data, what)
		local ok, got = pcall(read, data)
		if not ok then
			assert((string.find(tostring(got), ": fromBuffer: ", 1, true)) ~= nil, `{name}, {what}: {got}`)
			return false
		end
		-- What can be read can be written.
		local fits, why = pcall(pack, got)
		assert(fits, `{name}, {what}: {why}`)
		return true
	end
	for turn = 1, 100 do
		local value = make()
		local data = pack(value)
		local size = buffer.len(data)
		assert(same(read(data), value), `{name} does not come back`)
		do
			local cut = 0
			local _shouldIncrement = false
			while true do
				if _shouldIncrement then
					cut += math.max(1, size // 60)
				else
					_shouldIncrement = true
				end
				if not (cut < size) then
					break
				end
				local short = buffer.create(cut)
				buffer.copy(short, 0, data, 0, cut)
				assert(not attempt(short, "cut"), `{name}: {cut} of {size} bytes were taken`)
			end
		end
		local longer = buffer.create(size + 1)
		buffer.copy(longer, 0, data)
		assert(not attempt(longer, "longer"), `{name}: a byte too many was taken`)
		for i = 0, 29 do
			local changed = buffer.fromstring(buffer.tostring(data))
			if size > 7 then
				buffer.writeu8(changed, 7 + draw(size - 8), if chance() then 255 else draw(255))
			end
			attempt(changed, "changed")
			local noise = buffer.create(7 + draw(60))
			buffer.copy(noise, 0, data, 0, 7)
			do
				local at = 7
				local _shouldIncrement = false
				while true do
					if _shouldIncrement then
						at += 1
					else
						_shouldIncrement = true
					end
					if not (at < buffer.len(noise)) then
						break
					end
					buffer.writeu8(noise, at, if chance() then draw(3) else draw(255))
				end
			end
			attempt(noise, "noise")
		end
	end
	-- Counts of 4294967295, with the bytes of a few entries.
	local lie = buffer.create(200)
	buffer.fill(lie, 0, 255)
	buffer.copy(lie, 0, pack(make()), 0, 7)
	local before = gcinfo()
	attempt(lie, "lie")
	assert(gcinfo() - before < 200, `{name}: a table for entries that are not there`)
end
goesThrough("Numbers", function()
	return {
		a = draw(255),
		b = draw(65535),
		c = draw(65535) * 65537,
		d = draw(255) - 128,
		e = draw(65535) - 32768,
		f = draw(65535) * 65537 - 2147483648,
		g = single(),
		h = float(),
		i = pick({ 0, 0.0999755859375, 0.03125 }),
		j = draw(1000) / 500 - 1,
		k = draw(10) - 5,
	}
end, function(v)
	return bloodmoon.toBuffer(v, 0x6D250BDFC469, 39, writeNumbers)
end, function(d)
	return bloodmoon.fromBuffer(d, 0x6D250BDFC469, readNumbers)
end)
-- More than eight bits, and names that Luau or the functions have a use for.
goesThrough("Bits", function()
	return {
		a = maybe(chance),
		b = maybe(chance),
		c = maybe(chance),
		d = maybe(chance),
		e = chance(),
		f = chance(),
		out = maybe(text),
		at = draw(255),
		["end"] = maybe(function()
			return draw(255)
		end),
		["odd key"] = maybe(vector),
		level = text(),
		data = maybe(function()
			return {
				len = draw(255),
			}
		end),
		inner = {
			on = chance(),
			at = maybe(function()
				return draw(65535)
			end),
			deep = {
				on = chance(),
			},
		},
	}
end, function(v)
	return bloodmoon.toBuffer(v, 0xDF22089DC473, sizeBits, writeBits)
end, function(d)
	return bloodmoon.fromBuffer(d, 0xDF22089DC473, readBits)
end)
local words = { "a", "b\"'`{\\\n", "c", "d", "e", "f" }
goesThrough("Lists", function()
	return { list(chance), list(function()
		return list(function()
			return draw(255)
		end)
	end), list(function()
		return "only"
	end), list(function()
		return pick(words)
	end), list(function()
		return {
			on = chance(),
			name = maybe(text),
		}
	end), list(function()
		return { draw(255), maybe(text) }
	end) }
end, function(v)
	return bloodmoon.toBuffer(v, 0xD90818B00297, sizeLists, writeLists)
end, function(d)
	return bloodmoon.fromBuffer(d, 0xD90818B00297, readLists)
end)
local materials = Enum.Material:GetEnumItems()
goesThrough("Tables", function()
	local mixed = {}
	for _, key in list(function()
		return if chance() then text() else draw(50)
	end) do
		mixed[key] = {
			on = maybe(chance),
		}
	end
	return {
		byItem = {},
		byPlace = {
			[Vector3.new(1, 2, 3)] = true,
		},
		any = {
			[float()] = true,
			[math.huge] = true,
		},
		kinds = {
			[pick({ "x", "y", 3 })] = true,
		},
		mixed = mixed,
		short = {
			[draw(255)] = true,
			[draw(255)] = true,
		},
	}
end, function(v)
	return bloodmoon.toBuffer(v, 0x48CB5B6B6F5B, sizeTables, writeTables)
end, function(d)
	return bloodmoon.fromBuffer(d, 0x48CB5B6B6F5B, readTables)
end)
goesThrough("Data", function()
	return {
		at = CFrame.Angles(draw(6), draw(6), draw(6)) + vector(),
		color = Color3.new(draw(255) / 255, single(), 0),
		size = UDim2.new(single(), draw(500), single(), -draw(500)),
		pad = UDim.new(single(), draw(9)),
		range = NumberRange.new(draw(5), 5 + draw(5)),
		flat = Vector2.new(single(), single()),
		material = pick(materials),
		one = if chance() then Enum.Material.Wood else Enum.Material.Plastic,
		raw = buffer.fromstring(text()),
	}
end, function(v)
	return bloodmoon.toBuffer(v, 0x2AF3DB969AD9, sizeData, writeData)
end, function(d)
	return bloodmoon.fromBuffer(d, 0x2AF3DB969AD9, readData)
end)
-- Types that hold themselves, or each other.
local json
json = function(depth)
	return if depth > 3 or chance() then pick({ text(), float(), chance() }) else list(function()
		return json(depth + 2)
	end)
end
goesThrough("Json", function()
	return json(0)
end, function(v)
	return bloodmoon.toBuffer(v, 0x4D5C369C46BE, sizeJson, writeJson)
end, function(d)
	return bloodmoon.fromBuffer(d, 0x4D5C369C46BE, readJson)
end)
local folder
folder = function(depth)
	return {
		name = text(),
		files = if depth > 2 then {} else { {
			size = draw(9),
			folder = maybe(function()
				return folder(depth + 1)
			end),
		} },
		parent = if depth > 2 then nil else maybe(function()
			return folder(depth + 1)
		end),
	}
end
goesThrough("Folder", function()
	return folder(0)
end, function(v)
	return bloodmoon.toBuffer(v, 0x46B23F2A655B, sizeFolder, writeFolder)
end, function(d)
	return bloodmoon.fromBuffer(d, 0x46B23F2A655B, readFolder)
end)
local tree
tree = function(depth)
	return if depth > 4 or chance() then pick({ {
		kind = "leaf",
		value = single(),
	}, {
		kind = "empty",
	} }) else {
		kind = pick({ "node", "root" }),
		left = tree(depth + 1),
		right = maybe(function()
			return tree(depth + 1)
		end),
	}
end
goesThrough("Tree", function()
	return tree(0)
end, function(v)
	return bloodmoon.toBuffer(v, 0xC86FE8181AE5, sizeTree, writeTree)
end, function(d)
	return bloodmoon.fromBuffer(d, 0xC86FE8181AE5, readTree)
end)
-- A value that holds itself ends in an error.
local ring = {
	name = "ring",
	files = {},
}
ring.parent = ring
local ended, why = pcall(function()
	return bloodmoon.toBuffer(ring, 0x46B23F2A655B, sizeFolder, writeFolder)
end)
assert(not ended and (string.find(tostring(why), "Folder: more than 1000 inside each other", 1, true)) ~= nil, `{why}`)
return nil
