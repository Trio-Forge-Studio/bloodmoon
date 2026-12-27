-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Properties whose names begin with `@@` are fields like all others.
local Machine
do
	Machine = setmetatable({}, {
		__tostring = function()
			return "Machine"
		end,
	})
	Machine.__index = Machine
	function Machine.new(...)
		local self = setmetatable({}, Machine)
		return self:constructor(...) or self
	end
	function Machine:constructor()
		self["@@xstate/typegen"] = 1
	end
	Machine["@@step"] = function(self, by)
		return self["@@xstate/typegen"] + by
	end
	Machine["@@count"] = 2
end
local function run()
	local m = Machine.new()
	local all = {
		["@@a"] = m["@@step"](m, 1),
		b = Machine["@@count"],
	}
	local first = all["@@a"]
	local _rest = {}
	for _key, _value in all do
		if _key ~= "@@a" then
			_rest[_key] = _value
		end
	end
	local rest = _rest
	return `{first} {rest.b} {all["@@a"]}`
end
return {
	run = run,
	Machine = Machine,
}
