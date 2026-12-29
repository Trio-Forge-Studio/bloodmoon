-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
local _run_far = TS.import(script, script.Parent, "run_far")
local again = _run_far.again
local Far = _run_far.Far
local made = _run_far.made
local here = _run_far.some
local Names = TS.import(script, script.Parent, "run_far")
local a = {
	[here] = 1,
}
local b = {
	[again] = 1,
}
local c = {
	[Names.some] = 1,
}
local d = made
local _object = table.clone(made)
setmetatable(_object, nil)
local e = _object
local f = Far
local _object_1 = table.clone(Far.new())
setmetatable(_object_1, nil)
local g = _object_1
local h = {
	x = made,
}
local Near
do
	local super = Far
	Near = setmetatable({}, {
		__tostring = function()
			return "Near"
		end,
		__index = super,
	})
	Near.__index = Near
	function Near.new(...)
		local self = setmetatable({}, Near)
		return self:constructor(...) or self
	end
	function Near:constructor(...)
		super.constructor(self, ...)
		self[again] = 2
	end
end
local i = { Near.new() }
return {
	a = a,
	b = b,
	c = c,
	d = d,
	e = e,
	f = f,
	g = g,
	h = h,
	Near = Near,
	i = i,
}
