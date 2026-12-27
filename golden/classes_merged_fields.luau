-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What a class and an interface of its name both declare is what the first of them says: a method here.
local Button
do
	Button = setmetatable({}, {
		__tostring = function()
			return "Button"
		end,
	})
	Button.__index = Button
	function Button.new(...)
		local self = setmetatable({}, Button)
		return self:constructor(...) or self
	end
	function Button:constructor()
		self.press = function(times) end
	end
end
local Slider
do
	Slider = setmetatable({}, {
		__tostring = function()
			return "Slider"
		end,
	})
	Slider.__index = Slider
	function Slider.new(...)
		local self = setmetatable({}, Slider)
		return self:constructor(...) or self
	end
	function Slider:constructor(at)
		self.at = at
	end
end
local function press(button)
	button:press(2)
	print(button.size)
end
print(Slider.new(3).at)
return {
	press = press,
}
