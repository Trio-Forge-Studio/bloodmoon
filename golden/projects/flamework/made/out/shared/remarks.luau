-- Compiled with roblox-ts v3.0.0-dev-d850993
--[[
	 Tabs at the start of its lines,
	     and more of them.
	Three spaces.
]]
local first = 1
--[[
	Without a space before the star.
	A tab before this one.
]]
local function second(x)
	-- One line.
	if x > 1 then
		--[[
			        Deeper,
			    and back,
			and out.
		]]
		print(x)
		--[[
			the
			end
			 of a block
		]]
	end
	repeat
		if x == 1 then
			--[[
				in a
				case
			]]
			print(1)
			break
		end
		if x == 2 then
			--[[
				without
				braces
			]]
			print(2)
		end
	until true
	local list = { function()
		--[[
			in a
			list
		]]
		print(3)
	end }
	local held = {
		run = function()
			--[[
				in an
				object
			]]
			print(4)
		end,
	}
	for _, f in list do
		--[[
			alone
			there
		]]
		f()
	end
	return held
end
--[[
	Two spaces in,
	and two again,
	and one,
	  and a tab.
]]
local Third
do
	Third = setmetatable({}, {
		__tostring = function()
			return "Third"
		end,
	})
	Third.__index = Third
	function Third.new(...)
		local self = setmetatable({}, Third)
		return self:constructor(...) or self
	end
	function Third:constructor()
	end
	function Third:run()
		--[[
			in a
			method
		]]
		print(5)
		-- last of a method
	end
end
--[[
	Far in,
	as far,
	and less,
	and not at all.
]]
print(first)
return {
	second = second,
	first = first,
	Third = Third,
}
