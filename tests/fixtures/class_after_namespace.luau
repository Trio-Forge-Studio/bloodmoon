-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A class that stands behind a namespace and an interface of its name, and one whose namespaces are around it.
local Late
do
	Late = setmetatable({}, {
		__tostring = function()
			return "Late"
		end,
	})
	Late.__index = Late
	function Late.new(...)
		local self = setmetatable({}, Late)
		return self:constructor(...) or self
	end
	function Late:constructor(id)
		self.id = id
	end
end
local inner = {}
do
	local _container = inner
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
			self.held = 2
		end
	end
	local kept = Kept.new()
	_container.kept = kept
end
local function remote(from)
	from:fire(1)
	from:fire()
	print(Remote.count, Remote.named)
end
local late = Late.new(1)
late.extra = {
	id = 1,
}
print(late.id, late.extra.id, inner.kept.held)
return {
	remote = remote,
}
