-- The source of `bloodmoon` itself. It only declares functions, as every module of the library:
-- a game gets those it uses, and those they call. After a change, run `node packages/library/write.mjs`.

-- `toBuffer`, `fromBuffer` and `isBufferOf`. The compiler writes `size`, `write` and `read` for each type into the file that packs it;
-- "The format of a buffer" in docs/library.md says what they write. In front stand the version of that format, 1, in one byte, and
-- the code of the type in six. `BUFFER_FORMAT` in `lower/buffer_layout.blood` is the same version.

-- `size` is the number of bytes, or gives it. It and `write` get the level at which their errors name the line of the
-- author, and how deep the value is, which those of a type that holds itself count.
local function toBuffer<T>(value: T, code: number, size: number | (T, number, number) -> number, write: (buffer, number, T, number, number) -> number): buffer
	local bytes = 7 + if type(size) == "number" then size else size(value, 3, 1)
	if bytes > 1073741824 then
		error(`toBuffer: this takes {bytes} bytes, and a buffer has room for 1073741824`, 2)
	end
	local out = buffer.create(bytes)
	buffer.writeu8(out, 0, 1)
	buffer.writeu32(out, 1, code % 0x100000000)
	buffer.writeu16(out, 5, code // 0x100000000)
	write(out, 7, value, 3, 1)
	return out
end

local function fromBuffer<T>(data: unknown, code: number, read: (buffer, number, number) -> (number?, T | string)): T
	if data == nil then
		error("fromBuffer: there is no data", 2)
	elseif type(data) ~= "buffer" then
		error(`fromBuffer: this is a {typeof(data)}, not a buffer`, 2)
	elseif buffer.len(data) > 0 and buffer.readu8(data, 0) ~= 1 then
		error(`fromBuffer: format {buffer.readu8(data, 0)}, which this version of Bloodmoon does not know`, 2)
	elseif buffer.len(data) < 7 then
		error("fromBuffer: too short", 2)
	end
	local packed = buffer.readu32(data, 1) + buffer.readu16(data, 5) * 0x100000000
	if packed ~= code then
		error(string.format("fromBuffer: this was packed as another type (0x%012X, not 0x%012X)", packed, code), 2)
	end
	local at, value = read(data, 7, 1)
	if not at then
		error(`fromBuffer: {value}`, 2)
	elseif at ~= buffer.len(data) then
		error("fromBuffer: there are more bytes than the type has", 2)
	end
	return value :: T
end

local function isBufferOf(data: unknown, code: number): boolean
	return type(data) == "buffer"
		and buffer.len(data) >= 7
		and buffer.readu8(data, 0) == 1
		and buffer.readu32(data, 1) + buffer.readu16(data, 5) * 0x100000000 == code
end

-- A count takes one byte, and five from 255 on.
local function writeCount(out: buffer, at: number, count: number): number
	if count < 255 then
		buffer.writeu8(out, at, count)
		return at + 1
	end
	buffer.writeu8(out, at, 255)
	buffer.writeu32(out, at + 1, count)
	return at + 5
end

-- Reads how many entries follow, each of `least` bytes or more. Without room for them there is none, so
-- that nobody makes a table for a count that is not true.
local function readCount(data: buffer, at: number, least: number): (number?, number | string)
	local len = buffer.len(data)
	if at >= len then
		return nil, "too short"
	end
	local count = buffer.readu8(data, at)
	at += 1
	if count == 255 then
		if at + 4 > len then
			return nil, "too short"
		end
		count = buffer.readu32(data, at)
		at += 4
	end
	if at + count * least > len then
		return nil, "too short"
	end
	return at, count
end

local function writeString(out: buffer, at: number, text: string): number
	local count = #text
	at = writeCount(out, at, count)
	buffer.writestring(out, at, text)
	return at + count
end

local function readString(data: buffer, at: number): (number?, string)
	local from, count = readCount(data, at, 1)
	if not from then
		return nil, count :: string
	end
	return from + count :: number, buffer.readstring(data, from, count :: number)
end

local function writeBuffer(out: buffer, at: number, held: buffer): number
	at = writeCount(out, at, buffer.len(held))
	buffer.copy(out, at, held)
	return at + buffer.len(held)
end

local function readBuffer(data: buffer, at: number): (number?, buffer | string)
	local from, count = readCount(data, at, 1)
	if not from then
		return nil, count :: string
	end
	local held = buffer.create(count :: number)
	buffer.copy(held, 0, data, from, count :: number)
	return from + count :: number, held
end

-- 24 bytes: where it is, then the axis it is turned around, as long as the angle. Worked out here, from the nine numbers and back: Roblox's
-- `ToAxisAngle` gives no turn at all for a hundredth of a degree, and near half a turn an axis that can be far off.
local function writeCFrame(out: buffer, at: number, cframe: CFrame): boolean
	local x, y, z, xx, xy, xz, yx, yy, yz, zx, zy, zz = cframe:GetComponents()
	-- The turn as a quaternion of any length, by the largest of its four numbers, so that no digits are lost.
	local w, i, j, k
	local sum = xx + yy + zz
	if sum >= xx and sum >= yy and sum >= zz then
		w, i, j, k = 1 + sum, zy - yz, xz - zx, yx - xy
	elseif xx >= yy and xx >= zz then
		w, i, j, k = zy - yz, 1 + xx - yy - zz, xy + yx, xz + zx
	elseif yy >= zz then
		w, i, j, k = xz - zx, xy + yx, 1 + yy - xx - zz, yz + zy
	else
		w, i, j, k = yx - xy, xz + zx, yz + zy, 1 + zz - xx - yy
	end
	local length = math.sqrt(i * i + j * j + k * k)
	if (x + y + z + w + length) * 0 ~= 0 then
		return false
	end
	local by = if length == 0 then 0 else 2 * math.atan2(length, math.abs(w)) / length
	if w < 0 then
		-- The same turn, the short way round.
		by = -by
	end
	buffer.writef32(out, at, x)
	buffer.writef32(out, at + 4, y)
	buffer.writef32(out, at + 8, z)
	buffer.writef32(out, at + 12, i * by)
	buffer.writef32(out, at + 16, j * by)
	buffer.writef32(out, at + 20, k * by)
	return true
end

-- The caller has looked whether the 24 bytes are there.
local function readCFrame(data: buffer, at: number): CFrame?
	local x, y, z = buffer.readf32(data, at), buffer.readf32(data, at + 4), buffer.readf32(data, at + 8)
	local i, j, k = buffer.readf32(data, at + 12), buffer.readf32(data, at + 16), buffer.readf32(data, at + 20)
	local angle = math.sqrt(i * i + j * j + k * k)
	-- No turn is more than half a circle, with a little for the rounding. NaN is not less than anything.
	if (x + y + z) * 0 ~= 0 or not (angle < 3.1416) then
		return nil
	end
	if angle == 0 then
		return CFrame.new(x, y, z)
	end
	local w, by = math.cos(angle / 2), math.sin(angle / 2) / angle
	i, j, k = i * by, j * by, k * by
	return CFrame.new(
		x, y, z,
		1 - 2 * (j * j + k * k), 2 * (i * j - k * w), 2 * (i * k + j * w),
		2 * (i * j + k * w), 1 - 2 * (i * i + k * k), 2 * (j * k - i * w),
		2 * (i * k - j * w), 2 * (j * k + i * w), 1 - 2 * (i * i + j * j)
	)
end
