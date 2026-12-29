-- The source of `bloodmoon/maths/spline` and of the paths below it, one for each kind of curve. It only declares functions,
-- as every module of the library: a game gets those it uses, and those they call. After a change, run `node packages/library/write.mjs`.
--
-- Each kind turns its points into the same: pieces, whose places are `d + u * (c + u * (b + u * a))` for u from 0 to 1.
-- A curve has these in the lists `a`, `b`, `c` and `d`. Everything the author says and gets is in studs along the curve, so
-- each piece is cut into 8 cells, even in u. `starts` has where a cell starts, in studs, and `enters` and `leaves` how fast
-- u grows with the studs at its two ends. `lay` is the function that turns points into pieces, for `move`.

-- What `lay` is, and whether the last point leads to the first. Every kind begins with this.
local function newCurve(lay: any, closed: boolean): any
	return {
		lay = lay,
		closed = closed,
		length = 0,
		pieces = 0,
		points = {},
		a = {},
		b = {},
		c = {},
		d = {},
		starts = {},
		enters = {},
		leaves = {},
	}
end

-- A piece between two places, with the velocities at its ends.
local function putPiece(curve: any, i: number, from: vector, leave: vector, to: vector, arrive: vector)
	local way = to - from
	curve.a[i] = leave + arrive - 2 * way
	curve.b[i] = 3 * way - 2 * leave - arrive
	curve.c[i] = leave
	curve.d[i] = from
end

-- How long a piece is between two values of u: Gauss and Legendre's sum of the speed at 5 of them.
local function lengthOf(a: vector, b: vector, c: vector, from: number, to: number): number
	local width, middle = to - from, (from + to) / 2
	local b2, a3 = 2 * b, 3 * a
	local inner, outer = 0.26923465505284155 * width, 0.453089922969332 * width
	local u1, u2, u3, u4 = middle - outer, middle - inner, middle + inner, middle + outer
	return width
		* (
			0.28444444444444444 * vector.magnitude(c + middle * (b2 + middle * a3))
			+ 0.23931433524968324 * (vector.magnitude(c + u2 * (b2 + u2 * a3)) + vector.magnitude(c + u3 * (b2 + u3 * a3)))
			+ 0.11846344252809454 * (vector.magnitude(c + u1 * (b2 + u1 * a3)) + vector.magnitude(c + u4 * (b2 + u4 * a3)))
		)
end

-- Works out the lengths of a curve with `pieces` pieces.
local function measure(curve: any, pieces: number)
	local starts, enters, leaves = curve.starts, curve.enters, curve.leaves
	local studs, cell = 0, 0
	for i = 1, pieces do
		local a: vector, b: vector, c: vector = curve.a[i], curve.b[i], curve.c[i]
		local before = 1 / vector.magnitude(c)
		for k = 1, 8 do
			local u = k / 8
			local after = 1 / vector.magnitude(c + u * (2 * b + 3 * u * a))
			local length = lengthOf(a, b, c, u - 0.125, u)
			-- Held back where the curve nearly stops, or u would run backwards in the cell.
			local most = if length > 0 then 0.375 / length else 0
			cell += 1
			starts[cell] = studs
			enters[cell] = math.min(before, most)
			leaves[cell] = math.min(after, most)
			before = after
			studs += length
		end
	end
	starts[cell + 1] = studs
	curve.pieces = pieces
	curve.length = studs
	-- What only some games ask for is worked out when they do.
	curve.hasUps = false
	curve.hasBounds = false
end

-- What is wrong with the points, if anything. They are named as the author's code names them, from 0.
local function faultOf(points: { vector }): string?
	for i, point in points do
		local sum = point.X + point.Y + point.Z
		if sum - sum ~= 0 then
			return `points[{i - 1}] is not a place: {point}`
		end
	end
	return nil
end

-- Puts the points into `curve.points`, without those that repeat the one before, and gives how many are left.
local function keepPoints(curve: any, points: { vector }): number
	local kept, count = curve.points, 0
	for _, point in points do
		if count == 0 or vector.magnitude(point - kept[count]) > 0.001 then
			count += 1
			kept[count] = point
		end
	end
	if curve.closed and count > 1 and vector.magnitude(kept[count] - kept[1]) <= 0.001 then
		count -= 1
	end
	return count
end

-- What is wrong when there are too few points.
local function fewPoints(curve: any, points: { vector }, least: number): string?
	if #points >= least then
		return nil
	end
	return `{if curve.closed then "a closed curve" else "a curve"} needs at least {least} points, and this has {#points}`
end

-- The centripetal kind of Catmull-Rom, which makes no loops of its own between two points. Its velocities are even in the
-- square root of the distance between the points.
local function layCatmullRom(curve: any, given: { vector }): string?
	local wrong = fewPoints(curve, given, if curve.closed then 3 else 2) or faultOf(given)
	if wrong then
		return wrong
	end
	local points, count = curve.points, keepPoints(curve, given)
	local pieces = if curve.closed then count else count - 1
	if count == 1 then
		-- All in one place: a curve of no length.
		pieces = 1
		putPiece(curve, 1, points[1], vector.zero, points[1], vector.zero)
	else
		-- Two points have a straight line between them, also there and back.
		local isRound = curve.closed and count > 2
		local from, to = points[1], points[2]
		local gap = math.sqrt(vector.magnitude(to - from))
		local slope = (to - from) / gap
		local leave = slope
		if isRound then
			local last = points[count]
			local lastGap = math.sqrt(vector.magnitude(from - last))
			leave = ((from - last) / lastGap * gap + slope * lastGap) / (lastGap + gap)
		end
		for i = 1, pieces do
			local arrive, nextGap, nextSlope = slope, gap, slope
			local after = if isRound then points[(i + 1) % count + 1] elseif i + 2 <= count then points[i + 2] else nil
			if after then
				nextGap = math.sqrt(vector.magnitude(after - to))
				nextSlope = (after - to) / nextGap
				arrive = (slope * nextGap + nextSlope * gap) / (gap + nextGap)
			end
			putPiece(curve, i, from, leave * gap, to, arrive * gap)
			if after then
				from, to, leave, gap, slope = to, after, arrive, nextGap, nextSlope
			else
				from, to, leave, slope = to, from, -slope, -slope
			end
		end
	end
	measure(curve, pieces)
	return nil
end

local function catmullRom(points: { vector }, options: { closed: boolean? }?): any
	local curve = newCurve(layCatmullRom, options ~= nil and options.closed == true)
	local wrong = layCatmullRom(curve, points)
	if wrong then
		error(`catmullRom: {wrong}`, 2)
	end
	return curve
end

local function layBezier(curve: any, points: { vector }): string?
	local closed, count = curve.closed, #points
	if count < 3 or count % 3 ~= (if closed then 0 else 1) then
		return if closed
			then `a closed curve needs 3 points for each piece, an end and two handles, and this has {count}`
			else `a curve needs 3 points for each piece, an end and two handles, and the last end, and this has {count}`
	end
	local wrong = faultOf(points)
	if wrong then
		return wrong
	end
	local pieces = count // 3
	for i = 1, pieces do
		local at = 3 * i
		local from, to = points[at - 2], points[at % count + 1]
		putPiece(curve, i, from, 3 * (points[at - 1] - from), to, 3 * (to - points[at]))
	end
	measure(curve, pieces)
	return nil
end

local function bezier(points: { vector }, options: { closed: boolean? }?): any
	local curve = newCurve(layBezier, options ~= nil and options.closed == true)
	local wrong = layBezier(curve, points)
	if wrong then
		error(`bezier: {wrong}`, 2)
	end
	return curve
end

-- How far the way from `from` over `at` to `to` turns, and how far from `at` the arc begins that rounds it. `before` and
-- `after` are the parts of the two lines that it may take. Without an arc, both are 0.
local function cornerOf(from: vector, at: vector, to: vector, radius: number, before: number, after: number): (number, number)
	local a, b = at - from, to - at
	local turn = math.atan2(vector.magnitude(vector.cross(a, b)), vector.dot(a, b))
	-- No circle fits into a turn straight back.
	if radius == 0 or turn < 0.001 or turn > 3.1 then
		return 0, 0
	end
	return turn, math.min(radius * math.tan(turn / 2), vector.magnitude(a) * before, vector.magnitude(b) * after)
end

local function layRounded(curve: any, given: { vector }): string?
	local closed, radius = curve.closed, curve.radius
	local wrong = fewPoints(curve, given, if closed then 3 else 2) or faultOf(given)
	if wrong then
		return wrong
	end
	local points, count = curve.points, keepPoints(curve, given)
	local pieces = 0
	local at = points[1]
	if closed and count > 1 then
		-- It starts where the corner of the first point ends.
		local _, cut = cornerOf(points[count], at, points[2], radius, 0.5, 0.5)
		at += vector.normalize(points[2] - at) * cut
	end
	for i = 2, if count == 1 then 1 elseif closed then count + 1 else count do
		local corner = points[(i - 1) % count + 1]
		local turn, cut = 0, 0
		if closed or i < count then
			-- Two corners share the line between them. The ends of an open curve have none.
			local before, after = if closed or i > 2 then 0.5 else 1, if closed or i < count - 1 then 0.5 else 1
			turn, cut = cornerOf(points[i - 1], corner, points[i % count + 1], radius, before, after)
		end
		local ahead = vector.normalize(corner - points[i - 1])
		local from = corner - ahead * cut
		if vector.magnitude(from - at) > 0.0001 then
			pieces += 1
			putPiece(curve, pieces, at, from - at, from, from - at)
		end
		at = from
		if turn > 0 then
			-- One piece for each quarter of a circle: they leave it by at most 0.03 % of its radius.
			local real = cut / math.tan(turn / 2)
			local after = vector.normalize(points[i % count + 1] - corner)
			local side = vector.normalize(after - ahead * vector.dot(ahead, after))
			local middle = from + side * real
			local parts = math.ceil(turn / 1.5707964)
			local speed = 4 * math.tan(turn / parts / 4) * real
			local leave = ahead * speed
			for part = 1, parts do
				local angle = turn * part / parts
				local sin, cos = math.sin(angle), math.cos(angle)
				local to, arrive = middle + (ahead * sin - side * cos) * real, (ahead * cos + side * sin) * speed
				pieces += 1
				putPiece(curve, pieces, at, leave, to, arrive)
				at, leave = to, arrive
			end
		end
	end
	if pieces == 0 then
		pieces = 1
		putPiece(curve, 1, at, vector.zero, at, vector.zero)
	end
	measure(curve, pieces)
	return nil
end

local function rounded(points: { vector }, options: { radius: number, closed: boolean? }): any
	local curve = newCurve(layRounded, options.closed == true)
	curve.radius = options.radius
	if not (curve.radius >= 0 and curve.radius < math.huge) then
		error(`rounded: the radius cannot be {curve.radius}`, 2)
	end
	local wrong = layRounded(curve, points)
	if wrong then
		error(`rounded: {wrong}`, 2)
	end
	return curve
end

local function move(curve: any, points: { vector })
	local wrong = curve.lay(curve, points)
	if wrong then
		error(`move: {wrong}`, 2)
	end
end

-- The same place within the curve: an open one stops at its ends, and a closed one goes round. NaN when there is none.
local function wrap(curve: any, studs: number): number
	local length = curve.length
	if curve.closed and length > 0 then
		-- Rounding can leave a little less than 0, and more when it goes very far.
		return math.clamp(studs - math.floor(studs / length) * length, 0, length)
	end
	return if studs < 0 then 0 elseif studs > length then length else studs
end

-- The piece in which a place is, and u there. Then the cell, and which part of its studs lies before the place.
local function locate(curve: any, studs: number): (number, number, number, number)
	local starts = curve.starts
	local cell, high = 1, curve.pieces * 8
	while cell < high do
		local middle = (cell + high + 1) // 2
		if starts[middle] <= studs then
			cell = middle
		else
			high = middle - 1
		end
	end
	local start = starts[cell]
	local length = starts[cell + 1] - start
	local i = (cell - 1) // 8 + 1
	local from = (cell - 1) % 8 / 8
	if length == 0 then
		return i, from, cell, 0
	end
	-- A cubic with the right growth at both ends of the cell, then one step of Newton's with the true length.
	local part = (studs - start) / length
	local enter, leave = curve.enters[cell] * length, curve.leaves[cell] * length
	local u = from + part * (enter + part * (0.375 - 2 * enter - leave + part * (enter + leave - 0.25)))
	local a: vector, b: vector, c: vector = curve.a[i], curve.b[i], curve.c[i]
	local speed = vector.magnitude(c + u * (2 * b + 3 * u * a))
	if speed > 0.001 then
		u = math.clamp(u - (start + lengthOf(a, b, c, from, u) - studs) / speed, from, from + 0.125)
	end
	return i, u, cell, part
end

local function placeOf(curve: any, i: number, u: number): vector
	return curve.d[i] + u * (curve.c[i] + u * (curve.b[i] + u * curve.a[i]))
end

local function directionOf(curve: any, i: number, u: number): vector
	local a: vector, b: vector, c: vector = curve.a[i], curve.b[i], curve.c[i]
	local velocity = c + u * (2 * b + 3 * u * a)
	local speed = vector.magnitude(velocity)
	if speed > 0.0001 then
		return velocity / speed
	end
	-- The curve stops here, so this looks a little further in.
	u += if u < 0.5 then 0.01 else -0.01
	velocity = c + u * (2 * b + 3 * u * a)
	speed = vector.magnitude(velocity)
	return if speed > 0.000001 then velocity / speed else vector.create(0, 0, -1)
end

local function positionAt(curve: any, studs: number): vector
	local at = wrap(curve, studs)
	if at ~= at then
		error(`positionAt: {studs} is no distance along a curve`, 2)
	end
	local i, u = locate(curve, at)
	return placeOf(curve, i, u)
end

local function directionAt(curve: any, studs: number): vector
	local at = wrap(curve, studs)
	if at ~= at then
		error(`directionAt: {studs} is no distance along a curve`, 2)
	end
	local i, u = locate(curve, at)
	return directionOf(curve, i, u)
end

local function cframeAt(curve: any, studs: number, roll: number?): CFrame
	local at = wrap(curve, studs)
	if at ~= at then
		error(`cframeAt: {studs} is no distance along a curve`, 2)
	end
	local i, u = locate(curve, at)
	local frame = CFrame.lookAlong(placeOf(curve, i, u), directionOf(curve, i, u))
	return if roll then frame * CFrame.Angles(0, 0, roll) else frame
end

-- What is left of `up` across `ahead`, one stud long.
local function acrossOf(up: vector, ahead: vector): vector
	local across = up - vector.dot(up, ahead) * ahead
	local size = vector.magnitude(across)
	if size < 0.001 then
		-- Nothing, as `up` is the way ahead. Any other way will do.
		up = if math.abs(ahead.Z) < 0.9 then vector.create(0, 0, 1) else vector.create(1, 0, 0)
		across = up - vector.dot(up, ahead) * ahead
		size = vector.magnitude(across)
	end
	return across / size
end

-- Carries an up along the curve that turns with it and no more: the double reflection of Wang, Jüttler, Zheng and Liu.
-- `ups` has it at the start of each cell. It begins level.
local function carryUps(curve: any)
	local ups = curve.ups or {}
	curve.ups = ups
	curve.hasUps = true
	local place: vector, ahead: vector = placeOf(curve, 1, 0), directionOf(curve, 1, 0)
	local up: vector = acrossOf(vector.create(0, 1, 0), ahead)
	local firstUp, firstAhead = up, ahead
	ups[1] = up
	local cells = curve.pieces * 8
	for cell = 1, cells do
		local i = (cell - 1) // 8 + 1
		-- Two steps for each cell: the error falls with the fourth power of their length.
		for half = 1, 2 do
			local u = ((cell - 1) % 8 + half / 2) / 8
			local nextPlace: vector, nextAhead: vector = placeOf(curve, i, u), directionOf(curve, i, u)
			local way = nextPlace - place
			local size = vector.dot(way, way)
			if size > 1e-12 then
				up -= 2 / size * vector.dot(way, up) * way
				local mirrored = ahead - 2 / size * vector.dot(way, ahead) * way
				local turn = nextAhead - mirrored
				local turned = vector.dot(turn, turn)
				if turned > 1e-12 then
					up -= 2 / turned * vector.dot(turn, up) * turn
				end
			end
			up = acrossOf(up, nextAhead)
			place, ahead = nextPlace, nextAhead
		end
		ups[cell + 1] = up
	end
	if not curve.closed or curve.length == 0 then
		return
	end
	-- After a round it is seldom what it began with. The rest is spread evenly over the length.
	local rest = math.atan2(vector.dot(vector.cross(up, firstUp), firstAhead), vector.dot(up, firstUp))
	for cell = 1, cells + 1 do
		local angle = rest * curve.starts[cell] / curve.length
		local axis = if cell > cells then ahead else directionOf(curve, (cell - 1) // 8 + 1, (cell - 1) % 8 / 8)
		ups[cell] = ups[cell] * math.cos(angle) + vector.cross(axis, ups[cell]) * math.sin(angle)
	end
end

local function carriedCFrameAt(curve: any, studs: number, roll: number?): CFrame
	local at = wrap(curve, studs)
	if at ~= at then
		error(`carriedCFrameAt: {studs} is no distance along a curve`, 2)
	end
	if not curve.hasUps then
		carryUps(curve)
	end
	local i, u, cell, part = locate(curve, at)
	local ahead = directionOf(curve, i, u)
	local up = curve.ups[cell]
	up = acrossOf(up + part * (curve.ups[cell + 1] - up), ahead)
	local frame = CFrame.fromMatrix(placeOf(curve, i, u), vector.cross(ahead, up), up, -ahead)
	return if roll then frame * CFrame.Angles(0, 0, roll) else frame
end

-- What leaves out most of the curve when the nearest place is looked for. `ends` has the place where each cell starts, and
-- `sags` how far the curve can be from the straight line through it. `centers` and `radii` are a ball around each piece.
local function findBounds(curve: any)
	if not curve.ends then
		curve.ends, curve.sags, curve.centers, curve.radii = {}, {}, {}, {}
	end
	curve.hasBounds = true
	local ends, sags = curve.ends, curve.sags
	for i = 1, curve.pieces do
		local a: vector, b: vector = curve.a[i], curve.b[i]
		local first = (i - 1) * 8
		local low: vector, high: vector, sag = curve.d[i], curve.d[i], 0
		for k = 0, 8 do
			local place: vector = placeOf(curve, i, k / 8)
			ends[first + k + 1] = place
			low, high = vector.min(low, place), vector.max(high, place)
			if k < 8 then
				-- The second derivative is largest at one end of the cell, and the sag at most an eighth of it.
				local most = math.max(vector.magnitude(2 * b + 0.75 * k * a), vector.magnitude(2 * b + 0.75 * (k + 1) * a)) / 512
				sags[first + k + 1] = most
				sag = math.max(sag, most)
			end
		end
		local center, radius = (low + high) / 2, 0
		for k = 1, 9 do
			radius = math.max(radius, vector.magnitude(ends[first + k] - center))
		end
		curve.centers[i] = center
		curve.radii[i] = radius + sag
	end
end

-- How far `point` is from the straight line through a cell.
local function distanceTo(curve: any, cell: number, point: vector): number
	local start = curve.ends[cell]
	local way, there = curve.ends[cell + 1] - start, point - start
	local size = vector.dot(way, way)
	local part = if size > 0 then math.clamp(vector.dot(there, way) / size, 0, 1) else 0
	return vector.magnitude(there - part * way)
end

-- The nearest place in one cell: u, and how far it is.
local function nearestIn(curve: any, cell: number, point: vector): (number, number)
	local i = (cell - 1) // 8 + 1
	local a: vector, b: vector, c: vector, d: vector = curve.a[i], curve.b[i], curve.c[i], curve.d[i] - point
	local low = (cell - 1) % 8 / 8
	local high = low + 0.125
	if curve.sags[cell] > 0.02 then
		-- It bends enough to be near twice: only around the best of nine places.
		local best, at = math.huge, low
		for k = 0, 8 do
			local u = low + k / 64
			local place = d + u * (c + u * (b + u * a))
			local size = vector.dot(place, place)
			if size < best then
				best, at = size, u
			end
		end
		low, high = math.max(low, at - 0.015625), math.min(high, at + 0.015625)
	end
	-- Newton's steps on the slope of the distance, kept between `low` and `high`.
	local first, last = low, high
	local u = (low + high) / 2
	for _ = 1, 8 do
		local place = d + u * (c + u * (b + u * a))
		local velocity = c + u * (2 * b + 3 * u * a)
		local slope = vector.dot(place, velocity)
		if slope > 0 then
			high = u
		else
			low = u
		end
		local growth = vector.dot(velocity, velocity) + vector.dot(place, 2 * b + 6 * u * a)
		local next = u - slope / growth
		if not (growth > 0 and next >= low and next <= high) then
			next = (low + high) / 2
		end
		local step = math.abs(next - u)
		u = next
		if step < 1e-7 then
			break
		end
	end
	-- They only come close to an end, and that is often the nearest place.
	local best = vector.magnitude(d + u * (c + u * (b + u * a)))
	local before = vector.magnitude(d + first * (c + first * (b + first * a)))
	local after = vector.magnitude(d + last * (c + last * (b + last * a)))
	if before <= best and before <= after then
		return first, before
	elseif after <= best then
		return last, after
	end
	return u, best
end

-- The nearest place in the cells `cells`, none of which can be nearer than `least` says: in studs along the curve.
local function nearestOf(curve: any, point: vector, cells: { number }, least: { number }, reach: number): number
	local best, bestCell, bestU = math.huge, cells[1], 0
	for n, cell in cells do
		if least[n] <= reach then
			local u, away = nearestIn(curve, cell, point)
			if away < best then
				best, bestCell, bestU = away, cell, u
				reach = math.min(reach, away)
			end
		end
	end
	local i = (bestCell - 1) // 8 + 1
	local studs = curve.starts[bestCell] + lengthOf(curve.a[i], curve.b[i], curve.c[i], (bestCell - 1) % 8 / 8, bestU)
	return if studs < curve.length then studs elseif curve.closed then 0 else curve.length
end

local function nearest(curve: any, point: vector): number
	local sum = point.X + point.Y + point.Z
	if sum - sum ~= 0 then
		error(`nearest: this is not a place: {point}`, 2)
	end
	if not curve.hasBounds then
		findBounds(curve)
	end
	local centers, radii, sags = curve.centers, curve.radii, curve.sags
	-- The piece whose ball is nearest comes first, as it rules out most of the others.
	local first, nearestBall = 1, math.huge
	for i = 1, curve.pieces do
		local away = vector.magnitude(point - centers[i]) - radii[i]
		if away < nearestBall then
			first, nearestBall = i, away
		end
	end
	-- The curve comes at least this near.
	local reach = math.huge
	local cells, least, count = {}, {}, 0
	for n = 0, curve.pieces do
		local i = if n == 0 then first else n
		if n == first or vector.magnitude(point - centers[i]) - radii[i] > reach then
			continue
		end
		for cell = i * 8 - 7, i * 8 do
			local away, sag = distanceTo(curve, cell, point), sags[cell]
			if away - sag <= reach then
				count += 1
				cells[count] = cell
				least[count] = away - sag
				reach = math.min(reach, away + sag)
			end
		end
	end
	return nearestOf(curve, point, cells, least, reach)
end

local function nearestAround(curve: any, point: vector, studs: number): number
	local at = wrap(curve, studs)
	local sum = point.X + point.Y + point.Z
	if at ~= at or sum - sum ~= 0 then
		error(if at ~= at then `nearestAround: {studs} is no distance along a curve` else `nearestAround: this is not a place: {point}`, 2)
	end
	if not curve.hasBounds then
		findBounds(curve)
	end
	local starts, sags, count = curve.starts, curve.sags, curve.pieces * 8
	local _, _, low = locate(curve, at)
	local high = low
	-- The cells within 20 studs on both sides, on a closed curve also over its start. They count on past the last one.
	local far = 20 - (at - starts[low])
	while far > 0 and high - low < count - 1 and (low > 1 or curve.closed) do
		low -= 1
		local cell = (low - 1) % count + 1
		far -= starts[cell + 1] - starts[cell]
	end
	far = 20 - (starts[(high - 1) % count + 2] - at)
	while far > 0 and high - low < count - 1 and (high < count or curve.closed) do
		high += 1
		local cell = (high - 1) % count + 1
		far -= starts[cell + 1] - starts[cell]
	end
	local reach = math.huge
	local cells, least = table.create(high - low + 1), table.create(high - low + 1)
	for n = low, high do
		local cell = (n - 1) % count + 1
		local away, sag = distanceTo(curve, cell, point), sags[cell]
		cells[n - low + 1] = cell
		least[n - low + 1] = away - sag
		reach = math.min(reach, away + sag)
	end
	return nearestOf(curve, point, cells, least, reach)
end

local function bank(curve: any, options: { speed: number, most: number, over: number, gravity: number? }): any
	local speed, most, over, gravity = options.speed, options.most, options.over, options.gravity or 196.2
	if not (speed - speed == 0 and most >= 0 and over >= 0 and gravity > 0) then
		error(`bank: it needs a speed, and what is most, over and gravity above 0, not {speed}, {most}, {over} and {gravity}`, 2)
	end
	-- The lean at places about a stud apart, at which a rider feels no push to the side.
	local length, closed = curve.length, curve.closed
	local count = math.max(1, math.ceil(length))
	local raw = table.create(count + 1, 0)
	for n = 0, count do
		local i, u = locate(curve, length * n / count)
		local a: vector, b: vector = curve.a[i], curve.b[i]
		local velocity = curve.c[i] + u * (2 * b + 3 * u * a)
		local size = vector.magnitude(velocity)
		if size > 0.0001 then
			-- How sharply it turns to the left, seen from above.
			local bend = vector.cross(velocity, 2 * b + 6 * u * a).Y / (size * size * size)
			raw[n + 1] = math.clamp(math.atan(speed * speed * bend / gravity), -most, most)
		end
	end
	-- Each becomes the mean of those around it.
	local reach = if length > 0 then math.min(over / 2 * count // length, count // 2) else 0
	local rolls, sum = raw, 0
	if reach > 0 then
		rolls = table.create(count + 1, 0)
		for n = -reach, reach do
			sum += raw[(if closed then n % count else math.max(n, 0)) + 1]
		end
		for n = 0, count do
			rolls[n + 1] = sum / (2 * reach + 1)
			local first, next = n - reach, n + reach + 1
			sum += raw[(if closed then next % count else math.min(next, count)) + 1]
			sum -= raw[(if closed then first % count else math.max(first, 0)) + 1]
		end
	end
	return { rolls = rolls, length = length, closed = closed }
end

local function at(bank: any, studs: number): number
	local place = wrap(bank, studs)
	if place ~= place then
		error(`at: {studs} is no distance along a curve`, 2)
	end
	if bank.length == 0 then
		return 0
	end
	local rolls = bank.rolls
	local n = place / bank.length * (#rolls - 1)
	local before = math.min(math.floor(n), #rolls - 2)
	return rolls[before + 1] + (n - before) * (rolls[before + 2] - rolls[before + 1])
end
