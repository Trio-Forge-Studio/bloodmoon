-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- `yield` in the name of a method belongs to that method, which is no generator: it is `any`, without a word.
local function named()
	return TS.generator(function()
		local Named
		do
			Named = setmetatable({}, {
				__tostring = function()
					return "Named"
				end,
			})
			Named.__index = Named
			function Named.new(...)
				local self = setmetatable({}, Named)
				return self:constructor(...) or self
			end
			function Named:constructor()
			end
			Named[coroutine.yield("first")] = function(self)
				return 1
			end
			Named[coroutine.yield("second")] = function(self)
				return 2
			end
		end
		local literal = {
			plain = 3,
			[coroutine.yield("third")] = function(self)
				return 4
			end,
		}
		return { Named, literal }
	end)
end
local run = named()
print(run.next().value)
print(run.next("one").value)
print(run.next("two").value)
local made = run.next("three").value
print(made[1].new():one(), made[1]:two(), made[2].plain, made[2]:three())
-- With a return type too, whatever it is sent.
local function sent()
	return TS.generator(function()
		local literal = {
			[coroutine.yield("name")] = function(self)
				return 5
			end,
		}
		local Sized
		do
			Sized = setmetatable({}, {
				__tostring = function()
					return "Sized"
				end,
			})
			Sized.__index = Sized
			function Sized.new(...)
				local self = setmetatable({}, Sized)
				return self:constructor(...) or self
			end
			function Sized:constructor()
			end
			Sized[coroutine.yield("another")] = function(self)
				return 6
			end
		end
		return function()
			return literal:size() + (Sized.new()):count()
		end
	end)
end
local again = sent()
print(again.next().value)
print(again.next("size").value)
local last = again.next("count")
if last.done == true then
	print(last.value())
end
return nil
