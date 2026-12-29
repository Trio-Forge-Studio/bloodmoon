-- Compiled with roblox-ts v3.0.0-dev-d850993
local Word = {
	Yes = "yes",
	No = "no",
}
local function on(m)
	return held[m]
end
on(0)("a")
print(on(4)())
local function word(w, value)
	print(w, value)
end
word(Word.Yes, true)
local k1 = 4
local k2 = 0
local k3 = "plain"
print(k1, k2, k3)
local made = {
	[0] = "j",
	[Word.No] = 1,
}
local k4 = 0
local k5 = Word.No
print(made[k4], made[k5])
local Store
do
	Store = setmetatable({}, {
		__tostring = function()
			return "Store"
		end,
	})
	Store.__index = Store
	function Store.new(...)
		local self = setmetatable({}, Store)
		return self:constructor(...) or self
	end
	function Store:constructor()
		self[5] = 1
		self[Word.No] = "n"
	end
end
local k6 = 5
local k7 = Word.No
print(Store.new()[k6], Store.new()[k7])
local flags = {
	[4] = 4,
	plain = "plain",
}
local k8 = 5
local k9 = 4
print(flags[4], k8, k9)
print(listed[0], listed[5])
local _object = table.clone(made)
setmetatable(_object, nil)
_object.more = 1
local spread = _object
local k10 = Word.No
local first = made[0]
local _rest = {}
for _key, _value in made do
	if _key ~= 0 then
		_rest[_key] = _value
	end
end
local rest = _rest
local k11 = Word.No
print(spread[k10], first, k11)
local byNumber = {
	[0] = "a",
	[4] = "b",
}
print(byNumber[0])
local _key = Word.No
local second = made[_key]
local _rest_1 = {}
for _key_1, _value in made do
	if _key_1 ~= _key then
		_rest_1[_key_1] = _value
	end
end
local left = _rest_1
local k12 = 0
print(second, left[k12])
return nil
