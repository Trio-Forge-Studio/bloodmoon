-- The functions behind what the compiler writes for a type. That Luau itself runs in `tests/fixtures/kit/buffers*`.

local roblox = require("@lune/roblox")
local CFrame, Vector3 = roblox.CFrame, roblox.Vector3

return function(bloodmoon: any)

local function write(out: buffer, at: number, value: number, level: number): number
	if value > 255 then error(`{value} does not fit in u8`, level) end
	buffer.writeu8(out, at, value)
	return at + 1
end
local function read(data: buffer, at: number): (number?, any)
	if at + 1 > buffer.len(data) then return nil, "too short" end
	return at + 1, buffer.readu8(data, at)
end
local packed = bloodmoon.toBuffer(7, 0x010203040506, 1, write)
assert(buffer.tostring(packed) == "\1\6\5\4\3\2\1\7")
assert(buffer.tostring(bloodmoon.toBuffer(7, 0x010203040506, function() return 1 end, write)) == "\1\6\5\4\3\2\1\7")
assert(bloodmoon.fromBuffer(packed, 0x010203040506, read) == 7)

-- An error is at the line of the author.
local line = debug.info(1, "l") + 1
local ok, said = pcall(function() local all = bloodmoon.toBuffer(256, 1, 1, write) return all end)
assert(not ok and string.find(said, `:{line}: 256 does not fit in u8`, 1, true), said)

-- What `fromBuffer` says of data that is no good, and whether that is a buffer of the type for `isBufferOf`.
local function refused(data: any, wanted: string, isOne: boolean)
	assert(bloodmoon.isBufferOf(data, 0x010203040506) == isOne, wanted)
	local line = debug.info(1, "l") + 1
	local ok, said = pcall(function() local value = bloodmoon.fromBuffer(data, 0x010203040506, read) return value end)
	local whole = `:{line}: fromBuffer: {wanted}`
	assert(not ok and string.sub(said, -#whole) == whole, `{said}, and not {whole}`)
end
refused(nil, "there is no data", false)
refused("\1\6\5\4\3\2\1\7", "this is a string, not a buffer", false)
refused(5, "this is a number, not a buffer", false)
refused({}, "this is a table, not a buffer", false)
refused(buffer.create(0), "too short", false)
refused(buffer.fromstring("\1"), "too short", false)
refused(buffer.fromstring("\1\6\5\4\3\2"), "too short", false)
-- Another format is told first, whatever comes after it.
for _, format in { 0, 2, 255 } do
	local wanted = `format {format}, which this version of Bloodmoon does not know`
	for _, rest in { "", "\4", "\4\3\2\1", "\4\3\2\1\7", "\5\3\2\1\7" } do refused(buffer.fromstring(string.char(format) .. rest), wanted, false) end
end
refused(buffer.fromstring("\1\7\5\4\3\2\1\7"), "this was packed as another type (0x010203040507, not 0x010203040506)", false)
refused(buffer.fromstring("\1\6\5\4\3\2\1"), "too short", true)
refused(buffer.fromstring("\1\6\5\4\3\2\1\7\0"), "there are more bytes than the type has", true)
assert(bloodmoon.isBufferOf(packed, 0x010203040506))

-- A count that is not true is refused before a table is made for it.
local lie = buffer.fromstring("\255\255\255\255\255\0\0")
assert(bloodmoon.readCount(lie, 0, 1) == nil and bloodmoon.readString(lie, 0) == nil and bloodmoon.readBuffer(lie, 0) == nil)
assert(bloodmoon.readCount(buffer.create(0), 0, 1) == nil and bloodmoon.readCount(buffer.fromstring("\255\0"), 0, 1) == nil)
assert(bloodmoon.readCount(buffer.fromstring("\2\0\0"), 0, 1) == 1 and bloodmoon.readCount(buffer.fromstring("\2\0\0"), 0, 2) == nil)

-- Around the length where a count takes five bytes.
for _, count in { 0, 1, 254, 255, 256, 70000 } do
	local out = buffer.create(5 + count)
	local held = string.rep("x", count)
	local at = bloodmoon.writeString(out, 0, held)
	assert(at == count + (if count < 255 then 1 else 5))
	local back, text = bloodmoon.readString(out, 0)
	assert(back == at and text == held)
	assert(bloodmoon.writeBuffer(out, 0, buffer.fromstring(held)) == at)
	local again, copy = bloodmoon.readBuffer(out, 0)
	assert(again == at and buffer.tostring(copy) == held)
end

-- A turn comes back to about a ten thousandth of a degree, and saving it a thousand times does not move it on.
local turned = CFrame.Angles(1, 2, 3)
local now, place = turned, buffer.create(24)
for _ = 1, 1000 do
	assert(bloodmoon.writeCFrame(place, 0, now))
	now = bloodmoon.readCFrame(place, 0)
end
assert(now.Position == turned.Position)
for i, x in { now:GetComponents() } do assert(math.abs(x - select(i, turned:GetComponents())) < 1e-6, `{now}`) end
assert(not bloodmoon.writeCFrame(place, 0, CFrame.new(0 / 0, 0, 0)))
-- Half a turn that was written as a bit more is still read, and nothing far from a turn is.
assert(bloodmoon.writeCFrame(place, 0, CFrame.fromAxisAngle(Vector3.yAxis, math.pi)))
buffer.writef32(place, 16, 3.15)
assert(bloodmoon.readCFrame(place, 0))
buffer.writef32(place, 16, 5)
assert(not bloodmoon.readCFrame(place, 0))
end
