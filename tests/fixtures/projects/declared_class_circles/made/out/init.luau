-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
local D = TS.import(script, TS.getModule(script, "@rbxts", "round")).D
local ofD = function(v)
	return v
end
local madeD = D.new()
local MyD
do
	local super = D
	MyD = setmetatable({}, {
		__tostring = function()
			return "MyD"
		end,
		__index = super,
	})
	MyD.__index = MyD
	function MyD.new(...)
		local self = setmetatable({}, MyD)
		return self:constructor(...) or self
	end
	function MyD:constructor(...)
		super.constructor(self, ...)
		self.mine = 1
	end
end
local isD = function(v)
	return TS.instanceof(v, D)
end
return {
	ofD = ofD,
	madeD = madeD,
	MyD = MyD,
	isD = isD,
}
