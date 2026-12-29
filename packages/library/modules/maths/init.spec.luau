local roblox = require("@lune/roblox")
local Vector2, Vector3, CFrame = roblox.Vector2, roblox.Vector3, roblox.CFrame

local function fails(f: () -> any, text: string)
	local ok, why = pcall(f)
	assert(not ok and string.find(tostring(why), text, 1, true), `{text}: {why}`)
end

return function(maths: any)
	-- As text: the shortest digits that give the number back, and -0 is not 0.
	for _, case in {
		{ 12.34, 0.1, "12.3" }, { 0.31, 0.1, "0.3" }, { 0.7, 0.1, "0.7" }, { 17, 5, "15" }, { -17, 5, "-15" }, { 18, 5, "20" },
		{ 0.9, 0.3, "0.9" }, { 3.4, 1.1, "3.3" }, { 7, 2.5, "7.5" }, { 0.07, 0.01, "0.07" }, { 1.1, 0.05, "1.1" }, { 123456.789, 0.001, "123456.789" },
		-- Halves go away from zero, also those that no number holds exactly.
		{ 2.5, 1, "3" }, { -2.5, 1, "-3" }, { 0.5, 1, "1" }, { 0.15, 0.1, "0.2" }, { -0.15, 0.1, "-0.2" }, { 1.005, 0.01, "1.01" }, { 2.675, 0.01, "2.68" },
		{ 0.35, 0.1, "0.4" }, { 0.375, 0.25, "0.5" }, { 0.49, 1, "0" }, { 0.4999999, 1, "0" }, { 0.1499999, 0.1, "0.1" },
		{ -0.04, 0.1, "0" }, { -0.2, 1, "0" }, { 0, 0.1, "0" }, { 0.3, 0, "0.3" }, { 1.5, 0, "1.5" }, { 4, 10, "0" },
		-- Steps with no short decimals, and far out.
		{ 0.99, 1 / 3, "1" }, { 0.7, 1 / 3, "0.6666666666666666" }, { 3, math.pi, "3.141592653589793" }, { 1e-9, 1e-9, "1e-09" },
		{ 123456789012, 1, "123456789012" }, { 9007199254740991, 1, "9007199254740991" }, { 2 ^ 49 + 0.25, 1, "562949953421312" },
		{ 1e300, 0.1, "1e+300" }, { 1e300, 1e299, "1e+300" }, { 1e10, 1e-300, "10000000000" }, { math.huge, 0.1, "inf" }, { -math.huge, 5, "-inf" },
	} do
		local got = maths.roundTo(case[1], case[2])
		assert(tostring(got) == case[3], `roundTo({case[1]}, {case[2]}) is {got}`)
	end
	assert(maths.roundTo(0 / 0, 1) ~= maths.roundTo(0 / 0, 1))
	for _, step in { -1, 0 / 0, math.huge } do
		fails(function() return maths.roundTo(1, step) end, "roundTo: the step cannot be")
	end
	-- Against whole numbers: k and a bit less than half a step more give k steps, written with as many digits as the step has.
	local rng = 7
	local function draw(below: number): number
		rng = (rng * 1103515245 + 12345) % 2147483648
		return rng // 7 % below
	end
	for _ = 1, 200000 do
		local digits, units, k = draw(7), draw(400) + 1, draw(200001) - 100000
		local scale = 10 ^ digits
		local want = k * units / scale
		local got = maths.roundTo((k + (draw(999) - 499) / 1000) * units / scale, units / scale)
		assert(got == want, `{units} / {scale}, {k} times: {got} and not {want}`)
		assert(maths.roundTo(got, units / scale) == got)
	end

	for _, case in {
		{ 0, 10, 3, 3 }, { 10, 0, 3, 7 }, { 9, 10, 3, 10 }, { 7, 10, 3, 10 }, { -5, -9, 1.5, -6.5 }, { 4, 4, 0, 4 }, { 4, 9, 0, 4 },
		{ 1, 2, math.huge, 2 }, { 0, math.huge, 5, 5 }, { 0.1, 0.3, 0.2, 0.3 },
	} do
		local got = maths.moveTowards(case[1], case[2], case[3])
		assert(got == case[4], `moveTowards({case[1]}, {case[2]}, {case[3]}) is {got}`)
	end
	for _ = 1, 100000 do
		local from, to = (draw(2001) - 1000) / 7, (draw(2001) - 1000) / 7
		local now, steps = from, 0
		while now ~= to do
			local next = maths.moveTowards(now, to, 45.1)
			assert(next == to or math.abs(math.abs(next - now) - 45.1) < 1e-12)
			assert((to - next) * (to - from) >= 0, "went past it")
			now = next
			steps += 1
		end
		assert(math.abs(steps - math.ceil(math.abs(to - from) / 45.1)) <= 1)
	end
	for _, most in { -1, 0 / 0 } do
		fails(function() return maths.moveTowards(1, 2, most) end, "moveTowards: it cannot go")
		fails(function() return maths.moveTowardsVector(Vector3.zero, Vector3.one, most) end, "moveTowards: it cannot go")
	end
	assert(maths.moveTowardsVector(Vector3.new(1, 2, 3), Vector3.new(1, 2, 13), 4) == Vector3.new(1, 2, 7))
	assert(maths.moveTowardsVector(Vector2.new(0, 0), Vector2.new(30, 40), 5) == Vector2.new(3, 4))
	assert(maths.moveTowardsVector(Vector3.new(1, 2, 3), Vector3.new(1, 2, 4), 4) == Vector3.new(1, 2, 4))
	assert(maths.moveTowardsVector(Vector3.zero, Vector3.zero, 0) == Vector3.zero)
	assert(maths.moveTowardsVector(Vector3.zero, Vector3.one, 0) == Vector3.zero)

	-- Half of the way after the half-life, in however many steps, and the place itself at last.
	assert(maths.damp(10, 20, 0.5, 0.5) == 15 and maths.damp(10, 20, 0.5, 1) == 17.5 and maths.damp(-3, 5, 2, 2) == 1)
	for _, rate in { 15, 30, 59, 144, 1000 } do
		local x, p, turned = 100, Vector3.new(100, 0, -8), CFrame.new(8, 0, 0)
		local goal = CFrame.new(0, 4, 0) * CFrame.Angles(0, 2, 0)
		for _ = 1, 2 * rate do
			x = maths.damp(x, 20, 0.4, 1 / rate)
			p = maths.damp(p, Vector3.new(20, 40, -8), 0.4, 1 / rate)
			turned = maths.dampCFrame(turned, goal, 0.4, 1 / rate)
		end
		-- Two seconds are five half-lives.
		assert(math.abs(x - 22.5) < 1e-9, `{rate} frames a second: {x}`)
		assert((p - Vector3.new(22.5, 38.75, -8)).Magnitude < 1e-3, `{rate} frames a second: {p}`)
		local want = CFrame.new(0.25, 3.875, 0) * CFrame.Angles(0, 2 - 2 / 32, 0)
		assert((turned.Position - want.Position).Magnitude < 1e-3 and (turned.LookVector - want.LookVector).Magnitude < 2e-3, `{rate} frames a second: {turned}`)
	end
	assert(maths.damp(0.1, 0.3, 0.2, 0) == 0.1 and maths.damp(0.1, 0.3, 0, 0) == 0.1 and maths.damp(0.1, 0.3, 0, 0.01) == 0.3)
	assert(maths.damp(0.1, 0.3, 0.2, 1e9) == 0.3 and maths.damp(0.1, 0.3, 0.2, math.huge) == 0.3 and maths.damp(0.1, 0.3, math.huge, 1) == 0.1)
	assert(maths.damp(Vector2.new(0, 8), Vector2.new(4, 0), 1, 1) == Vector2.new(2, 4))
	local a, b = CFrame.new(1, 2, 3), CFrame.new(5, 6, 7) * CFrame.Angles(1, 0, 0)
	assert(maths.dampCFrame(a, b, 0.2, 0) == a and maths.dampCFrame(a, b, 0, 0.1) == b)
	for _, wrong in { { -1, 0.1 }, { 0 / 0, 0.1 }, { 0.1, -1 }, { 0.1, 0 / 0 } } do
		fails(function() return maths.damp(0, 1, wrong[1], wrong[2]) end, "damp: the half-life cannot be")
		fails(function() return maths.dampCFrame(a, b, wrong[1], wrong[2]) end, "damp: the half-life cannot be")
	end
end
