-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- What roblox-ts gets wrong: functions that are used above their declaration.
-- Prints what `f` gives, or that it threw.
local function show(name, f)
	local ok, value = pcall(f)
	print(name, if ok then value else "threw")
end
show("called", function()
	local function helper()
		return 1
	end
	return helper()
end)
show("async, called", function()
	local helper = TS.async(function()
		return 1
	end)
	local started = helper() ~= nil
	return started
end)
show("called by another", function()
	local helper
	local function first()
		return helper()
	end
	function helper()
		return 1
	end
	local value = first()
	return value
end)
show("called by an arrow", function()
	local helper
	local first = function()
		return helper()
	end
	function helper()
		return 1
	end
	local value = first()
	return value
end)
show("called by a constructor", function()
	local helper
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
		function Box:constructor()
			self.value = helper()
		end
	end
	function helper()
		return 1
	end
	local value = Box.new().value
	return value
end)
show("called in a block", function()
	local value = 0
	local function helper()
		return 1
	end
	if value == 0 then
		value = helper()
	end
	return value
end)
show("handed over", function()
	local function helper()
		return 1
	end
	local answers = { pcall(helper) }
	return answers[1]
end)
show("put in an object", function()
	local function helper()
		return 1
	end
	local box = {
		helper = helper,
	}
	return box.helper()
end)
show("called behind it", function()
	local helper
	local function first()
		return helper()
	end
	function helper()
		return 1
	end
	return first()
end)
show("declared above", function()
	local function helper()
		return 1
	end
	return helper()
end)
show("only called later", function()
	local function helper()
		return 1
	end
	local box = {
		run = function()
			return helper()
		end,
	}
	return box.run()
end)
show("called when it is not needed", function()
	local helper
	local function first(n)
		return if n > 0 then helper(n) else 0
	end
	function helper(n)
		return n
	end
	local value = first(0)
	return value + first(1)
end)
show("called for a decorator", function()
	local function marked(box)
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
		function Box:constructor()
			self.value = 1
		end
		Box = marked(Box) or Box
	end
	return Box.new().value
end)
local function beforeAwait()
	local helper
	local first = TS.async(function()
		local value = helper()
		TS.await(TS.Promise.resolve())
		return value
	end)
	function helper()
		return 1
	end
	local answer = first()
	return answer
end
local function behindAwait()
	local helper
	local first = TS.async(function()
		TS.await(TS.Promise.resolve())
		return helper()
	end)
	function helper()
		return 1
	end
	local answer = first()
	return answer
end
return {
	beforeAwait = beforeAwait,
	behindAwait = behindAwait,
}
