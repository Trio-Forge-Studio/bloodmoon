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
	fails(function() return random.stream(1, nil, 2) end, "stream: a seed or a name is a number or a string, and not nil")
	fails(function() return random.stream(true) end, "and not true")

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

	-- Without a seed, another stream each time.
	assert(table.concat(random.stream(), " ") ~= table.concat(random.stream(), " "), "two streams without a seed are the same")

	-- One draw of each kind, to the last digit. These may never change either.
	local r = random.stream("pinned")
	local function digits(...: number): string
		local out = {}
		for _, x in { ... } do
			table.insert(out, string.format("%.17g", x))
		end
		return table.concat(out, " ")
	end
	local disk, sphere = random.inDisk(r, 50), random.onSphere(r)
	local cone = random.inCone(r, (require :: any)("@lune/roblox").Vector3.new(1, 2, -3), 0.5)
	local round = random.bag(r, { 1, 2, 3, 4, 5 })
	local land = random.noise(r, { size = 80, octaves = 4 })
	local pinned = {
		number = digits(random.number(r), random.number(r, 0.8, 1.2)),
		normal = digits(random.normal(r, 0, 1), random.normal(r, 12, 2), random.normal(r, -5, 0.1)),
		sample = digits(table.unpack(random.sample(r, { 1, 2, 3, 4, 5, 6 }, 4))),
		choose = digits(random.choose(r, 1, 2, 3), random.choose(r, 1, 2, 3), random.choose(r, 0.5, 1, 1.5), random.choose(r, 0.5, 1, 1.5)),
		bag = digits(table.unpack(times(10, function() return random.draw(round) end))),
		inDisk = digits(disk.X, disk.Y),
		onSphere = digits(sphere.X, sphere.Y, sphere.Z),
		inCone = digits(cone.X, cone.Y, cone.Z),
		noise = digits(random.at(land, 1, 2), random.at(land, -300, 45.5, 7)),
		after = digits(random.bits(r)),
	}
	for name, want in {
		number = "0.36458933327609921 0.87392882694471763",
		normal = "-0.65172170431004428 12.911915804766799 -5.0319546997871933",
		sample = "1 3 5 2",
		choose = "3 3 2 2",
		bag = "2 3 4 1 5 3 2 1 5 4",
		inDisk = "-6.7145094871520996 -5.5893945693969727",
		onSphere = "0.85527002811431885 0.35241320729255676 -0.37989220023155212",
		inCone = "0.21619388461112976 0.57738816738128662 -0.78732657432556152",
		noise = "-0.19232552647590637 -0.070593136548995974",
		after = "3049091509",
	} do
		assert(pinned[name] == want, `{name}: {pinned[name]} and not {want}`)
	end

	local function near(got: number, want: number, by: number, what: string)
		assert(math.abs(got - want) <= by, `{what}: {got} and not about {want}`)
	end
	-- How far what was drawn is from what was to be expected, at the most: 300000 even draws stay under 0.0036 but one time in 1000.
	local function spread(count: number, what: string, f: () -> number)
		local drawn = times(count, f)
		table.sort(drawn)
		local off = 0
		for i, x in drawn do
			assert(x >= 0 and x <= 1, `{what}: {x}`)
			off = math.max(off, math.abs(x - i / count))
		end
		assert(off * math.sqrt(count) < 1.95, `{what} is uneven: {off}`)
	end

	spread(300000, "number", function() return random.number(loot) end)
	spread(100000, "number from -3 to 5", function() return (random.number(loot, -3, 5) + 3) / 8 end)
	local wins = 0
	for _ = 1, 100000 do
		if random.chance(loot, 0.25) then
			wins += 1
		end
		assert(random.chance(loot, 1) and not random.chance(loot, 0))
	end
	near(wins, 25000, 600, "chance")

	-- Lists.
	local names = { "a", "b", "c", "d" }
	local got: { [any]: number } = {}
	for _ = 1, 40000 do
		local name = random.pick(loot, names)
		got[name] = (got[name] or 0) + 1
	end
	for _, name in names do
		near(got[name], 10000, 400, `pick {name}`)
	end
	assert(random.pick(loot, {}) == nil)
	got = {}
	for _ = 1, 40000 do
		local two = random.sample(loot, names, 2)
		assert(#two == 2 and two[1] ~= two[2])
		local key = two[1] .. two[2]
		got[key] = (got[key] or 0) + 1
	end
	for _, one in names do
		for _, other in names do
			if one ~= other then
				near(got[one .. other], 40000 / 12, 250, `sample {one}{other}`)
			end
		end
	end
	same(names, { "a", "b", "c", "d" }, "the list of a sample")
	assert(#random.sample(loot, names, 9) == 4 and #random.sample(loot, names, 0) == 0 and #random.sample(loot, {}, 3) == 0)
	for _, count in { -1, 0.5, 0 / 0 } do
		fails(function() return random.sample(loot, names, count) end, "sample: cannot take")
	end

	-- Weights.
	local function weights(what: string, draw: (...number) -> number?)
		local counts = { 0, 0, 0, 0, 0 }
		for _ = 1, 100000 do
			counts[draw(0, 70, 0.5, 29.5, 0) :: number] += 1
		end
		assert(counts[1] == 0 and counts[5] == 0, `{what}: a weight of 0 came`)
		near(counts[2], 70000, 600, what)
		near(counts[3], 500, 100, what)
		near(counts[4], 29500, 600, what)
	end
	weights("choose", function(...) return random.choose(loot, ...) end)
	weights("weighted", function(...)
		local all = { ... }
		return random.weighted(loot, { 1, 2, 3, 4, 5 }, function(i) return all[i] end)
	end)
	-- Both are the same draw.
	local one, other = random.stream(5), random.stream(5)
	for _ = 1, 1000 do
		local all = times(4, function() return random.number(loot, 0, 3) end)
		if random.chance(loot, 0.5) then
			for i, weight in all do
				all[i] = math.floor(weight)
			end
			all[2] += 1
		end
		assert(random.choose(one, table.unpack(all)) == random.weighted(other, { 1, 2, 3, 4 }, function(i) return all[i] end))
		same(one, other, "after a weighted draw")
	end
	-- And the same as what the compiler writes for weights that it knows, here with the sums as it writes them.
	local third = random.restore(random.save(one))
	local function alike(weights: { number }, written: (any) -> number)
		local list = table.create(#weights)
		for i in weights do
			list[i] = i
		end
		for _ = 1, 500 do
			local want = written(one)
			local chosen = random.choose(other, table.unpack(weights))
			local taken = random.weighted(third, list, function(i) return weights[i] end)
			assert(chosen == want and taken == want, `{table.concat(weights, ", ")}: {want}, {chosen} and {taken}`)
			same(other, one, "the stream after choose")
			same(third, one, "the stream after weighted")
		end
	end
	alike({ 70, 25, 5 }, function(rng)
		local n = random.integer(rng, 1, 100)
		return if n <= 70 then 1 elseif n <= 95 then 2 else 3
	end)
	alike({ 1, 0, 2, 0 }, function(rng)
		return if random.integer(rng, 1, 3) <= 1 then 1 else 3
	end)
	alike({ 0.5, 0, 1.25 }, function(rng)
		return if random.number(rng, 0, 1.75) < 0.5 then 1 else 3
	end)
	alike({ 0.1, 0.2, 0.7 }, function(rng)
		local n = random.number(rng, 0, 1)
		return if n < 0.1 then 1 elseif n < 0.30000000000000004 then 2 else 3
	end)
	alike({ 4 }, function(rng)
		random.integer(rng, 1, 4)
		return 1
	end)
	-- Up to 2 ^ 53 in all, whole weights are drawn as whole numbers, and above it as others.
	alike({ 4503599627370496, 0, 4503599627370495 }, function(rng)
		return if random.integer(rng, 1, 9007199254740991) <= 4503599627370496 then 1 else 3
	end)
	alike({ 4503599627370496, 4503599627370496 }, function(rng)
		return if random.integer(rng, 1, 9007199254740992) <= 4503599627370496 then 1 else 2
	end)
	alike({ 4503599627370496, 4503599627370498 }, function(rng)
		return if random.number(rng, 0, 9007199254740994) < 4503599627370496 then 1 else 2
	end)
	assert(random.choose(loot, 0, 2 ^ 53, 0) == 2 and random.choose(loot, 0, 2 ^ 60, 0) == 2 and random.choose(loot, 0, 1e-300, 0) == 2)
	assert(random.weighted(loot, {}, function() return 1 end) == nil and random.weighted(loot, { 1 }, function() return 0 end) == nil)
	for _, weight in { -1, 0 / 0, math.huge, -math.huge } do
		fails(function() return random.choose(loot, 1, weight) end, "weighted: ")
		fails(function() return random.weighted(loot, { 1 }, function() return weight end) end, "cannot be a weight")
	end
	fails(function() return random.choose(loot, 0, 0) end, "weighted: all weights are 0")
	fails(function() return random.choose(loot, 1e308, 1e308) end, "weighted: 1e+308 cannot be a weight")

	-- A bag gives each entry once a round, in every order.
	local pieces = random.bag(loot, { "x", "y", "z" })
	got = {}
	for _ = 1, 30000 do
		local round = times(3, function() return random.draw(pieces) end)
		local key = table.concat(round)
		got[key] = (got[key] or 0) + 1
		table.sort(round)
		same(round, { "x", "y", "z" }, "a round of a bag")
	end
	for _, key in { "xyz", "xzy", "yxz", "yzx", "zxy", "zyx" } do
		near(got[key], 5000, 300, `a bag in the order {key}`)
	end
	fails(function() return random.bag(loot, {}) end, "bag: the list is empty")

	-- The logarithm, and what is made with it.
	for _ = 1, 200000 do
		local x = random.number(loot) * 2 ^ random.integer(loot, -60, 1)
		if x > 0 then
			local want = math.log(x)
			assert(math.abs(random.ln(x) - want) <= 4e-16 * math.max(math.abs(want), 0.5), `ln {x}: {random.ln(x)} and not {want}`)
		end
	end
	assert(random.ln(1) == 0)
	local sum, squares, fourth, within = 0, 0, 0, 0
	for _ = 1, 400000 do
		local x = (random.normal(loot, 12, 2) - 12) / 2
		sum += x
		squares += x * x
		fourth += x ^ 4
		if math.abs(x) < 1 then
			within += 1
		end
	end
	near(sum / 400000, 0, 0.006, "normal: mean")
	near(squares / 400000, 1, 0.009, "normal: variance")
	near(fourth / 400000, 3, 0.06, "normal: 4th moment")
	near(within / 400000, 0.6826895, 0.0025, "normal: within one deviation")

	-- Places. A Vector2 and a Vector3 hold single precision.
	spread(100000, "inDisk: radius", function()
		local v = random.inDisk(loot, 50)
		return math.min((v.X * v.X + v.Y * v.Y) / 2500, 1)
	end)
	spread(100000, "inDisk: angle", function()
		local v = random.inDisk(loot, 50)
		return math.atan2(v.Y, v.X) / (2 * math.pi) + 0.5
	end)
	for _, axis in { "X", "Y", "Z" } do
		spread(100000, `onSphere: {axis}`, function()
			local v = random.onSphere(loot)
			near(v.Magnitude, 1, 1e-6, "onSphere: length")
			return math.clamp((v[axis] + 1) / 2, 0, 1)
		end)
	end
	local V: any = (require :: any)("@lune/roblox").Vector3
	for _, direction in { V.new(0, 0, 1), V.new(0, 0, -1), V.new(3, -6, 1.5), V.new(-1, 0, 0), V.new(0.001, 0, -40) } do
		local unit = direction.Unit
		local side = unit:Cross(V.new(0.3, 1, 0.2)).Unit
		local up = unit:Cross(side)
		for _, angle in { 0.05, 1, math.pi / 2, math.pi } do
			local what = `inCone {direction}, {angle}`
			spread(20000, what, function()
				local v = random.inCone(loot, direction, angle)
				near(v.Magnitude, 1, 1e-6, `{what}: length`)
				return math.clamp((1 - v:Dot(unit)) / (1 - math.cos(angle)), 0, 1)
			end)
			spread(20000, `{what}: angle`, function()
				local v = random.inCone(loot, direction, angle)
				return math.atan2(v:Dot(side), v:Dot(up)) / (2 * math.pi) + 0.5
			end)
		end
		near(random.inCone(loot, direction, 0):Dot(unit), 1, 1e-6, "inCone 0")
	end
	fails(function() return random.inCone(loot, V.zero, 1) end, "inCone: the direction needs a length")
	for _, angle in { -1, 3.2, 0 / 0 } do
		fails(function() return random.inCone(loot, V.new(1, 0, 0), angle) end, "inCone: the angle is in radians")
	end

	-- Noise: within its limits, near to its neighbours, and another place for each stream.
	local hills, others = random.noise(random.stream(1), { size = 80, octaves = 4 }), random.noise(random.stream(2), { size = 80, octaves = 4 })
	local least, most, apart = 0, 0, 0
	for _ = 1, 20000 do
		local x, z = random.number(loot, -5000, 5000), random.number(loot, -5000, 5000)
		local height = random.at(hills, x, z)
		least, most = math.min(least, height), math.max(most, height)
		near(random.at(hills, x + 0.01, z), height, 0.005, "noise beside")
		apart += math.abs(height - random.at(others, x, z))
	end
	assert(least > -1.1 and least < -0.4 and most < 1.1 and most > 0.4, `noise from {least} to {most}`)
	assert(apart / 20000 > 0.1, "two seeds give the same hills")
	assert(random.at(hills, 3, 4) == random.at(hills, 3, 4, 0) and random.at(hills, 3, 4) ~= random.at(hills, 3, 4, 30))
	assert(random.noise(loot).size == 1 and random.noise(loot, {}).octaves == 1)
	-- It is as smooth far away as it is here.
	near(random.at(hills, 80 * 256 * 1e6 + 3, 4), random.at(hills, 3, 4), 1e-4, "noise far away")
	fails(function() return random.noise(loot, { size = 0 }) end, "noise: the size cannot be 0")
	fails(function() return random.noise(loot, { octaves = 1.5 }) end, "noise: octaves are")

	-- A stream goes on where it was saved, and what was saved stays.
	local kept = random.save(loot)
	local first = times(20, function() return random.bits(loot) end)
	same(times(20, (function()
		local again = random.restore(kept)
		return function() return random.bits(again) end
	end)()), first, "restore")
	same(random.restore(kept), kept, "what was saved")
	for _, state in { {}, { 1, 2, 3 }, { 1, 2, 3, 0.5 }, { 1, 2, 3, -1 }, { 1, 2, 3, 2 ^ 32 }, { 1, 2, 3, "4" } } :: { { any } } do
		fails(function() return random.restore(state) end, "restore: this is not what save gave")
	end

	-- The odds of a rule are those that come out.
	near(random.pity({ chance = 0.01, sureOn = 100 }).odds, 0.0157737, 1e-6, "1 %, sure on 100")
	near(random.pity({ chance = 0.05, sureOn = 20 }).odds, 0.0779406, 1e-6, "5 %, sure on 20")
	assert(random.pity({ chance = 1e-30, sureOn = 4 }).odds == 0.25)
	assert(random.pity({ chance = 0, sureOn = 4 }).odds == 0.25 and random.pity({ chance = 1, sureOn = 4 }).odds == 1)
	-- Never less than the sure win alone gives, and never above 1, also where the digits run out.
	for _, chance in { 1e-300, 1e-17, 1e-16, 1e-15, 1e-9, 1e-6, 1e-5, 9.9e-5, 1.01e-4, 1e-3, 0.1, 0.3, 0.9999999 } do
		assert(random.pity({ chance = chance, sureOn = 1 }).odds == 1, "a sure win has the odds 1")
		for _, sureOn in { 2, 3, 10, 99, 100, 1000 } do
			-- How many tries a win takes, added up one by one.
			local tries, left = 0, 1
			for _ = 1, sureOn do
				tries += left
				left *= 1 - chance
			end
			local odds = random.pity({ chance = chance, sureOn = sureOn }).odds
			assert(odds >= 1 / sureOn and odds <= 1, "odds within their limits")
			near(odds * tries, 1, 1e-10, `{chance}, sure on {sureOn}`)
		end
	end
	local rule, misses, won = random.pity({ chance = 0.05, sureOn = 20 }), 0, 0
	for _ = 1, 400000 do
		if random.roll(rule, loot, misses) then
			won += 1
			misses = 0
		else
			misses += 1
			assert(misses < 20, "the sure win did not come")
		end
	end
	near(won / 400000, rule.odds, 0.0015, "odds")
	fails(function() return random.pity({ chance = 1.5, sureOn = 4 }) end, "pity: the chance is from 0 to 1")
	fails(function() return random.pity({ chance = 0.5, sureOn = 0 }) end, "pity: sureOn is a whole number from 1")
end
