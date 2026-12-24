-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Type arguments of decorators that follow from what they stand on.
local shown = {}
local function traced(show)
	return function(target, name, descriptor)
		table.insert(shown, name)
	end
end
local function named(tell)
	return function(_target, key)
		return tell(key)
	end
end
local function made(tell)
	return function(ctor)
		return tell(ctor)
	end
end
local Tool
do
	Tool = setmetatable({}, {
		__tostring = function()
			return "Tool"
		end,
	})
	Tool.__index = Tool
	function Tool.new(...)
		local self = setmetatable({}, Tool)
		return self:constructor(...) or self
	end
	function Tool:constructor()
		self.width = 3
	end
	function Tool:grow(by, unit)
		return by * 2
	end
	named(function(key)
		return print(key)
	end)(Tool, "width")
	local _descriptor = traced(function(name, by, unit)
		return `{name} {by + 1} {#unit}`
	end)(Tool, "grow", {
		value = Tool.grow,
	})
	if _descriptor then
		Tool.grow = _descriptor.value
	end
	Tool = made(function(ctor)
		return print(ctor.new().width)
	end)(Tool) or Tool
end
return {
	Tool = Tool,
	shown = shown,
}
