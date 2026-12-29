-- Compiled with roblox-ts v3.0.0-dev-d850993
local exports = {}
exports.count = 0
exports.onHit = function(by)
	return `hit {by}`
end
local _class
do
	_class = setmetatable({}, {
		__tostring = function()
			return "Anonymous"
		end,
	})
	_class.__index = _class
	function _class.new(...)
		local self = setmetatable({}, _class)
		return self:constructor(...) or self
	end
	function _class:constructor()
		self.kind = "none"
	end
end
exports.Weapon = _class
local limit = 3
exports.shown = 10
local function add()
	exports.count += 1
	exports.shown -= 1
	return exports.count
end
local function init(given)
	exports.name = given
	exports.player = {
		name = given,
		score = 1,
	}
	exports.onHit = function(by)
		return `{given} hits {by}`
	end
	local _exp = exports
	local _class_1
	do
		_class_1 = setmetatable({}, {
			__tostring = function()
				return "Anonymous"
			end,
		})
		_class_1.__index = _class_1
		function _class_1.new(...)
			local self = setmetatable({}, _class_1)
			return self:constructor(...) or self
		end
		function _class_1:constructor()
			self.kind = "sword"
		end
	end
	_exp.Weapon = _class_1
end
exports.add = add
exports.init = init
exports.limit = limit
return exports
