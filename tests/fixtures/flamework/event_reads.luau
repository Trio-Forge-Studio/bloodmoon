-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Reads from objects whose keys Flamework hides.
events.buy(1)
events.buy:fire(1)
events.buy:fire(2)
events["two words"](3)
events.chat.say:fire(4)
events.chat.say(5)
events.chat.say(6)
events.chat.say(7)
plain.buy(8)
plain.events.buy(9)
events_of().buy(10)
events.buy(11)
either.buy(12)
maybe.buy(13)
if maybe then
	maybe.chat.say(14)
end
local _result = maybe
if _result ~= nil then
	_result.buy(15)
end
local buy = events.buy
buy(16)
print(events.list[1], events.buy, type(events.buy) == "table")
local call = function(from)
	return from.chat.say
end
call(events)(17)
for _, sender in events.list do
	sender(18)
end
local Shop
do
	Shop = setmetatable({}, {
		__tostring = function()
			return "Shop"
		end,
	})
	Shop.__index = Shop
	function Shop.new(...)
		local self = setmetatable({}, Shop)
		return self:constructor(...) or self
	end
	function Shop:constructor()
		self.events = events
	end
	function Shop:open()
		self.events.buy(19)
		return function()
			return self.events.chat.say(20)
		end
	end
end
print(Shop.new().events.buy, `{events.chat.say}`)
return nil
