-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
local _lit = TS.import(script, script.Parent, "lit")
local Box = _lit.Box
local both = _lit.both
local lit = _lit.lit
local nested = _lit.nested
local twice = _lit.twice
print(lit(1), nested(1), twice(1), both("a", 1), Box.new(1):shown())
print(lit("a"), nested("a"), twice("a"), both("a", "b"), Box.new("a"):shown())
local FIRST = 1
return {
	FIRST = FIRST,
}
