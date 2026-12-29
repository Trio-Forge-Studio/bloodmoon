-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- A loop of Luau sends a generator nothing, and the result before as a second value: `yield` gives the first alone.
local function rest(first, second)
	return second == nil
end
local Box
do
	Box = setmetatable({}, {
		__tostring = function()
			return "Box"
		end,
	})
	Box.__index = Box
	function Box.new(...)
		local self = setmetatable({}, Box)
		return self:constructor(...) or self
	end
	function Box:constructor(first, second)
		self.alone = second == nil
	end
end
local function numbers()
	return TS.generator(function()
		coroutine.yield(0)
		print("call", rest((coroutine.yield(1))))
		print("after another", (function(a, b, c)
			return c == nil
		end)("first", (coroutine.yield(2))))
		print("new", Box.new((coroutine.yield(3))).alone)
		print("brackets", rest((coroutine.yield(4))))
		print("as", rest((coroutine.yield(5))))
		local list = { (coroutine.yield(6)) }
		print("list", list[2] == nil)
		local said = coroutine.yield(7)
		print("a variable", rest(said))
		print("bare", rest(coroutine.yield(8), (coroutine.yield(9))))
		print("tagged", (function(text, first, second)
			return second == nil
		end)({ "a ", " b" }, (coroutine.yield(10))))
		print("in a string", `a {rest((coroutine.yield(11)))}`)
	end)
end
for _result in numbers().next do
	if _result.done then
		break
	end
	local n = _result.value
	print(n)
end
local kept = {}
local function asks()
	return TS.generator(function()
		table.insert(kept, (coroutine.yield(1)))
		table.insert(kept, { coroutine.yield(2), (coroutine.yield(3)) })
	end)
end
local answers = asks()
answers.next("")
for _, word in { "One", "Two", "Three" } do
	answers.next(word)
end
print(kept[1], table.concat((kept[2]), ", "))
return nil
