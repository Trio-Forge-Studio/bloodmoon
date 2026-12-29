-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
local _lit = TS.import(script, script.Parent, "lit")
local Box = _lit.Box
local both = _lit.both
local nested = _lit.nested
local twice = _lit.twice
local nests = if math.random() > 0.5 then nested(1) else nested("a")
local twices = if math.random() > 0.5 then twice(1) else twice("a")
local seconds = if math.random() > 0.5 then both("a", 1) else both("a", "b")
local boxes = if math.random() > 0.5 then Box.new(1):shown() else Box.new("a"):shown()
local held = lits.made
return {
	nests = nests,
	twices = twices,
	seconds = seconds,
	boxes = boxes,
	held = held,
}
