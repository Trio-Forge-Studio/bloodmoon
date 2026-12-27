-- The functions behind what the compiler writes for a type. That Luau itself runs in `golden/kit/buffers*`.

local roblox = require("@lune/roblox")
local CFrame = roblox.CFrame

return function(bloodmoon: any)

-- What is no buffer, too short, of another type, not read to its end or refused by the reader is nothing.
local function write(out: buffer, at: number, value: number, level: number): number
	if value > 255 then error(`{value} does not fit in u8`, level) end
	buffer.writeu8(out, at, value)
	return at + 1
end
local function read(data: buffer, at: number): (number?, any)
	if at + 1 > buffer.len(data) then return nil, "too short" end
	return at + 1, buffer.readu8(data, at)
end
local packed = bloodmoon.toBuffer(7, 0x01020304, 1, write)
assert(buffer.tostring(packed) == "\4\3\2\1\7")
assert(buffer.tostring(bloodmoon.toBuffer(7, 0x01020304, function() return 1 end, write)) == "\4\3\2\1\7")
assert(bloodmoon.fromBuffer(packed, 0x01020304, read) == 7)
assert(bloodmoon.fromBuffer(packed, 0x01020305, read) == nil)
for _, other in { nil :: any, 5, "\4\3\2\1\7", {}, buffer.create(0), buffer.create(3), buffer.fromstring("\4\3\2\1"), buffer.fromstring("\4\3\2\1\7\0") } do
	assert(bloodmoon.fromBuffer(other, 0x01020304, read) == nil)
end

-- An error is at the line of the author.
local line = debug.info(1, "l") + 1
local ok, said = pcall(function() local all = bloodmoon.toBuffer(256, 1, 1, write) return all end)
assert(not ok and string.find(said, `:{line}: 256 does not fit in u8`, 1, true), said)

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
end
