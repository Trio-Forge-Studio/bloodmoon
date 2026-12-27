-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Names that are numbers go through an index signature by number, however they are written.
local scores = {
	[1] = "one",
	["2"] = "two",
	Infinity = "last",
	["-Infinity"] = "first",
	NaN = "none",
	["1e-7"] = "small",
	[-3] = "minus",
}
print(scores[1], scores["2"], scores.Infinity, scores["-Infinity"], scores.NaN, scores["1e-7"], scores[-3])
scores.Infinity = "end"
scores["1e+21"] = "big"
print(scores.Infinity, scores["1e+21"])
local last = scores.Infinity
local none = scores.NaN
if none == nil then
	none = "nothing"
end
print(last, none)
local Limit
do
	local _inverse = {}
	Limit = setmetatable({}, {
		__index = _inverse,
	})
	Limit.Infinity = 0
	_inverse[0] = "Infinity"
	Limit.NaN = 5
	_inverse[5] = "NaN"
	Limit["-Infinity"] = 7
	_inverse[7] = "-Infinity"
end
print(Limit.Infinity, Limit.NaN, Limit["-Infinity"])
local zero = -0
local either = function(flag)
	return if flag then 1 else -0
end
print(zero == 0, either(true), either(false) == 0)
return nil
