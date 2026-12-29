-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A method of a class behind a type that has a function: it is called without its object. This is refused where the program shows both. Here
-- the value may be one of two, and only one of them has the method.
local Adds
do
	Adds = setmetatable({}, {
		__tostring = function()
			return "Adds"
		end,
	})
	Adds.__index = Adds
	function Adds.new(...)
		local self = setmetatable({}, Adds)
		return self:constructor(...) or self
	end
	function Adds:constructor()
		self.by = 1
	end
	function Adds:run(n)
		return if self == nil then "no object" else `{n + self.by}`
	end
end
local direct = Adds.new()
print(direct:run(1))
local plain = {
	run = function(n)
		return `{n}`
	end,
}
local function pick(first)
	return if first then direct else plain
end
local hidden = pick(true)
local ok, said = pcall(function()
	return hidden.run(1)
end)
print(ok, said)
return nil
