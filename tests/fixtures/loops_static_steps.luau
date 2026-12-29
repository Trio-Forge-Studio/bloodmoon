-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A constant from around a `static` block is a step there as anywhere.
local step = 2
local Counter
do
	Counter = setmetatable({}, {
		__tostring = function()
			return "Counter"
		end,
	})
	Counter.__index = Counter
	function Counter.new(...)
		local self = setmetatable({}, Counter)
		return self:constructor(...) or self
	end
	function Counter:constructor()
	end
	do
		for i = 0, 5, step do
			print(i)
		end
	end
	do
		local own = 3
		for i = 9, 1, -own do
			print(i)
		end
		-- A function may run before the constant is there.
		local later = function()
			do
				local i = 0
				local _shouldIncrement = false
				while true do
					if _shouldIncrement then
						i += own
					else
						_shouldIncrement = true
					end
					if not (i < 6) then
						break
					end
					print(i)
				end
			end
		end
		later()
	end
end
local function around()
	local by = 4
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
		end
		do
			for i = 0, 8, by do
				print(i)
			end
		end
	end
	return Inner
end
print(Counter ~= nil, around() ~= nil)
return nil
