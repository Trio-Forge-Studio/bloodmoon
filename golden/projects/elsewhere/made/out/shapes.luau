-- Compiled with roblox-ts v3.0.0-dev-d850993
local hid = {
	a = 1,
}
local inner = {
	q = 1,
}
local viaInner = {}
local function mk()
	return inner
end
local bySym = {
	[key] = 1,
	z = 2,
}
local Cs
do
	Cs = setmetatable({}, {
		__tostring = function()
			return "Cs"
		end,
	})
	Cs.__index = Cs
	function Cs.new(...)
		local self = setmetatable({}, Cs)
		return self:constructor(...) or self
	end
	function Cs:constructor()
		self[key] = 1
	end
end
local byOwn = {
	[own] = 1,
}
local clsAcc = {
	a = 1,
}
local heldType = {}
return {
	mk = mk,
	hid = hid,
	viaInner = viaInner,
	bySym = bySym,
	Cs = Cs,
	byOwn = byOwn,
	clsAcc = clsAcc,
	heldType = heldType,
}
