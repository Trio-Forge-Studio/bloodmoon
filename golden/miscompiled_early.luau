-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- What roblox-ts gets wrong: functions that are used above their declaration. `bloodmoon/no-miscompiled` warns of each line that `run/miscompiled_early.json` lets differ.
-- Prints what `f` gives, or that it threw.
local function show(name, f)
	local ok, value = pcall(f)
	print(name, if ok then value else "threw")
end
show("called", function()
	local helper
	return helper()
end)
show("async, called", function()
	local helper
	local started = helper() ~= nil
	helper = TS.async(function()
		return 1
	end)
	return started
end)
show("called by another", function()
	local helper
	local function first()
		return helper()
	end
	local value = first()
	function helper()
		return 1
	end
	return value
end)
show("called by an arrow", function()
	local helper
	local first = function()
		return helper()
	end
	local value = first()
	function helper()
		return 1
	end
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
	local value = Box.new().value
	function helper()
		return 1
	end
	return value
end)
show("called in a block", function()
	local value = 0
	local helper
	if value == 0 then
		value = helper()
	end
	function helper()
		return 1
	end
	return value
end)
show("handed over", function()
	local helper
	local answers = { pcall(helper) }
	function helper()
		return 1
	end
	return answers[1]
end)
show("put in an object", function()
	local helper
	local box = {
		helper = helper,
	}
	function helper()
		return 1
	end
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
	local helper
	local box = {
		run = function()
			return helper()
		end,
	}
	function helper()
		return 1
	end
	return box.run()
end)
show("called when it is not needed", function()
	local helper
	local function first(n)
		return if n > 0 then helper(n) else 0
	end
	local value = first(0)
	function helper(n)
		return n
	end
	return value + first(1)
end)
show("called for a decorator", function()
	local marked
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
	function marked(box)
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
	local answer = first()
	function helper()
		return 1
	end
	return answer
end
local function behindAwait()
	local helper
	local first = TS.async(function()
		TS.await(TS.Promise.resolve())
		return helper()
	end)
	local answer = first()
	function helper()
		return 1
	end
	return answer
end
return {
	beforeAwait = beforeAwait,
	behindAwait = behindAwait,
}
