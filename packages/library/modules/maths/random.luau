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
		elseif type(name) ~= "string" then
			error(`stream: a seed or a name is a number or a string, and not {name}`, 2)
		else
			mix(rng, #name)
		end
		for at = 1, #name, 4 do
			local a, b, c, d = string.byte(name, at, at + 3)
			mix(rng, a + (b or 0) * 256 + (c or 0) * 65536 + (d or 0) * 16777216)
		end
	end
	if select("#", ...) == 0 then
		for i = 1, 4 do
			rng[i] = math.floor(math.random() * 4294967296)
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

local function number(rng: { number }, min: number?, max: number?): number
	local high = bits(rng)
	local drawn = (high * 2097152 + bit32.rshift(bits(rng), 11)) / 9007199254740992
	-- Not `math.lerp`: native code rounds that once, and other code twice.
	return if min and max then min + drawn * (max - min) else drawn
end

local function chance(rng: { number }, probability: number): boolean
	return number(rng) < probability
end

local function pick(rng: { number }, list: { any }): any
	local count = #list
	return if count > 0 then list[integer(rng, 1, count)] else nil
end

local function sample(rng: { number }, list: { any }, count: number): { any }
	if not (count >= 0 and count % 1 == 0) then
		error(`sample: cannot take {count} entries`, 2)
	end
	local left, total = table.clone(list), #list
	count = math.min(count, total)
	local picked = table.create(count)
	for i = 1, count do
		local at = integer(rng, i, total)
		picked[i] = left[at]
		left[at] = left[i]
	end
	return picked
end

local function shuffle(rng: { number }, list: { any })
	for i = #list, 2, -1 do
		local at = integer(rng, 1, i)
		list[i], list[at] = list[at], list[i]
	end
end

-- Where the draw falls below the sum of some weights. Whole weights take one even draw. The compiler does the same
-- for weights that it knows, so it makes no difference how they are written.
local function fall(rng: { number }, total: number, isWhole: boolean): number
	return if isWhole and total <= 9007199254740992 then integer(rng, 1, total) - 1 else number(rng, 0, total)
end

local function weighted(rng: { number }, list: { any }, weightOf: (any) -> number): any
	local weights, total, isWhole = table.create(#list), 0, true
	for i, value in list do
		local weight = weightOf(value)
		total += weight
		if not (weight >= 0 and total < math.huge) then
			error(`weighted: {weight} cannot be a weight`, 2)
		end
		weights[i] = weight
		isWhole = isWhole and weight % 1 == 0
	end
	if total == 0 then
		return nil
	end
	-- The sums are the same ones again, so the last of them is the total, which is never drawn.
	local drawn, reached = fall(rng, total, isWhole), 0
	for i, weight in weights do
		reached += weight
		if drawn < reached then
			return list[i]
		end
	end
	return nil
end

-- Which of the weights is drawn. The compiler calls it for weights that are written in place.
local function choose(rng: { number }, ...: number): number
	local total, isWhole = 0, true
	for i = 1, select("#", ...) do
		local weight = select(i, ...)
		total += weight
		if not (weight >= 0 and total < math.huge) then
			error(`weighted: {weight} cannot be a weight`, 2)
		end
		isWhole = isWhole and weight % 1 == 0
	end
	if total == 0 then
		error("weighted: all weights are 0", 2)
	end
	local drawn, reached = fall(rng, total, isWhole), 0
	for i = 1, select("#", ...) do
		reached += (select(i, ...))
		if drawn < reached then
			return i
		end
	end
	return select("#", ...)
end

local function bag(rng: { number }, list: { any })
	if #list == 0 then
		error("bag: the list is empty", 2)
	end
	return { rng = rng, items = table.clone(list), left = 0 }
end

local function draw(from: { rng: { number }, items: { any }, left: number }): any
	local items, left = from.items, from.left
	if left == 0 then
		left = #items
	end
	local at = integer(from.rng, 1, left)
	local item = items[at]
	items[at], items[left] = items[left], item
	from.left = left - 1
	return item
end

-- The natural logarithm, of + - * / alone: the last digit of `math.log` can differ between machines.
-- It is 2 * atanh((x - 1) / (x + 1)), as a series, for the part of `x` that is near 1.
local function ln(x: number): number
	local part, power = math.frexp(x)
	if part < 0.7071067811865476 then
		part *= 2
		power -= 1
	end
	local t = (part - 1) / (part + 1)
	local square = t * t
	local sum = 0
	for n = 23, 1, -2 do
		sum = sum * square + 1 / n
	end
	return power * 0.6931471805599453 + 2 * t * sum
end

-- Marsaglia's polar method.
local function normal(rng: { number }, mean: number, deviation: number): number
	while true do
		local x, y = bits(rng) / 2147483648 - 1, bits(rng) / 2147483648 - 1
		local r = x * x + y * y
		if r < 1 and r > 0 then
			return mean + deviation * (x * math.sqrt(-2 * ln(r) / r))
		end
	end
end

local function inDisk(rng: { number }, radius: number): Vector2
	while true do
		local x, y = bits(rng) / 2147483648 - 1, bits(rng) / 2147483648 - 1
		if x * x + y * y < 1 then
			return Vector2.new(x * radius, y * radius)
		end
	end
end

local function onSphere(rng: { number }): Vector3
	while true do
		local x, y = bits(rng) / 2147483648 - 1, bits(rng) / 2147483648 - 1
		local r = x * x + y * y
		if r < 1 then
			local f = 2 * math.sqrt(1 - r)
			return Vector3.new(x * f, y * f, 1 - 2 * r)
		end
	end
end

local function inCone(rng: { number }, direction: Vector3, angle: number): Vector3
	local x, y, z = direction.X, direction.Y, direction.Z
	local length = math.sqrt(x * x + y * y + z * z)
	if not (length > 0 and length < math.huge) then
		error("inCone: the direction needs a length", 2)
	end
	if not (angle >= 0 and angle <= math.pi) then
		error(`inCone: the angle is in radians, from 0 to pi, and not {angle}`, 2)
	end
	x /= length
	y /= length
	z /= length
	-- 1 - cos(angle), as 2 * sin(angle / 2) ^ 2: the last digit of `math.cos` can differ between machines.
	local half = angle / 2
	local sine = 1
	for n = 22, 2, -2 do
		sine = 1 - sine * half * half / (n * (n + 1))
	end
	sine *= half
	local depth = 2 * sine * sine
	-- Two directions at right angles to it and to each other.
	local side = if z < 0 then -1 else 1
	local a = -1 / (side + z)
	local b = x * y * a
	while true do
		local u, v = bits(rng) / 2147483648 - 1, bits(rng) / 2147483648 - 1
		local r = u * u + v * v
		if r < 1 then
			local along = 1 - r * depth
			local f = math.sqrt(depth * (2 - r * depth))
			u *= f
			v *= f
			return Vector3.new(
				x * along + (1 + side * x * x * a) * u + b * v,
				y * along + side * b * u + (side + y * y * a) * v,
				z * along - side * x * u - y * v
			)
		end
	end
end

local function noise(rng: { number }, options: { size: number?, octaves: number? }?)
	local size = if options and options.size then options.size else 1
	local octaves = if options and options.octaves then options.octaves else 1
	if not (size > 0 and size < math.huge) then
		error(`noise: the size cannot be {size}`, 2)
	end
	if not (octaves >= 1 and octaves <= 32 and octaves % 1 == 0) then
		error(`noise: octaves are a whole number from 1 to 32, and not {octaves}`, 2)
	end
	return {
		x = bits(rng) / 16777216,
		y = bits(rng) / 16777216,
		z = bits(rng) / 16777216,
		size = size,
		octaves = octaves,
	}
end

-- `math.noise` has no seed and repeats every 256: each stream looks at another place of it, and each octave too.
-- It works in single precision, so far from the middle of a map it would lose the digits after the point.
local function at(from: { x: number, y: number, z: number, size: number, octaves: number }, x: number, y: number, z: number?): number
	local size = from.size
	local px, py, pz = (x / size + from.x) % 256, (y / size + from.y) % 256, ((z or 0) / size + from.z) % 256
	local sum, share, total = 0, 1, 0
	for _ = 1, from.octaves do
		sum += math.noise(px, py, pz) * share
		total += share
		share /= 2
		px, py, pz = px * 2 % 256 + 17.31, py * 2 % 256 + 41.77, pz * 2 % 256 + 1.618
	end
	return sum / total
end

local function save(rng: { number }): { number }
	return table.clone(rng)
end

local function restore(state: { number }): { number }
	for i = 1, 4 do
		local word = state[i]
		if type(word) ~= "number" or word % 1 ~= 0 or word < 0 or word > 4294967295 then
			error("restore: this is not what save gave", 2)
		end
	end
	return table.clone(state)
end

local function pity(rule: { chance: number, sureOn: number })
	local first, sureOn = rule.chance, rule.sureOn
	if not (first >= 0 and first <= 1) then
		error(`pity: the chance is from 0 to 1, and not {first}`, 2)
	end
	if not (sureOn >= 1 and sureOn < math.huge and sureOn % 1 == 0) then
		error(`pity: sureOn is a whole number from 1, and not {sureOn}`, 2)
	end
	-- One divided by how many tries a win takes, with the sure one counted in.
	-- For a small chance, `1 - (1 - first) ^ sureOn` would keep few digits or none, so its series stands in.
	local odds = if first * sureOn < 1e-4
		then 1 / (sureOn * (1 - (sureOn - 1) * first / 2 * (1 - (sureOn - 2) * first / 3)))
		else first / (1 - (1 - first) ^ sureOn)
	return { chance = first, sureOn = sureOn, odds = math.clamp(odds, 1 / sureOn, 1) }
end

local function roll(rule: { chance: number, sureOn: number }, rng: { number }, misses: number): boolean
	-- It draws also when the win is sure, so that later draws do not depend on the misses.
	return number(rng) < rule.chance or misses + 1 >= rule.sureOn
end
