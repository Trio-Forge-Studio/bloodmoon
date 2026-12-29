-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A function that says nothing of `this` takes the one it is expected to have. TypeScript 6 and 7 leave it out where the body has
-- none. Then roblox-ts would refuse the first of these, and write a function without `self` for the second that is called with `:`.
local numbers = {
	Serialize = function(value)
		return `{value}`
	end,
	Deserialize = function(text)
		local _condition = tonumber(text)
		if _condition == nil then
			_condition = 0
		end
		return _condition
	end,
}
local Serialize = numbers.Serialize
print(Serialize(4), numbers.Deserialize("5"))
local codec = numbers
print(codec.Serialize(6))
local function make(f)
	return {
		click = f,
	}
end
local button = make(function(self, by)
	print("clicked by", by)
end)
local asked = button
asked:click("me")
local function plain(f)
	return {
		click = f,
	}
end
local free = plain(function(by)
	print("called by", by)
end)
local click = free.click
click("you")
return {
	numbers = numbers,
	button = button,
	free = free,
}
