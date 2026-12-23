-- Compiled with roblox-ts v3.0.0-dev-d850993
local Emitter
do
	Emitter = setmetatable({}, {
		__tostring = function()
			return "Emitter"
		end,
	})
	Emitter.__index = Emitter
	function Emitter.new(...)
		local self = setmetatable({}, Emitter)
		return self:constructor(...) or self
	end
	function Emitter:constructor()
		self.listeners = {}
	end
	function Emitter:connect(callback)
		self.listeners[callback] = true
		return function()
			self.listeners[callback] = nil
		end
	end
	function Emitter:fire(...)
		local args = { ... }
		for l in self.listeners do
			task.spawn(l, unpack(args))
		end
	end
end
-- @metadata macro
local function name_of(value, id)
	return id
end
return {
	name_of = name_of,
	Emitter = Emitter,
}
