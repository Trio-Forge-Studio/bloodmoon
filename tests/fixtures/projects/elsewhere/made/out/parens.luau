-- Compiled with roblox-ts v3.0.0-dev-d850993
local pub = {
	p = {
		q = 1,
	},
}
local q = {}
local _object = table.clone(q)
setmetatable(_object, nil)
local q2 = _object
local q3 = {}
local function f()
	return q
end
local _object_1 = table.clone(({}))
setmetatable(_object_1, nil)
local q4 = _object_1
local q5 = function(x, y)
	return {}
end
return {
	f = f,
	pub = pub,
	q = q,
	q2 = q2,
	q3 = q3,
	q4 = q4,
	q5 = q5,
}
