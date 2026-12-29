-- Compiled with roblox-ts v3.0.0-dev-d850993
local Parts = {}
do
	local _container = Parts
	local one = 1
	_container.one = one
	_container.many = 2
	local function get(n)
		return `{n}`
	end
	_container.get = get
	local Inner
	do
		Inner = setmetatable({}, {
			__tostring = function()
				return "Inner"
			end,
		})
		Inner.__index = Inner
		function Inner.new(...)
			local self = setmetatable({}, Inner)
			return self:constructor(...) or self
		end
		function Inner:constructor()
			self.n = 1
		end
	end
	_container.Inner = Inner
	local Kind
	do
		local _inverse = {}
		Kind = setmetatable({}, {
			__index = _inverse,
		})
		Kind.A = 0
		_inverse[0] = "A"
		Kind.B = 1
		_inverse[1] = "B"
	end
	_container.Kind = Kind
end
return Parts
