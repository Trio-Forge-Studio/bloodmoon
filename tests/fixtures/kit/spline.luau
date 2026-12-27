-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local spline = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "bloodmoon", "maths", "spline")
-- Curves: every kind, and everything that can be asked of one.
-- A cart on a track, 30 studs a second.
local track = spline.catmullRom({ Vector3.new(0, 5, 0), Vector3.new(40, 8, 5), Vector3.new(78, 14, 20), Vector3.new(110, 10, 48) })
local cart = CFrame.new()
local travelled = 0
while travelled < track.length do
	travelled += 30 / 60
	local before = cart
	cart = spline.cframeAt(track, travelled)
	assert(travelled == 0.5 or (cart.Position - before.Position).Magnitude < 0.501)
end
assert((cart.Position - Vector3.new(110, 10, 48)).Magnitude < 0.001)
-- A closed race track, with cars that lean into the bends.
local corners = { Vector3.new(0, 0, 0), Vector3.new(80, 0, -10), Vector3.new(160, 0, 80), Vector3.new(20, 0, 150) }
local circuit = spline.catmullRom(corners, {
	closed = true,
})
local bank = spline.bank(circuit, {
	speed = 100,
	most = math.rad(30),
	over = 20,
})
local car = spline.cframeAt(circuit, 1000, spline.at(bank, 1000))
assert(car.UpVector.Y < 1 and car.UpVector.Y >= math.cos(math.rad(30)) - 0.001)
local lap = spline.nearestAround(circuit, car.Position, 1000) / circuit.length
assert(math.abs(lap - (1000 / circuit.length) % 1) < 0.001)
-- A loop, in which a level frame would turn over at once.
local loop = spline.bezier({ Vector3.new(0, 0, 0), Vector3.new(60, 0, 0), Vector3.new(60, 60, 1), Vector3.new(0, 60, 1) })
assert(spline.carriedCFrameAt(loop, loop.length).UpVector.Y < -0.99)
local leaning = spline.carriedCFrameAt(loop, 0, math.rad(90))
assert((leaning.UpVector - Vector3.new(0, 0, -1)).Magnitude < 0.05)
-- A rope whose points move every frame.
local rope = spline.catmullRom({ Vector3.new(0, 10, 0), Vector3.new(10, 5, 0), Vector3.new(20, 10, 0) })
for frame = 1, 10 do
	local _exp = { 0, 1, 2, 3, 4 }
	local _arg0 = function(i)
		return Vector3.new(5 * i, 10 - i * (4 - i), math.sin(frame / 5 + i))
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#_exp)
	for _k, _v in _exp do
		_newValue[_k] = _arg0(_v, _k - 1, _exp)
	end
	-- ▲ ReadonlyArray.map ▲
	local knots = _newValue
	spline.move(rope, knots)
end
local gap = rope.length / 9
local _exp = { 0, 1, 2, 3, 4, 5, 6, 7, 8, 9 }
local _arg0 = function(i)
	return spline.positionAt(rope, i * gap)
end
-- ▼ ReadonlyArray.map ▼
local _newValue = table.create(#_exp)
for _k, _v in _exp do
	_newValue[_k] = _arg0(_v, _k - 1, _exp)
end
-- ▲ ReadonlyArray.map ▲
local beads = _newValue
assert((beads[6] - beads[5]).Magnitude <= gap + 0.001)
-- A road with round corners, and who is nearest to it.
local function reach(road, from)
	local _result = road
	if _result ~= nil then
		_result = spline.nearest(_result, from)
	end
	local _condition = _result
	if _condition == nil then
		_condition = 0
	end
	local studs = _condition
	return studs, spline.directionAt(road, studs)
end
local road = spline.rounded({ Vector3.new(0, 0, 0), Vector3.new(100, 0, 0), Vector3.new(100, 0, 100) }, {
	radius = 20,
})
local studs, ahead = reach(road, Vector3.new(40, 3, -8))
assert(math.abs(studs - 40) < 0.001 and (ahead - Vector3.new(1, 0, 0)).Magnitude < 0.001)
return nil
