-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A `let`, a `const` or a class that is read before its line: JavaScript stops there, Luau goes on and finds nothing.
local tell = function(name, f)
	local ok, value = pcall(f)
	print(`{name}: {if ok then `goes on with {tostring(value)}` else "stops"}`)
end
tell("variable", function()
	local late
	local early = function()
		return late
	end
	local found = early()
	late = 1
	return found
end)
tell("variable that changes", function()
	local found
	local late
	local early = function()
		return late
	end
	found = early()
	late = 2
	late += 1
	return found
end)
tell("class", function()
	local Late
	local early = function()
		return Late
	end
	local found = early()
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
		function Late:constructor()
		end
	end
	return found
end)
tell("behind its line", function()
	local late
	local early = function()
		return late
	end
	late = 1
	return early()
end)
return nil
