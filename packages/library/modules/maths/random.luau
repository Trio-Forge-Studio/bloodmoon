-- The source of `bloodmoon/maths/random`. It only declares functions, as every module of the library:
-- a game gets those it uses, and those they call. After a change, run `node packages/library/write.mjs`.

-- One draw: a whole number from 0 to 4294967295. The generator is sfc32 by Chris Doty-Humphrey,
-- which is in the public domain.
local function bits(rng: { number }): number
	local a, b, c, count = rng[1], rng[2], rng[3], rng[4]
	local drawn = (a + b + count) % 4294967296
	rng[1] = bit32.bxor(b, bit32.rshift(b, 9))
	rng[2] = c * 9 % 4294967296
	rng[3] = (bit32.lrotate(c, 21) + drawn) % 4294967296
	rng[4] = (count + 1) % 4294967296
	return drawn
end

-- Mixes 32 bits of a seed or a name into a stream.
local function mix(rng: { number }, word: number)
	rng[1] = bit32.bxor(rng[1], word)
	for _ = 1, 4 do
		bits(rng)
	end
end

local function stream(...: number | string): { number }
	local rng = { 0, 0, 0, 1 }
	for i = 1, select("#", ...) do
		local name = select(i, ...)
		if type(name) == "number" then
			if name ~= name then
				error("stream: NaN cannot be a seed or a name", 2)
			end
			-- -0 is 0. The mark keeps a number apart from a string of the same bytes.
			name = string.pack("<d", name + 0)
			mix(rng, 4294967295)
		else
			mix(rng, #name)
		end
		for at = 1, #name, 4 do
			local a, b, c, d = string.byte(name, at, at + 3)
			mix(rng, a + (b or 0) * 256 + (c or 0) * 65536 + (d or 0) * 16777216)
		end
	end
	for _ = 1, 12 do
		bits(rng)
	end
	return rng
end

local function integer(rng: { number }, min: number, max: number): number
	local count = max - min + 1
	if min % 1 ~= 0 or max % 1 ~= 0 or not (count >= 1 and count <= 9007199254740992) then
		error(`integer: there are no whole numbers from {min} to {max} to draw`, 2)
	end
	if count > 2097152 then
		-- Too many for one product: as many bits as the largest needs, again while they are above it.
		local most = count - 1
		local high = most // 4294967296
		local highMask = if high == 0 then 0 else 2 ^ (32 - bit32.countlz(high)) - 1
		local lowMask = if high == 0 then 2 ^ (32 - bit32.countlz(most)) - 1 else 4294967295
		while true do
			local drawn = bit32.band(bits(rng), lowMask)
			if high > 0 then
				drawn += bit32.band(bits(rng), highMask) * 4294967296
			end
			if drawn <= most then
				return min + drawn
			end
		end
	end
	local product = bits(rng) * count
	local low = product % 4294967296
	if low < count then
		-- Without this, some numbers would come a little more often than others.
		local least = 4294967296 % count
		while low < least do
			product = bits(rng) * count
			low = product % 4294967296
		end
	end
	return min + (product - low) / 4294967296
end

local function shuffle(rng: { number }, list: { any })
	for i = #list, 2, -1 do
		local at = integer(rng, 1, i)
		list[i], list[at] = list[at], list[i]
	end
end
