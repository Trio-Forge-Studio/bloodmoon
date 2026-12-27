local roblox = require("@lune/roblox")
local Vector3, CFrame = roblox.Vector3, roblox.CFrame

local function v(x: number, y: number, z: number): any
	return Vector3.new(x, y, z)
end

local function fails(f: () -> any, text: string)
	local ok, why = pcall(f)
	assert(not ok and string.find(tostring(why), text, 1, true), `{text}: {why}`)
end

local GENTLE = { v(0, 5, 0), v(40, 8, 5), v(78, 14, 20), v(110, 10, 48), v(120, 5, 90), v(100, 3, 128), v(60, 6, 140), v(20, 12, 130), v(-20, 9, 118) }
-- Gaps from 3 to 90 studs, and hairpins.
local SHARP = { v(0, 0, 0), v(60, 0, 0), v(63, 0, 4), v(0, 0, 9), v(-4, 2, 12), v(80, 2, 20), v(82, 20, 21), v(85, 3, 24), v(30, 0, 60), v(33, 0, 60), v(33, 0, 90) }
local CIRCUIT = { v(0, 0, 0), v(80, 4, -10), v(150, 12, 20), v(160, 10, 80), v(100, 4, 90), v(90, 2, 140), v(20, 0, 150), v(-30, 0, 80) }
-- A flat figure of eight, whose halves cross in one point.
local EIGHT = { v(0, 0, 0), v(50, 0, 40), v(100, 0, 0), v(50, 0, -40), v(0, 0, 0), v(-50, 0, 40), v(-100, 0, 0), v(-50, 0, -40) }
-- A loop of a roller coaster, 12 studs to the side.
local LOOP = { v(-80, 0, 0), v(-40, 0, 0) }
for i = 0, 12 do
	local a = i / 12 * 2 * math.pi
	table.insert(LOOP, v(20 * math.sin(a), 20 - 20 * math.cos(a), i))
end
table.insert(LOOP, v(40, 0, 12))
table.insert(LOOP, v(80, 0, 12))

-- Slow and simple: a piece in plain numbers, and its length by Simpson's rule in many steps.
local function numbers(curve: any, i: number): { { number } }
	local out = {}
	for k, axis in { "X", "Y", "Z" } do
		out[k] = { curve.d[i][axis], curve.c[i][axis], curve.b[i][axis], curve.a[i][axis] }
	end
	return out
end
local function speedAt(piece: { { number } }, u: number): number
	local sum = 0
	for _, p in piece do
		sum += (p[2] + u * (2 * p[3] + 3 * u * p[4])) ^ 2
	end
	return math.sqrt(sum)
end
local function slowLength(piece: { { number } }, to: number): number
	local sum, steps = 0, 600
	for k = 1, steps do
		sum += speedAt(piece, (k - 1) / steps * to) + 4 * speedAt(piece, (k - 0.5) / steps * to) + speedAt(piece, k / steps * to)
	end
	return sum * to / steps / 6
end

return function(spline: any)
	local function catmull(points: { any }, closed: boolean?): any
		return spline.catmullRom(points, { closed = closed })
	end
	local function near(a: any, b: any, most: number, what: string)
		assert((a - b).Magnitude <= most, `{what}: {a} and not {b}`)
	end

	-- Catmull-Rom is what Barry and Goldman's pyramid of lines gives, with gaps of the square root of the distances.
	local curve = catmull(SHARP)
	for i = 2, #SHARP - 2 do
		local p = { SHARP[i - 1], SHARP[i], SHARP[i + 1], SHARP[i + 2] }
		local t = { 0 }
		for k = 2, 4 do
			t[k] = t[k - 1] + math.sqrt((p[k] - p[k - 1]).Magnitude)
		end
		for k = 0, 10 do
			local at = t[2] + (t[3] - t[2]) * k / 10
			local row = p
			for width = 1, 2 do
				local next = {}
				for n = 1, #row - 1 do
					next[n] = row[n]:Lerp(row[n + 1], (at - t[n]) / (t[n + width] - t[n]))
				end
				row = next
			end
			near(spline.placeOf(curve, i, k / 10), row[1]:Lerp(row[2], (at - t[2]) / (t[3] - t[2])), 1e-4, "Barry and Goldman")
		end
	end
	-- And Bézier what de Casteljau's gives.
	local handles = { v(0, 0, 0), v(100, 60, 0), v(1, 60, 0), v(100, 0, 0), v(200, -60, 0), v(90, 0, 30), v(70, 0, 30) }
	curve = spline.bezier(handles)
	assert(curve.pieces == 2)
	for k = 0, 20 do
		local row = { handles[4], handles[5], handles[6], handles[7] }
		while #row > 1 do
			local next = {}
			for n = 1, #row - 1 do
				next[n] = row[n]:Lerp(row[n + 1], k / 20)
			end
			row = next
		end
		near(spline.placeOf(curve, 2, k / 20), row[1], 1e-4, "de Casteljau")
	end

	-- Studs are studs: the length up to each place, against the slow sum.
	for name, case in {
		gentle = { catmull(GENTLE), 1e-4 }, circuit = { catmull(CIRCUIT, true), 1e-4 }, loop = { catmull(LOOP), 1e-4 }, sharp = { catmull(SHARP), 0.04 },
		cusp = { spline.bezier({ v(0, 0, 0), v(100, 60, 0), v(1, 60, 0), v(100, 0, 0) }), 0.04 }, stops = { spline.bezier({ v(0, 0, 0), v(0, 0, 0), v(60, 0, 40), v(100, 0, 0) }), 0.04 },
		road = { spline.rounded(GENTLE, { radius = 12 }), 1e-4 }, block = { spline.rounded({ v(0, 0, 0), v(90, 0, 0), v(90, 0, 60), v(0, 0, 60) }, { radius = 12, closed = true }), 1e-4 },
	} :: { [string]: { any } } do
		local c, most = case[1], case[2]
		local before, pieces = {}, {}
		local sum = 0
		for i = 1, c.pieces do
			before[i], pieces[i] = sum, numbers(c, i)
			sum += slowLength(pieces[i], 1)
		end
		assert(math.abs(sum - c.length) < 2e-3, `{name} is {c.length} long and not {sum}`)
		local last
		for k = 0, 60 do
			local studs = c.length * k / 60 * (1 - 1e-12)
			local i, u = spline.locate(c, studs)
			assert(math.abs(before[i] + slowLength(pieces[i], u) - studs) <= most + 2e-3, `{name}: the place at {studs}`)
			local place, ahead = spline.positionAt(c, studs), spline.directionAt(c, studs)
			assert(math.abs(ahead.Magnitude - 1) < 1e-5)
			assert(not last or (place - last).Magnitude <= c.length / 60 + 2 * most + 1e-3, `{name} jumps at {studs}`)
			last = place
			for _, frame in { spline.cframeAt(c, studs), spline.carriedCFrameAt(c, studs) } do
				near(frame.Position, place, 1e-4, name)
				near(frame.LookVector, ahead, 1e-3, name)
				near(frame.RightVector:Cross(frame.UpVector), -frame.LookVector, 1e-3, name)
			end
			assert(math.abs(spline.cframeAt(c, studs).RightVector.Y) < 1e-4, `{name} is not level at {studs}`)
		end
	end

	-- The ends of an open curve, and round a closed one.
	local open, closed = catmull(GENTLE), catmull(CIRCUIT, true)
	near(spline.positionAt(open, 0), GENTLE[1], 1e-4, "start")
	near(spline.positionAt(open, -5), GENTLE[1], 1e-4, "before the start")
	near(spline.positionAt(open, 1e9), GENTLE[9], 1e-4, "past the end")
	near(spline.positionAt(open, math.huge), GENTLE[9], 1e-4, "far past the end")
	near(spline.positionAt(closed, 0), CIRCUIT[1], 1e-4, "start of a closed one")
	near(spline.positionAt(closed, -5), spline.positionAt(closed, closed.length - 5), 1e-3, "before the start of a closed one")
	near(spline.positionAt(closed, 7 * closed.length + 12), spline.positionAt(closed, 12), 1e-3, "round and round")
	near(spline.directionAt(closed, 0), spline.directionAt(closed, closed.length - 1e-6), 1e-3, "the seam")
	for name in { positionAt = 1, directionAt = 1, cframeAt = 1, carriedCFrameAt = 1 } do
		fails(function() return spline[name](open, 0 / 0) end, `{name}: nan is no distance along a curve`)
		fails(function() return spline[name](closed, math.huge) end, `{name}: inf is no distance along a curve`)
	end

	-- Few points, points in one place, and points that are none.
	near(spline.positionAt(catmull({ v(0, 0, 0), v(10, 0, 0) }), 4), v(4, 0, 0), 1e-4, "two points")
	near(spline.positionAt(catmull({ v(0, 0, 0), v(10, 0, 0), v(10, 0, 0) }, true), 14), v(6, 0, 0), 1e-4, "there and back")
	near(spline.positionAt(catmull({ v(0, 0, 0), v(10, 0, 0), v(10, 0, 0), v(20, 0, 0) }), 14), v(14, 0, 0), 1e-4, "one of them twice")
	assert(math.abs(catmull({ v(0, 0, 0), v(30, 0, 0), v(30, 0, 30), v(0, 0, 0) }, true).length - catmull({ v(0, 0, 0), v(30, 0, 0), v(30, 0, 30) }, true).length) < 1e-6)
	local still = { v(5, 5, 5), v(5, 5, 5), v(5, 5, 5) }
	for _, c in { catmull(still), catmull(still, true), spline.rounded(still, { radius = 3 }), spline.rounded(still, { radius = 3, closed = true }), spline.bezier(still, { closed = true }) } do
		assert(c.length == 0)
		near(spline.positionAt(c, 3), v(5, 5, 5), 0, "all in one place")
		near(spline.carriedCFrameAt(c, 3).Position, v(5, 5, 5), 0, "all in one place")
		assert(spline.nearest(c, v(1, 2, 3)) == 0 and spline.nearestAround(c, v(1, 2, 3), 1) == 0)
		assert(spline.at(spline.bank(c, { speed = 50, most = 1, over = 10 }), 3) == 0)
	end
	fails(function() return catmull({ v(1, 1, 1) }) end, "catmullRom: a curve needs at least 2 points, and this has 1")
	fails(function() return catmull({ v(1, 1, 1), v(2, 1, 1) }, true) end, "catmullRom: a closed curve needs at least 3 points, and this has 2")
	fails(function() return catmull({ v(1, 1, 1), v(0 / 0, 1, 1) }) end, "catmullRom: points[1] is not a place")
	fails(function() return catmull({ v(math.huge, 1, 1), v(1, 1, 1) }) end, "catmullRom: points[0] is not a place")
	fails(function() return spline.bezier({ v(1, 1, 1), v(2, 1, 1), v(3, 1, 1) }) end, "bezier: a curve needs 3 points for each piece, an end and two handles, and the last end, and this has 3")
	fails(function() return spline.bezier(handles, { closed = true }) end, "bezier: a closed curve needs 3 points for each piece, an end and two handles, and this has 7")
	fails(function() return spline.rounded({ v(1, 1, 1) }, { radius = 1 }) end, "rounded: a curve needs at least 2 points")
	fails(function() return spline.rounded(GENTLE, { radius = -1 }) end, "rounded: the radius cannot be -1")
	fails(function() return spline.rounded(GENTLE, { radius = 0 / 0 }) end, "rounded: the radius cannot be nan")

	-- Corners: a quarter of a circle, none, too little room for it, and straight back.
	local corner = spline.rounded({ v(0, 0, 0), v(100, 0, 0), v(100, 0, 100) }, { radius = 20 })
	assert(corner.pieces == 3 and math.abs(corner.length - (160 + 10 * math.pi)) < 0.01)
	for k = 0, 10 do
		local place = spline.positionAt(corner, 80 + math.pi * k)
		assert(math.abs((place - v(80, 0, 20)).Magnitude - 20) < 0.01, `the arc is off at {place}`)
	end
	assert(math.abs(spline.rounded({ v(0, 0, 0), v(100, 0, 0), v(100, 0, 100) }, { radius = 0 }).length - 200) < 1e-4)
	local tight = spline.rounded({ v(0, 0, 0), v(100, 0, 0), v(100, 0, 10), v(0, 0, 10) }, { radius = 20 })
	assert(math.abs(tight.length - (190 + 5 * math.pi)) < 0.01, `{tight.length}`)
	assert(math.abs(spline.rounded({ v(0, 0, 0), v(50, 0, 0), v(0, 0, 0) }, { radius = 20 }).length - 100) < 1e-4)
	local block = spline.rounded({ v(0, 0, 0), v(90, 0, 0), v(90, 0, 60), v(0, 0, 60) }, { radius = 10, closed = true })
	assert(block.pieces == 8 and math.abs(block.length - (300 - 80 + 20 * math.pi)) < 0.01)
	near(spline.positionAt(block, 0), v(10, 0, 0), 1e-4, "behind the first corner")

	-- In a loop, the carried frame turns over with the curve and does not twist about it.
	local loop = catmull(LOOP)
	local upside, before = false, spline.carriedCFrameAt(loop, 0)
	for studs = 0.5, loop.length, 0.5 do
		local now = spline.carriedCFrameAt(loop, studs)
		upside = upside or now.UpVector.Y < -0.9
		-- What the up turned to the side, seen by the frame before.
		assert(math.abs(before.RightVector:Dot(now.UpVector)) < 0.003, `twists at {studs}`)
		before = now
	end
	assert(upside)
	local up = spline.carriedCFrameAt(catmull({ v(0, 0, 0), v(0, 40, 0), v(0, 80, 0) }), 20)
	near(up.LookVector, v(0, 1, 0), 1e-5, "straight up")
	-- A piece of no length has no way ahead, and the next one may go anywhere.
	local stop = v(0, 10, 0)
	local hooked = spline.carriedCFrameAt(spline.bezier({ stop, stop, stop, stop, v(0, -30, 0), v(10, 10, 70), v(0, 30, 0) }), 0)
	assert(math.abs(hooked.UpVector.Magnitude - 1) < 1e-5)
	assert(spline.nearest(catmull({ v(0, 0, 0), v(90, 0, 0) }), v(200, 5, 0)) == 90)
	local first, last = spline.carriedCFrameAt(closed, 0), spline.carriedCFrameAt(closed, closed.length - 1e-6)
	near(first.UpVector, last.UpVector, 1e-3, "the up after a round")

	-- The nearest place, against 400 samples of each piece.
	local seed = 5
	local function draw(low: number, high: number): number
		seed = (seed * 1103515245 + 12345) % 2147483648
		return low + (high - low) * (seed // 8) / 268435456
	end
	for name, c in { gentle = open, circuit = closed, sharp = catmull(SHARP), eight = catmull(EIGHT, true), corner = corner, loop = loop } do
		local samples = {}
		for i = 1, c.pieces do
			local x, y, z = table.unpack(numbers(c, i))
			for k = 0, 400 do
				local u = k / 400
				table.insert(samples, { x[1] + u * (x[2] + u * (x[3] + u * x[4])), y[1] + u * (y[2] + u * (y[3] + u * y[4])), z[1] + u * (z[2] + u * (z[3] + u * z[4])) })
			end
		end
		for _ = 1, 60 do
			local from = samples[math.floor(draw(1, #samples))]
			local x, y, z = from[1] + draw(-25, 25), from[2] + draw(-25, 25), from[3] + draw(-25, 25)
			local best = math.huge
			for _, s in samples do
				best = math.min(best, (s[1] - x) ^ 2 + (s[2] - y) ^ 2 + (s[3] - z) ^ 2)
			end
			local point = v(x, y, z)
			local studs = spline.nearest(c, point)
			assert(studs >= 0 and studs <= c.length and (studs < c.length or not c.closed))
			local away = (spline.positionAt(c, studs) - point).Magnitude
			assert(away <= math.sqrt(best) + 0.02, `{name}: nearest to {point} is {away} away and not {math.sqrt(best)}`)
			-- With the right place to begin with, it is the same.
			assert(math.abs((spline.positionAt(c, spline.nearestAround(c, point, studs)) - point).Magnitude - away) < 0.02)
		end
	end
	-- A car swings around a track that crosses itself, three times round.
	local eight, known = catmull(EIGHT, true), 0
	for studs = 0, 3 * eight.length, 100 / 60 do
		local frame = spline.cframeAt(eight, studs)
		known = spline.nearestAround(eight, frame.Position + frame.RightVector * 6 * math.sin(studs / 25), known)
		local off = math.abs(known - studs % eight.length)
		assert(math.min(off, eight.length - off) < 15, `lost at {studs}: {known}`)
	end
	fails(function() return spline.nearest(open, v(0, 0 / 0, 0)) end, "nearest: this is not a place")
	fails(function() return spline.nearestAround(open, v(0, 0 / 0, 0), 1) end, "nearestAround: this is not a place")
	fails(function() return spline.nearestAround(open, v(0, 0, 0), 0 / 0) end, "nearestAround: nan is no distance along a curve")

	-- On a circle of radius 100, atan(50^2 / 100 / 196.2) keeps a rider from being pushed to the side, and leans inside.
	local k = 400 * (math.sqrt(2) - 1) / 3
	local ring = { v(100, 0, 0), v(100, 0, k), v(k, 0, 100), v(0, 0, 100), v(-k, 0, 100), v(-100, 0, k), v(-100, 0, 0), v(-100, 0, -k), v(-k, 0, -100), v(0, 0, -100), v(k, 0, -100), v(100, 0, -k) }
	local circle = spline.bezier(ring, { closed = true })
	local lean = spline.bank(circle, { speed = 50, most = 1, over = 20 })
	for studs = 0, 700, 7 do
		assert(math.abs(math.abs(spline.at(lean, studs)) - math.atan(25 / 196.2)) < 2e-3)
		local frame = spline.cframeAt(circle, studs, spline.at(lean, studs))
		assert(frame.UpVector:Dot(frame.Position) < -5, "it leans out of the bend")
		near(frame.LookVector, spline.directionAt(circle, studs), 1e-4, "a lean turns nothing else")
	end
	for _, studs in { -1e-20, circle.length * (1 - 2 ^ -53), -circle.length, 1e17, -1e300 } do
		assert(math.abs(math.abs(spline.at(lean, studs)) - math.atan(25 / 196.2)) < 2e-3)
		assert(math.abs(spline.positionAt(circle, studs).Magnitude - 100) < 0.05)
	end
	local steep = spline.bank(closed, { speed = 200, most = 0.5, over = 20 })
	local most, change = 0, 0
	for studs = 0, closed.length do
		most = math.max(most, math.abs(spline.at(steep, studs)))
		change = math.max(change, math.abs(spline.at(steep, studs + 1) - spline.at(steep, studs)))
	end
	assert(most <= 0.5 + 1e-9 and most > 0.45 and change < 0.11, `{most}, {change}`)
	assert(spline.at(spline.bank(open, { speed = 0, most = 1, over = 0 }), 50) == 0)
	assert(math.abs(spline.at(spline.bank(circle, { speed = 50, most = 1, over = 1e6, gravity = 100 }), 50)) - math.atan(0.25) < 2e-3)
	for _, wrong in { { speed = 0 / 0, most = 1, over = 1 }, { speed = 1, most = -1, over = 1 }, { speed = 1, most = 1, over = -1 }, { speed = 1, most = 1, over = 1, gravity = 0 } } do
		fails(function() return spline.bank(open, wrong) end, "bank: it needs a speed")
	end
	fails(function() return spline.at(lean, 0 / 0) end, "at: nan is no distance along a curve")

	-- A moved curve is as a new one, with fewer points and with more, whatever was asked of it before.
	for _, c in { catmull(GENTLE), catmull(CIRCUIT, true) } do
		for _, points in { LOOP, SHARP, CIRCUIT, { v(1, 2, 3), v(4, 5, 6), v(1, 0, 0) }, GENTLE } do
			spline.nearest(c, v(1, 2, 3))
			spline.carriedCFrameAt(c, 4)
			spline.move(c, points)
			local new = catmull(points, c.closed)
			assert(c.length == new.length)
			assert(spline.nearest(c, v(20, 20, 20)) == spline.nearest(new, v(20, 20, 20)))
			for studs = 0, c.length, 9.7 do
				assert(spline.carriedCFrameAt(c, studs) == spline.carriedCFrameAt(new, studs))
			end
		end
		local length = c.length
		fails(function() return spline.move(c, { v(1, 1, 1) }) end, "move: a c")
		fails(function() return spline.move(c, { v(1, 1, 1), v(1, 0 / 0, 1), v(1, 2, 1) }) end, "move: points[1] is not a place")
		assert(c.length == length)
	end
	local road = spline.rounded(GENTLE, { radius = 9 })
	spline.move(road, SHARP)
	assert(road.length == spline.rounded(SHARP, { radius = 9 }).length)
	local drawn = spline.bezier(handles)
	spline.move(drawn, { v(0, 0, 0), v(1, 0, 0), v(2, 0, 0), v(3, 0, 0) })
	assert(drawn.pieces == 1 and math.abs(drawn.length - 3) < 1e-6)
end
