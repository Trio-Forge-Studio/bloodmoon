-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- Whether a function takes `self` is what the casts around it say, both ways round, and its calls
-- go by the same type.
local added = {}
local note = function(by)
	table.insert(added, `{by}`)
	return #added
end
-- Plain functions that a cast makes methods.
local arrow = (function(self, by)
	note(by)
	return nil
end)
local plain = (function(self, by)
	note(by)
end)
local angled = (function(self, by)
	note(by)
	return nil
end)
local twice = (function(self, by)
	note(by)
	return nil
end)
local maybe = (function(self, by)
	note(by)
	return nil
end)
local nothing = (function(self)
	note(0)
	return nil
end)
-- Methods that a cast makes plain functions.
local freed = (function(by)
	note(by)
end)
local unknowing = (function(by, _param, ...)
	if by == nil then
		by = 1
	end
	local first = _param[1]
	local rest = { ... }
	note(by + first + #rest)
end)
local held = {
	total = 1,
	add = function(by)
		note(by)
	end,
}
-- These leave it as it is.
local kept = {
	total = 1,
	add = function(self, by)
		note(by)
	end,
	more = (function(self, by)
		note(by)
	end),
}
local function methods()
	table.clear(added)
	local all = {}
	for _, add in { arrow, plain, angled, twice, nothing } do
		table.insert(all, {
			total = 1,
			add = add,
		})
	end
	for _, one in all do
		one:add(2)
	end
	local last = {
		total = 1,
		add = maybe,
	}
	local _self = last
	local _result = _self.add
	if _result ~= nil then
		_result(_self, 3)
	end
	return table.concat(added, " ")
end
local function functions()
	table.clear(added)
	freed(1)
	unknowing(2, { 3 }, 4, 5)
	held.add(6)
	kept:add(7)
	kept:more(8);
	(function(by)
		note(by)
	end)(9)
	return table.concat(added, " ")
end
local function later()
	table.clear(added)
	local work = (TS.async(function(self, by)
		note(by)
	end))
	local steps = (function(by)
		return TS.generator(function()
			coroutine.yield(by)
		end)
	end)
	local both = {
		total = 1,
		add = nothing,
		work = work,
	}
	both:work(4)
	for _result in steps(5).next do
		if _result.done then
			break
		end
		local step = _result.value
		note(step)
	end
	return table.concat(added, " ")
end
local Holder
do
	Holder = setmetatable({}, {
		__tostring = function()
			return "Holder"
		end,
	})
	Holder.__index = Holder
	function Holder.new(...)
		local self = setmetatable({}, Holder)
		return self:constructor(...) or self
	end
	function Holder:constructor()
		self.total = 1
		self.add = (function(self, by)
			note(by)
			return nil
		end)
	end
	function Holder:twice(by)
		self:add(by)
		self:add(by)
	end
end
local function fields()
	table.clear(added)
	Holder.new():twice(6)
	return table.concat(added, " ")
end
return {
	methods = methods,
	functions = functions,
	later = later,
	fields = fields,
}
