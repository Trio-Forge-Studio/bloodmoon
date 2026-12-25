-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
local q = TS.import(script, script.Parent, "renamed").q
local q1 = q
local function q2()
	local _object = table.clone(q)
	setmetatable(_object, nil)
	return _object
end
local Q3
do
	Q3 = setmetatable({}, {
		__tostring = function()
			return "Q3"
		end,
	})
	Q3.__index = Q3
	function Q3.new(...)
		local self = setmetatable({}, Q3)
		return self:constructor(...) or self
	end
	function Q3:constructor()
		self.a = q
	end
	function Q3:b(x)
		if x == nil then
			x = q.a
		end
		return q.e
	end
end
return {
	q2 = q2,
	q1 = q1,
	Q3 = Q3,
}
