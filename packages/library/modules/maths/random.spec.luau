local function same(got: { any }, want: { any }, what: string)
	local a, b = table.concat(got, " "), table.concat(want, " ")
	assert(a == b, `{what}: {a} and not {b}`)
end

local function times(n: number, f: () -> any): { any }
	local out = table.create(n)
	for i = 1, n do
		out[i] = f()
	end
	return out
end

local function fails(f: () -> any, text: string)
	local ok, why = pcall(f)
	assert(not ok and string.find(tostring(why), text, 1, true), `{text}: {why}`)
end

return function(random: any)
	-- The published numbers of sfc32: the test of the Rust crate rand_sfc, made with PractRand. The first 15 are for seeding.
	local state = { 0, 2, 1, 1 }
	times(15, function() return random.bits(state) end)
	same(times(8, function() return random.bits(state) end),
		{ 0x03B80BB8, 0xA87DBC7E, 0x1787178C, 0x4C7B7234, 0xC65DADE2, 0x2C692349, 0xF52C2153, 0xDF098072 }, "sfc32")

	-- These may never change: games keep worlds made from a seed. A better way to draw gets a new name.
	local loot = random.stream(42, "loot")
	same(loot, { 2611502405, 2296392040, 2222027676, 33 }, "the state of a stream")
	same(times(12, function() return random.integer(loot, 1, 6) end), { 1, 2, 1, 4, 2, 5, 4, 4, 1, 3, 4, 3 }, "dice")
	same(times(3, function() return random.integer(loot, 1, 2 ^ 50) end), { 295340799191615, 956767746950718, 388536770847037 }, "large numbers")
	local cards = { 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 }
	random.shuffle(loot, cards)
	same(cards, { 3, 5, 10, 2, 6, 7, 4, 8, 1, 9 }, "cards")

	-- Every seed and name counts, and where one ends.
	local seen = {}
	for _, names in {
		{ 1 }, { 2 }, { -1 }, { 0.5 }, { 2 ^ 53 }, { "1" }, { "" }, { 1, "" }, { 1, "a" }, { 1, "b" }, { 1, "ab" }, { 1, "a", "b" },
		{ 1, "a", 1 }, { 1, "a1" }, { 1, 2, 3 }, { 1, 3, 2 }, { "abcd" }, { "abcde" }, { "abcd\0" }, { math.huge },
	} :: { { any } } do
		local key = table.concat(random.stream(table.unpack(names)), " ")
		assert(not seen[key], `{table.concat(names, ", ")} is as another`)
		seen[key] = true
	end
	same(random.stream(-0), random.stream(0), "-0")
	fails(function() return random.stream(0 / 0) end, "stream: NaN cannot be a seed or a name")

	-- Each number comes as often as the others. With 5 degrees of freedom, 30 is one in 70000.
	local counts = table.create(6, 0)
	for _ = 1, 600000 do
		counts[random.integer(loot, 1, 6)] += 1
	end
	local off = 0
	for _, n in counts do
		off += (n - 100000) ^ 2 / 100000
	end
	assert(off < 30, `dice are uneven: {off}`)
	-- One product alone would give the thirds 25, 37.5 and 37.5 % here.
	local thirds = { 0, 0, 0 }
	for _ = 1, 300000 do
		thirds[random.integer(loot, 0, 3 * 2 ^ 30 - 1) % 3 + 1] += 1
	end
	for _, n in thirds do
		assert(math.abs(n - 100000) < 1500, `thirds are uneven: {n}`)
	end
	for _, range in { { 5, 5 }, { -3, 3 }, { 0, 2097151 }, { 0, 2097152 }, { 1, 2 ^ 32 }, { -2 ^ 52, 2 ^ 52 - 1 } } do
		for _ = 1, 2000 do
			local n = random.integer(loot, range[1], range[2])
			assert(n >= range[1] and n <= range[2] and n % 1 == 0, `{n} is not in {range[1]} to {range[2]}`)
		end
	end
	for _, range in { { 2, 1 }, { 0.5, 2 }, { 0, 0 / 0 }, { 0, math.huge } } do
		fails(function() return random.integer(loot, range[1], range[2]) end, "integer: there are no whole numbers from")
	end

	-- Each of the six orders of three cards.
	local orders = {}
	for _ = 1, 60000 do
		local three = { "a", "b", "c" }
		random.shuffle(loot, three)
		local key = table.concat(three)
		orders[key] = (orders[key] or 0) + 1
	end
	local kinds = 0
	for _, n in orders do
		kinds += 1
		assert(math.abs(n - 10000) < 500, `orders are uneven: {n}`)
	end
	assert(kinds == 6)
	random.shuffle(loot, {})
end
