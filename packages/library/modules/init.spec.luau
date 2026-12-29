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

-- Turns of every size, also the smallest and those near half a circle, come back to a hundred thousandth of a degree, and saving them a
-- thousand times moves them by less than a thousandth.
local place = buffer.create(24)
local function saved(turn: any, times: number): any
	for _ = 1, times do
		assert(bloodmoon.writeCFrame(place, 0, turn))
		turn = assert(bloodmoon.readCFrame(place, 0))
	end
	return turn
end
-- By how many degrees two turns differ: by the distance of their corners, as `acos` sees nothing below 0.03 degrees.
local function apart(a: any, b: any): number
	local most = math.max((a.XVector - b.XVector).Magnitude, (a.YVector - b.YVector).Magnitude, (a.ZVector - b.ZVector).Magnitude)
	return math.deg(2 * math.asin(math.min(1, most / 2)))
end
-- The turn around `axis`, by Rodrigues' formula: Roblox's own functions are not exact enough to hold ours to.
local function turnOf(axis: any, angle: number, by: number): any
	local x, y, z = axis.X, axis.Y, axis.Z
	local length = math.sqrt(x * x + y * y + z * z)
	x, y, z = x / length, y / length, z / length
	local s, c = math.sin(angle), math.cos(angle)
	local v = 1 - c
	local function off(): number return by * (2 * math.random() - 1) end
	return CFrame.new(1234.5, -67.25, 0.125,
		c + x * x * v + off(), x * y * v - z * s + off(), x * z * v + y * s + off(),
		x * y * v + z * s + off(), c + y * y * v + off(), y * z * v - x * s + off(),
		x * z * v - y * s + off(), y * z * v + x * s + off(), c + z * z * v + off())
end
math.randomseed(7)
local once, many = 0, 0
for _, angle in { 0, 1e-6, 1e-4, 0.001, 0.01, 0.1, 1, 45, 90, 120, 179, 179.9, 179.99, 179.9999, 180, 180.01, 270, 359.99 } do
	for _, axis in { Vector3.new(1, 0, 0), Vector3.new(0, 1, 0), Vector3.new(0, 0, 1), Vector3.new(0, -1, 0), Vector3.new(1, 1, 1), Vector3.new(-0.3, 0.8, 0.52), Vector3.new(1e-4, 1, -1e-4) } do
		local turn = turnOf(axis, math.rad(angle), 0)
		local first = saved(turn, 1)
		assert(first.Position == turn.Position)
		once, many = math.max(once, apart(turn, first)), math.max(many, apart(turn, saved(first, 999)))
	end
end
for _ = 1, 300 do
	local turn = turnOf(Vector3.new(math.random() - 0.5, math.random() - 0.5, math.random() - 0.5), math.random() * math.pi, 0)
	once, many = math.max(once, apart(turn, saved(turn, 1))), math.max(many, apart(turn, saved(turn, 1000)))
end
assert(once < 2e-5 and many < 1e-3, `{once} {many}`)
-- One that is not quite straight, as parts have them after much welding, comes back near, also at half a turn.
for i = 1, 2000 do
	local by = if i % 3 == 0 then 1e-3 elseif i % 3 == 1 then 1e-5 else 1e-7
	local angle = if i % 2 == 0 then math.pi else math.random() * math.pi
	local turn = turnOf(Vector3.new(math.random() - 0.5, math.random() - 0.5, math.random() - 0.5), angle, by)
	local off = apart(turn, saved(turn, 1))
	assert(off < math.max(2e-5, math.deg(by) * 3), `{off} for {by}`)
end
assert(not bloodmoon.writeCFrame(place, 0, CFrame.new(0 / 0, 0, 0)))
assert(not bloodmoon.writeCFrame(place, 0, CFrame.new(0, 0, 0, math.huge, 0, 0, 0, 1, 0, 0, 0, 1)))
assert(not bloodmoon.writeCFrame(place, 0, CFrame.new(0, 0, 0, 1, 0, 0, 0, 1, 0 / 0, 0, 0, 1)))
-- Any nine numbers give something that can be read.
for _, one in { CFrame.new(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), CFrame.new(0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), CFrame.new(0, 0, 0, 9, 9, 9, 9, 9, 9, 9, 9, 9), CFrame.new(0, 0, 0, 1e30, 0, 0, 0, -1e30, 0, 0, 0, 1) } do
	saved(one, 2)
end
-- Nothing that is more than half a turn is read.
assert(bloodmoon.writeCFrame(place, 0, CFrame.new(0, 0, 0, -1, 0, 0, 0, 1, 0, 0, 0, -1)))
assert(bloodmoon.readCFrame(place, 0))
buffer.writef32(place, 16, 3.15)
assert(not bloodmoon.readCFrame(place, 0))
end
