-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
local exports = {}
local fixed = 4
local count = 1
local steps = 0
exports.named = "a"
local Kept
do
	Kept = setmetatable({}, {
		__tostring = function()
			return "Kept"
		end,
	})
	Kept.__index = Kept
	function Kept.new(...)
		local self = setmetatable({}, Kept)
		return self:constructor(...) or self
	end
	function Kept:constructor()
	end
	function Kept:step()
		steps += 1
		return steps
	end
end
local function reset()
	steps = 0
	local _exp = exports
	_exp.named ..= "b"
	return { fixed, exports.named }
end
local default = fixed
for _k, _v in TS.import(script, script.Parent, "first") or {} do
	exports[_k] = _v
end
exports.default = default
return exports
